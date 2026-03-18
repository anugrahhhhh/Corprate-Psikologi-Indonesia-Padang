import re
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt, get_jwt_identity
from app.models.article import Article
from app.models.user import User
from app.extensions import db
from app.middleware.role_required import role_required
from app.services.file_service import FileService
from app.services.article_retrieval import ArticleRetrievalService
import logging

logger = logging.getLogger(__name__)
article_bp = Blueprint('article', __name__)

def generate_slug(title):
    slug = title.lower()
    slug = re.sub(r'[^a-z0-9\s-]', '', slug)
    slug = re.sub(r'\s+', '-', slug).strip('-')
    return slug

@article_bp.route('/articles', methods=['GET'])
def get_articles():
    # Only published articles for public view
    articles = Article.query.filter_by(status='published').order_by(Article.created_at.desc()).all()
    return jsonify([article.to_dict() for article in articles]), 200

@article_bp.route('/articles/<slug>', methods=['GET'])
def get_article_detail(slug):
    article = Article.query.filter_by(slug=slug, status='published').first_or_404()
    return jsonify(article.to_dict()), 200

@article_bp.route('/admin/articles', methods=['GET'])
@jwt_required()
@role_required('admin')
def admin_get_articles():
    articles = Article.query.order_by(Article.created_at.desc()).all()
    return jsonify([article.to_dict() for article in articles]), 200

@article_bp.route('/admin/articles', methods=['POST'])
@jwt_required()
@role_required('admin')
def admin_create_article():
    data = request.get_json()
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    title = data.get('title')
    content = data.get('content')
    excerpt = data.get('excerpt', '')
    author_name = data.get('author_name', user.full_name or user.username)
    reference = data.get('reference', '')
    source_url = data.get('source_url', '')

    if not title or not content:
        return jsonify({"msg": "Title and content are required"}), 400

    slug = generate_slug(title)
    base_slug = slug
    counter = 1
    while Article.query.filter_by(slug=slug).first():
        slug = f"{base_slug}-{counter}"
        counter += 1

    new_article = Article(
        title=title,
        slug=slug,
        content=content,
        excerpt=excerpt,
        reference=reference,
        author_id=user_id,
        author_name=author_name,
        source_url=source_url,
        status='draft'
    )
    
    db.session.add(new_article)
    db.session.commit()
    
    return jsonify({"msg": "Article draft created successfully", "article": new_article.to_dict()}), 201

@article_bp.route('/admin/articles/<id>', methods=['PUT'])
@jwt_required()
@role_required('admin')
def admin_update_article(id):
    article = Article.query.get_or_404(id)
    data = request.get_json()
    user_id = get_jwt_identity()
    
    # 6. Batasi Hak Akses: Hanya penulis yang boleh edit draft / needs_revision
    if article.author_id and article.author_id != user_id:
        return jsonify({"msg": "Hanya penulis yang boleh mengedit artikel ini"}), 403
    
    # 2. Tidak boleh edit lagi saat pending_review
    if article.status == 'pending_review':
        return jsonify({"msg": "Artikel sedang dalam review dan tidak dapat diedit"}), 400
    
    # Capture original values for re-validation rule
    old_title = article.title
    old_content = article.content
    old_reference = article.reference
    changed = False
    
    if 'title' in data:
        article.title = data['title']
        article.slug = generate_slug(data['title'])
        if article.title != old_title: changed = True
    
    if 'content' in data:
        article.content = data['content']
        if article.content != old_content: changed = True
    
    if 'reference' in data:
        article.reference = data['reference']
        if article.reference != old_reference: changed = True
    
    if 'excerpt' in data:
        article.excerpt = data['excerpt']
    
    if 'author_name' in data:
        article.author_name = data['author_name']
    
    if 'source_url' in data:
        article.source_url = data['source_url']
        
    # 5. IMPLEMENT RE-VALIDATION RULE
    if article.status == 'published' and changed:
        article.status = 'needs_revision'
        article.validated_by = None
        article.validated_at = None
        
    db.session.commit()
    
    # Reload ArticleRetrievalService cache if article was published or changed from published
    if article.status == 'published' or (article.status == 'needs_revision' and changed):
        try:
            ArticleRetrievalService.reload_articles()
            logger.info(f"Reloaded ArticleRetrievalService after updating article {id}")
        except Exception as e:
            logger.error(f"Failed to reload ArticleRetrievalService: {str(e)}")
    
    return jsonify({"msg": "Article updated successfully", "article": article.to_dict()}), 200

@article_bp.route('/admin/articles/<id>', methods=['DELETE'])
@jwt_required()
@role_required('admin')
def admin_delete_article(id):
    article = Article.query.get_or_404(id)
    db.session.delete(article)
    db.session.commit()
    return jsonify({"msg": "Article deleted successfully"}), 200

@article_bp.route('/admin/articles/upload', methods=['POST'])
@jwt_required()
@role_required('admin')
def admin_upload_article_file():
    if 'file' not in request.files:
        return jsonify({"msg": "No file uploaded"}), 400
    
    file = request.files['file']
    filename = file.filename.lower()
    
    if filename.endswith('.pdf'):
        text = FileService.extract_text_from_pdf(file.read())
    elif filename.endswith('.docx'):
        text = FileService.extract_text_from_docx(file.read())
    else:
        return jsonify({"msg": "Format file tidak didukung. Gunakan PDF atau DOCX"}), 400
    
    lines = text.split('\n')
    title = lines[0].strip() if lines and lines[0].strip() else filename.replace('.pdf', '').replace('.docx', '')
    
    excerpt = FileService.get_excerpt(text)
    
    return jsonify({
        "title": title,
        "content": text,
        "excerpt": excerpt
    }), 200

@article_bp.route('/psikolog/articles', methods=['GET'])
@jwt_required()
@role_required('psikolog')
def psikolog_get_articles_for_validation():
    articles = Article.query.order_by(Article.created_at.desc()).all()
    return jsonify([article.to_dict() for article in articles]), 200

@article_bp.route('/admin/articles/cache/reload', methods=['POST'])
@jwt_required()
@role_required('admin')
def admin_reload_article_cache():
    """Endpoint untuk manually reload ArticleRetrievalService cache"""
    try:
        success = ArticleRetrievalService.reload_articles()
        if success:
            return jsonify({"msg": "Article cache reloaded successfully"}), 200
        else:
            return jsonify({"msg": "Failed to reload article cache"}), 500
    except Exception as e:
        logger.error(f"Error reloading article cache: {str(e)}")
        return jsonify({"msg": f"Error reloading cache: {str(e)}"}), 500

@article_bp.route('/psikolog/articles/<id>', methods=['PUT'])
@jwt_required()
@role_required('psikolog')
def psikolog_validate_article(id):
    article = Article.query.get_or_404(id)
    data = request.get_json()
    user_id = get_jwt_identity()
    
    if 'status' in data:
        new_status = data['status']
        
        if new_status not in ['approved', 'rejected', 'needs_revision']:
            return jsonify({"msg": "Status tidak valid untuk validator"}), 400
            
        article.status = new_status
        
        if new_status == 'approved':
            article.validated_by = user_id
            article.validated_at = db.func.now()
            article.rejection_reason = None
        else:
            article.rejection_reason = data.get('rejection_reason', '')
            article.validated_by = None
            article.validated_at = None
        
    db.session.commit()
    
    return jsonify({"msg": "Article validation updated", "article": article.to_dict()}), 200

@article_bp.route('/admin/articles/<id>/submit', methods=['POST'])
@jwt_required()
@role_required('admin')
def admin_submit_article(id):
    article = Article.query.get_or_404(id)
    user_id = get_jwt_identity()
    
    if article.author_id and article.author_id != user_id:
        return jsonify({"msg": "Hanya penulis yang boleh mensubmit artikel ini"}), 403
        
    if article.status not in ['draft', 'needs_revision', 'rejected']:
        return jsonify({"msg": "Hanya artikel berstatus draft, needs_revision, atau rejected yang bisa disubmit"}), 400
        
    article.status = 'pending_review'
    db.session.commit()
    
    return jsonify({"msg": "Artikel berhasil disubmit untuk review", "article": article.to_dict()}), 200

@article_bp.route('/admin/articles/<id>/publish', methods=['POST'])
@jwt_required()
@role_required('admin')
def admin_publish_article(id):
    article = Article.query.get_or_404(id)
    user_id = get_jwt_identity()
    
    if article.author_id and article.author_id != user_id:
        return jsonify({"msg": "Hanya penulis yang boleh mempublish artikel ini"}), 403
        
    if article.status != 'approved':
        return jsonify({"msg": "Hanya artikel berstatus approved yang bisa dipublish"}), 400
        
    article.status = 'published'
    db.session.commit()
    
    # Reload ArticleRetrievalService cache
    try:
        ArticleRetrievalService.reload_articles()
        logger.info(f"Reloaded ArticleRetrievalService after publishing article {id}")
    except Exception as e:
        logger.error(f"Failed to reload ArticleRetrievalService: {str(e)}")
        
    return jsonify({"msg": "Artikel berhasil dipublish", "article": article.to_dict()}), 200
