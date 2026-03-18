import React, { useState, useEffect } from 'react';
import PublicNavbar from '../components/PublicNavbar';
import * as LucideIcons from 'lucide-react';
import api from '../api/axios';
import { Loader2 } from 'lucide-react';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const DynamicIcon = ({ name, className }) => {
  const Icon = LucideIcons[name] || LucideIcons.HelpCircle;
  return <Icon className={className} />;
};

const FiturDigital = () => {
  const navigate = useNavigate();
  const { user, token, theme } = useAuthStore();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLanding();
  }, []);

  const fetchLanding = async () => {
    try {
      const res = await api.get('/landing');
      setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getServicePath = (title) => {
    const t = title.toLowerCase();
    if (t.includes('chatbot')) return '/chat';
    if (t.includes('artikel')) return '/articles';
    return '/';
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
    </div>
  );

  const { sections, services } = data || {};
  const digitalSec = sections?.digital || {};

  return (
    <div className={`min-h-screen ${token ? (theme === 'blue' ? 'bg-primary-100' : 'bg-slate-50') : 'bg-white'} font-sans selection:bg-blue-100 selection:text-blue-900`}>
      {token ? <Navbar /> : <PublicNavbar />}
      
      <div className="flex flex-1 relative z-10">
        {token && <Sidebar />}
        <main className={`flex-1 ${token ? 'p-10' : ''} max-w-7xl mx-auto w-full`}>
          <section className={`${token ? 'py-10' : 'py-32'} px-6`}>
            <div className="max-w-6xl mx-auto">
              <div className={`${token ? 'text-left mb-16' : 'text-center mb-24'} space-y-6`}>
                <h2 className="text-5xl font-black text-gray-900 tracking-tighter uppercase leading-none">
                  {digitalSec.title || 'Fitur Digital Platform'}
                </h2>
                <p className={`text-xl text-gray-500 font-bold ${token ? 'max-w-3xl' : 'max-w-2xl mx-auto'} leading-relaxed italic opacity-80`}>
                  {digitalSec.subtitle || 'Solusi kesehatan mental modern dalam genggaman Anda.'}
                </p>
                {!token && <div className="w-20 h-2 bg-blue-600 mx-auto rounded-full"></div>}
              </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {services?.filter(s => s.category === 'digital' && !s.title.toLowerCase().includes('screening')).map((s, i) => (
              <div key={i} className="p-12 bg-white border border-gray-100 rounded-[50px] text-left hover:shadow-2xl hover:shadow-blue-50 transition-all duration-700 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/50 rounded-bl-[100px] -mr-10 -mt-10 group-hover:scale-110 transition-transform"></div>
                <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mb-10 group-hover:rotate-6 transition-all relative z-10">
                  <DynamicIcon name={s.icon} className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-black text-gray-900 mb-6 relative z-10 tracking-tight">{s.title}</h3>
                <p className="text-gray-500 leading-relaxed font-bold italic relative z-10 text-lg">
                  {s.description}
                </p>
                <div 
                  onClick={() => navigate(getServicePath(s.title))}
                  className="mt-10 flex items-center gap-3 text-blue-600 font-black uppercase text-xs tracking-widest group-hover:translate-x-2 transition-all cursor-pointer w-fit hover:text-blue-800"
                >
                  Mulai Gunakan <LucideIcons.ArrowRight size={16} />
                </div>
              </div>
            ))}
          </div>
        </div>
          </section>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default FiturDigital;
