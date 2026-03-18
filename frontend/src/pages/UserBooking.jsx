import React, { useState, useEffect } from 'react';
import {
  Calendar, Clock, DollarSign, CheckCircle, AlertCircle,
  ChevronRight, Upload, Eye, X, Loader2, MapPin, User
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';
import useAuthStore from '../store/useAuthStore';

const UserBooking = () => {
  const { theme } = useAuthStore();
  const [step, setStep] = useState(1);
  const [services, setServices] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [myBookings, setMyBookings] = useState([]);
  
  const [selectedService, setSelectedService] = useState(null);
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [selectedBooking, setSelectedBooking] = useState(null);
  
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [viewBookingId, setViewBookingId] = useState(null);

  useEffect(() => {
    fetchServices();
    fetchMyBookings();
  }, []);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/services');
      setServices(data);
    } catch (err) {
      setMessage('Gagal memuat layanan');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchSchedules = async (serviceId) => {
    try {
      setLoading(true);
      const { data } = await api.get(`/services/${serviceId}/schedules`);
      
      // Flatten all generated sessions from all availabilities for the UI
      const allSessions = data.flatMap(avail => 
        avail.generated_sessions.map(session => ({
          ...session,
          schedule_id: avail.id,
          specific_date: avail.specific_date,
          day_of_week: avail.day_of_week,
          psychologist: avail.psychologist
        }))
      );
      
      setSchedules(allSessions);
    } catch (err) {
      setMessage('Gagal memuat jadwal');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchMyBookings = async () => {
    try {
      const { data } = await api.get('/bookings/my');
      setMyBookings(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSelectService = (service) => {
    setSelectedService(service);
    setSelectedSchedule(null);
    setPaymentAmount((service.price * 0.5).toFixed(0));
    fetchSchedules(service.id);
    setStep(2);
  };

  const handleSelectSchedule = (schedule) => {
    setSelectedSchedule(schedule);
    setStep(3);
  };

  const handleCreateBooking = async () => {
    if (!selectedService || !selectedSchedule) {
      setMessage('Pilih layanan dan jadwal terlebih dahulu');
      return;
    }

    try {
      setLoading(true);
      const { data } = await api.post('/bookings', {
        service_id: selectedService.id,
        schedule_id: selectedSchedule.schedule_id,
        booking_date: selectedSchedule.specific_date,
        start_time: selectedSchedule.start_time,
        end_time: selectedSchedule.end_time
      });
      
      setSelectedBooking(data.booking);
      setMessage('');
      setStep(4);
      fetchMyBookings();
    } catch (err) {
      setMessage(err.response?.data?.msg || 'Gagal membuat booking');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUploadPayment = async () => {
    if (!selectedBooking || !paymentFile || !paymentAmount) {
      setMessage('Lengkapi semua field pembayaran');
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append('file', paymentFile);
      formData.append('amount', paymentAmount);
      formData.append('payment_type', paymentType);

      const { data } = await api.post(
        `/payments/${selectedBooking.id}/upload`,
        formData,
        { headers: { 'Content-Type': 'multipart/form-data' } }
      );

      setMessage('Bukti pembayaran berhasil diupload. Menunggu verifikasi admin...');
      setPaymentFile(null);
      setPaymentAmount('');
      setPaymentType('dp');
      
      setTimeout(() => {
        setStep(5);
        fetchMyBookings();
      }, 2000);
    } catch (err) {
      setMessage(err.response?.data?.msg || 'Gagal upload pembayaran');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId, reason = '') => {
    if (!window.confirm('Yakin ingin membatalkan booking?')) return;

    try {
      setLoading(true);
      await api.post(`/bookings/${bookingId}/cancel`, { reason });
      setMessage('Booking dibatalkan');
      fetchMyBookings();
    } catch (err) {
      setMessage(err.response?.data?.msg || 'Gagal membatalkan booking');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getStatusColor = (status) => {
    const colors = {
      'pending_payment': 'bg-brand-soft-orange text-brand-orange border-brand-orange/20',
      'paid': 'bg-brand-soft-green text-brand-green border-brand-green/20',
      'confirmed': 'bg-brand-soft-blue text-brand-blue border-brand-blue/20',
      'finished': 'bg-slate-100 text-slate-600 border-slate-200',
      'cancelled': 'bg-red-50 text-red-500 border-red-100',
      'expired': 'bg-slate-50 text-slate-400 border-slate-100'
    };
    return colors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getStatusLabel = (status) => {
    const labels = {
      'pending_payment': 'Menunggu Pembayaran',
      'paid': 'Pembayaran Berhasil',
      'confirmed': 'Jadwal Terkonfirmasi',
      'finished': 'Sesi Selesai',
      'cancelled': 'Dibatalkan',
      'expired': 'Kedaluwarsa'
    };
    return labels[status] || status;
  };

  return (
    <div className={`min-h-screen ${theme === 'blue' ? 'bg-blue-50' : 'bg-slate-50'} flex flex-col font-sans antialiased`}>
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-8 max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Step Indicator */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-6">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <React.Fragment key={s}>
                      <button
                        onClick={() => s < step && setStep(s)}
                        className={`w-10 h-10 rounded-full font-bold flex items-center justify-center transition-all ${
                          step === s
                            ? `${theme === 'blue' ? 'bg-blue-600 text-white' : 'bg-slate-600 text-white'}`
                            : step > s
                            ? `${theme === 'blue' ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-600'}`
                            : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        {step > s ? <CheckCircle size={20} /> : s}
                      </button>
                      {s < 5 && (
                        <div className={`flex-1 h-1 mx-2 ${step > s ? (theme === 'blue' ? 'bg-blue-600' : 'bg-slate-600') : 'bg-gray-200'}`} />
                      )}
                    </React.Fragment>
                  ))}
                </div>
                <div className="flex justify-between text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  <span>Layanan</span>
                  <span>Jadwal</span>
                  <span>Konfirmasi</span>
                  <span>Pembayaran</span>
                  <span>Selesai</span>
                </div>
              </div>

              {message && (
                <div className={`p-4 rounded-lg border flex items-start gap-3 ${
                  message.includes('berhasil')
                    ? 'bg-green-50 border-green-200 text-green-800'
                    : 'bg-red-50 border-red-200 text-red-800'
                }`}>
                  {message.includes('berhasil') ? (
                    <CheckCircle size={20} className="flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle size={20} className="flex-shrink-0 mt-0.5" />
                  )}
                  <p className="text-sm">{message}</p>
                </div>
              )}

              {/* Step 1: Pilih Layanan */}
              {step === 1 && (
                <div className="space-y-4">
                  <h2 className={`text-2xl font-bold ${theme === 'blue' ? 'text-blue-900' : 'text-slate-900'}`}>
                    Pilih Layanan Konsultasi
                  </h2>
                  
                  {loading ? (
                    <div className="flex justify-center py-12">
                      <Loader2 className="animate-spin text-blue-500" size={40} />
                    </div>
                  ) : (
                    <div className="grid gap-4">
                      {services.map((service) => (
                        <button
                          key={service.id}
                          onClick={() => handleSelectService(service)}
                          className={`p-6 rounded-lg border-2 transition-all text-left hover:shadow-lg ${
                            theme === 'blue'
                              ? 'border-blue-200 hover:border-blue-400 hover:bg-blue-50'
                              : 'border-slate-200 hover:border-slate-400 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h3 className="text-lg font-bold text-gray-900">{service.name}</h3>
                              <p className="text-sm text-gray-600 mt-1">{service.description}</p>
                              <div className="flex gap-6 mt-4 text-sm">
                                <div className="flex items-center gap-2 text-gray-700">
                                  <Clock size={16} />
                                  <span>{service.duration_minutes} menit</span>
                                </div>
                                <div className="flex items-center gap-2 font-bold text-green-600">
                                  <DollarSign size={16} />
                                  <span>{formatCurrency(service.price)}</span>
                                </div>
                              </div>
                            </div>
                            <ChevronRight size={24} className="text-gray-400 flex-shrink-0 mt-1" />
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Step 2: Pilih Jadwal */}
              {step === 2 && selectedService && (
                <div className="space-y-4">
                  <button
                    onClick={() => setStep(1)}
                    className="text-sm text-blue-600 font-semibold hover:underline flex items-center gap-1 mb-2"
                  >
                    ← Kembali
                  </button>
                  <h2 className={`text-2xl font-bold ${theme === 'blue' ? 'text-blue-900' : 'text-slate-900'}`}>
                    Pilih Jadwal - {selectedService.name}
                  </h2>
                  
                  {loading ? (
                    <div className="flex justify-center py-12">
                      <Loader2 className="animate-spin text-blue-500" size={40} />
                    </div>
                  ) : (
                    <div className="grid gap-4">
                      {schedules.length === 0 ? (
                        <p className="text-center text-gray-600 py-8">Tidak ada jadwal tersedia</p>
                      ) : (
                        schedules.map((session, index) => (
                          <button
                            key={index}
                            onClick={() => session.available && handleSelectSchedule(session)}
                            disabled={!session.available}
                            className={`p-6 rounded-lg border-2 transition-all text-left ${
                              !session.available 
                                ? 'bg-gray-50 border-gray-100 opacity-60 cursor-not-allowed' 
                                : 'border-slate-200 hover:border-brand-blue hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="flex items-center gap-3 mb-2">
                                  <Calendar size={18} className={session.available ? "text-blue-600" : "text-gray-400"} />
                                  <span className={`font-bold ${session.available ? 'text-gray-900' : 'text-gray-500'}`}>
                                    {new Date(session.specific_date).toLocaleDateString('id-ID', {
                                      weekday: 'long',
                                      day: '2-digit',
                                      month: 'long',
                                      year: 'numeric'
                                    })}
                                  </span>
                                </div>
                                <div className="flex items-center gap-3 mb-2">
                                  <Clock size={18} className={session.available ? "text-blue-600" : "text-gray-400"} />
                                  <span className={`font-semibold ${session.available ? 'text-gray-700' : 'text-gray-500'}`}>
                                    {session.start_time} - {session.end_time}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 mt-2">
                                  <User size={16} className="text-gray-400" />
                                  <span className="text-xs text-gray-600">Psikolog: {session.psychologist?.full_name}</span>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className={`font-bold text-xs uppercase tracking-widest ${
                                  session.available ? 'text-brand-blue' : 'text-red-400'
                                }`}>
                                  {session.available ? 'Tersedia' : 'Terisi'}
                                </p>
                              </div>
                            </div>
                          </button>
                        ))
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Step 3: Konfirmasi */}
              {step === 3 && selectedService && selectedSchedule && (
                <div className="space-y-6">
                  <button
                    onClick={() => setStep(2)}
                    className="text-sm text-blue-600 font-semibold hover:underline flex items-center gap-1"
                  >
                    ← Kembali
                  </button>
                  <h2 className={`text-2xl font-bold ${theme === 'blue' ? 'text-blue-900' : 'text-slate-900'}`}>
                    Konfirmasi Pemesanan
                  </h2>

                  <div className="bg-white rounded-lg p-6 border border-gray-200 space-y-4">
                    <div className="border-b pb-4">
                      <h3 className="font-bold text-gray-900 mb-4">Detail Layanan</h3>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Nama Layanan</span>
                          <span className="font-semibold text-gray-900">{selectedService.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Durasi</span>
                          <span className="font-semibold text-gray-900">{selectedService.duration_minutes} menit</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Tanggal</span>
                          <span className="font-semibold text-gray-900">
                            {new Date(selectedSchedule.specific_date).toLocaleDateString('id-ID')}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Jam</span>
                          <span className="font-semibold text-gray-900">
                            {selectedSchedule.start_time} - {selectedSchedule.end_time}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="border-b pb-4">
                      <h3 className="font-bold text-gray-900 mb-4">Rincian Pembayaran</h3>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Harga Total</span>
                          <span className="font-semibold text-gray-900">{formatCurrency(selectedService.price)}</span>
                        </div>
                        <div className="flex justify-between text-blue-600 font-semibold">
                          <span>DP 50%</span>
                          <span>{formatCurrency(selectedService.price * 0.5)}</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                          <span>Sisa Pembayaran 50%</span>
                          <span>{formatCurrency(selectedService.price * 0.5)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg text-sm text-blue-900 border border-blue-200">
                      <p className="font-semibold mb-2">Instruksi Pembayaran:</p>
                      <ul className="list-disc list-inside space-y-1 text-xs">
                        <li>Bayar DP 50% untuk mengamankan jadwal Anda</li>
                        <li>Anda memiliki 3 hari untuk membayar DP</li>
                        <li>Setelah DP dikonfirmasi, lunaskan sisa pembayaran sebelum hari konsultasi</li>
                        <li>Upload bukti transfer untuk verifikasi</li>
                      </ul>
                    </div>

                    <button
                      onClick={handleCreateBooking}
                      disabled={loading}
                      className={`w-full py-3 rounded-lg font-bold text-white transition-all ${
                        theme === 'blue'
                          ? 'bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400'
                          : 'bg-slate-600 hover:bg-slate-700 disabled:bg-slate-400'
                      }`}
                    >
                      {loading ? 'Memproses...' : 'Lanjutkan ke Pembayaran'}
                    </button>
                  </div>
                </div>
              )}

              {/* Step 4: Upload Pembayaran */}
              {step === 4 && selectedBooking && (
                <div className="space-y-6">
                  <h2 className={`text-2xl font-bold ${theme === 'blue' ? 'text-blue-900' : 'text-slate-900'}`}>
                    Upload Bukti Pembayaran
                  </h2>

                  <div className="bg-white rounded-lg p-6 border border-gray-200 space-y-6">
                    <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 text-yellow-900 text-sm">
                      <p className="font-semibold mb-2">📋 Status Booking</p>
                      <p>Booking Anda telah dibuat. Silakan upload bukti pembayaran DP untuk mengkonfirmasi reservasi.</p>
                    </div>

                    <div className="border-b pb-4">
                      <h3 className="font-bold text-gray-900 mb-4">Rincian Booking</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">ID Booking</span>
                          <span className="font-mono text-gray-900">{selectedBooking.id}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Total Pembayaran</span>
                          <span className="font-bold text-gray-900">{formatCurrency(selectedBooking.total_price)}</span>
                        </div>
                        <div className="flex justify-between text-blue-600">
                          <span className="font-semibold">DP (50%)</span>
                          <span className="font-bold">{formatCurrency(selectedBooking.dp_amount)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-bold text-gray-900">Upload Bukti Pembayaran</h3>

                      <div className="grid grid-cols-2 gap-4">
                        <button
                          onClick={() => setPaymentType('dp')}
                          className={`p-4 rounded-lg border-2 transition-all font-semibold ${
                            paymentType === 'dp'
                              ? 'border-blue-600 bg-blue-50 text-blue-600'
                              : 'border-gray-200 text-gray-600 hover:border-gray-300'
                          }`}
                        >
                          DP 50%
                        </button>
                        <button
                          onClick={() => setPaymentType('final')}
                          disabled={!selectedBooking.payments?.some(p => p.payment_type === 'dp' && p.status === 'verified')}
                          className={`p-4 rounded-lg border-2 transition-all font-semibold ${
                            paymentType === 'final'
                              ? 'border-blue-600 bg-blue-50 text-blue-600'
                              : 'border-gray-200 text-gray-600 hover:border-gray-300 disabled:opacity-50'
                          }`}
                        >
                          Pelunasan
                        </button>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Nominal Pembayaran (Rp)
                        </label>
                        <input
                          type="number"
                          value={paymentAmount}
                          onChange={(e) => setPaymentAmount(e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                          placeholder="Masukkan nominal"
                        />
                        {paymentType === 'dp' && (
                          <p className="text-xs text-gray-600 mt-1">
                            Minimal: {formatCurrency(selectedBooking.dp_amount)}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Upload Bukti Transfer
                        </label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors cursor-pointer"
                          onClick={() => document.getElementById('file-input').click()}
                        >
                          {paymentFile ? (
                            <div className="flex items-center justify-center gap-2 text-green-600">
                              <CheckCircle size={20} />
                              <span>{paymentFile.name}</span>
                            </div>
                          ) : (
                            <div className="space-y-2 text-gray-600">
                              <Upload size={32} className="mx-auto opacity-50" />
                              <p className="font-semibold">Klik atau drag file di sini</p>
                              <p className="text-xs">(JPG, PNG, PDF - Max 5MB)</p>
                            </div>
                          )}
                          <input
                            id="file-input"
                            type="file"
                            accept="image/*,.pdf"
                            onChange={(e) => setPaymentFile(e.target.files[0])}
                            className="hidden"
                          />
                        </div>
                      </div>

                      <button
                        onClick={handleUploadPayment}
                        disabled={loading || !paymentFile || !paymentAmount}
                        className={`w-full py-3 rounded-lg font-bold text-white transition-all ${
                          theme === 'blue'
                            ? 'bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400'
                            : 'bg-slate-600 hover:bg-slate-700 disabled:bg-slate-400'
                        }`}
                      >
                        {loading ? 'Mengupload...' : 'Upload Bukti Pembayaran'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 5: Selesai */}
              {step === 5 && (
                <div className="text-center space-y-6">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-8">
                    <CheckCircle size={64} className="mx-auto text-green-600 mb-4" />
                    <h2 className="text-2xl font-bold text-green-900 mb-2">Booking Berhasil!</h2>
                    <p className="text-green-800">Bukti pembayaran Anda sedang diverifikasi oleh admin.</p>
                    <p className="text-green-700 text-sm mt-2">Anda akan menerima notifikasi ketika pembayaran dikonfirmasi.</p>
                  </div>

                  <button
                    onClick={() => {
                      setStep(1);
                      setSelectedService(null);
                      setSelectedSchedule(null);
                      setSelectedBooking(null);
                      setPaymentFile(null);
                      setPaymentAmount('');
                    }}
                    className={`w-full py-3 rounded-lg font-bold text-white ${
                      theme === 'blue'
                        ? 'bg-blue-600 hover:bg-blue-700'
                        : 'bg-slate-600 hover:bg-slate-700'
                    }`}
                  >
                    Buat Booking Baru
                  </button>
                </div>
              )}
            </div>

            {/* Sidebar: My Bookings */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 sticky top-24">
                <h3 className={`text-lg font-bold ${theme === 'blue' ? 'text-blue-900' : 'text-slate-900'} mb-4`}>
                  Booking Saya
                </h3>

                {myBookings.length === 0 ? (
                  <p className="text-sm text-gray-600 text-center py-8">Belum ada booking</p>
                ) : (
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {myBookings.map((booking) => (
                      <div
                        key={booking.id}
                        className={`p-3 rounded-lg border cursor-pointer transition-all hover:shadow-md ${getStatusColor(booking.status)}`}
                        onClick={() => setViewBookingId(viewBookingId === booking.id ? null : booking.id)}
                      >
                        <p className="text-xs font-semibold mb-1">{booking.service?.name}</p>
                        <p className="text-xs mb-2">
                          {new Date(booking.schedule?.specific_date).toLocaleDateString('id-ID', {
                            day: '2-digit',
                            month: '2-digit',
                            year: '2-digit'
                          })} {booking.schedule?.start_time}
                        </p>
                        <p className="text-xs font-bold">{getStatusLabel(booking.status)}</p>

                        {viewBookingId === booking.id && (
                          <div className="mt-3 pt-3 border-t text-xs space-y-2">
                            <div className="flex justify-between">
                              <span>Total:</span>
                              <span className="font-bold">{formatCurrency(booking.total_price)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Status DP:</span>
                              <span>{booking.payments?.some(p => p.payment_type === 'dp' && p.status === 'verified') ? '✓' : '✗'}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Status Lunas:</span>
                              <span>{booking.payments?.some(p => p.payment_type === 'final' && p.status === 'verified') ? '✓' : '✗'}</span>
                            </div>
                            {booking.status !== 'cancelled' && booking.status !== 'finished' && (
                              <button
                                onClick={() => handleCancelBooking(booking.id)}
                                className="w-full mt-2 py-1 bg-red-500 text-white rounded text-xs font-bold hover:bg-red-600"
                              >
                                Batalkan
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default UserBooking;
