import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User as UserIcon, Lock, ShieldCheck, Info, LogIn } from 'lucide-react';
import api from '../api/axios';
import useAuthStore from '../store/useAuthStore';

const PsikologLogin = () => {
  const { theme, user, loading } = useAuthStore();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const setAuth = useAuthStore((state) => state.setAuth);
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      if (user.role === 'admin') navigate('/admin/dashboard');
      else if (user.role === 'psikolog') navigate('/psikolog/dashboard');
      else navigate('/');
    }
  }, [loading, user, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', { username, password });
      
      if (data.user.role !== 'psikolog') {
        setError('Akses ditolak. Halaman ini hanya untuk Psikolog.');
        return;
      }

      setAuth(data.user, data.access_token);
      navigate('/psikolog/dashboard');
    } catch (err) {
      setError(err.response?.data?.msg || 'Gagal masuk');
    }
  };

  return (
    <div className={`min-h-screen ${theme === 'blue' ? 'bg-sky-100' : 'bg-slate-50'} flex items-center justify-center p-6 relative overflow-hidden font-sans antialiased`}>
      {/* Decorative background orbs */}
      <div className={`absolute top-0 right-0 w-[40rem] h-[40rem] ${theme === 'blue' ? 'bg-sky-400/20' : 'bg-slate-300/20'} rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2`} />
      <div className={`absolute bottom-0 left-0 w-96 h-96 ${theme === 'blue' ? 'bg-primary-100/30' : 'bg-slate-100/30'} rounded-full blur-3xl translate-y-1/2 -translate-x-1/2`} />

      <div className="max-w-md w-full relative z-10">
        <div className={`bg-white/95 backdrop-blur-2xl rounded-5xl shadow-2xl border ${theme === 'blue' ? 'border-sky-100' : 'border-slate-100'} p-12 overflow-hidden animate-in fade-in zoom-in duration-700`}>
          <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${theme === 'blue' ? 'from-sky-400 via-sky-600 to-primary-700' : 'from-slate-400 via-slate-600 to-slate-800'}`}></div>
          
          <div className="text-center mb-12 flex flex-col items-center">
            <div className={`w-24 h-24 ${theme === 'blue' ? 'bg-sky-50 text-sky-600 border-sky-100' : 'bg-slate-50 text-slate-600 border-slate-100'} rounded-4xl flex items-center justify-center shadow-inner mb-8 border`}>
              <ShieldCheck size={48} strokeWidth={2.5} />
            </div>
            <h1 className={`text-3xl font-black ${theme === 'blue' ? 'text-sky-900' : 'text-slate-900'} tracking-tighter uppercase leading-none`}>
              Portal Psikolog
            </h1>
            <p className={`text-[10px] font-black ${theme === 'blue' ? 'text-sky-400' : 'text-slate-400'} uppercase tracking-[0.4em] mt-4`}>Corporate Psikologi Indonesia</p>
          </div>
          
          {error && (
            <div className="bg-red-50 text-red-600 p-5 rounded-3xl mb-10 text-xs font-black flex items-center gap-4 border border-red-100 animate-in slide-in-from-top-4 shadow-sm">
              <Info size={20} strokeWidth={2.5} /> {error}
            </div>
          )}
          
          <form onSubmit={handleLogin} className="space-y-10">
            <div className="space-y-4">
              <label className={`flex items-center gap-2 text-[11px] font-black ${theme === 'blue' ? 'text-sky-600' : 'text-slate-600'} uppercase tracking-[0.3em] ml-1`}>
                <UserIcon size={14} strokeWidth={3} /> Username Psikolog
              </label>
              <input
                type="text"
                className={`block w-full px-8 py-5 ${theme === 'blue' ? 'bg-sky-50 border-sky-100 focus:ring-sky-200/30 text-sky-900' : 'bg-slate-50 border-slate-200 focus:ring-slate-200/30 text-slate-900'} rounded-4xl focus:ring-8 focus:bg-white transition-all outline-none text-base font-black shadow-inner`}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                placeholder="Username Anda"
              />
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-end px-1">
                <label className={`flex items-center gap-2 text-[11px] font-black ${theme === 'blue' ? 'text-sky-600' : 'text-slate-600'} uppercase tracking-[0.3em]`}>
                  <Lock size={14} strokeWidth={3} /> Kata Sandi
                </label>
                <Link to="/forgot-password" className={`px-4 text-[10px] ${theme === 'blue' ? 'text-sky-400 hover:text-sky-800' : 'text-slate-400 hover:text-slate-800'} transition-colors font-black uppercase tracking-widest`}>
                  Lupa?
                </Link>
              </div>
              <input
                type="password"
                className={`block w-full px-8 py-5 ${theme === 'blue' ? 'bg-sky-50 border-sky-100 focus:ring-sky-200/30 text-sky-900' : 'bg-slate-50 border-slate-200 focus:ring-slate-200/30 text-slate-900'} rounded-4xl focus:ring-8 focus:bg-white transition-all outline-none text-base font-black shadow-inner`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              className={`w-full ${theme === 'blue' ? 'bg-sky-600 shadow-sky-200 hover:bg-sky-900' : 'bg-slate-800 shadow-slate-200 hover:bg-slate-900'} text-white py-6 rounded-4xl font-black uppercase tracking-[0.2em] text-xs transition-all duration-500 shadow-2xl active:scale-[0.97] flex items-center justify-center gap-4 group`}
            >
              <LogIn size={24} strokeWidth={3} className="group-hover:translate-x-1 transition-transform" />
              Masuk Portal
            </button>
          </form>
        </div>
        <p className={`text-center mt-10 ${theme === 'blue' ? 'text-sky-500' : 'text-slate-500'} text-[10px] font-black uppercase tracking-[0.5em] opacity-50`}>
          Portal Khusus Tenaga Profesional
        </p>
      </div>
    </div>
  );
};

export default PsikologLogin;
