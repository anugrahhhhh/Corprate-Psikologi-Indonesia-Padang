import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { Calendar, Clock, User, CheckCircle, Stethoscope, ArrowLeft, ArrowRight, Wallet, ShieldCheck } from 'lucide-react';
import api from '../api/axios';
import { toast } from 'react-hot-toast';

const Booking = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [services, setServices] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [latestScreening, setLatestScreening] = useState(null);
  
  // Selection State
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [selectedSession, setSelectedSession] = useState(null);
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      const [servicesRes, screeningRes] = await Promise.all([
        api.get('/services'),
        api.get('/screening/my-results').catch(() => ({ data: [] }))
      ]);
      setServices(servicesRes.data);
      if (screeningRes.data && screeningRes.data.length > 0) {
        setLatestScreening(screeningRes.data[0]);
      }
    } catch (err) {
      console.error('Failed to fetch data', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchAvailability = async (serviceId, date) => {
    setLoading(true);
    try {
      const { data } = await api.get(`/services/${serviceId}/schedules?date=${date}`);
      setSchedules(data);
    } catch (err) {
      toast.error('Gagal mengambil jadwal');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectService = async (service) => {
    setSelectedService(service);
    await fetchAvailability(service.id, selectedDate);
    setStep(2);
  };

  const handleDateChange = async (e) => {
    const newDate = e.target.value;
    setSelectedDate(newDate);
    if (selectedService) {
      await fetchAvailability(selectedService.id, newDate);
    }
  };

  const handleSelectSession = (avail, session) => {
    setSelectedSchedule(avail);
    setSelectedSession(session);
    setStep(3);
  };

  const handleSubmitBooking = async () => {
    if (!selectedService || !selectedSchedule || !selectedSession) return;
    setLoading(true);
    try {
      const { data } = await api.post('/bookings', {
        service_id: selectedService.id,
        schedule_id: selectedSchedule.id,
        booking_date: selectedDate,
        start_time: selectedSession.start_time,
        end_time: selectedSession.end_time
      });
      setSelectedBooking(data.booking);
      setStep(4);
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Gagal membuat booking');
    } finally {
      setLoading(false);
    }
  };

  const processPayment = async () => {
    if (!selectedBooking) return;
    setLoading(true);
    try {
      const { data } = await api.get(`/bookings/${selectedBooking.id}/payment-token`);
      if (data.success) {
        window.snap.pay(data.token, {
          onSuccess: () => { toast.success('Payment successful!'); navigate('/history'); },
          onPending: () => { toast.info('Waiting for payment...'); navigate('/history'); },
          onError: () => toast.error('Payment failed.'),
          onClose: () => { toast('Complete payment later in history.'); navigate('/history'); }
        });
      } else {
        toast.error(data.msg || 'Failed to get payment token');
      }
    } catch (err) {
      toast.error('Payment system error');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
  };

  const renderBookingWizard = () => {
    switch(step) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-slate-900">Select Clinical Service</h3>
            <div className="grid gap-4">
              {services.map(s => (
                <button key={s.id} onClick={() => handleSelectService(s)} className="p-5 bg-white border border-slate-200 rounded-2xl text-left hover:border-brand-blue hover:shadow-md transition-all group flex items-center justify-between">
                  <div className="flex gap-4 items-center">
                    <div className="p-3 rounded-xl bg-slate-50 text-slate-400 group-hover:bg-brand-blue group-hover:text-white transition-all">
                      <Stethoscope size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{s.name}</p>
                      <p className="text-xs text-slate-600 line-clamp-1 font-medium">{s.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-brand-blue">{formatCurrency(s.price)}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{s.duration_minutes} min</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <button onClick={() => setStep(1)} className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-slate-600 transition-all uppercase tracking-widest">
              <ArrowLeft size={14} /> Back to services
            </button>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 mb-2 block tracking-wider">Appointment Date</label>
                <input type="date" value={selectedDate} onChange={handleDateChange} min={new Date().toISOString().split('T')[0]} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue/20" />
              </div>
              {loading ? (
                <div className="flex justify-center py-12"><div className="w-6 h-6 border-2 border-brand-blue border-t-transparent rounded-full animate-spin"></div></div>
              ) : (
                <div className="space-y-6">
                  {schedules.map(avail => (
                    <div key={avail.id} className="space-y-3">
                      <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider flex items-center gap-2">
                        <User size={12} /> {avail.psychologist?.full_name || 'Clinical Practitioner'}
                      </p>
                      <div className="grid grid-cols-4 gap-2">
                        {avail.generated_sessions.map((session, idx) => (
                          <button 
                            key={idx} 
                            disabled={!session.available} 
                            onClick={() => handleSelectSession(avail, session)} 
                            className={`p-3 rounded-xl text-center text-[11px] font-black transition-all border-2 relative overflow-hidden ${
                              !session.available 
                                ? 'bg-red-50 text-red-300 border-red-100 cursor-not-allowed italic line-through' 
                                : 'bg-white border-slate-100 text-slate-700 hover:border-brand-blue hover:bg-brand-blue hover:text-white hover:scale-105 active:scale-95 shadow-sm'
                            }`}
                          >
                            {session.start_time}
                            {!session.available && <span className="absolute top-0 right-0 p-1 bg-red-500 text-[6px] text-white uppercase font-bold tracking-tighter rounded-bl-md">Booked</span>}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                  {schedules.length === 0 && <div className="text-center py-10 bg-slate-50 rounded-2xl text-slate-400 text-xs font-medium italic border border-dashed border-slate-200 px-6">No clinical sessions available for the selected date.</div>}
                </div>
              )}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-8">
            <h3 className="text-lg font-bold text-slate-900 text-center">Confirm Appointment</h3>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
              <div className="flex justify-between text-sm"><span className="text-slate-500 font-medium">Clinical Service</span><span className="font-bold text-slate-900">{selectedService?.name}</span></div>
              <div className="flex justify-between text-sm"><span className="text-slate-500 font-medium">Psychologist</span><span className="font-bold text-slate-900">{selectedSchedule?.psychologist?.full_name}</span></div>
              <div className="flex justify-between text-sm"><span className="text-slate-500 font-medium">Schedule</span><span className="font-bold text-slate-900">{new Date(selectedDate).toLocaleDateString('id-ID', { dateStyle: 'medium' })}</span></div>
              <div className="flex justify-between text-sm"><span className="text-slate-500 font-medium">Time</span><span className="font-bold text-slate-900">{selectedSession?.start_time} - {selectedSession?.end_time}</span></div>
              <div className="pt-4 border-t border-slate-200 flex justify-between items-center"><span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Initial DP Payment</span><span className="text-xl font-bold text-brand-blue">{formatCurrency(selectedService?.price * 0.5)}</span></div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep(2)} className="flex-1 bg-white text-slate-600 py-3 rounded-xl font-bold border border-slate-200 text-xs uppercase tracking-widest hover:bg-slate-50 transition-all">Change</button>
              <button onClick={handleSubmitBooking} disabled={loading} className="flex-[2] bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-slate-800 disabled:opacity-50 transition-all text-xs uppercase tracking-widest shadow-md">Confirm & Pay</button>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-8 text-center py-4">
            <div className="w-16 h-16 bg-brand-soft-blue/10 text-brand-blue rounded-full flex items-center justify-center mx-auto mb-2"><Wallet size={32} /></div>
            <div className="space-y-2"><h3 className="text-xl font-bold text-slate-900">Complete Payment</h3><p className="text-sm text-slate-500 font-medium">Your slot is reserved. Please pay the DP to confirm.</p></div>
            <div className="bg-slate-50 rounded-2xl p-6 space-y-4"><div className="space-y-1"><p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Order ID</p><p className="text-lg font-bold text-slate-900">{selectedBooking?.midtrans_order_id || 'Generating...'}</p></div><div className="space-y-1"><p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Payable DP Amount</p><p className="text-3xl font-bold text-brand-blue">{formatCurrency(selectedBooking?.dp_amount || 0)}</p></div></div>
            <button onClick={processPayment} disabled={loading} className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 disabled:opacity-50 transition-all text-xs uppercase tracking-widest shadow-lg flex items-center justify-center gap-2">Secure Payment <ArrowRight size={16} /></button>
            <button onClick={() => { navigate('/history'); }} className="text-slate-400 font-bold text-[10px] uppercase tracking-widest hover:text-slate-600 transition-colors">Finish Later</button>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream/30 flex flex-col font-sans antialiased">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-8 space-y-12 max-w-7xl mx-auto w-full">
          <div className="max-w-2xl mx-auto w-full space-y-8">
            <div className="flex items-center gap-5 bg-white/50 p-6 rounded-[2.5rem] border border-brand-blue/10 backdrop-blur-sm shadow-sm">
                <div className="p-4 rounded-2xl bg-brand-blue text-white shadow-lg shadow-brand-blue/20"><Calendar size={28} strokeWidth={2.5} /></div>
                <div>
                  <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">Booking Psikolog</h2>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Schedule a professional clinical session</p>
                </div>
            </div>

             {latestScreening && (
                <div className="bg-brand-soft-cream/50 border border-brand-soft-cream rounded-[2.5rem] p-8 shadow-sm space-y-4">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] italic">Informasi Screening Terbaru</p>
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-black text-slate-900 uppercase italic">Level screening Anda:</h4>
                    <span className={`px-4 py-1.5 rounded-xl text-xs font-black uppercase tracking-widest shadow-sm ${
                      latestScreening.category_result.includes('Tinggi') ? 'bg-brand-red text-white' :
                      latestScreening.category_result.includes('Sedang') ? 'bg-amber-400 text-white' :
                      'bg-brand-green text-white'
                    }`}>
                      {latestScreening.category_result}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 font-bold leading-relaxed">Skor: {latestScreening.total_score}. Informasi ini membantu psikolog memahami konteks Anda lebih baik. <span className="italic opacity-70 italic text-slate-400">*Bukan diagnosis medis.</span></p>
                </div>
              )}

            <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-2xl overflow-hidden">
              <div className="bg-slate-900 p-8 text-white flex items-center justify-between">
                <h2 className="text-sm font-black uppercase tracking-[0.2em] italic">Proses Booking</h2>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${step >= 1 ? 'bg-brand-green' : 'bg-white/20'}`}></div>
                  <div className={`w-2 h-2 rounded-full ${step >= 2 ? 'bg-brand-green' : 'bg-white/20'}`}></div>
                  <div className={`w-2 h-2 rounded-full ${step >= 3 ? 'bg-brand-green' : 'bg-white/20'}`}></div>
                  <div className={`w-2 h-2 rounded-full ${step >= 4 ? 'bg-brand-green' : 'bg-white/20'}`}></div>
                </div>
              </div>
              <div className="p-10">
                {renderBookingWizard()}
              </div>
              {step < 4 && (
                <div className="px-10 pb-10 flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-widest italic">
                  <ShieldCheck size={16} className="text-brand-green" />
                  <span>Clinical standards secured</span>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Booking;
