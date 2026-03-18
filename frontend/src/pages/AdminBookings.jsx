import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Calendar, Check, X, Clock, User, Plus, Trash2, Edit, Stethoscope, Briefcase, Settings, ArrowRight, AlertCircle, TrendingUp, Users, Zap, Search, Filter, MoreVertical, CreditCard } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-hot-toast';

const AdminBookings = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('bookings');
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [services, setServices] = useState([]);
  const [psychologists, setPsychologists] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter states
  const [statusFilter, setStatusFilter] = useState('all');
  const [screeningLevelFilter, setScreeningLevelFilter] = useState('all');

  // Form states
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [serviceForm, setServiceForm] = useState({ name: '', description: '', duration_minutes: 60, price: 100000, is_active: true });
  const [editingServiceId, setEditingServiceId] = useState(null);

  const [showPsychologistModal, setShowPsychologistModal] = useState(false);
  const [psychologistForm, setPsychologistForm] = useState({ name: '', email: '', phone: '', specialization: '', bio: '', is_active: true, service_ids: [] });
  const [editingPsychologistId, setEditingPsychologistId] = useState(null);

  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [selectedPsychologistForSchedule, setSelectedPsychologistForSchedule] = useState(null);
  const [schedules, setSchedules] = useState([]);
  const [scheduleForm, setScheduleForm] = useState({ service_id: '', day_of_week: 'Senin', start_time: '09:00', end_time: '17:00', default_session_duration: 60, buffer_duration: 15, is_active: true });

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  useEffect(() => {
    applyFilters();
  }, [bookings, statusFilter, screeningLevelFilter]);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      if (activeTab === 'bookings') {
        const [bookingsRes, analyticsRes] = await Promise.all([
          api.get('/admin/bookings'),
          api.get('/admin/bookings-analytics')
        ]);
        setBookings(Array.isArray(bookingsRes.data) ? bookingsRes.data : []);
        setAnalytics(analyticsRes.data || null);
      } else if (activeTab === 'services') {
        const { data } = await api.get('/admin/services');
        setServices(Array.isArray(data) ? data : []);
      } else if (activeTab === 'psychologists') {
        const [usersRes, servicesRes] = await Promise.all([
          api.get('/auth/users'),
          api.get('/admin/services')
        ]);
        const psychologistsList = usersRes.data.filter(u => u.role === 'psikolog');
        setPsychologists(psychologistsList);
        setServices(Array.isArray(servicesRes.data) ? servicesRes.data : []);
      }
    } catch (err) {
      console.error('Fetch data error:', err);
      const errorMsg = err.response?.data?.msg || err.message || 'Gagal mengambil data';
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleServiceSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingServiceId) {
        await api.put(`/admin/services/${editingServiceId}`, serviceForm);
        toast.success('Layanan diperbarui');
      } else {
        await api.post('/admin/services', serviceForm);
        toast.success('Layanan ditambahkan');
      }
      setShowServiceModal(false);
      setServiceForm({ name: '', description: '', duration_minutes: 60, price: 100000, is_active: true });
      setEditingServiceId(null);
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Gagal menyimpan layanan');
    }
  };

  const deleteService = async (id) => {
    if (!window.confirm('Hapus layanan ini?')) return;
    try {
      await api.delete(`/admin/services/${id}`);
      toast.success('Layanan dihapus');
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Gagal menghapus layanan');
    }
  };

  const openEditServiceModal = (service) => {
    setServiceForm({
      name: service.name,
      description: service.description,
      duration_minutes: service.duration_minutes,
      price: service.price,
      is_active: service.is_active
    });
    setEditingServiceId(service.id);
    setShowServiceModal(true);
  };

  const openScheduleModal = async (psych) => {
    setSelectedPsychologistForSchedule(psych);
    try {
      const { data } = await api.get(`/admin/psychologists/${psych.id}/schedules`);
      setSchedules(data);
      setShowScheduleModal(true);
    } catch (err) {
      toast.error('Gagal mengambil jadwal');
    }
  };

  const handleScheduleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedPsychologistForSchedule) return;
    try {
      await api.post(`/admin/psychologists/${selectedPsychologistForSchedule.id}/schedules`, scheduleForm);
      toast.success('Jadwal ditambahkan');
      openScheduleModal(selectedPsychologistForSchedule);
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Gagal menyimpan jadwal');
    }
  };

  const deleteSchedule = async (scheduleId) => {
    if (!window.confirm('Hapus jadwal ini?')) return;
    try {
      await api.delete(`/admin/psychologists/${selectedPsychologistForSchedule.id}/schedules/${scheduleId}`);
      toast.success('Jadwal dihapus');
      openScheduleModal(selectedPsychologistForSchedule);
    } catch (err) {
      toast.error('Gagal menghapus jadwal');
    }
  };

  const deletePsychologist = async (id) => {
    if (!window.confirm('Hapus psikolog ini?')) return;
    try {
      await api.delete(`/auth/users/${id}`);
      toast.success('Psikolog dihapus');
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Gagal menghapus psikolog');
    }
  };

  const applyFilters = () => {
    let filtered = bookings;
    if (statusFilter !== 'all') {
      filtered = filtered.filter(b => b.status === statusFilter);
    }
    if (screeningLevelFilter !== 'all') {
      filtered = filtered.filter(b => {
        if (!b.latest_screening) return screeningLevelFilter === 'no_screening';
        const level = b.latest_screening.category_result.toLowerCase();
        if (screeningLevelFilter === 'low') return level.includes('minimal') || level.includes('ringan') || level.includes('tidak ada');
        if (screeningLevelFilter === 'medium') return level.includes('sedang') || level.includes('medium');
        if (screeningLevelFilter === 'high') return level.includes('berat') || level.includes('severe') || level.includes('cukup berat');
        return true;
      });
    }
    setFilteredBookings(filtered);
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch { return '-'; }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'paid': return 'bg-brand-soft-green text-brand-green border-brand-green/20';
      case 'pending_payment': return 'bg-brand-soft-red text-brand-red border-brand-red/20';
      case 'confirmed': return 'bg-brand-soft-blue text-brand-blue border-brand-blue/20';
      case 'finished': return 'bg-brand-cream text-slate-700 border-brand-soft-cream/50';
      case 'cancelled': return 'bg-slate-100 text-slate-500 border-slate-200';
      case 'expired': return 'bg-slate-100 text-slate-400 border-slate-200';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-8 space-y-8 max-w-7xl mx-auto w-full">
          {/* Page Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Booking Management</h1>
              <p className="text-sm font-bold text-slate-500 mt-1">Manage appointments, clinical services, and psychologist rosters</p>
            </div>
            <div className="flex items-center gap-3">
              {activeTab === 'services' && (
                <button onClick={() => setShowServiceModal(true)} className="bg-brand-blue text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-xl hover:bg-slate-900 transition-all active:scale-95">
                  <Plus size={18} /> Add Service
                </button>
              )}
              {activeTab === 'psychologists' && (
                <button onClick={() => navigate('/admin/psychologists')} className="bg-brand-blue text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-xl hover:bg-slate-900 transition-all active:scale-95">
                  <Plus size={18} /> Add Psychologist
                </button>
              )}
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-1 p-1 bg-white border border-slate-200 rounded-[1.5rem] w-fit shadow-sm overflow-hidden">
            {[
              { id: 'bookings', icon: Calendar, label: 'Appointments' },
              { id: 'services', icon: Stethoscope, label: 'Services' },
              { id: 'psychologists', icon: Briefcase, label: 'Psychologists' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                  activeTab === tab.id ? 'bg-brand-blue text-white shadow-lg' : 'text-slate-500 hover:bg-brand-cream/30'
                }`}
              >
                <tab.icon size={16} />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="space-y-8">
            {activeTab === 'bookings' && (
              <div className="space-y-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {[
                    { label: 'Total Appointments', value: analytics?.total_bookings || 0, icon: Calendar, color: 'brand-blue', bg: 'bg-brand-soft-blue' },
                    { label: 'Waiting Payment', value: analytics?.pending_bookings || 0, icon: Clock, color: 'brand-red', bg: 'bg-brand-soft-red' },
                    { label: 'Upcoming Sessions', value: analytics?.confirmed_bookings || 0, icon: Check, color: 'brand-green', bg: 'bg-brand-soft-green' },
                    { label: 'Completed', value: analytics?.finished_bookings || 0, icon: Zap, color: 'brand-blue', bg: 'bg-brand-cream' }
                  ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-md transition-all">
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`p-2.5 rounded-xl ${stat.bg} text-${stat.color} border border-white/50 shadow-sm`}>
                          <stat.icon size={20} />
                        </div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">{stat.label}</span>
                      </div>
                      <p className="text-3xl font-black text-slate-900">{stat.value}</p>
                    </div>
                  ))}
                </div>

                {/* Filters */}
                <div className="bg-white p-5 rounded-[2rem] border border-slate-200 shadow-sm flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest px-4 border-r border-slate-100">
                    <Filter size={16} className="text-brand-blue" /> Filter By
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <select 
                      value={statusFilter} 
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="bg-brand-cream/20 border border-slate-100 rounded-xl px-4 py-2.5 text-[10px] font-black uppercase tracking-widest outline-none focus:ring-4 focus:ring-brand-blue/5 transition-all text-slate-700"
                    >
                      <option value="all">All Status</option>
                      <option value="pending_payment">Pending Payment</option>
                      <option value="paid">Paid</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="finished">Finished</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                    <select 
                      value={screeningLevelFilter} 
                      onChange={(e) => setScreeningLevelFilter(e.target.value)}
                      className="bg-brand-cream/20 border border-slate-100 rounded-xl px-4 py-2.5 text-[10px] font-black uppercase tracking-widest outline-none focus:ring-4 focus:ring-brand-blue/5 transition-all text-slate-700"
                    >
                      <option value="all">All Screening Levels</option>
                      <option value="low">Low Risk</option>
                      <option value="medium">Medium Risk</option>
                      <option value="high">High Risk</option>
                      <option value="no_screening">No Screening</option>
                    </select>
                  </div>
                </div>

                {/* Bookings Table */}
                <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden relative">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-slate-50/80 backdrop-blur-sm text-slate-500 text-[10px] font-black uppercase tracking-widest border-b border-slate-100">
                        <tr>
                          <th className="px-8 py-5">Client / Patient</th>
                          <th className="px-8 py-5">Psychologist</th>
                          <th className="px-8 py-5">Schedule</th>
                          <th className="px-8 py-5 text-center">Status</th>
                          <th className="px-8 py-5 text-right">Payment</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {filteredBookings.map((b) => (
                          <tr key={b.id} className="hover:bg-brand-cream/10 transition-colors group">
                            <td className="px-8 py-6">
                              <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-2xl bg-brand-soft-blue text-brand-blue flex items-center justify-center font-black text-sm border border-brand-blue/5 shadow-sm">
                                  {b.user?.full_name?.charAt(0) || b.user?.username?.charAt(0) || 'U'}
                                </div>
                                <div>
                                  <p className="text-sm font-black text-slate-800 uppercase tracking-tight">{b.user?.full_name || b.user?.username || 'Unknown User'}</p>
                                  <p className="text-[10px] text-slate-400 font-bold lowercase tracking-wider">{b.user?.email || '-'}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-8 py-6">
                              <p className="text-xs font-black text-brand-blue uppercase tracking-tight">{b.psychologist?.full_name || 'No Psychologist'}</p>
                              <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.1em]">{b.service?.name || '-'}</span>
                            </td>
                            <td className="px-8 py-6">
                              <p className="text-xs font-black text-slate-700">{formatDate(b.booking_date)}</p>
                              <div className="flex items-center gap-1.5 mt-1 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                <Clock size={12} className="text-brand-blue" />
                                <span>{b.start_time} - {b.end_time}</span>
                              </div>
                            </td>
                            <td className="px-8 py-6 text-center">
                              <span className={`inline-block px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest border shadow-sm ${getStatusColor(b.status)}`}>
                                {b.status.replace('_', ' ')}
                              </span>
                            </td>
                            <td className="px-8 py-6 text-right">
                              <p className="text-sm font-black text-slate-900 tracking-tighter">Rp {(b.total_price || 0).toLocaleString()}</p>
                              <p className="text-[9px] font-black text-brand-blue/60 uppercase tracking-widest mt-1">Inv: {b.midtrans_order_id?.split('-')[1] || b.id?.substring(0, 8) || '-'}</p>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {filteredBookings.length === 0 && (
                    <div className="py-32 text-center bg-white">
                      <div className="bg-brand-soft-blue w-20 h-20 rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-inner">
                        <Search size={32} className="text-brand-blue/30" />
                      </div>
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest">No matching appointments found</p>
                      <button onClick={() => {setStatusFilter('all'); setScreeningLevelFilter('all');}} className="mt-4 text-[10px] font-black text-brand-blue hover:underline uppercase tracking-[0.2em]">Reset Filters</button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'services' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((s) => (
                  <div key={s.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 rounded-xl bg-brand-soft-blue/10 text-brand-blue">
                        <Stethoscope size={24} />
                      </div>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => openEditServiceModal(s)} className="p-2 text-slate-400 hover:text-brand-blue rounded-lg hover:bg-slate-50"><Edit size={16} /></button>
                        <button onClick={() => deleteService(s.id)} className="p-2 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-rose-50"><Trash2 size={16} /></button>
                      </div>
                    </div>
                    <h3 className="font-bold text-slate-900 mb-1">{s.name}</h3>
                    <p className="text-xs text-slate-500 line-clamp-2 mb-4 leading-relaxed">{s.description}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                      <div className="text-sm font-bold text-slate-900">Rp {(s.price || 0).toLocaleString()}</div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{s.duration_minutes} Minutes</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'psychologists' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {psychologists.map((p) => (
                  <div key={p.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex gap-6 hover:shadow-md transition-all relative group">
                    <div className="w-24 h-24 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-300 overflow-hidden shrink-0 border border-slate-200">
                      {p.profile_picture ? (
                        <img src={`http://localhost:5000/uploads/${p.profile_picture}`} className="w-full h-full object-cover" />
                      ) : (
                        <User size={40} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-bold text-slate-900 truncate pr-12">{p.full_name}</h3>
                        <div className="absolute top-6 right-6 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                           <button onClick={() => openScheduleModal(p)} className="p-2 text-slate-400 hover:text-brand-blue rounded-lg hover:bg-slate-50" title="Manage Schedule"><Calendar size={16} /></button>
                           <button onClick={() => navigate(`/admin/psychologists?edit=${p.id}`)} className="p-2 text-slate-400 hover:text-brand-blue rounded-lg hover:bg-slate-50"><Edit size={16} /></button>
                           <button onClick={() => deletePsychologist(p.id)} className="p-2 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-rose-50"><Trash2 size={16} /></button>
                        </div>
                      </div>
                      <p className="text-xs font-semibold text-brand-blue mb-2">{p.specialization || 'Clinical Psychologist'}</p>
                      <p className="text-[11px] text-slate-500 line-clamp-2 mb-4 leading-relaxed italic">"{p.bio || 'Professional mental health provider dedicated to holistic care.'}"</p>
                      <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        <span className="flex items-center gap-1.5"><Clock size={12} /> {p.email}</span>
                        <span className="flex items-center gap-1.5"><Check size={12} className="text-emerald-500" /> Active</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Service Modal */}
      {showServiceModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md">
          <div className="bg-white w-full max-w-xl rounded-[2.5rem] p-10 shadow-2xl relative animate-in zoom-in-95 duration-300">
            <button onClick={() => setShowServiceModal(false)} className="absolute top-8 right-8 text-slate-400 hover:text-slate-800 transition-colors">
              <X size={24} />
            </button>
            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-8">
              {editingServiceId ? 'Edit Clinical Service' : 'Add New Service'}
            </h3>
            
            <form onSubmit={handleServiceSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Service Name</label>
                <input 
                  type="text" 
                  required
                  value={serviceForm.name}
                  onChange={e => setServiceForm({...serviceForm, name: e.target.value})}
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-brand-blue/10 font-bold text-slate-800"
                  placeholder="e.g. Clinical Counseling"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Description</label>
                <textarea 
                  value={serviceForm.description}
                  onChange={e => setServiceForm({...serviceForm, description: e.target.value})}
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-brand-blue/10 font-bold text-slate-800 h-32 resize-none"
                  placeholder="Service description..."
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Duration (Min)</label>
                  <input 
                    type="number" 
                    value={serviceForm.duration_minutes}
                    onChange={e => setServiceForm({...serviceForm, duration_minutes: parseInt(e.target.value)})}
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-brand-blue/10 font-bold text-slate-800"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Price (IDR)</label>
                  <input 
                    type="number" 
                    value={serviceForm.price}
                    onChange={e => setServiceForm({...serviceForm, price: parseInt(e.target.value)})}
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-brand-blue/10 font-bold text-slate-800"
                  />
                </div>
              </div>
              
              <button type="submit" className="w-full bg-brand-blue text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-brand-blue/20 hover:bg-slate-900 transition-all active:scale-95">
                {editingServiceId ? 'Update Service' : 'Create Service'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Schedule Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md">
          <div className="bg-white w-full max-w-2xl rounded-[2.5rem] p-10 shadow-2xl relative animate-in zoom-in-95 duration-300 max-h-[90vh] overflow-hidden flex flex-col">
            <button onClick={() => setShowScheduleModal(false)} className="absolute top-8 right-8 text-slate-400 hover:text-slate-800 transition-colors">
              <X size={24} />
            </button>
            
            <div className="mb-8">
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Roster Management</h3>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Practitioner: {selectedPsychologistForSchedule?.full_name}</p>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 space-y-8 custom-scrollbar">
              <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Add New Availability</h4>
                <form onSubmit={handleScheduleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <select 
                      value={scheduleForm.day_of_week}
                      onChange={e => setScheduleForm({...scheduleForm, day_of_week: e.target.value})}
                      className="px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none text-xs font-bold"
                    >
                      {['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'].map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                    <select 
                      value={scheduleForm.service_id}
                      onChange={e => setScheduleForm({...scheduleForm, service_id: e.target.value})}
                      className="px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none text-xs font-bold"
                      required
                    >
                      <option value="">Select Service</option>
                      {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input 
                      type="time" 
                      value={scheduleForm.start_time}
                      onChange={e => setScheduleForm({...scheduleForm, start_time: e.target.value})}
                      className="px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none text-xs font-bold"
                    />
                    <input 
                      type="time" 
                      value={scheduleForm.end_time}
                      onChange={e => setScheduleForm({...scheduleForm, end_time: e.target.value})}
                      className="px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none text-xs font-bold"
                    />
                  </div>
                  <button type="submit" className="w-full bg-slate-900 text-white py-3 rounded-xl font-black uppercase tracking-widest text-[9px]">
                    Add Shift
                  </button>
                </form>
              </div>

              <div>
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Current Schedule</h4>
                <div className="space-y-3">
                  {schedules.map(s => (
                    <div key={s.id} className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                      <div>
                        <p className="text-xs font-black text-slate-800 uppercase tracking-tight">{s.day_of_week}</p>
                        <p className="text-[10px] font-bold text-slate-400">{s.start_time} - {s.end_time}</p>
                      </div>
                      <button onClick={() => deleteSchedule(s.id)} className="p-2 text-rose-100 hover:text-rose-500 transition-colors bg-rose-500/5 hover:bg-rose-500/10 rounded-lg">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                  {schedules.length === 0 && <p className="text-center py-10 text-[10px] font-bold text-slate-300 uppercase tracking-widest italic">No shifts assigned</p>}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBookings;