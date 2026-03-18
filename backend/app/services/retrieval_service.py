from app.models.knowledge_base import KnowledgeBase
from app.models.article import Article
from difflib import SequenceMatcher

class RetrievalService:
    @staticmethod
    def get_similarity_score(a, b):
        if not a or not b:
            return 0.0
        return SequenceMatcher(None, a, b).ratio()

    @staticmethod
    def retrieve_from_kb(message):
        # Only take published content
        published_kbs = KnowledgeBase.query.filter_by(status='published').all()
        
        best_match = None
        highest_score = 0.0
        
        message_lower = message.lower().replace("?", "").strip()
        message_words = set(message_lower.split())
        
        for kb in published_kbs:
            kb_q = kb.question_keywords.lower().replace("?", "").strip()
            kb_words = set(kb_q.split())
            
            # 1. Base Sequence Similarity
            base_score = RetrievalService.get_similarity_score(message_lower, kb_q)
            
            # 2. Jaccard-like Similarity (Keyword overlap)
            overlap = message_words.intersection(kb_words)
            overlap_count = len(overlap)
            
            # Calculate Jaccard Similarity (Intersection over Union)
            union_count = len(message_words.union(kb_words))
            jaccard_score = overlap_count / union_count if union_count > 0 else 0
            
            # 3. Penalty for significant length difference
            # If one is much longer than the other, it's likely not a good match
            len_ratio = min(len(message_words), len(kb_words)) / max(len(message_words), len(kb_words))
            
            # Weighted Score: 40% sequence, 60% keyword overlap
            # Then multiply by length ratio penalty
            score = (base_score * 0.4 + jaccard_score * 0.6) * len_ratio
            
            # Boost if very high overlap
            if overlap_count >= len(kb_words) * 0.8:
                score += 0.2
            
            if score > highest_score:
                highest_score = min(score, 1.0)
                best_match = kb
        
        # Threshold: 0.6 (Balanced for the new stricter scoring logic)
        if highest_score >= 0.6:
            return {
                "source": "database",
                "confidence_score": min(round(highest_score, 2), 1.0),
                "message": best_match.answer_content
            }
            
        return None

    @staticmethod
    def retrieve_from_articles(message):
        published_articles = Article.query.filter_by(status='published').all()
        
        scored_articles = []
        message_lower = message.lower()
        
        for article in published_articles:
            # Check similarity with title and excerpt
            title_score = RetrievalService.get_similarity_score(message_lower, article.title.lower())
            excerpt_score = RetrievalService.get_similarity_score(message_lower, article.excerpt.lower())
            
            # Use max or average score
            score = max(title_score, excerpt_score)
            
            # Simple keyword matching as well
            if any(word in article.title.lower() or word in article.excerpt.lower() for word in message_lower.split()):
                score += 0.1 # Boost if keywords match
            
            if score > 0.3: # Lower threshold for RAG context
                scored_articles.append((score, article))
        
        # Sort by score and take top 3
        scored_articles.sort(key=lambda x: x[0], reverse=True)
        top_articles = [article for score, article in scored_articles[:3]]
        
        return top_articles
