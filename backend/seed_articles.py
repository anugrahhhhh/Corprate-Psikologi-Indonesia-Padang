from app import create_app
from app.extensions import db
from app.models.article import Article
import uuid

app = create_app()
with app.app_context():
    articles_data = [
        ('Apa Itu Anxiety dan Cara Mengatasinya', 'apa-itu-anxiety-dan-cara-mengatasinya', 'Penjelasan tentang anxiety, gejala, dan cara mengelolanya.', 'Anxiety adalah respons alami tubuh terhadap stres. Gejala meliputi jantung berdebar, sulit tidur, gelisah, dan sulit fokus. Cara mengelola anxiety antara lain latihan pernapasan, olahraga rutin, membatasi kafein, menjaga pola tidur, dan konsultasi dengan psikolog bila menetap lebih dari dua minggu.'),
        ('Mengenal Stres dan Cara Mengelolanya', 'mengenal-stres-dan-cara-mengelolanya', 'Panduan memahami stres dan strategi mengatasinya.', 'Stres adalah respons tubuh terhadap tekanan. Gejala meliputi sakit kepala, mudah marah, dan gangguan tidur. Kelola stres dengan manajemen waktu, istirahat cukup, relaksasi, dan berbicara dengan orang terpercaya.'),
        ('Tanda-Tanda Depresi yang Perlu Diwaspadai', 'tanda-tanda-depresi-yang-perlu-diwaspadai', 'Gejala depresi dan kapan harus mencari bantuan.', 'Depresi ditandai perasaan sedih berkepanjangan, kehilangan minat, perubahan pola tidur dan makan. Jika berlangsung lebih dari dua minggu, disarankan mencari bantuan profesional.'),
        ('Burnout pada Pekerja dan Mahasiswa', 'burnout-pada-pekerja-dan-mahasiswa', 'Memahami kelelahan emosional akibat tekanan berlebihan.', 'Burnout adalah kondisi kelelahan fisik dan emosional akibat stres kronis. Gejala meliputi kehilangan motivasi, mudah lelah, dan sinis terhadap pekerjaan. Pencegahan meliputi istirahat cukup dan batasan kerja yang sehat.'),
        ('Overthinking dan Cara Menghentikannya', 'overthinking-dan-cara-menghentikannya', 'Strategi mengatasi kebiasaan berpikir berlebihan.', 'Overthinking adalah kebiasaan memikirkan sesuatu secara berlebihan hingga menimbulkan kecemasan. Teknik grounding dan mindfulness dapat membantu mengurangi overthinking.'),
        ('Pentingnya Self-Love dalam Kesehatan Mental', 'pentingnya-self-love-dalam-kesehatan-mental', 'Self-love membantu menjaga keseimbangan emosional.', 'Self-love berarti menerima dan menghargai diri sendiri. Ini membantu meningkatkan kepercayaan diri dan mengurangi risiko gangguan mental.'),
        ('Cara Meningkatkan Kepercayaan Diri', 'cara-meningkatkan-kepercayaan-diri', 'Langkah praktis membangun rasa percaya diri.', 'Kepercayaan diri dapat dibangun melalui afirmasi positif, mengenali kelebihan diri, dan menghadapi ketakutan secara bertahap.'),
        ('Mengatasi Insomnia karena Stres', 'mengatasi-insomnia-karena-stres', 'Tips tidur lebih baik saat mengalami tekanan.', 'Insomnia akibat stres bisa diatasi dengan rutinitas tidur teratur, menghindari gadget sebelum tidur, dan teknik relaksasi.'),
        ('Pentingnya Konsultasi dengan Psikolog', 'pentingnya-konsultasi-dengan-psikolog', 'Manfaat berkonsultasi dengan profesional.', 'Konsultasi membantu memahami kondisi emosional secara objektif dan mendapatkan strategi penanganan yang tepat.'),
        ('Perbedaan Stres dan Depresi', 'perbedaan-stres-dan-depresi', 'Memahami perbedaan dua kondisi umum ini.', 'Stres biasanya bersifat sementara dan dipicu situasi tertentu. Depresi berlangsung lebih lama dan memengaruhi fungsi sehari-hari.')
    ]
    
    for title, slug, excerpt, content in articles_data:
        exists = Article.query.filter_by(slug=slug).first()
        if not exists:
            art = Article(
                title=title,
                slug=slug,
                excerpt=excerpt,
                content=content,
                author_name='Admin CPI',
                psychologist_validator='Sistem Admin',
                status='published'
            )
            db.session.add(art)
            
    db.session.commit()
    print("Articles seed success")
