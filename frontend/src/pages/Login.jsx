import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { LogIn, Lock, User, Info, ShieldCheck } from 'lucide-react';
import api from '../api/axios';
import useAuthStore from '../store/useAuthStore';

const Login = () => {
  const { theme, user, loading } = useAuthStore();
  const [identifier, setIdentifier] = useState(''); // Can be username or email
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const setAuth = useAuthStore((state) => state.setAuth);
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      if (user.role === 'admin') navigate('/admin/dashboard');
      else if (user.role === 'psikolog') navigate('/psikolog/dashboard');
      else navigate('/chat');
    }
  }, [loading, user, navigate]);

  const handleLoginSuccess = (user, access_token) => {
    setAuth(user, access_token);
    if (user.role === 'admin') navigate('/admin/dashboard');
    else if (user.role === 'psikolog') navigate('/psikolog/dashboard');
    else navigate('/chat');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', { 
        username: identifier, // Backend will handle if this is email or username
        password 
      });
      
      if (data.user.role !== 'user') {
        setError(`Silakan gunakan halaman login khusus ${data.user.role}.`);
        return;
      }

      handleLoginSuccess(data.user, data.access_token);
    } catch (err) {
      setError(err.response?.data?.msg || 'Gagal masuk');
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const { data } = await api.post('/auth/google', { 
        token: credentialResponse.credential 
      });

      if (data.user.role !== 'user') {
        setError(`Akun Google ini terdaftar sebagai ${data.user.role}. Gunakan portal yang sesuai.`);
        return;
      }

      handleLoginSuccess(data.user, data.access_token);
    } catch (err) {
      setError(err.response?.data?.msg || 'Gagal login dengan Google');
    }
  };

  return (
    <div className="min-h-screen bg-brand-off-white flex items-center justify-center p-6 relative overflow-hidden font-sans antialiased selection:bg-brand-soft-blue selection:text-white">
      {/* Decorative Brand Orbs */}
      <div className="absolute top-0 -left-20 w-[600px] h-[600px] bg-brand-soft-blue/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-0 -right-20 w-[600px] h-[600px] bg-brand-blue/10 rounded-full blur-[120px]"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-tr from-brand-soft-blue/20 via-transparent to-brand-soft-blue/20 opacity-40"></div>

      <div className="max-w-md w-full bg-brand-pure-white/95 backdrop-blur-2xl rounded-[3rem] shadow-2xl p-10 md:p-12 border border-brand-soft-blue/20 relative z-10 animate-in fade-in zoom-in duration-1000 overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-soft-blue via-brand-blue to-brand-blue group-hover:opacity-80 transition-opacity"></div>
        
        <div className="text-center mb-10 flex flex-col items-center">
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-brand-soft-blue/20 blur-2xl rounded-full animate-pulse"></div>
            <img src="/logo-copin.jpeg" alt="Logo" className="w-20 h-20 md:w-24 md:h-24 object-contain rounded-[2.5rem] shadow-2xl border-4 border-white transition-transform hover:rotate-6 duration-500 relative z-10" />
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-brand-blue tracking-tighter uppercase leading-none italic">CPI <span className="text-brand-soft-blue">Access</span></h1>
          <div className="flex items-center gap-2 mt-3 bg-brand-off-white px-4 py-1.5 rounded-full border border-brand-soft-blue/10">
            <span className="w-1.5 h-1.5 bg-brand-soft-blue rounded-full animate-pulse"></span>
            <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.3em] ml-0.5">Secure Mental Node</span>
          </div>
        </div>
        
        {error && (
          <div className="bg-rose-50 text-rose-600 p-5 rounded-3xl mb-10 text-xs font-black flex items-center gap-4 border border-rose-100 animate-in slide-in-from-top-4 italic">
            <Info size={20} strokeWidth={2.5} /> {error}
          </div>
        )}
        
        <form onSubmit={handleLogin} className="space-y-8">
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-[0.25em] ml-1 opacity-70 italic">
              <User size={14} strokeWidth={3} className="text-brand-soft-blue" /> Identitas User
            </label>
            <div className="relative group">
              <input
                type="text"
                className="block w-full px-8 py-5 bg-brand-off-white border border-brand-soft-blue/20 text-brand-blue rounded-3xl focus:ring-8 focus:ring-brand-soft-blue/10 focus:bg-brand-pure-white transition-all outline-none text-sm placeholder:text-slate-200/50 font-black shadow-inner"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
                placeholder="Username / Email"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-end px-1">
              <label className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-[0.25em] opacity-70 italic">
                <Lock size={14} strokeWidth={3} className="text-brand-soft-blue" /> Kunci Keamanan
              </label>
              <Link to="/forgot-password" title="Atur ulang password" className="text-[10px] text-brand-soft-blue hover:text-brand-blue transition-colors font-black uppercase tracking-widest italic">
                Lupa?
              </Link>
            </div>
            <div className="relative group">
              <input
                type="password"
                className="block w-full px-8 py-5 bg-brand-off-white border border-brand-soft-blue/20 text-brand-blue rounded-3xl focus:ring-8 focus:ring-brand-soft-blue/10 focus:bg-brand-pure-white transition-all outline-none text-sm placeholder:text-slate-200/50 font-black shadow-inner"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-brand-blue shadow-xl shadow-brand-blue/20 hover:bg-brand-blue text-white py-6 rounded-3xl font-black transition-all flex items-center justify-center gap-4 uppercase tracking-[0.2em] text-[10px] active:scale-[0.97] group"
          >
            <LogIn size={20} strokeWidth={3} className="group-hover:translate-x-1 transition-transform" />
            Akses Node CPI
          </button>
        </form>

        <div className="my-10 flex items-center gap-6 opacity-30 px-6">
          <div className="h-[1px] bg-slate-500 flex-1"></div>
          <span className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-500 whitespace-nowrap italic">Trusted Gateway</span>
          <div className="h-[1px] bg-slate-500 flex-1"></div>
        </div>

        <div className="flex justify-center mb-10">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => setError('Google Login Gagal')}
            theme="filled_blue"
            shape="pill"
            width={280}
          />
        </div>
        
        <p className="text-center text-[10px] text-slate-500 font-black tracking-widest uppercase opacity-80">
          Baru di Platform? <Link to="/register" className="text-brand-soft-blue hover:text-brand-blue underline underline-offset-8 decoration-brand-soft-blue/30 decoration-2 transition-all italic">Daftar Akun</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;