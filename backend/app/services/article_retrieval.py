import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from app.models.article import Article
import logging

logger = logging.getLogger(__name__)


class ArticleRetrievalService:
    """
    Singleton service untuk melakukan article retrieval menggunakan TF-IDF vectorizer.
    Caches vectorizer dan fitted data untuk efisiensi.
    """
    
    _instance = None
    _vectorizer = None
    _articles = None
    _tfidf_matrix = None
    _initialized = False
    
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(ArticleRetrievalService, cls).__new__(cls)
        return cls._instance
    
    @classmethod
    def initialize(cls):
        """
        Initialize vectorizer dengan semua published articles.
        Dipanggil saat aplikasi startup.
        """
        try:
            if cls._initialized:
                logger.info("ArticleRetrievalService sudah initialized")
                return True
            
            # Ambil semua published articles
            published_articles = Article.query.filter_by(status='published').all()
            
            if not published_articles:
                logger.warning("Tidak ada published articles di database")
                cls._articles = []
                cls._initialized = True
                return True
            
            cls._articles = published_articles
            logger.info(f"Loaded {len(published_articles)} published articles")
            
            # Prepare texts untuk TF-IDF (combine title + excerpt + content untuk better matching)
            texts = []
            for article in published_articles:
                combined_text = f"{article.title} {article.excerpt} {article.content}"
                texts.append(combined_text)
            
            # Initialize dan fit TF-IDF vectorizer
            cls._vectorizer = TfidfVectorizer(
                max_features=1000,
                stop_words='english',
                lowercase=True,
                ngram_range=(1, 2)
            )
            cls._tfidf_matrix = cls._vectorizer.fit_transform(texts)
            
            cls._initialized = True
            logger.info("ArticleRetrievalService initialized successfully")
            return True
            
        except Exception as e:
            logger.error(f"Error initializing ArticleRetrievalService: {str(e)}")
            cls._initialized = False
            return False
    
    @classmethod
    def find_best_article(cls, user_message, threshold=0.3):
        """
        Find the best matching article untuk user message menggunakan cosine similarity.
        
        Args:
            user_message (str): Pesan dari user
            threshold (float): Similarity score minimum (default 0.3)
        
        Returns:
            tuple: (article, similarity_score) atau (None, None) jika tidak ada match
        """
        try:
            # Ensure service is initialized
            if not cls._initialized:
                cls.initialize()
            
            # Jika tidak ada articles, return None
            if not cls._articles or cls._vectorizer is None:
                logger.warning("ArticleRetrievalService belum initialized dengan articles")
                return None, None
            
            # Transform user message ke TF-IDF vector
            message_vector = cls._vectorizer.transform([user_message])
            
            # Hitung cosine similarity dengan semua articles
            similarities = cosine_similarity(message_vector, cls._tfidf_matrix)[0]
            
            # Find best match
            best_idx = np.argmax(similarities)
            best_score = similarities[best_idx]
            
            # Return article dan score jika memenuhi threshold
            if best_score >= threshold:
                best_article = cls._articles[best_idx]
                logger.info(f"Found article '{best_article.title}' with similarity {best_score:.3f}")
                return best_article, float(best_score)
            
            logger.debug(f"Best similarity score {best_score:.3f} di bawah threshold {threshold}")
            return None, None
            
        except Exception as e:
            logger.error(f"Error in find_best_article: {str(e)}")
            return None, None
    
    @classmethod
    def find_top_articles(cls, user_message, top_k=3, threshold=0.2):
        """
        Find top K matching articles untuk user message.
        
        Args:
            user_message (str): Pesan dari user
            top_k (int): Jumlah top articles yang direturn (default 3)
            threshold (float): Similarity score minimum (default 0.2)
        
        Returns:
            list: List of (article, similarity_score) tuples, sorted by score descending
        """
        try:
            # Ensure service is initialized
            if not cls._initialized:
                cls.initialize()
            
            # Jika tidak ada articles, return empty list
            if not cls._articles or cls._vectorizer is None:
                return []
            
            # Transform user message ke TF-IDF vector
            message_vector = cls._vectorizer.transform([user_message])
            
            # Hitung cosine similarity dengan semua articles
            similarities = cosine_similarity(message_vector, cls._tfidf_matrix)[0]
            
            # Get top K indices
            top_indices = np.argsort(similarities)[::-1][:top_k]
            
            # Build results
            results = []
            for idx in top_indices:
                score = similarities[idx]
                if score >= threshold:
                    article = cls._articles[idx]
                    results.append((article, float(score)))
            
            logger.info(f"Found {len(results)} articles above threshold {threshold}")
            return results
            
        except Exception as e:
            logger.error(f"Error in find_top_articles: {str(e)}")
            return []
    
    @classmethod
    def reload_articles(cls):
        """
        Reload articles dari database (useful untuk hot updates).
        """
        cls._initialized = False
        cls._articles = None
        cls._vectorizer = None
        cls._tfidf_matrix = None
        return cls.initialize()
