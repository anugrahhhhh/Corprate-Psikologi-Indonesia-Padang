import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { BookOpen, User, Calendar, ShieldCheck, ArrowRight } from 'lucide-react';
import PublicNavbar from '../components/PublicNavbar';
import Footer from '../components/Footer';
import useAuthStore from '../store/useAuthStore';

import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const Articles = () => {
  const { theme, token } = useAuthStore();
  const [articles, setArticles] = useState([]);

  const fetchArticles = async () => {
    try {
      const { data } = await api.get('/articles');
      setArticles(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  return (
    <div className={`min-h-screen ${token ? (theme === 'blue' ? 'bg-primary-100' : 'bg-slate-50') : 'bg-white'} flex flex-col font-sans antialiased`}>
      {token ? <Navbar /> : <PublicNavbar />}
      <div className="flex flex-1 relative z-10">
        {token && <Sidebar />}
        <main className={`flex-1 ${token ? 'p-10' : 'px-6 py-24'} max-w-7xl mx-auto w-full space-y-16`}>
          <header className={`space-y-6 ${token ? 'text-left' : 'text-center'}`}>
            <h1 className={`text-6xl font-black uppercase tracking-tighter ${theme === 'blue' ? 'text-primary-900' : 'text-slate-900'}`}>
              Edukasi <span className="text-primary-600">Kesehatan Mental</span>
            </h1>
            <p className={`text-xl font-bold text-slate-500 ${token ? 'max-w-3xl' : 'max-w-2xl mx-auto'} italic tracking-tight`}>
              Wawasan profesional untuk membantu Anda memahami diri lebih baik dan menjaga kesejahteraan emosional.
            </p>
          </header>

        <div className="space-y-8">
          {articles.map((article) => (
            <Link 
              to={`/articles/${article.slug}`} 
              key={article.id}
              className="group block bg-white rounded-4xl border border-white shadow-lg hover:shadow-2xl hover:border-primary-100 transition-all duration-500 overflow-hidden"
            >
              <div className="p-10 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-emerald-500 bg-emerald-50 px-4 py-1.5 rounded-full border border-emerald-100">
                      <ShieldCheck size={12} strokeWidth={3} />
                      Validated
                    </div>
                  </div>
                  <h2 className="text-3xl font-black text-slate-900 group-hover:text-primary-600 transition-colors leading-tight">
                    {article.title}
                  </h2>
                  <p className="text-slate-600 font-medium text-base leading-relaxed whitespace-pre-wrap line-clamp-6">
                    {article.content || article.excerpt}
                  </p>
                </div>
                
                <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                  <div className="flex items-center gap-8 text-[11px] font-black uppercase tracking-widest text-slate-400">
                    <div className="flex items-center gap-2">
                      <User size={14} />
                      {article.author_name}
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={14} />
                      {new Date(article.created_at).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-primary-600 group-hover:text-white group-hover:bg-primary-600 px-6 py-2 rounded-full transition-all bg-primary-50">
                    <span className="text-xs font-black uppercase tracking-widest">Baca Selengkapnya</span>
                    <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
      </div>
      <Footer />
    </div>
  );
};

export default Articles;
