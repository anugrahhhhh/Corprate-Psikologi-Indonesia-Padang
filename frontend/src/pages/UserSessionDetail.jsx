import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User, FileText, AlertCircle, Loader2, Activity, Quote } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';
import { toast } from 'react-hot-toast';

const UserSessionDetail = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSessionDetail();
  }, [bookingId]);

  const fetchSessionDetail = async () => {
    setLoading(true);
    try {
      const [bookingRes, noteRes] = await Promise.all([
        api.get('/bookings/my').catch(() => ({ data: [] })),
        api.get(`/user/session/${bookingId}/summary`).catch(() => ({ data: null }))
      ]);

      const bookings = bookingRes.data || [];
      const currentBooking = bookings.find(b => b.id === bookingId);

      if (!currentBooking) {
        toast.error('Sesi tidak ditemukan');
        navigate('/dashboard');
        return;
      }

      setBooking(currentBooking);
      if (noteRes.data) {
        setNote(noteRes.data);
      }
    } catch (err) {
      console.error('Gagal mengambil detail sesi', err);
      toast.error('Gagal memuat detail sesi');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-off-white flex items-center justify-center font-sans">
        <div className="text-center space-y-6">
          <Loader2 size={64} className="animate-spin text-brand-blue mx-auto" />
          <p className="text-slate-500 font-black uppercase tracking-widest text-xs italic">Memuat detail sesi...</p>
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen bg-brand-off-white flex items-center justify-center font-sans">
        <div className="text-center space-y-6">
          <AlertCircle size={64} className="text-rose-500 mx-auto" />
          <p className="text-brand-blue font-black uppercase tracking-tight text-lg italic">Sesi tidak ditemukan</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-off-white flex flex-col font-sans antialiased selection:bg-brand-soft-blue selection:text-brand-blue">
      <Navbar />
      <div className="flex flex-1 relative z-10">
        <Sidebar />
        <main className="flex-1 p-6 md:p-10 space-y-10 max-w-4xl mx-auto w-full">
          {/* Header */}
          <section className="flex items-center gap-6">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-4 bg-brand-pure-white hover:bg-brand-soft-blue/20 rounded-2xl shadow-sm border border-slate-200/10 transition-all group"
            >
              <ArrowLeft size={24} className="text-brand-blue group-hover:-translate-x-1 transition-transform" />
            </button>
            <div className="space-y-1">
              <h1 className="text-4xl font-black text-brand-blue uppercase tracking-tighter italic">Detail Sesi</h1>
              <p className="text-slate-500 font-black text-[10px] uppercase tracking-[0.3em]">Session Overview & Clinical Summary</p>
            </div>
          </section>

          {/* Session Info Card */}
          <div className="bg-brand-pure-white rounded-[3rem] border border-slate-200/10 shadow-2xl p-10 space-y-10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-soft-blue/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
            <div className="relative space-y-8">
              <h2 className="text-xl font-black text-brand-blue uppercase tracking-tight flex items-center gap-4 italic">
                <span className="p-2 bg-brand-soft-blue/20 text-brand-blue rounded-xl"><Activity size={20} strokeWidth={2.5} /></span>
                Informasi Sesi
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <div>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <span className="w-4 h-0.5 bg-slate-500/30"></span>
                      Layanan
                    </p>
                    <p className="text-xl font-black text-brand-blue italic">{booking.service?.name}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <span className="w-4 h-0.5 bg-slate-500/30"></span>
                      Psikolog Profesional
                    </p>
                    <p className="text-base font-black text-brand-blue italic uppercase tracking-tight">{booking.psychologist?.full_name || 'Menunggu Psikolog'}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center gap-5 p-4 bg-brand-off-white rounded-2xl border border-slate-200/5">
                    <div className="p-3 bg-brand-pure-white text-brand-blue rounded-xl shadow-sm"><Calendar size={18} strokeWidth={2.5} /></div>
                    <div>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Tanggal Sesi</p>
                      <p className="text-sm font-black text-brand-blue">
                        {new Date(booking.booking_date).toLocaleDateString('id-ID', {
                          weekday: 'long',
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-5 p-4 bg-brand-off-white rounded-2xl border border-slate-200/5">
                    <div className="p-3 bg-brand-pure-white text-brand-blue rounded-xl shadow-sm"><Clock size={18} strokeWidth={2.5} /></div>
                    <div>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Waktu Konsultasi</p>
                      <p className="text-sm font-black text-brand-blue">
                        {booking.start_time} - {booking.end_time} WIB
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-slate-200/10">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Status Konsultasi</span>
                  <span className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl ${
                    booking.status === 'finished' ? 'bg-emerald-500 text-brand-pure-white shadow-emerald-500/20' :
                    booking.status === 'confirmed' || booking.status === 'paid' ? 'bg-brand-blue text-brand-pure-white shadow-brand-blue/20' :
                    booking.status === 'pending_payment' ? 'bg-amber-500 text-brand-pure-white shadow-amber-500/20' :
                    booking.status === 'expired' ? 'bg-slate-500 text-brand-pure-white shadow-slate-500/20' :
                    'bg-rose-500 text-brand-pure-white shadow-rose-500/20'
                  }`}>
                    {booking.status === 'paid' || booking.status === 'confirmed' ? 'Terkonfirmasi' : booking.status === 'pending_payment' ? 'Menunggu Pembayaran' : booking.status === 'expired' ? 'Expired' : booking.status === 'cancelled' ? 'Dibatalkan' : booking.status}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Session Summary (Public Notes) */}
          {note && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
              <h2 className="text-xl font-black text-brand-blue uppercase tracking-tight flex items-center gap-4 italic px-2">
                <span className="p-2 bg-brand-soft-blue/20 text-brand-soft-blue rounded-xl"><FileText size={20} strokeWidth={2.5} /></span>
                Catatan Hasil Konsultasi
              </h2>

              <div className="grid grid-cols-1 gap-8">
                {note.session_summary && (
                  <div className="bg-brand-pure-white border-l-8 border-brand-blue rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-5 text-brand-blue"><Quote size={64} /></div>
                    <div className="relative space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-brand-soft-blue/20 text-brand-blue rounded-2xl italic font-black text-[10px] uppercase tracking-widest">Clinical Summary</div>
                        <h3 className="font-black text-brand-blue uppercase tracking-tighter italic">Ringkasan dari Psikolog</h3>
                      </div>
                      <p className="text-base font-bold text-slate-500 leading-relaxed whitespace-pre-wrap italic">
                        "{note.session_summary}"
                      </p>
                    </div>
                  </div>
                )}

                {note.follow_up_plan && (
                  <div className="bg-brand-blue rounded-[2.5rem] p-10 shadow-2xl shadow-brand-blue/20 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-soft-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    <div className="relative space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-brand-pure-white/10 text-brand-pure-white rounded-2xl italic font-black text-[10px] uppercase tracking-widest">Next Steps</div>
                        <h3 className="font-black text-brand-pure-white uppercase tracking-tighter italic">Rencana Tindak Lanjut</h3>
                      </div>
                      <p className="text-base font-bold text-slate-200 leading-relaxed whitespace-pre-wrap italic opacity-90">
                        {note.follow_up_plan}
                      </p>
                    </div>
                  </div>
                )}

                {!note.session_summary && !note.follow_up_plan && (
                  <div className="bg-brand-off-white rounded-[2.5rem] p-16 text-center space-y-6 border-2 border-dashed border-slate-200/20">
                    <div className="w-20 h-20 bg-brand-pure-white rounded-full flex items-center justify-center mx-auto shadow-inner text-slate-200">
                      <FileText size={40} />
                    </div>
                    <p className="text-slate-500 font-black uppercase tracking-widest text-xs italic">Belum ada catatan yang dibagikan untuk sesi ini</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {!note && (
            <div className="bg-brand-pure-white rounded-[3rem] p-20 text-center space-y-8 border border-slate-200/10 shadow-xl">
              <div className="w-24 h-24 bg-brand-off-white rounded-full flex items-center justify-center mx-auto shadow-inner text-brand-blue">
                <AlertCircle size={48} strokeWidth={2.5} className="animate-pulse" />
              </div>
              <div className="space-y-2">
                <p className="text-xl font-black text-brand-blue uppercase tracking-tight italic">Catatan Belum Tersedia</p>
                <p className="text-slate-500 font-black text-[10px] uppercase tracking-[0.3em]">Ringkasan sesi akan ditampilkan setelah proses dokumentasi selesai</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default UserSessionDetail;
