import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import { 
  ArrowRight,
  ShieldCheck,
  Loader2,
  Activity,
  Zap,
  Lock,
  DollarSign,
  Heart,
  ChevronRight,
  CheckCircle2,
  MessageSquare,
  Globe,
  PieChart,
  BookOpen
} from 'lucide-react';
import useAuthStore from '../store/useAuthStore';
import api from '../api/axios';
import PublicNavbar from '../components/PublicNavbar';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const DynamicIcon = ({ name, className }) => {
  const Icon = LucideIcons[name] || LucideIcons.HelpCircle;
  return <Icon className={className} />;
};

const LandingPage = () => {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState(null);
  const { user, token, theme } = useAuthStore();

  const biroPoints = [
    {
      id: "konseling",
      title: "Layanan Konseling & Coaching",
      description: "Konsultasi tatap muka dan online dengan para ahli untuk solusi kesehatan mental yang personal dan efektif.",
      iconName: "MessageCircle",
    },
    {
      id: "training",
      title: "Training",
      description: "Program pelatihan pengembangan diri dan profesional yang dirancang untuk meningkatkan produktivitas dan kesejahteraan.",
      iconName: "GraduationCap",
    },
    {
      id: "psikotes",
      title: "Psikotes & Assesment",
      description: "Layanan evaluasi psikologis komprehensif untuk kebutuhan rekrutmen, pendidikan, dan pemetaan potensi diri.",
      iconName: "ClipboardCheck",
    },
    {
      id: "administrasi",
      title: "Administrasi & Manajemen",
      description: "Pendampingan sistem manajemen SDM dan tata kelola psikologi organisasi untuk efisiensi yang maksimal.",
      iconName: "Briefcase",
    },
    {
      id: "edukasi",
      title: "Edukasi & Sosialisasi",
      description: "Seminar, workshop, dan kampanye kesadaran kesehatan mental untuk membangun masyarakat yang lebih sehat.",
      iconName: "Megaphone",
    }
  ];

  useEffect(() => {
    fetchLanding();
    fetchArticles();
  }, []);

  const fetchLanding = async () => {
    try {
      const res = await api.get('/landing');
      setData(res.data);
    } catch (err) {
      console.error(err);
      setData(getDefaultData());
    } finally {
      setLoading(false);
    }
  };

  const fetchArticles = async () => {
    try {
      const { data } = await api.get('/articles');
      setArticles(data.slice(0, 3));
    } catch (err) {
      console.error(err);
    }
  };

  const getDefaultData = () => ({
    sections: {
      hero: {
        title: 'LAYANAN PSIKOLOGI PROFESIONAL & DIGITAL',
        subtitle: 'Solusi kesehatan mental modern yang menggabungkan keahlian psikolog profesional dengan asisten AI cerdas.',
        cta_text: 'Mulai Sekarang'
      },
      digital: {
        title: 'FITUR DIGITAL',
        subtitle: 'Platform teknologi terdepan untuk kesehatan mental Anda'
      },
      biro: {
        title: 'LAYANAN BIRO PSIKOLOGI',
        subtitle: 'Konsultasi profesional dan assessment komprehensif'
      },
      keunggulan: {
        title: 'Keunggulan Kami',
        subtitle: 'Alasan mengapa platform kami menjadi pilihan utama untuk kesehatan mental Anda'
      },
      contact: {
        title: 'Hubungi Kami',
        subtitle: 'Kami siap mendengarkan dan membantu Anda kapan saja.'
      }
    },
    services: [
      { title: 'Chatbot AI 24/7', description: 'Dukungan emosional tersedia kapan saja', icon: 'MessageCircle', category: 'digital' },
      { title: 'Artikel & Edukasi', description: 'Materi edukasi kesehatan mental berkualitas', icon: 'BookOpen', category: 'digital' }
    ],
    advantages: [
      { title: 'Profesional Bersertifikat', description: 'Psikolog berlisensi dan berpengalaman', icon: 'ShieldCheck' },
      { title: 'Teknologi AI', description: 'Dukungan chatbot cerdas 24/7', icon: 'Zap' },
      { title: 'Privasi Terjamin', description: 'Keamanan data dan privasi terjamin', icon: 'Lock' },
      { title: 'Harga Terjangkau', description: 'Paket fleksibel sesuai kebutuhan', icon: 'DollarSign' }
    ],
    operational_hours: [
      { day: 'Senin - Jumat', open: '09:00', close: '18:00' },
      { day: 'Sabtu', open: '10:00', close: '16:00' },
      { day: 'Minggu', open: null, close: null, note: 'Tutup' }
    ]
  });

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-brand-off-white">
      <Loader2 className="w-12 h-12 text-brand-blue animate-spin" />
    </div>
  );

  const { sections, services, advantages } = data || {};
  const hero = sections?.hero || {};
  const digitalSec = sections?.digital || {};
  const biroSec = sections?.biro || {};
  const keunggulanSec = sections?.keunggulan || {};

  return (
    <div className={`min-h-screen bg-brand-cream font-sans selection:bg-brand-blue selection:text-white text-slate-900`}>
      {token ? <Navbar /> : <PublicNavbar />}

      <div className="flex flex-1 relative z-10">
        {token && <Sidebar />}
        <div className="flex-1">
          {/* Hero Section */}
          <section id="home" className={`${token ? 'pt-24 pb-20 px-6 md:px-12' : 'pt-32 pb-20 px-6 md:px-24'} bg-transparent relative overflow-hidden`}>
            {/* Background Orbs */}
            <div className="absolute top-0 right-0 w-[300px] md:w-[800px] h-[300px] md:h-[800px] bg-brand-soft-blue/40 rounded-full blur-[80px] md:blur-[120px] -mr-20 -mt-20 md:-mr-40 md:-mt-40"></div>
            <div className="absolute bottom-0 left-0 w-[200px] md:w-[600px] h-[200px] md:h-[600px] bg-brand-soft-green/30 rounded-full blur-[60px] md:blur-[100px] -ml-10 -mb-10 md:-ml-20 md:-mb-20"></div>

            <div className={`max-w-6xl ${token ? 'mx-0 text-left' : 'mx-auto text-center'} space-y-6 md:space-y-12 relative z-10`}>
              <div className={`flex items-center gap-3 ${token ? 'justify-start' : 'justify-center'} mb-4 md:mb-8`}>
                <span className="px-4 md:px-6 py-2 md:py-3 bg-brand-blue text-white text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] rounded-full shadow-xl italic border border-white/20 whitespace-nowrap">
                  Professional mental health platform
                </span>
              </div>
              <h1 className={`${token ? 'text-3xl md:text-7xl' : 'text-3xl md:text-8xl'} font-black text-slate-900 tracking-tighter leading-[1] md:leading-[0.9] animate-in fade-in slide-in-from-top-8 duration-1000 uppercase italic drop-shadow-sm`}>
                {hero.title?.split(' ').map((word, i) => (
                  <span key={i} className={i % 2 === 1 ? 'text-brand-blue' : ''}>
                    {word}{' '}
                  </span>
                ))}
              </h1>
              <p className={`text-base md:text-xl text-slate-700 font-bold ${token ? 'max-w-3xl' : 'max-w-2xl mx-auto'} leading-relaxed italic`}>
                {hero.subtitle}
              </p>
              <div className={`flex flex-col md:flex-row items-center ${token ? 'justify-start' : 'justify-center'} gap-4 md:gap-6`}>
                 {!token && (
                   <Link to="/register" className="w-full md:w-auto px-8 md:px-12 py-4 md:py-6 bg-brand-blue text-white font-black rounded-2xl md:rounded-[2.5rem] shadow-2xl shadow-brand-blue/30 hover:bg-slate-900 transition-all flex items-center justify-center gap-4 group uppercase tracking-widest text-[10px] md:text-xs active:scale-95">
                      {hero.cta_text || 'Mulai Konsultasi'} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                   </Link>
                 )}
                 {token && (
                    <Link to="/chat" className="w-full md:w-auto px-8 md:px-12 py-4 md:py-6 bg-brand-blue text-white font-black rounded-2xl md:rounded-[2.5rem] shadow-2xl shadow-brand-blue/30 hover:bg-slate-900 transition-all flex items-center justify-center gap-4 group uppercase tracking-widest text-[10px] md:text-xs active:scale-95">
                      Masuk Ruang Chat <Activity className="w-5 h-5" />
                    </Link>
                 )}
              </div>
            </div>
          </section>

          {/* Digital Features */}
          {digitalSec && (
            <section id="fitur" className="py-16 md:py-32 px-6 bg-white relative rounded-3xl md:rounded-[5rem] shadow-inner mx-4">
              <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-16 md:mb-24 space-y-4 md:space-y-6">
                  <h2 className="text-3xl md:text-5xl font-black text-brand-blue tracking-tighter uppercase italic">{digitalSec.title}</h2>
                  <div className="w-16 md:w-24 h-2 bg-brand-blue mx-auto rounded-full"></div>
                  <p className="text-slate-500 font-bold max-w-xl mx-auto italic text-base md:text-lg">{digitalSec.subtitle}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
                  {(services?.filter(s => s.category === 'digital' && !s.title.toLowerCase().includes('screening')) || []).length > 0 ? (
                    services?.filter(s => s.category === 'digital' && !s.title.toLowerCase().includes('screening')).map((s, i) => (
                      <div key={i} className="p-8 md:p-12 bg-brand-cream/10 border border-brand-cream/30 rounded-3xl md:rounded-[3.5rem] text-left hover:shadow-2xl hover:bg-white transition-all duration-500 group relative overflow-hidden">
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-white text-brand-blue rounded-2xl flex items-center justify-center mb-8 md:mb-10 shadow-xl group-hover:scale-110 transition-all border border-brand-blue/5">
                          <DynamicIcon name={s.icon} className="w-8 h-8 md:w-10 md:h-10" />
                        </div>
                        <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-4 uppercase italic tracking-tight">{s.title}</h3>
                        <p className="text-slate-500 leading-relaxed font-bold italic text-xs md:text-sm">
                          {s.description}
                        </p>
                      </div>
                    ))
                  ) : (
                    <div className="col-span-3 text-center py-12">
                      <Loader2 size={32} className="animate-spin text-brand-blue mx-auto mb-4" />
                      <p className="text-brand-blue font-black uppercase tracking-widest text-xs italic">Memuat modul digital...</p>
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* Biro Services */}
          {biroSec && (
            <section id="layanan" className="py-16 md:py-32 bg-brand-blue text-white rounded-3xl md:rounded-[5rem] mx-4 lg:mx-8 px-6 relative overflow-hidden shadow-2xl mt-8">
               <div className="absolute top-0 right-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-white/5 rounded-full blur-[80px] md:blur-[100px] -mr-20 md:-mr-40 -mt-20 md:-mt-40"></div>
               <div className="max-w-7xl mx-auto relative z-10">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 items-center">
                     <div className="space-y-8 md:space-y-12">
                        <div className="space-y-4 md:space-y-6">
                          <span className="text-brand-green font-black uppercase text-[10px] md:text-xs tracking-[0.5em] flex items-center gap-4">
                            <span className="w-8 md:w-12 h-1 bg-brand-green rounded-full"></span>
                            Biro Psikologi
                          </span>
                          <h2 className="text-4xl md:text-7xl font-black tracking-tighter leading-none uppercase italic">{biroSec.title}</h2>
                          <p className="text-lg md:text-xl text-white/70 font-bold leading-relaxed italic">{biroSec.subtitle}</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8">
                           {(services?.filter(s => s.category === 'biro') && services?.filter(s => s.category === 'biro').length > 0
                             ? services.filter(s => s.category === 'biro') 
                             : biroPoints).map((s, i) => {
                               const IconName = s.iconName || s.icon || 'ShieldCheck';
                               const Icon = LucideIcons[IconName] || LucideIcons.ShieldCheck;
                               const letter = String.fromCharCode(97 + i);

                               return (
                                 <div 
                                   key={i} 
                                   onClick={() => setSelectedService(s)}
                                   className="group flex flex-col gap-4 md:gap-6 p-6 md:p-10 bg-white/5 rounded-2xl md:rounded-[3.5rem] border border-white/10 hover:bg-white text-white hover:text-brand-blue transition-all duration-500 cursor-pointer relative overflow-hidden active:scale-95 shadow-lg"
                                 >
                                    <div className="absolute -top-4 -right-2 text-white/5 font-black text-5xl md:text-7xl italic group-hover:text-brand-blue/5 transition-all duration-700 pointer-events-none uppercase">
                                      {letter}
                                    </div>
                                    <div className="w-12 h-12 md:w-16 md:h-16 bg-white/10 text-white rounded-xl md:rounded-2xl flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-all duration-500 shadow-xl border border-white/10">
                                      <Icon className="w-6 h-6 md:w-8 md:h-8" />
                                    </div>
                                    <div className="space-y-1 md:space-y-2">
                                      <p className="font-black uppercase tracking-tight flex items-center gap-2 md:gap-3 italic text-base md:text-lg">
                                        <span className="text-brand-green group-hover:text-brand-blue transition-colors">{letter}.</span>
                                        {s.title}
                                      </p>
                                      <p className="text-[8px] md:text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all text-brand-blue/60">Lihat Detail</p>
                                    </div>
                                 </div>
                               )
                           })}
                        </div>
                     </div>
                     <div className="relative group hidden lg:block">
                        <div className="aspect-square bg-gradient-to-br from-brand-green to-brand-blue rounded-[120px] rotate-6 opacity-20 absolute inset-0 blur-3xl group-hover:scale-110 transition-transform duration-1000"></div>
                        <div className="aspect-square bg-white/5 backdrop-blur-3xl rounded-[120px] border border-white/10 flex items-center justify-center p-24 relative z-10 shadow-2xl">
                           <Heart className="w-64 h-64 text-brand-green animate-pulse drop-shadow-[0_0_50px_rgba(34,197,94,0.3)]" />
                        </div>
                     </div>
                  </div>
               </div>
            </section>
          )}

          {/* Pop-up Modal Detail */}
          {selectedService && (
            <div className="fixed inset-0 z-[999] flex items-center justify-center px-4 md:px-6 overflow-hidden">
              <div className="absolute inset-0 bg-brand-blue/95 backdrop-blur-2xl transition-opacity" onClick={() => setSelectedService(null)}></div>
              <div className="bg-brand-blue border border-brand-soft-blue/20 w-full max-w-4xl rounded-3xl md:rounded-[4rem] overflow-hidden relative z-[1000] shadow-[0_0_100px_rgba(141,177,185,0.2)] animate-in zoom-in-95 duration-300" onClick={(e) => e.stopPropagation()}>
                <button onClick={() => setSelectedService(null)} className="absolute top-4 right-4 md:top-8 md:right-8 w-10 h-10 md:w-12 md:h-12 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center text-white transition-all z-20">
                  <LucideIcons.X size={20} md:size={24} />
                </button>
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="p-8 md:p-16 space-y-8 md:space-y-10">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-brand-soft-blue/20 text-brand-soft-blue rounded-2xl md:rounded-3xl flex items-center justify-center shadow-lg">
                      {(() => {
                        const IconName = selectedService.iconName || selectedService.icon || 'ShieldCheck';
                        const Icon = LucideIcons[IconName] || LucideIcons.ShieldCheck;
                        return <Icon className="w-8 h-8 md:w-10 md:h-10" />;
                      })()}
                    </div>
                    <div className="space-y-4 md:space-y-6">
                      <h3 className="text-2xl md:text-5xl font-black text-white uppercase italic tracking-tighter leading-none">{selectedService.title}</h3>
                      <p className="text-lg md:text-xl text-brand-soft-blue font-bold leading-relaxed opacity-90 italic">"{selectedService.description}"</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                      <button onClick={() => { navigate('/booking', { state: { service: selectedService.title } }); setSelectedService(null); }} className="px-8 md:px-10 py-4 md:py-5 bg-brand-soft-blue text-brand-blue font-black rounded-xl md:rounded-2xl hover:bg-white transition-all uppercase tracking-widest shadow-2xl active:scale-95 text-[10px] md:text-xs text-center">Reservasi Sesi</button>
                      <button onClick={() => setSelectedService(null)} className="px-8 md:px-10 py-4 md:py-5 bg-white/5 text-white font-black rounded-xl md:rounded-2xl hover:bg-white/10 transition-all uppercase tracking-widest border border-white/5 text-[10px] md:text-xs text-center">Tutup</button>
                    </div>
                  </div>
                  <div className="hidden md:flex bg-brand-soft-blue/5 items-center justify-center p-20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-soft-blue/20 to-transparent"></div>
                    {(() => {
                        const IconName = selectedService.iconName || selectedService.icon || 'ShieldCheck';
                        const Icon = LucideIcons[IconName] || LucideIcons.ShieldCheck;
                        return <Icon className="w-64 h-64 text-brand-soft-blue/10 animate-pulse" />;
                    })()}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Keunggulan Section */}
          <section id="keunggulan" className="py-16 md:py-24 px-6 bg-brand-off-white">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12 md:mb-16 space-y-4">
                <h2 className="text-3xl md:text-4xl font-black text-brand-blue uppercase tracking-tighter italic">{keunggulanSec.title || 'Keunggulan Kami'}</h2>
                <p className="text-slate-500 font-bold max-w-2xl mx-auto italic opacity-70 text-sm md:text-base">{keunggulanSec.subtitle || 'Mengapa memilih platform Copin Indonesia untuk perjalanan mental health Anda'}</p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {(advantages || getDefaultData().advantages).map((adv, i) => (
                  <div key={i} className="p-6 md:p-8 bg-brand-pure-white border border-brand-soft-blue/10 rounded-2xl md:rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-500 group">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-brand-off-white text-brand-blue rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 group-hover:bg-brand-blue group-hover:text-white transition-all shadow-inner">
                      <DynamicIcon name={adv.icon} className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <h3 className="text-base md:text-lg font-black text-brand-blue mb-2 md:mb-3 uppercase italic tracking-tight">{adv.title}</h3>
                    <p className="text-[10px] md:text-xs text-slate-500 font-bold italic opacity-80 leading-relaxed">{adv.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Articles Section */}
          <section id="artikel" className="py-16 md:py-24 px-6 bg-white">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
                <div className="space-y-4">
                  <span className="text-brand-blue font-black uppercase text-[10px] md:text-xs tracking-[0.5em] flex items-center gap-4">
                    <span className="w-8 md:w-12 h-1 bg-brand-blue rounded-full"></span>
                    Edukasi Mental Health
                  </span>
                  <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter uppercase italic">Artikel Terbaru</h2>
                </div>
                <Link to="/articles" className="flex items-center gap-3 text-brand-blue font-black uppercase tracking-widest text-[10px] md:text-xs hover:gap-5 transition-all group">
                  Lihat Semua Artikel <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {articles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                  {articles.map((article) => (
                    <Link 
                      to={`/articles/${article.slug}`} 
                      key={article.id}
                      className="group flex flex-col bg-brand-cream/10 border border-brand-cream/30 rounded-2xl md:rounded-[3rem] p-6 md:p-10 hover:bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
                    >
                      <div className="space-y-4 md:space-y-6 flex-1">
                        <div className="flex items-center gap-3 text-[8px] md:text-[10px] font-black uppercase tracking-widest text-emerald-500 bg-emerald-50 w-fit px-3 md:px-4 py-1 md:py-1.5 rounded-full border border-emerald-100">
                          <ShieldCheck size={10} md:size={12} strokeWidth={3} />
                          Validated
                        </div>
                        <h3 className="text-xl md:text-2xl font-black text-slate-900 group-hover:text-brand-blue transition-colors leading-tight italic uppercase">
                          {article.title}
                        </h3>
                        <p className="text-slate-500 font-bold italic text-xs md:text-sm line-clamp-4 leading-relaxed opacity-80">
                          {article.excerpt || article.content?.substring(0, 150) + '...'}
                        </p>
                      </div>
                      <div className="pt-6 md:pt-8 mt-6 md:mt-8 border-t border-slate-100 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-[8px] md:text-[10px] font-black uppercase tracking-widest text-slate-400">
                          <MessageSquare size={10} md:size={12} />
                          {article.author_name || 'Tim Psikolog'}
                        </div>
                        <div className="w-8 h-8 md:w-10 md:h-10 bg-brand-blue/5 text-brand-blue rounded-full flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-all shadow-sm">
                          <ArrowRight size={14} md:size={16} />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-brand-cream/10 rounded-[4rem] border-2 border-dashed border-brand-cream/30">
                  <BookOpen className="w-16 h-16 text-brand-cream mx-auto mb-6 opacity-50" />
                  <p className="text-brand-blue font-black uppercase tracking-widest text-xs italic">Belum ada artikel yang dipublikasikan</p>
                </div>
              )}
            </div>
          </section>

          <Footer />
        </div>
      </div>
    </div>
  );
};

export default LandingPage;