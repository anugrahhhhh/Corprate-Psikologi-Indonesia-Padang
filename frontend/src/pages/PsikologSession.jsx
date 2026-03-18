import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FileText, User, Clock, CheckCircle, ArrowLeft, History, ShieldAlert, Quote } from 'lucide-react';
import api from '../api/axios';
import { toast } from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import useAuthStore from '../store/useAuthStore';

const PsikologSession = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { theme } = useAuthStore();
  const [booking, setBooking] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [publicNote, setPublicNote] = useState('');
  const [privateNote, setPrivateNote] = useState('');
  const [followUp, setFollowUp] = useState('');

  useEffect(() => {
    fetchBookingDetail();
  }, [id]);

  const fetchBookingDetail = async () => {
    try {
      const [bookingsRes, noteRes] = await Promise.all([
        api.get('/psikolog/bookings').catch(() => ({ data: [] })),
        api.get(`/psikolog/session/${id}/note`).catch(() => ({ data: null }))
      ]);
      
      const bookings = bookingsRes.data || [];
      const currentBooking = bookings.find(b => b.id === id);
      
      if (currentBooking) {
        if (noteRes.data && !noteRes.data.msg) {
          currentBooking.clinical_note = noteRes.data;
          setPublicNote(noteRes.data.session_summary || '');
          setPrivateNote(noteRes.data.internal_note || '');
          setFollowUp(noteRes.data.follow_up_plan || '');
        }
        
        setBooking(currentBooking);
        const userHistory = bookings.filter(b => b.user?.id === currentBooking.user?.id && b.id !== id);
        setHistory(userHistory);
      }
    } catch (err) {
      console.error('Gagal mengambil detail sesi', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveNotes = async (complete = false) => {
    try {
      const endpoint = `/psikolog/session/${id}/note`;
      const isUpdate = booking?.clinical_note;
      const method = isUpdate ? 'put' : 'post';
      
      const response = await api[method](endpoint, {
        session_summary: publicNote,
        internal_note: privateNote,
        follow_up_plan: followUp,
        status: complete ? 'completed' : 'ongoing'
      });
      
      if (response.data?.note) {
        setBooking(prev => ({ ...prev, clinical_note: response.data.note }));
      }
      
      toast.success(complete ? 'Sesi diselesaikan & catatan disimpan' : 'Catatan berhasil disimpan');
      
      if (complete) {
        setTimeout(() => navigate('/psikolog/schedule'), 1500);
      }
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Gagal menyimpan catatan');
    }
  };

  if (loading) return null;

  return (
    <div className="min-h-screen bg-brand-off-white flex flex-col font-sans antialiased relative overflow-hidden">
      <Navbar />
      <div className="flex flex-1 relative z-10">
        <Sidebar />
        <main className="flex-1 p-6 md:p-10 space-y-8 max-w-7xl mx-auto flex flex-col w-full">
          {/* Professional Header */}
          <header className="bg-brand-blue rounded-[2.5rem] p-10 text-white flex flex-col md:flex-row md:items-center justify-between shadow-2xl relative overflow-hidden gap-8">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-soft-blue/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
            
            <div className="flex items-center gap-6 relative z-10">
              <button onClick={() => navigate('/psikolog/schedule')} className="p-4 bg-white/10 rounded-2xl hover:bg-white/20 transition-all group">
                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" strokeWidth={3} />
              </button>
              <div className="space-y-1">
                <h1 className="text-3xl font-black uppercase tracking-tighter italic">Clinical <span className="text-brand-soft-blue">Documentation</span></h1>
                <div className="flex items-center gap-4 text-slate-200 font-bold italic opacity-80 text-xs uppercase tracking-widest">
                  <User size={14} className="text-brand-soft-blue" /> {booking?.user?.full_name} • <Clock size={14} className="text-brand-soft-blue" /> {new Date(booking?.created_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB
                </div>
              </div>
            </div>

            <div className="flex gap-4 relative z-10">
              <button 
                onClick={() => handleSaveNotes(false)}
                className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-2xl font-black transition-all uppercase tracking-widest text-[10px] flex items-center gap-2 border border-white/10"
              >
                <FileText size={16} /> Simpan Draft
              </button>
              <button 
                onClick={() => {
                  if (window.confirm('Selesaikan sesi ini? Status booking akan berubah menjadi FINISHED.')) handleSaveNotes(true);
                }}
                className="bg-brand-soft-blue text-brand-blue px-10 py-4 rounded-2xl font-black transition-all shadow-xl shadow-brand-soft-blue/20 uppercase tracking-widest text-[10px] active:scale-95 flex items-center gap-2"
              >
                <CheckCircle size={16} strokeWidth={3} /> Selesaikan Sesi
              </button>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1 items-start">
            {/* Main Documentation Area (Left) */}
            <div className="lg:col-span-8 space-y-8">
              <div className="bg-brand-pure-white rounded-[3rem] border border-slate-100 shadow-sm p-10 space-y-10">
                <div className="flex items-center gap-4 border-b border-slate-50 pb-6">
                  <div className="p-3 bg-brand-soft-blue/10 text-brand-blue rounded-xl">
                    <FileText size={24} strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="font-black text-brand-blue uppercase tracking-tighter text-lg italic">Catatan Hasil Sesi</h3>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Lengkapi dokumentasi klinis pasien</p>
                  </div>
                </div>
                
                <div className="space-y-10">
                  {/* Public Note */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between ml-1">
                      <label className="text-[10px] font-black text-brand-blue uppercase tracking-[0.2em] flex items-center gap-2">
                        <Quote size={12} /> Ringkasan Sesi (Public)
                      </label>
                      <span className="text-[9px] font-bold text-slate-400 italic">Dapat dilihat oleh pasien</span>
                    </div>
                    <textarea 
                      placeholder="Apa hasil dari sesi ini yang perlu diketahui pasien?"
                      className="w-full h-40 bg-brand-off-white border border-slate-100 rounded-3xl p-6 focus:ring-4 focus:ring-brand-soft-blue/10 outline-none font-bold text-sm transition-all resize-none leading-relaxed text-brand-blue placeholder:opacity-50"
                      value={publicNote}
                      onChange={(e) => setPublicNote(e.target.value)}
                    ></textarea>
                  </div>

                  {/* Follow Up */}
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                      <Clock size={12} /> Rencana Tindak Lanjut
                    </label>
                    <textarea 
                      placeholder="Apa rencana selanjutnya untuk pasien ini?"
                      className="w-full h-32 bg-brand-off-white border border-slate-100 rounded-3xl p-6 focus:ring-4 focus:ring-brand-soft-blue/10 outline-none font-bold text-sm transition-all resize-none leading-relaxed text-brand-blue placeholder:opacity-50"
                      value={followUp}
                      onChange={(e) => setFollowUp(e.target.value)}
                    ></textarea>
                  </div>

                  {/* Private Note */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between ml-1">
                      <label className="text-[10px] font-black text-rose-500 uppercase tracking-[0.2em] flex items-center gap-2">
                        <ShieldAlert size={12} /> Catatan Diagnosa (Private)
                      </label>
                      <span className="text-[9px] font-black text-rose-400 uppercase tracking-widest flex items-center gap-1 italic">
                        <ShieldAlert size={10} /> Konfidensial
                      </span>
                    </div>
                    <textarea 
                      placeholder="Catatan teknis, diagnosa, dan observasi klinis mendalam (Hanya Anda yang dapat melihat ini)..."
                      className="w-full h-56 bg-rose-50/20 border border-rose-100 rounded-3xl p-6 focus:ring-4 focus:ring-rose-50 outline-none font-bold text-sm transition-all resize-none leading-relaxed text-rose-900 placeholder:text-rose-300"
                      value={privateNote}
                      onChange={(e) => setPrivateNote(e.target.value)}
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>

            {/* Reference Area (Right) */}
            <div className="lg:col-span-4 space-y-8 sticky top-28">
              {/* User Profile Summary */}
              <div className="bg-brand-pure-white rounded-[2.5rem] border border-slate-100 shadow-sm p-8 space-y-6">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] italic text-center">Identitas Pasien</p>
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-20 h-20 bg-brand-off-white rounded-[2rem] flex items-center justify-center text-brand-blue shadow-inner border border-slate-50">
                    <User size={36} strokeWidth={2.5} />
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-brand-blue uppercase tracking-tight italic">{booking?.user?.full_name}</h4>
                    <p className="text-[10px] font-bold text-slate-500 uppercase opacity-60">{booking?.user?.email}</p>
                  </div>
                </div>
                
                <div className="pt-6 border-t border-slate-50">
                  <div className="flex justify-between items-center px-2">
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Sesi Sebelumnya</span>
                    <span className="text-[9px] font-black text-brand-soft-blue uppercase tracking-widest">{history.length} Data</span>
                  </div>
                </div>
              </div>

              {/* Quick History List */}
              <div className="bg-brand-pure-white rounded-[2.5rem] border border-slate-100 shadow-sm p-8 space-y-6">
                <div className="flex items-center gap-3 border-b border-slate-50 pb-4">
                  <History size={18} className="text-brand-soft-blue" />
                  <h3 className="font-black text-brand-blue uppercase tracking-tighter text-sm italic">Riwayat Sesi</h3>
                </div>
                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                  {history.length === 0 ? (
                    <div className="py-8 text-center opacity-50 space-y-2">
                      <History size={24} className="mx-auto text-slate-300" />
                      <p className="text-[10px] font-bold text-slate-500 italic uppercase">Pasien Baru</p>
                    </div>
                  ) : (
                    history.map((h) => (
                      <div key={h.id} className="p-4 bg-brand-off-white rounded-2xl border border-slate-50 group hover:border-brand-soft-blue/30 transition-all">
                        <p className="text-[10px] font-black text-brand-blue italic mb-1 uppercase tracking-tight">
                          {new Date(h.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </p>
                        <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest opacity-70">{h.service?.name}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Security Badge */}
              <div className="p-6 bg-brand-blue/5 rounded-3xl border border-brand-soft-blue/10 flex items-center gap-4">
                <div className="p-2 bg-brand-pure-white rounded-xl text-brand-soft-blue shadow-sm">
                  <ShieldAlert size={16} />
                </div>
                <p className="text-[9px] font-black text-brand-blue uppercase tracking-widest leading-relaxed opacity-60">
                  Data klinis terenkripsi penuh. Sesuai standar privasi medis.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default PsikologSession;
