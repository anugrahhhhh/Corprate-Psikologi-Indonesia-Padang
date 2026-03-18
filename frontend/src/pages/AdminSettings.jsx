import React, { useState, useEffect } from 'react';
import { Settings, Shield, Bell, Lock, Globe, Palette, Check } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import useAuthStore from '../store/useAuthStore';
import { toast } from 'react-hot-toast';
import api from '../api/axios';

const AdminSettings = () => {
  const { theme, setTheme } = useAuthStore();
  const [profileData, setProfileData] = useState({
    platformName: 'CORPORATE PSIKOLOGI INDONESIA',
    contactEmail: 'admin@corporatepsikologi.id'
  });
  const [isSaving, setIsSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/settings');
      setProfileData({
        platformName: data.platform_name,
        contactEmail: data.contact_email
      });
      if (data.theme) {
        setTheme(data.theme);
      }
    } catch (err) {
      console.error('Fetch settings error:', err);
      toast.error('Gagal memuat pengaturan');
    } finally {
      setLoading(false);
    }
  };
  const sections = [
    { title: 'Keamanan', icon: Shield, desc: 'Kelola enkripsi data dan kebijakan privasi platform' },
    { title: 'Notifikasi', icon: Bell, desc: 'Atur pemberitahuan email dan sistem untuk admin' },
    { title: 'Akses Sistem', icon: Lock, desc: 'Konfigurasi batasan akses dan manajemen sesi JWT' },
    { title: 'Lokalisasi', icon: Globe, desc: 'Pengaturan bahasa dan zona waktu platform' },
  ];

  const handleSaveProfile = async () => {
    console.log('=== SAVE PROFILE START ===');
    console.log('Current profileData:', profileData);
    
    if (!profileData.platformName.trim()) {
      console.error('Platform name is empty');
      toast.error('Nama platform harus diisi!');
      return;
    }
    if (!profileData.contactEmail.trim()) {
      console.error('Email is empty');
      toast.error('Email kontak harus diisi!');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(profileData.contactEmail)) {
      console.error('Invalid email format');
      toast.error('Format email tidak valid!');
      return;
    }

    setIsSaving(true);
    try {
      console.log('Saving to backend...');
      const payload = {
        platform_name: profileData.platformName,
        contact_email: profileData.contactEmail,
        theme: theme
      };
      
      const response = await api.put('/admin/settings', payload);
      console.log('Data saved successfully:', response.data);
      
      toast.success('✅ Pengaturan berhasil disimpan!');
    } catch (err) {
      console.error('Error saving settings:', err);
      const errorMsg = err.response?.data?.msg || err.message || 'Gagal menyimpan pengaturan';
      toast.error(errorMsg);
    } finally {
      setIsSaving(false);
      console.log('=== SAVE PROFILE END ===');
    }
  };

  return (
    <div className={`min-h-screen ${theme === 'blue' ? 'bg-primary-100' : 'bg-slate-50'} flex flex-col relative overflow-hidden font-sans antialiased`}>
      {/* Decorative Orbs */}
      <div className={`absolute top-0 -left-20 w-[600px] h-[600px] ${theme === 'blue' ? 'bg-primary-400/30' : 'bg-slate-200/30'} rounded-full blur-[120px] animate-pulse`}></div>
      <div className={`absolute bottom-0 -right-20 w-[600px] h-[600px] ${theme === 'blue' ? 'bg-primary-500/20' : 'bg-slate-300/20'} rounded-full blur-[120px]`}></div>

      <Navbar />
      <div className="flex flex-1 relative z-10">
        <Sidebar />
        <main className="flex-1 p-10 space-y-12 max-w-7xl mx-auto flex flex-col relative">
          {loading && (
            <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 rounded-lg">
              <div className="bg-white rounded-3xl p-8 shadow-2xl flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
                <p className="text-slate-700 font-bold">Memuat pengaturan...</p>
              </div>
            </div>
          )}
          <section className={`bg-gradient-to-br ${theme === 'blue' ? 'from-primary-600 via-primary-700 to-primary-900 shadow-primary-200/50' : 'from-slate-600 via-slate-700 to-slate-900 shadow-slate-200/50'} rounded-5xl p-14 text-white relative overflow-hidden shadow-2xl`}>
            <div className="relative z-10 space-y-4">
              <h1 className="text-5xl font-black tracking-tighter uppercase leading-none">Pengaturan Platform</h1>
              <p className={`${theme === 'blue' ? 'text-primary-100' : 'text-slate-100'} text-xl font-black italic opacity-90 tracking-tight`}>Konfigurasi Parameter Sistem & Visual</p>
            </div>
            <div className="absolute right-0 top-0 w-96 h-96 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl animate-pulse"></div>
          </section>

          {/* Theme Selector */}
          <div className="bg-white/95 backdrop-blur-2xl p-12 rounded-5xl border border-primary-100 shadow-2xl space-y-10 relative overflow-hidden">
            <h2 className={`text-2xl font-black ${theme === 'blue' ? 'text-primary-900' : 'text-slate-800'} flex items-center gap-4`}>
              <div className={`p-3 ${theme === 'blue' ? 'bg-primary-600' : 'bg-slate-800'} text-white rounded-2xl shadow-xl`}>
                <Palette size={24} strokeWidth={3} />
              </div>
              Kustomisasi Tema Visual
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <button 
                onClick={() => setTheme('default')}
                className={`p-10 rounded-4xl border-4 transition-all flex flex-col items-center gap-6 group relative overflow-hidden ${
                  theme === 'default' ? 'border-slate-800 bg-slate-50' : 'border-slate-100 bg-white hover:border-slate-300'
                }`}
              >
                <div className="w-20 h-20 bg-slate-800 rounded-3xl flex items-center justify-center text-white shadow-2xl group-hover:scale-110 transition-transform duration-500">
                  <div className="w-10 h-2 bg-white rounded-full"></div>
                </div>
                <div className="text-center">
                  <h4 className="font-black text-xl text-slate-900 uppercase tracking-tight">Default Dark Slate</h4>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1 opacity-70">Elegan & Profesional</p>
                </div>
                {theme === 'default' && <div className="absolute top-4 right-4 bg-slate-800 text-white p-2 rounded-full"><Check size={20} /></div>}
              </button>

              <button 
                onClick={() => setTheme('blue')}
                className={`p-10 rounded-4xl border-4 transition-all flex flex-col items-center gap-6 group relative overflow-hidden ${
                  theme === 'blue' ? 'border-primary-600 bg-primary-50' : 'border-primary-50 bg-white hover:border-primary-200'
                }`}
              >
                <div className="w-20 h-20 bg-primary-600 rounded-3xl flex items-center justify-center text-white shadow-2xl group-hover:scale-110 transition-transform duration-500">
                  <div className="w-10 h-2 bg-white rounded-full"></div>
                </div>
                <div className="text-center">
                  <h4 className="font-black text-xl text-primary-900 uppercase tracking-tight">Professional Blue</h4>
                  <p className="text-primary-600 text-xs font-bold uppercase tracking-widest mt-1 opacity-70">Identitas CPI Modern</p>
                </div>
                {theme === 'blue' && <div className="absolute top-4 right-4 bg-primary-600 text-white p-2 rounded-full"><Check size={20} /></div>}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sections.map((section, idx) => (
              <div key={idx} className="bg-white/80 backdrop-blur-md p-8 rounded-[2.5rem] border border-white/50 shadow-sm hover:shadow-xl hover:shadow-primary-100/30 transition-all duration-300 group cursor-pointer">
                <div className="flex items-start gap-6">
                  <div className={`w-16 h-16 ${theme === 'blue' ? 'bg-primary-50 text-primary-600 group-hover:bg-primary-600' : 'bg-slate-50 text-slate-600 group-hover:bg-slate-800'} group-hover:text-white rounded-2xl flex items-center justify-center transition-all duration-500 shadow-inner`}>
                    <section.icon size={32} />
                  </div>
                  <div className="space-y-2">
                    <h3 className={`text-xl font-black ${theme === 'blue' ? 'text-primary-900' : 'text-slate-800'} tracking-tight`}>{section.title}</h3>
                    <p className={`${theme === 'blue' ? 'text-primary-600' : 'text-slate-500'} text-sm font-medium leading-relaxed`}>{section.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white/90 backdrop-blur-2xl p-12 rounded-[2.5rem] border border-white shadow-2xl space-y-10">
            <h2 className={`text-2xl font-black ${theme === 'blue' ? 'text-primary-900' : 'text-slate-800'} flex items-center gap-3 border-b ${theme === 'blue' ? 'border-primary-50' : 'border-slate-100'} pb-8`}>
              <div className={`p-2.5 ${theme === 'blue' ? 'bg-primary-600' : 'bg-primary-100'} rounded-2xl ${theme === 'blue' ? 'text-white' : 'text-primary-600'}`}>
                <Settings size={28} />
              </div>
              Profil Instansi
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <label className={`text-sm font-black ${theme === 'blue' ? 'text-primary-700' : 'text-slate-700'} uppercase tracking-[0.2em] ml-1`}>Nama Platform</label>
                <input 
                  type="text" 
                  value={profileData.platformName}
                  onChange={(e) => setProfileData({...profileData, platformName: e.target.value})}
                  disabled={loading}
                  className={`w-full px-6 py-4 ${theme === 'blue' ? 'bg-primary-50 border-primary-100 focus:ring-primary-100' : 'bg-slate-50 border-slate-200 focus:ring-slate-100'} border rounded-2xl focus:ring-4 focus:border-primary-500 transition-all outline-none font-bold ${loading ? 'opacity-50 cursor-not-allowed' : ''}`} 
                />
              </div>
              <div className="space-y-3">
                <label className={`text-sm font-black ${theme === 'blue' ? 'text-primary-700' : 'text-slate-700'} uppercase tracking-[0.2em] ml-1`}>Email Kontak</label>
                <input 
                  type="email" 
                  value={profileData.contactEmail}
                  onChange={(e) => setProfileData({...profileData, contactEmail: e.target.value})}
                  disabled={loading}
                  className={`w-full px-6 py-4 ${theme === 'blue' ? 'bg-primary-50 border-primary-100 focus:ring-primary-100' : 'bg-slate-50 border-slate-200 focus:ring-slate-100'} border rounded-2xl focus:ring-4 focus:border-primary-500 transition-all outline-none font-bold ${loading ? 'opacity-50 cursor-not-allowed' : ''}`} 
                />
              </div>
            </div>

            <div className="flex justify-end pt-6 gap-4">
              <button 
                type="button"
                onClick={fetchSettings}
                disabled={loading || isSaving}
                className={`text-slate-600 px-8 py-4 rounded-2xl font-black transition-all duration-300 shadow-lg ${
                  loading || isSaving ? 'bg-slate-100 opacity-50 cursor-not-allowed' : 'bg-slate-100 hover:bg-slate-200 active:scale-95 cursor-pointer'
                }`}
              >
                Reset
              </button>
              
              <button 
                type="button"
                onClick={handleSaveProfile}
                disabled={isSaving || loading}
                style={{ pointerEvents: isSaving || loading ? 'none' : 'auto' }}
                className={`text-white px-12 py-4 rounded-2xl font-black transition-all duration-300 shadow-lg ${
                  isSaving || loading
                    ? 'bg-yellow-500 cursor-not-allowed opacity-75'
                    : theme === 'blue' 
                      ? 'bg-primary-600 hover:bg-primary-700 shadow-primary-200 active:scale-95 cursor-pointer hover:shadow-xl' 
                      : 'bg-slate-800 hover:bg-slate-900 shadow-slate-200 active:scale-95 cursor-pointer hover:shadow-xl'
                }`}
              >
                {isSaving ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="animate-spin">⏳</span> 
                    Menyimpan...
                  </span>
                ) : (
                  '✓ Simpan Perubahan'
                )}
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminSettings;
