# Article Retrieval Service Implementation

## Gambaran Umum

Sistem chat sekarang memiliki **Article Retrieval Layer** berbasis TF-IDF yang dijalankan sebelum fallback AI. Layer ini menggunakan similarity matching untuk menemukan artikel yang paling relevan dengan pertanyaan pengguna.

## Arsitektur Layer Chat

```
LAYER 0: Conversation State Checking
    ↓
LAYER 1: Safety Check (Crisis detection)
    ↓
LAYER 2: FAQ Check (Rule-based)
    ↓
LAYER 3: Knowledge Base Retrieval (TF-IDF + similarity >= 0.7)
    ↓
LAYER 4: Article Retrieval (TF-IDF + similarity >= 0.5) ← NEW
    ↓ (Jika tidak ada article match)
LAYER 5: Article Context Collection (untuk RAG)
    ↓
LAYER 6: AI Fallback (dengan context articles)
```

## Komponen Utama

### 1. ArticleRetrievalService (`app/services/article_retrieval.py`)

**Singleton Pattern**: Service di-cache dalam memory untuk efisiensi

#### Methods:

- **`initialize()`** - Startup initialization
  - Fetch semua published articles dari database
  - Fit TF-IDF vectorizer pada combined text (title + excerpt + content)
  - Cache both vectorizer dan fit matrix

- **`find_best_article(user_message, threshold=0.3)`**
  - Input: user message string
  - Process: Transform message ke TF-IDF vector + cosine similarity
  - Output: `(article, similarity_score)` atau `(None, None)`
  - Return article HANYA jika similarity >= threshold

- **`find_top_articles(user_message, top_k=3, threshold=0.2)`**
  - Return multiple matching articles sorted by score
  - Useful untuk RAG context collection

- **`reload_articles()`**
  - Clear cache dan reinitialize dari database
  - Dijalankan saat artikel baru dipublish

#### Caching Strategy:

```python
_instance = None          # Singleton instance
_vectorizer = None        # Fitted TF-IDF vectorizer
_articles = []            # List of Article objects
_tfidf_matrix = None      # Scipy sparse matrix
_initialized = False      # Initialization flag
```

### 2. ChatbotService Updates (`app/services/chatbot_service.py`)

**Modification**: Tambah article retrieval layer untuk `normal_chat` state

```python
# LAYER 4: Article Retrieval (TF-IDF based) - ONLY in normal_chat state
if user_state == 'normal_chat':
    article, similarity_score = ArticleRetrievalService.find_best_article(
        message, 
        threshold=0.3
    )
    if article and similarity_score >= 0.5:  # High confidence for direct return
        return {
            "source": "article",
            "confidence_score": similarity_score,
            "message": f"{article.excerpt}\n\n{article.content}",
            "title": article.title
        }
```

**Key Point**: Article hanya di-return langsung jika similarity >= 0.5 (high confidence). Jika score lebih rendah, tetap dilanjutkan ke AI untuk konteks.

### 3. Initialization (`app/__init__.py`)

ArticleRetrievalService di-initialize saat app startup:

```python
with app.app_context():
    db.create_all()
    
    # Initialize Article Retrieval Service (TF-IDF for articles)
    try:
        from app.services.article_retrieval import ArticleRetrievalService
        ArticleRetrievalService.initialize()
    except Exception as e:
        print(f"Warning: Failed to initialize ArticleRetrievalService: {str(e)}")
```

### 4. Cache Management (`app/routes/article_routes.py`)

#### Auto Reload on Publish:

- **Admin Update Article**: Reload cache jika article status = 'published'
- **Psikolog Validate Article**: Reload cache saat article dipublish
- Prevents stale data dengan immediate cache refresh

#### Manual Reload Endpoint:

```
POST /api/admin/articles/cache/reload
```

Requires: Admin role + JWT token

Response:
```json
{
  "msg": "Article cache reloaded successfully"
}
```

## TF-IDF Vectorizer Configuration

```python
TfidfVectorizer(
    max_features=1000,           # Top 1000 features
    stop_words='english',        # Remove common English words
    lowercase=True,              # Case insensitive
    ngram_range=(1, 2)           # Unigrams + bigrams
)
```

**Reasoning**:
- `max_features=1000`: Sufficient untuk capture semantic meaning tanpa overfitting
- `ngram_range=(1, 2)`: Bigrams help match phrases, not just individual words
- `stop_words='english'`: Focus pada meaningful tokens

## Similarity Scoring

### Cosine Similarity Range

- **0.0 - 0.2**: Very low relevance (different topics)
- **0.2 - 0.3**: Low relevance (related but not direct match)
- **0.3 - 0.5**: Medium relevance (contextually related)
- **0.5 - 0.7**: High relevance (direct match on key concepts)
- **0.7 - 1.0**: Very high relevance (nearly identical)

### Thresholds

- **Threshold = 0.3**: Minimum untuk consider article at all
- **Confidence = 0.5**: Minimum untuk return article directly (skip AI)
- **Below 0.5**: Pass to AI dengan article context

## Data Flow Example

```
User: "Bagaimana cara mengatasi stress?"

1. State Check: user_state = 'normal_chat' ✓

2. Safety Check: No crisis detected ✓

3. FAQ Check: No exact FAQ match ✗

4. KB Retrieval: No KB match with score >= 0.7 ✗

5. Article Retrieval:
   - Message vectorized → TF-IDF vector
   - Cosine similarity computed with all articles
   - Best match: Article "5 Cara Efektif Mengatasi Stress" (score: 0.62)
   - Score 0.62 >= 0.5 threshold
   → Return article directly!
   
Response:
{
  "source": "article",
  "confidence_score": 0.62,
  "title": "5 Cara Efektif Mengatasi Stress",
  "message": "[excerpt]\n\n[full content]"
}
```

## Failure Handling

1. **No Published Articles**: Initialize dengan empty articles list, continue to AI
2. **Vectorizer Load Error**: Log error, fallback to AI without article retrieval
3. **Article Update Race Condition**: Cache reloaded immediately after publish

## Performance Characteristics

| Operation | Time Complexity | Space Complexity |
|-----------|-----------------|------------------|
| Initialize | O(n × m) | O(n × m) |
| find_best_article | O(m) | O(1) |
| find_top_articles | O(n) | O(k) |
| reload_articles | O(n × m) | O(n × m) |

*n = number of articles, m = features in TF-IDF*

- **n**: Typical 50-500 articles
- **m**: 1000 max features
- **Result**: find_best_article executes in < 10ms

## Integration Points

### Preserved (NO CHANGES):

✅ JWT authentication and role-based access control
✅ Blueprint routing structure  
✅ Conversation state management
✅ Safety checks and crisis detection
✅ FAQ and Knowledge Base layers
✅ AI provider (OpenAI/Groq) integration

### New/Modified:

✨ ArticleRetrievalService with TF-IDF vectorizer
✨ Article Retrieval layer in ChatbotService
✨ Cache reload on article publish
✨ Manual reload endpoint for admins

## Logging

ArticleRetrievalService logs to `logging.getLogger(__name__)`:

```
[INFO] Loaded 25 published articles
[INFO] ArticleRetrievalService initialized successfully
[INFO] Found article 'Strategi Mengatasi Anxiety' with similarity 0.65
[DEBUG] Best similarity score 0.28 di bawah threshold 0.3
[ERROR] Error in find_best_article: [exception details]
```

## Testing Recommendations

1. **Basic Functionality**:
   ```bash
   # Create published article
   # Send chat message with matching keywords
   # Verify direct article response (not AI)
   ```

2. **Cache Reload**:
   ```bash
   # Publish new article
   # POST /api/admin/articles/cache/reload
   # Chat with relevant message
   # Verify new article is found
   ```

3. **Fallback to AI**:
   ```bash
   # Chat with random/off-topic message
   # Verify low similarity score (<0.5)
   # Verify AI response is returned
   ```

4. **State Dependency**:
   ```bash
   # Set user to offering_screening state
   # Chat with article-matching message
   # Verify article retrieval is skipped
   # Verify state handler responds
   ```

## Future Improvements

1. **Semantic Search**: Replace TF-IDF dengan embedding models (Sentence Transformers)
2. **Hybrid Search**: Combine TF-IDF dengan semantic similarity
3. **User Feedback Loop**: Track which articles users click/find helpful
4. **Dynamic Thresholds**: Adjust similarity thresholds based on article quality ratings
5. **Caching Strategy**: Use Redis untuk distributed caching

## Troubleshooting

### "ArticleRetrievalService belum initialized dengan articles"

- **Cause**: No published articles in database
- **Solution**: Create and publish at least one article

### "No cosine_similarity attribute"

- **Cause**: sklearn not installed or wrong import
- **Solution**: `pip install scikit-learn`

### Cache not updating after article publish

- **Cause**: Exception during reload (check logs)
- **Solution**: Manually call POST /api/admin/articles/cache/reload

### Very low similarity scores for relevant queries

- **Cause**: Article content missing excerpts or doesn't match user language
- **Solution**: 
  - Improve article excerpts to be descriptive
  - Create more articles with diverse phrasings
  - Lower threshold (but risiko false positives)
