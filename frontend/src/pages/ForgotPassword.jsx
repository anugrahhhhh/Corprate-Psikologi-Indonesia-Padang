import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');
    
    try {
      const { data } = await api.post('/auth/forgot-password', { email });
      setMessage(data.msg);
    } catch (err) {
      setError(err.response?.data?.msg || 'Gagal mengirim permintaan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative background orbs */}
      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-blue-200/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-100/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-md w-full relative z-10">
        <div className="bg-white/80 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl shadow-blue-200/50 p-12 border border-white">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-black text-slate-800 tracking-tight leading-tight">
              Lupa Password
            </h1>
            <p className="text-slate-500 mt-3 font-medium opacity-80 leading-relaxed">Masukkan email terdaftar Anda untuk pemulihan akun</p>
          </div>
          
          {error && <div className="bg-red-50/50 text-red-600 p-4 rounded-2xl mb-6 text-sm font-bold border border-red-100 text-center">{error}</div>}
          {message && <div className="bg-emerald-50/50 text-emerald-600 p-4 rounded-2xl mb-6 text-sm font-bold border border-emerald-100 text-center">{message}</div>}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Email Anda</label>
              <input
                type="email"
                className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none font-bold text-slate-800"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="nama@email.com"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-700 text-white py-5 rounded-full font-black uppercase tracking-widest hover:bg-blue-800 transition-all duration-300 shadow-xl shadow-blue-200 hover:shadow-blue-300 disabled:bg-slate-300 disabled:shadow-none mt-4"
            >
              {loading ? 'Mengirim...' : 'Kirim Link Reset'}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-10 font-medium">
            Ingat password? <Link to="/login" className="text-blue-600 hover:text-blue-700 font-black uppercase tracking-widest text-xs transition-colors">Masuk</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
