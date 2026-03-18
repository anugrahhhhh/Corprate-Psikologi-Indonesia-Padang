import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import { ArrowLeft, User, Calendar, ShieldCheck, Share2, BookOpen, ExternalLink } from 'lucide-react';
import PublicNavbar from '../components/PublicNavbar';
import Footer from '../components/Footer';
import useAuthStore from '../store/useAuthStore';

import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const ArticleDetail = () => {
  const { theme, token } = useAuthStore();
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchArticle();
  }, [slug]);

  const fetchArticle = async () => {
    try {
      const { data } = await api.get(`/articles/${slug}`);
      setArticle(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="min-h-screen bg-brand-off-white flex items-center justify-center font-bold uppercase text-xl animate-pulse text-slate-500">Memuat Konten...</div>;
  if (!article) return <div className="min-h-screen bg-brand-off-white flex flex-col items-center justify-center space-y-6">
    <h1 className="text-4xl font-extrabold uppercase tracking-tighter text-brand-blue">Artikel Tidak Ditemukan</h1>
    <Link to="/articles" className="bg-brand-blue text-pure-white px-10 py-4 rounded-3xl font-bold uppercase tracking-widest text-xs">Kembali ke Daftar</Link>
  </div>;

  return (
    <div className={`min-h-screen ${token ? (theme === 'blue' ? 'bg-primary-100' : 'bg-slate-50') : 'bg-white'} flex flex-col font-sans antialiased`}>
      {token ? <Navbar /> : <PublicNavbar />}
      <div className="flex flex-1 relative z-10">
        {token && <Sidebar />}
        <main className={`flex-1 ${token ? 'p-10' : 'px-6 py-24'} max-w-4xl mx-auto w-full`}>
          <Link to="/articles" className={`inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest ${token ? (theme === 'blue' ? 'text-primary-600' : 'text-slate-600') : 'text-slate-500'} hover:text-brand-blue transition-colors mb-12 group`}>
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Kembali ke Daftar Artikel
          </Link>

          <article className="bg-white/95 backdrop-blur-2xl rounded-[48px] border border-white shadow-2xl p-10 lg:p-16 space-y-12">
            <header className="space-y-10 border-b border-slate-50 pb-12">
            <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-brand-blue bg-primary/10 w-fit px-5 py-2 rounded-full border border-primary/20 shadow-sm">
              <ShieldCheck size={14} strokeWidth={2.5} />
              Validated by {article.psychologist_validator || 'Psikolog Profesional'}
            </div>
            
            <h1 className="text-5xl font-extrabold uppercase tracking-tighter leading-[1.1] text-brand-blue">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-10 text-[11px] font-bold uppercase tracking-widest text-slate-500">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/20 rounded-xl text-brand-blue">
                  <User size={16} strokeWidth={2.5} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] text-slate-500/50">Penulis</span>
                  {article.author_name}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/20 rounded-xl text-brand-blue">
                  <Calendar size={16} strokeWidth={2.5} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] text-slate-500/50">Diterbitkan</span>
                  {new Date(article.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </div>
              </div>
            </div>
          </header>

          <section className="prose prose-xl prose-slate max-w-none font-medium text-brand-blue/80 leading-relaxed text-lg whitespace-pre-wrap">
            {article.content}
          </section>

          {article.source_url && (
            <section className="p-8 bg-slate-50 rounded-3xl border border-slate-100">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <BookOpen size={20} className="text-primary-600" />
                  <h3 className="font-black text-slate-900 uppercase text-sm tracking-wider">Sumber dan Referensi</h3>
                </div>
                <div className="space-y-2">
                  <p className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">Journal / Source URL</p>
                  <a 
                    href={article.source_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-black text-sm group"
                  >
                    <span className="break-all">BACA SUMBER ASLI</span>
                    <ExternalLink size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </a>
                  <p className="text-xs text-slate-600 font-medium mt-2">{article.source_url}</p>
                </div>
              </div>
            </section>
          )}

          <footer className="pt-12 border-t border-brand-off-white flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button className="p-4 bg-brand-off-white text-slate-500 hover:bg-primary/20 hover:text-brand-blue rounded-3xl transition-all active:scale-95 border border-brand-off-white">
                <Share2 size={24} strokeWidth={2} />
              </button>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500/50 max-w-xs text-right italic">
              Informasi ini bersifat edukatif dan bukan pengganti konsultasi langsung dengan profesional.
            </p>
          </footer>
        </article>
      </main>
      </div>
      <Footer />
    </div>
  );
};

export default ArticleDetail;
