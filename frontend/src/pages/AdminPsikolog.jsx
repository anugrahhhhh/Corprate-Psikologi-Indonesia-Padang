import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Plus, Trash2, Edit, Users, Calendar, Stethoscope, AlertCircle, Search, X } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-hot-toast';

const AdminPsikolog = () => {
  const [psychologists, setPsychologists] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const [showModal, setShowModal] = useState(false);
  const [psychologistForm, setPsychologistForm] = useState({ 
    name: '', 
    specialization: '', 
    is_active: true, 
    service_ids: [],
    phone: '',
    email: '',
    bio: ''
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [usersRes, servicesRes] = await Promise.all([
        api.get('/auth/users'),
        api.get('/admin/services')
      ]);
      
      const psychologists = usersRes.data.filter(u => u.role === 'psikolog');
      console.log('Psychologists from API:', psychologists);
      setPsychologists(psychologists);
      setServices(servicesRes.data);
    } catch (err) {
      console.error('Fetch error:', err);
      toast.error(err.response?.data?.msg || 'Gagal mengambil data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const nameValue = psychologistForm.name?.trim() || '';
    const emailValue = psychologistForm.email?.trim() || '';
    const specializationValue = psychologistForm.specialization?.trim() || '';
    
    if (!nameValue) {
      toast.error('Nama lengkap harus diisi');
      return;
    }
    
    if (!emailValue) {
      toast.error('Email harus diisi');
      return;
    }
    
    if (!emailValue.includes('@')) {
      toast.error('Email tidak valid');
      return;
    }
    
    if (!specializationValue) {
      toast.error('Spesialisasi harus diisi');
      return;
    }
    
    try {
      const payload = {
        full_name: nameValue,
        email: emailValue,
        phone_number: psychologistForm.phone?.trim() || '',
        specialization: specializationValue,
        bio: psychologistForm.bio?.trim() || '',
        is_active: psychologistForm.is_active,
        service_ids: psychologistForm.service_ids || [],
        role: 'psikolog'
      };
      
      console.log('=== SUBMIT START ===');
      console.log('Payload to send:', payload);
      console.log('EditingId:', editingId);
      
      if (editingId) {
        console.log(`Sending PUT to /auth/users/${editingId}`);
        const updateRes = await api.put(`/auth/users/${editingId}`, payload);
        console.log('Update response full:', updateRes.data);
        if (updateRes.data?.msg) {
          toast.success(updateRes.data.msg);
        } else {
          toast.success('Psikolog diperbarui');
        }
      } else {
        const username = nameValue.toLowerCase().replace(/\s+/g, '_').substring(0, 20);
        payload.username = username;
        payload.password = 'DefaultPass123!'; 
        console.log('Sending POST to /auth/users');
        const createRes = await api.post('/auth/users', payload);
        console.log('Create response full:', createRes.data);
        if (createRes.data?.msg) {
          toast.success(createRes.data.msg);
        } else {
          toast.success('Psikolog ditambahkan');
        }
      }
      setShowModal(false);
      setPsychologistForm({ name: '', specialization: '', is_active: true, service_ids: [], phone: '', email: '', bio: '' });
      setEditingId(null);
      await fetchData();
      console.log('=== SUBMIT COMPLETE ===');
    } catch (err) {
      console.error('Error in handleSubmit:', err);
      toast.error(err.response?.data?.msg || err.message || 'Gagal simpan data');
    }
  };

  const deletePsychologist = async (id) => {
    if (!window.confirm('Yakin ingin menghapus psikolog ini? Data tidak bisa dikembalikan.')) return;
    try {
      await api.delete(`/auth/users/${id}`);
      toast.success('Psikolog dihapus');
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Gagal hapus psikolog');
    }
  };

  const openEditModal = (psikolog) => {
    setEditingId(psikolog.id);
    setPsychologistForm({
      name: psikolog.full_name || psikolog.name || '',
      specialization: psikolog.specialization || '',
      is_active: psikolog.is_active !== undefined ? psikolog.is_active : true,
      service_ids: psikolog.services?.map(s => s.id) || [],
      phone: psikolog.phone_number || psikolog.phone || '',
      email: psikolog.email || '',
      bio: psikolog.bio || ''
    });
    setShowModal(true);
  };

  const filteredPsychologists = psychologists.filter(p =>
    (p.name || p.full_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (p.specialization || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    total: psychologists.length,
    active: psychologists.filter(p => p.is_active).length,
    inactive: psychologists.filter(p => !p.is_active).length,
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-brand-cream/20 flex flex-col relative overflow-hidden font-sans">
      <Navbar />
      <div className="flex flex-1 relative z-10">
        <Sidebar />
        <main className="flex-1 p-8 space-y-8 max-w-7xl mx-auto w-full">
          {/* Header */}
          <section className="bg-slate-900 rounded-3xl p-12 text-white relative overflow-hidden shadow-2xl group border-4 border-white/10">
            <div className="relative z-10 space-y-4">
              <h1 className="text-4xl font-black tracking-tighter uppercase italic leading-none">Clinical <span className="text-brand-blue">Practitioner Hub</span></h1>
              <p className="text-slate-400 text-sm font-bold italic opacity-90 tracking-tight max-w-2xl">Professional oversight of psychologist profiles, specialized clinical services, and practitioner availability.</p>
            </div>
            <div className="absolute right-0 top-0 w-80 h-80 bg-brand-blue/10 rounded-full -mr-20 -mt-20 blur-3xl group-hover:scale-110 transition-transform duration-1000"></div>
          </section>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg hover:border-brand-blue/30 transition-all">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-black text-brand-blue uppercase tracking-widest">Total Psikolog</p>
                  <p className="text-4xl font-black text-slate-900 mt-3">{stats.total}</p>
                </div>
                <div className="p-4 bg-brand-soft-blue rounded-2xl">
                  <Users className="text-brand-blue" size={32} />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg hover:border-brand-green/30 transition-all">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-black text-brand-green uppercase tracking-widest">Aktif</p>
                  <p className="text-4xl font-black text-slate-900 mt-3">{stats.active}</p>
                </div>
                <div className="p-4 bg-brand-soft-green rounded-2xl">
                  <Stethoscope className="text-brand-green" size={32} />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg hover:border-brand-red/30 transition-all">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-black text-brand-red uppercase tracking-widest">Tidak Aktif</p>
                  <p className="text-4xl font-black text-slate-900 mt-3">{stats.inactive}</p>
                </div>
                <div className="p-4 bg-brand-soft-red rounded-2xl">
                  <AlertCircle className="text-brand-red" size={32} />
                </div>
              </div>
            </div>
          </div>

          {/* Search & Add Button */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex-1 relative w-full md:w-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Cari psikolog atau spesialisasi..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-6 py-4 bg-white border border-slate-200 rounded-2xl font-bold text-slate-800 placeholder-slate-400 outline-none focus:ring-4 focus:ring-brand-blue/10"
              />
            </div>
            <button 
              onClick={() => { 
                setEditingId(null); 
                setPsychologistForm({ name: '', specialization: '', is_active: true, service_ids: [], phone: '', email: '', bio: '' }); 
                setShowModal(true); 
              }}
              className="px-8 py-4 bg-brand-blue text-white rounded-2xl font-black uppercase tracking-widest text-[10px] flex items-center gap-2 hover:bg-slate-900 transition-all shadow-xl whitespace-nowrap active:scale-95"
            >
              <Plus size={18} /> Tambah Psikolog
            </button>
          </div>

          {/* Psychologists Grid */}
          {filteredPsychologists.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 shadow-xl">
              <AlertCircle className="mx-auto mb-4 text-slate-300" size={48} />
              <p className="text-slate-500 font-bold text-lg">Belum ada psikolog</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPsychologists.map(p => (
                <div key={p.id} className="bg-white rounded-3xl border border-slate-200 shadow-xl hover:shadow-2xl transition-all p-8 group">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 bg-brand-soft-blue rounded-2xl flex items-center justify-center text-brand-blue font-black text-lg">
                          {(p.name || p.full_name || 'P').charAt(0)}
                        </div>
                        <div>
                          <h3 className="font-black text-slate-800 uppercase text-sm">{p.name || p.full_name}</h3>
                          {!p.is_active && <span className="text-[8px] bg-brand-soft-red text-brand-red px-2 py-0.5 rounded uppercase font-black">Inactive</span>}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Specialization */}
                  {p.specialization && (
                    <div className="mb-4 pb-4 border-b border-slate-100">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Spesialisasi</p>
                      <p className="font-extrabold text-brand-blue text-sm">{p.specialization}</p>
                    </div>
                  )}

                  {/* Services */}
                  {p.services && p.services.length > 0 && (
                    <div className="mb-4 pb-4 border-b border-slate-100">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Layanan</p>
                      <div className="flex flex-wrap gap-2">
                        {p.services.map(s => (
                          <span key={s.id} className="px-3 py-1.5 bg-brand-cream text-brand-blue rounded-xl text-[9px] font-black uppercase tracking-widest border border-brand-blue/10">
                            {s.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Contact Info */}
                  <div className="mb-6 space-y-2 text-sm font-medium">
                    {p.email && (
                      <p className="text-slate-600">
                        <span className="font-bold text-slate-700">Email:</span> {p.email}
                      </p>
                    )}
                    {(p.phone_number || p.phone) && (
                      <p className="text-slate-600">
                        <span className="font-bold text-slate-700">Telepon:</span> {p.phone_number || p.phone}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-all">
                    <button 
                      onClick={() => openEditModal(p)}
                      className="flex-1 py-3 bg-brand-soft-blue text-brand-blue rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-brand-blue hover:text-white transition-all flex items-center justify-center gap-2"
                    >
                      <Edit size={14} /> Edit
                    </button>
                    <button 
                      onClick={() => deletePsychologist(p.id)}
                      className="flex-1 py-3 bg-brand-soft-red text-brand-red rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-brand-red hover:text-white transition-all flex items-center justify-center gap-2"
                    >
                      <Trash2 size={14} /> Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Modal */}
          {showModal && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-brand-blue/40 backdrop-blur-md">
              <div className="bg-white w-full max-w-2xl rounded-[3rem] p-12 shadow-2xl relative animate-in zoom-in-95 duration-300 max-h-[90vh] overflow-y-auto">
                <button 
                  onClick={() => setShowModal(false)} 
                  className="absolute top-8 right-8 text-slate-400 hover:text-slate-800 transition-colors"
                >
                  <X size={24} />
                </button>
                <h3 className="text-2xl font-black text-brand-blue uppercase tracking-tight mb-10">
                  {editingId ? 'Edit Psikolog' : 'Tambah Psikolog Baru'}
                </h3>
                
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-brand-blue uppercase tracking-widest ml-1">Nama Lengkap *</label>
                      <input 
                        type="text"
                        required
                        value={psychologistForm.name}
                        onChange={e => setPsychologistForm({...psychologistForm, name: e.target.value})}
                        className="w-full px-6 py-4 bg-brand-cream/20 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-brand-blue/10 font-bold text-slate-800"
                        placeholder="Dr. Nama Psikolog"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-brand-blue uppercase tracking-widest ml-1">Spesialisasi *</label>
                      <input 
                        type="text"
                        required
                        value={psychologistForm.specialization}
                        onChange={e => setPsychologistForm({...psychologistForm, specialization: e.target.value})}
                        className="w-full px-6 py-4 bg-brand-cream/20 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-brand-blue/10 font-bold text-slate-800"
                        placeholder="Clinical Psychologist"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-brand-blue uppercase tracking-widest ml-1">Email *</label>
                      <input 
                        type="email"
                        required
                        value={psychologistForm.email}
                        onChange={e => setPsychologistForm({...psychologistForm, email: e.target.value})}
                        className="w-full px-6 py-4 bg-brand-cream/20 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-brand-blue/10 font-bold text-slate-800"
                        placeholder="email@psikolog.com"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-brand-blue uppercase tracking-widest ml-1">Telepon</label>
                      <input 
                        type="text"
                        value={psychologistForm.phone}
                        onChange={e => setPsychologistForm({...psychologistForm, phone: e.target.value})}
                        className="w-full px-6 py-4 bg-brand-cream/20 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-brand-blue/10 font-bold text-slate-800"
                        placeholder="08123456789"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-brand-blue uppercase tracking-widest ml-1">Biografi Singkat</label>
                    <textarea 
                      value={psychologistForm.bio}
                      onChange={e => setPsychologistForm({...psychologistForm, bio: e.target.value})}
                      className="w-full px-6 py-4 bg-brand-cream/20 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-brand-blue/10 font-bold text-slate-800 min-h-[120px]"
                      placeholder="Tuliskan pengalaman atau latar belakang pendidikan..."
                    />
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-brand-blue uppercase tracking-widest ml-1 block">Layanan yang Ditangani</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {services.map(service => (
                        <label key={service.id} className={`flex items-center gap-3 p-4 rounded-2xl border transition-all cursor-pointer ${psychologistForm.service_ids.includes(service.id) ? 'bg-brand-blue border-brand-blue text-white' : 'bg-slate-50 border-slate-100 text-slate-600 hover:bg-brand-cream/50'}`}>
                          <input 
                            type="checkbox"
                            className="hidden"
                            checked={psychologistForm.service_ids.includes(service.id)}
                            onChange={e => {
                              const ids = e.target.checked 
                                ? [...psychologistForm.service_ids, service.id]
                                : psychologistForm.service_ids.filter(id => id !== service.id);
                              setPsychologistForm({...psychologistForm, service_ids: ids});
                            }}
                          />
                          <span className="text-[10px] font-black uppercase tracking-widest">{service.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-brand-cream/20 rounded-2xl border border-brand-soft-cream/50">
                    <input 
                      type="checkbox"
                      id="is_active"
                      className="w-5 h-5 accent-brand-blue"
                      checked={psychologistForm.is_active}
                      onChange={e => setPsychologistForm({...psychologistForm, is_active: e.target.checked})}
                    />
                    <label htmlFor="is_active" className="text-sm font-bold text-slate-700">Status Psikolog Aktif</label>
                  </div>

                  <div className="flex gap-4 pt-6">
                    <button 
                      type="submit" 
                      className="flex-1 py-5 bg-brand-blue text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-slate-900 transition-all shadow-xl active:scale-95"
                    >
                      {editingId ? 'Simpan Perubahan' : 'Publish Profil'}
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setShowModal(false)}
                      className="px-10 py-5 bg-slate-100 text-slate-500 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-slate-200 transition-all"
                    >
                      Batal
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminPsikolog;
