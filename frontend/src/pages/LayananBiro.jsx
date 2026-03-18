import React, { useState, useEffect, useCallback } from 'react';
import PublicNavbar from '../components/PublicNavbar';
import * as LucideIcons from 'lucide-react';
import api from '../api/axios';
import { Loader2, ShieldCheck, Heart, X, ArrowRight } from 'lucide-react';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';

const LayananBiro = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState(null);
  const [showDeepDetail, setShowDeepDetail] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const biroPoints = [
    {
      id: "konseling",
      title: "Layanan Konseling & Coaching",
      description: "Konsultasi tatap muka dan online dengan para ahli untuk solusi kesehatan mental yang personal dan efektif.",
      fullDetail: "Layanan ini mencakup sesi konseling privat dengan psikolog klinis berlisensi. Kami membantu menangani kecemasan, depresi, stres kerja, hingga pengembangan potensi diri melalui coaching yang terukur.",
      iconName: "MessageCircle",
    },
    {
      id: "training",
      title: "Training",
      description: "Program pelatihan pengembangan diri dan profesional yang dirancang untuk meningkatkan produktivitas dan kesejahteraan.",
      fullDetail: "Modul pelatihan kami meliputi Leadership Training, Emotional Intelligence, Stress Management di tempat kerja, dan Team Building yang dirancang khusus sesuai kebutuhan organisasi Anda.",
      iconName: "GraduationCap",
    },
    {
      id: "psikotes",
      title: "Psikotes & Assesment",
      description: "Layanan evaluasi psikologis komprehensif untuk kebutuhan rekrutmen, pendidikan, dan pemetaan potensi diri.",
      fullDetail: "Kami menyediakan rangkaian tes kognitif, kepribadian, dan minat bakat. Hasil asesmen dilaporkan secara profesional untuk keperluan seleksi karyawan maupun penjurusan pendidikan.",
      iconName: "ClipboardCheck",
    },
    {
      id: "administrasi",
      title: "Administrasi & Manajemen",
      description: "Pendampingan sistem manajemen SDM dan tata kelola psikologi organisasi untuk efisiensi yang maksimal.",
      fullDetail: "Bantuan profesional dalam penyusunan Key Performance Indicators (KPI), Job Analysis, dan sistem evaluasi kinerja berbasis kompetensi psikologis untuk efisiensi organisasi.",
      iconName: "Briefcase",
    },
    {
      id: "edukasi",
      title: "Edukasi & Sosialisasi",
      description: "Seminar, workshop, dan kampanye kesadaran kesehatan mental untuk membangun masyarakat yang lebih sehat.",
      fullDetail: "Program kampanye kesehatan mental melalui webinar, talkshow, dan konten edukatif untuk meningkatkan awareness dan mengurangi stigma kesehatan mental di masyarakat.",
      iconName: "Megaphone",
    }
  ];

  const fetchLanding = useCallback(async () => {
    try {
      const res = await api.get('/landing');
      if (res.data) {
        setData(res.data);
      }
    } catch (err) {
      console.error("API Error in LayananBiro:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLanding();
  }, [fetchLanding]);

  const handleServiceClick = (service) => {
    setSelectedService(service);
    setShowDeepDetail(false);
  };

  const closeModals = () => {
    setSelectedService(null);
    setShowDeepDetail(false);
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-brand-blue">
      <Loader2 className="w-12 h-12 text-white animate-spin" />
    </div>
  );

  const { sections, services } = data || {};
  const biroSec = sections?.biro || {};

  const biroServices = services?.filter(s => s.category === 'biro') || [];
  const displayedServices = biroServices.length > 0 ? biroServices : biroPoints;

  return (
    <div className="min-h-screen bg-brand-blue font-sans selection:bg-blue-900 selection:text-white overflow-x-hidden">
      <PublicNavbar />
      
      <section className="py-40 px-6 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-12">
              <div className="space-y-6">
                <span className="text-blue-500 font-black uppercase text-xs tracking-[0.5em] flex items-center gap-3">
                  <span className="w-10 h-0.5 bg-blue-500"></span>
                  Layanan Bureau
                </span>
                <h2 className="text-6xl font-black tracking-tighter text-white leading-none uppercase italic">
                  {biroSec.title || 'Layanan Biro Psikologi'}
                </h2>
                <p className="text-2xl text-gray-400 font-bold leading-relaxed opacity-90 tracking-tight italic">
                  {biroSec.subtitle || 'Dukungan profesional langsung untuk institusi dan perorangan.'}
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {displayedServices.map((s, i) => {
                  const IconName = s.iconName || s.icon || 'ShieldCheck';
                  const IconComponent = LucideIcons[IconName] || ShieldCheck;
                  const letter = String.fromCharCode(97 + i);
                  
                  return (
                    <div 
                      key={i} 
                      onClick={() => handleServiceClick(s)}
                      className="flex flex-col text-left gap-6 p-10 bg-white/5 rounded-[40px] border border-white/10 hover:bg-white/10 transition-all group cursor-pointer shadow-2xl relative overflow-hidden active:scale-95"
                    >
                      <div className="absolute -top-4 -right-2 text-white/5 font-black text-8xl italic group-hover:text-blue-500/10 transition-all duration-700 pointer-events-none">
                        {letter}
                      </div>
                      <div className="w-16 h-16 bg-blue-600/10 text-blue-400 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                        <IconComponent className="w-8 h-8" />
                      </div>
                      <div className="space-y-3 relative z-10">
                        <span className="text-xl font-black text-white uppercase tracking-tight block">
                          <span className="text-blue-500 mr-2">{letter}.</span>
                          {s.title}
                        </span>
                        <p className="text-sm text-gray-400 font-medium leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                          {s.description || 'Layanan komprehensif untuk kesehatan mental yang optimal.'}
                        </p>
                      </div>
                      
                      <div className="mt-4 flex items-center gap-2 text-blue-500 font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                        Lihat Detail
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <div className="relative group hidden lg:block">
              <div className="aspect-square bg-gradient-to-br from-blue-600 to-blue-900 rounded-[100px] rotate-6 opacity-20 absolute inset-0 blur-3xl group-hover:scale-110 transition-transform duration-1000"></div>
              <div className="aspect-square bg-white/5 backdrop-blur-3xl rounded-[100px] border border-white/10 flex items-center justify-center p-20 relative z-10 shadow-[0_0_100px_rgba(37,99,235,0.1)]">
                <Heart className="w-64 h-64 text-blue-500 animate-pulse drop-shadow-[0_0_50px_rgba(37,99,235,0.5)]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pop-up Modal Detail */}
      {selectedService && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center px-6 overflow-hidden">
          <div 
            className="absolute inset-0 bg-brand-blue/95 backdrop-blur-2xl transition-opacity cursor-zoom-out" 
            onClick={closeModals}
          ></div>
          
          <div 
            className="bg-brand-blue border border-white/10 w-full max-w-4xl rounded-[50px] overflow-hidden relative z-[1000] shadow-[0_0_100px_rgba(37,99,235,0.3)] animate-in zoom-in-95 fade-in duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={closeModals}
              className="absolute top-8 right-8 w-12 h-12 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center text-white transition-all z-[1001] active:scale-90"
            >
              <X size={24} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 min-h-[500px]">
              <div className="p-12 md:p-16 space-y-10">
                <div className="w-20 h-20 bg-blue-600/20 text-blue-500 rounded-3xl flex items-center justify-center">
                  {(() => {
                    const IconName = selectedService.iconName || selectedService.icon || 'ShieldCheck';
                    const Icon = LucideIcons[IconName] || LucideIcons.ShieldCheck;
                    return <Icon className="w-10 h-10" />;
                  })()}
                </div>
                
                <div className="space-y-6 animate-in slide-in-from-left-4 duration-500">
                  <h3 className="text-4xl md:text-5xl font-black text-white uppercase italic tracking-tighter leading-none">
                    {selectedService.title}
                  </h3>
                  
                  {!showDeepDetail ? (
                    <p className="text-xl text-gray-400 font-bold leading-relaxed opacity-90">
                      {selectedService.description}
                    </p>
                  ) : (
                    <div className="space-y-6 animate-in fade-in duration-700">
                      <p className="text-lg text-blue-400 font-bold leading-relaxed italic">
                        {selectedService.fullDetail || "Detail layanan lengkap akan segera hadir untuk memberikan informasi terbaik bagi Anda."}
                      </p>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                           <p className="text-[10px] font-black text-gray-500 uppercase">Durasi</p>
                           <p className="text-white font-bold">60-90 Menit</p>
                        </div>
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                           <p className="text-[10px] font-black text-gray-500 uppercase">Metode</p>
                           <p className="text-white font-bold">Online/Offline</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  {!showDeepDetail ? (
                    <button 
                      onClick={() => setShowDeepDetail(true)}
                      className="px-10 py-5 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 transition-all uppercase tracking-widest shadow-2xl shadow-blue-500/20 active:scale-95 flex items-center justify-center gap-3"
                    >
                      Mulai Sekarang <LucideIcons.ChevronRight size={20} />
                    </button>
                  ) : (
                    <button 
                      onClick={() => navigate('/kontak', { state: { service: selectedService.title } })}
                      className="px-10 py-5 bg-green-600 text-white font-black rounded-2xl hover:bg-green-700 transition-all uppercase tracking-widest shadow-2xl shadow-green-500/20 active:scale-95"
                    >
                      Hubungi Admin
                    </button>
                  )}
                  <button 
                    onClick={closeModals}
                    className="px-10 py-5 bg-white/5 text-white font-black rounded-2xl hover:bg-white/10 transition-all uppercase tracking-widest border border-white/5 active:scale-95"
                  >
                    {showDeepDetail ? 'Kembali' : 'Tutup'}
                  </button>
                </div>
              </div>
              
              <div className="hidden md:flex bg-blue-600/5 items-center justify-center p-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent"></div>
                {(() => {
                    const IconName = selectedService.iconName || selectedService.icon || 'ShieldCheck';
                    const Icon = LucideIcons[IconName] || ShieldCheck;
                    return <Icon className="w-64 h-64 text-blue-500/10 animate-pulse" />;
                })()}
                <div className="absolute bottom-16 left-10 right-10 bg-white/5 backdrop-blur-3xl border border-white/10 p-10 rounded-4xl transform -rotate-2">
                  <p className="text-white font-black italic text-center uppercase tracking-tight text-lg">
                    "Solusi Profesional untuk {selectedService.title.split(' ').slice(0, 2).join(' ')}"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default LayananBiro;
