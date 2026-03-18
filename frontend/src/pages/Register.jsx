import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { UserPlus, Mail, Lock, User, Info, AtSign } from 'lucide-react';
import api from '../api/axios';
import useAuthStore from '../store/useAuthStore';

const Register = () => {
  const { theme, user, loading } = useAuthStore();
  const [formData, setFormData] = useState({
    username: '',
    full_name: '',
    email: '',
    password: '',
    confirm_password: '',
    role: 'user'
  });
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const setAuth = useAuthStore((state) => state.setAuth);
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      if (user.role === 'admin') navigate('/admin/dashboard');
      else if (user.role === 'psikolog') navigate('/psikolog/dashboard');
      else navigate('/chat');
    }
  }, [loading, user, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (error) setError('');
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirm_password) {
      return setError('Password tidak cocok');
    }
    if (!agree) {
      return setError('Anda harus menyetujui Syarat dan Ketentuan');
    }
    try {
      await api.post('/auth/register', {
        username: formData.username,
        full_name: formData.full_name,
        email: formData.email,
        phone_number: '', 
        password: formData.password,
        role: formData.role
      });
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      if (err.response) {
        setError(err.response.data.msg || 'Gagal mendaftar: Terjadi kesalahan pada server');
      } else if (err.request) {
        setError('Gagal mendaftar: Tidak dapat terhubung ke server');
      } else {
        setError('Gagal mendaftar: ' + err.message);
      }
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const { data } = await api.post('/auth/google', { 
        token: credentialResponse.credential 
      });
      setAuth(data.user, data.access_token);
      navigate('/chat');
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

      <div className="max-w-md w-full bg-brand-pure-white/95 backdrop-blur-2xl rounded-[3rem] shadow-2xl p-10 border border-brand-soft-blue/20 relative z-10 animate-in fade-in zoom-in duration-1000 overflow-hidden my-10 group">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-soft-blue via-brand-blue to-brand-blue group-hover:opacity-80 transition-opacity"></div>
        <div className="text-center mb-8 flex flex-col items-center">
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-brand-soft-blue/20 blur-2xl rounded-full animate-pulse"></div>
            <img src="/logo-copin.jpeg" alt="Logo" className="w-20 h-20 object-contain rounded-[2rem] shadow-2xl border-4 border-white transition-transform hover:rotate-6 duration-500 relative z-10" />
          </div>
          <h1 className="text-xl font-black text-brand-blue tracking-tighter uppercase leading-none text-center italic">Bergabung <span className="text-brand-soft-blue">Node CPI</span></h1>
          <div className="flex items-center gap-2 mt-3 bg-brand-off-white px-4 py-1.5 rounded-full border border-brand-soft-blue/10">
            <span className="w-1.5 h-1.5 bg-brand-soft-blue rounded-full animate-pulse"></span>
            <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.3em] ml-0.5">Secure Mental Network</span>
          </div>
        </div>
        
        {error && (
          <div className="bg-rose-50 text-rose-600 p-5 rounded-3xl mb-8 text-[10px] font-black flex items-center gap-4 border border-rose-100 animate-in slide-in-from-top-4 shadow-sm italic">
            <Info size={18} strokeWidth={2.5} /> {error}
          </div>
        )}
        {success && (
          <div className="bg-emerald-50 text-emerald-600 p-5 rounded-3xl mb-8 text-[10px] font-black flex items-center gap-4 border border-emerald-100 animate-in slide-in-from-top-4 shadow-sm">
            Pendaftaran Berhasil! Mengalihkan...
          </div>
        )}
        
        <form onSubmit={handleRegister} className="space-y-5">
          <div className="space-y-2">
            <label className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1 flex items-center gap-2 opacity-70 italic">
              <User size={12} strokeWidth={3} className="text-brand-soft-blue" /> Nama Lengkap
            </label>
            <input
              type="text"
              name="full_name"
              className="block w-full px-8 py-4 bg-brand-off-white border border-brand-soft-blue/20 text-brand-blue rounded-[1.5rem] focus:ring-8 focus:ring-brand-soft-blue/10 focus:bg-brand-pure-white transition-all outline-none text-xs placeholder:text-slate-200/50 font-black shadow-inner"
              value={formData.full_name}
              onChange={handleInputChange}
              required
              placeholder=""
            />
          </div>

          <div className="space-y-2">
            <label className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1 flex items-center gap-2 opacity-70 italic">
              <AtSign size={12} strokeWidth={3} className="text-brand-soft-blue" /> Identitas Node (Username)
            </label>
            <input
              type="text"
              name="username"
              className="block w-full px-8 py-4 bg-brand-off-white border border-brand-soft-blue/20 text-brand-blue rounded-[1.5rem] focus:ring-8 focus:ring-brand-soft-blue/10 focus:bg-brand-pure-white transition-all outline-none text-xs placeholder:text-slate-200/50 font-black shadow-inner"
              value={formData.username}
              onChange={handleInputChange}
              required
              placeholder=""
            />
          </div>

          <div className="space-y-2">
            <label className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1 flex items-center gap-2 opacity-70 italic">
              <Mail size={12} strokeWidth={3} className="text-brand-soft-blue" /> Email Secure
            </label>
            <input
              type="email"
              name="email"
              className="block w-full px-8 py-4 bg-brand-off-white border border-brand-soft-blue/20 text-brand-blue rounded-[1.5rem] focus:ring-8 focus:ring-brand-soft-blue/10 focus:bg-brand-pure-white transition-all outline-none text-xs placeholder:text-slate-200/50 font-black shadow-inner"
              value={formData.email}
              onChange={handleInputChange}
              required
              placeholder=""
            />
          </div>

          <div className="space-y-2">
            <label className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1 flex items-center gap-2 opacity-70 italic">
              <Lock size={12} strokeWidth={3} className="text-brand-soft-blue" /> Kunci Keamanan
            </label>
            <input
              type="password"
              name="password"
              className="block w-full px-8 py-4 bg-brand-off-white border border-brand-soft-blue/20 text-brand-blue rounded-[1.5rem] focus:ring-8 focus:ring-brand-soft-blue/10 focus:bg-brand-pure-white transition-all outline-none text-xs placeholder:text-slate-200/50 font-black shadow-inner"
              value={formData.password}
              onChange={handleInputChange}
              required
              placeholder="••••••••"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1 flex items-center gap-2 opacity-70 italic">
              <Lock size={12} strokeWidth={3} className="text-brand-soft-blue" /> Konfirmasi Kunci
            </label>
            <input
              type="password"
              name="confirm_password"
              className="block w-full px-8 py-4 bg-brand-off-white border border-brand-soft-blue/20 text-brand-blue rounded-[1.5rem] focus:ring-8 focus:ring-brand-soft-blue/10 focus:bg-brand-pure-white transition-all outline-none text-xs placeholder:text-slate-200/50 font-black shadow-inner"
              value={formData.confirm_password}
              onChange={handleInputChange}
              required
              placeholder="••••••••"
            />
          </div>

          <div className="flex items-center gap-3 py-2 px-1">
            <input 
              type="checkbox" 
              id="terms"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              className="w-4 h-4 rounded-lg border-brand-soft-blue/30 text-brand-blue focus:ring-brand-soft-blue"
            />
            <label htmlFor="terms" className="text-[10px] text-slate-500 font-black tracking-tight cursor-pointer opacity-80 italic">
              Setuju dengan <span className="text-brand-soft-blue underline underline-offset-2">Syarat & Ketentuan</span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-brand-blue shadow-xl shadow-brand-blue/20 hover:bg-brand-blue text-white py-5 rounded-[1.5rem] font-black transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-[10px] active:scale-[0.97] group"
          >
            Buat Identitas Baru
            <UserPlus size={18} strokeWidth={3} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="my-8 flex items-center gap-6 opacity-30 px-6">
          <div className="h-[1px] bg-slate-500 flex-1"></div>
          <span className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-500 italic whitespace-nowrap">Quick Join</span>
          <div className="h-[1px] bg-slate-500 flex-1"></div>
        </div>

        <div className="flex justify-center mb-8">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => setError('Google Registration Gagal')}
            theme="filled_blue"
            shape="pill"
            width={280}
          />
        </div>
        
        <p className="text-center text-[10px] text-slate-500 font-black tracking-widest uppercase opacity-80 italic">
          Sudah terdaftar? <Link to="/login" className="text-brand-soft-blue hover:text-brand-blue underline underline-offset-8 decoration-brand-soft-blue/30 decoration-2 transition-all">Masuk Akun</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;