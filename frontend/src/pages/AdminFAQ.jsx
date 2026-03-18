import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Plus, Trash2, CheckCircle, Clock, HelpCircle, Save, X } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import useAuthStore from '../store/useAuthStore';

const AdminFAQ = () => {
  const { theme } = useAuthStore();
  const [faqs, setFaqs] = useState([]);
  const [newFaq, setNewFaq] = useState({ question: '', answer: '', category: 'umum', is_active: true });
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchFaqs();
  }, []);

  const fetchFaqs = async () => {
    try {
      const { data } = await api.get('/faqs');
      setFaqs(data);
    } catch (err) {
      console.error('Error fetching FAQs:', err);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/faqs', newFaq);
      setNewFaq({ question: '', answer: '', category: 'umum', is_active: true });
      setShowForm(false);
      fetchFaqs();
    } catch {
      alert('Gagal membuat FAQ');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Hapus FAQ ini?')) return;
    try {
      await api.delete(`/faqs/${id}`);
      fetchFaqs();
    } catch {
      alert('Gagal menghapus FAQ');
    }
  };

  const handleToggleActive = async (faq) => {
    try {
      await api.patch(`/faqs/${faq.id}`, { is_active: !faq.is_active });
      fetchFaqs();
    } catch {
      alert('Gagal mengubah status');
    }
  };

  return (
    <div className={`min-h-screen ${theme === 'blue' ? 'bg-primary-100' : 'bg-slate-50'} flex flex-col relative overflow-hidden font-sans antialiased`}>
      <Navbar />
      <div className="flex flex-1 relative z-10">
        <Sidebar />
        <main className="flex-1 p-10 space-y-12 max-w-7xl mx-auto flex flex-col">
          <section className={`bg-gradient-to-br ${theme === 'blue' ? 'from-primary-600 via-primary-700 to-primary-900 shadow-primary-200/50' : 'from-slate-600 via-slate-700 to-slate-900 shadow-slate-200/50'} rounded-5xl p-14 text-white relative overflow-hidden shadow-2xl`}>
            <div className="relative z-10 space-y-4">
              <h1 className="text-5xl font-black tracking-tighter uppercase leading-none">Manajemen FAQ</h1>
              <p className={`${theme === 'blue' ? 'text-primary-100' : 'text-slate-100'} text-xl font-black italic opacity-90 tracking-tight`}>Kelola Pertanyaan Umum untuk Landing Page & Chatbot</p>
            </div>
            <div className="absolute right-0 top-0 w-96 h-96 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl animate-pulse"></div>
          </section>

          <section className="space-y-10">
            <div className="flex items-center justify-between bg-white/60 backdrop-blur-2xl p-6 rounded-4xl border border-white shadow-xl">
              <h2 className={`text-2xl font-black ${theme === 'blue' ? 'text-primary-900' : 'text-slate-800'} flex items-center gap-4 px-4 uppercase tracking-tighter`}>
                <div className={`p-3 ${theme === 'blue' ? 'bg-primary-100 text-primary-600' : 'bg-slate-100 text-slate-600'} rounded-2xl shadow-inner border border-white`}>
                  <HelpCircle size={28} strokeWidth={2.5} />
                </div>
                Daftar FAQ
              </h2>
              <button 
                onClick={() => setShowForm(!showForm)}
                className={`${theme === 'blue' ? 'bg-primary-600 shadow-primary-300/50 hover:bg-primary-700' : 'bg-slate-800 shadow-slate-300/50 hover:bg-slate-900'} text-white px-10 py-4.5 rounded-3xl transition-all duration-300 font-black flex items-center gap-3 shadow-2xl uppercase tracking-widest text-xs active:scale-95 group`}
              >
                {showForm ? <X size={20} /> : <Plus size={24} strokeWidth={3} />} {showForm ? 'Batal' : 'Tambah FAQ'}
              </button>
            </div>

            {showForm && (
              <div className="bg-white/95 backdrop-blur-3xl p-12 rounded-5xl border border-primary-100 shadow-2xl space-y-10 animate-in slide-in-from-top-4 duration-700 relative overflow-hidden">
                <h3 className={`text-2xl font-black ${theme === 'blue' ? 'text-primary-900' : 'text-slate-800'} uppercase tracking-tight`}>Buat FAQ Baru</h3>
                <form onSubmit={handleCreate} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <label className={`text-[11px] font-black ${theme === 'blue' ? 'text-primary-600' : 'text-slate-600'} uppercase tracking-[0.3em] ml-1`}>Pertanyaan</label>
                      <input
                        className={`w-full px-8 py-5 ${theme === 'blue' ? 'bg-primary-50 border-primary-100' : 'bg-slate-50 border-slate-200'} rounded-3xl outline-none font-black focus:bg-white transition-all`}
                        placeholder="Tulis pertanyaan..."
                        value={newFaq.question}
                        onChange={(e) => setNewFaq({...newFaq, question: e.target.value})}
                        required
                      />
                    </div>
                    <div className="space-y-4">
                      <label className={`text-[11px] font-black ${theme === 'blue' ? 'text-primary-600' : 'text-slate-600'} uppercase tracking-[0.3em] ml-1`}>Kategori</label>
                      <select
                        className={`w-full px-8 py-5 ${theme === 'blue' ? 'bg-primary-50 border-primary-100' : 'bg-slate-50 border-slate-200'} rounded-3xl outline-none font-black focus:bg-white transition-all`}
                        value={newFaq.category}
                        onChange={(e) => setNewFaq({...newFaq, category: e.target.value})}
                      >
                        <option value="umum">Umum</option>
                        <option value="layanan">Layanan</option>
                        <option value="pembayaran">Pembayaran</option>
                        <option value="kebijakan">Kebijakan</option>
                        <option value="akun">Akun</option>
                        <option value="keamanan">Keamanan</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className={`text-[11px] font-black ${theme === 'blue' ? 'text-primary-600' : 'text-slate-600'} uppercase tracking-[0.3em] ml-1`}>Jawaban</label>
                    <textarea
                      className={`w-full px-8 py-5 ${theme === 'blue' ? 'bg-primary-50 border-primary-100' : 'bg-slate-50 border-slate-200'} rounded-3xl h-32 outline-none font-black focus:bg-white transition-all resize-none`}
                      placeholder="Tulis jawaban lengkap..."
                      value={newFaq.answer}
                      onChange={(e) => setNewFaq({...newFaq, answer: e.target.value})}
                      required
                    />
                  </div>
                  <button type="submit" disabled={loading} className={`${theme === 'blue' ? 'bg-primary-600' : 'bg-slate-800'} text-white px-12 py-5 rounded-4xl font-black uppercase tracking-widest text-xs shadow-2xl active:scale-95 disabled:opacity-50 flex items-center gap-3`}>
                    <Save size={20} /> {loading ? 'Menyimpan...' : 'Simpan FAQ'}
                  </button>
                </form>
              </div>
            )}

            <div className="grid gap-6">
              {faqs.map((faq) => (
                <div key={faq.id} className="bg-white/95 backdrop-blur-xl p-8 rounded-4xl border border-primary-100 shadow-xl flex items-center justify-between group hover:shadow-2xl transition-all">
                  <div className="space-y-3">
                    <div className="flex items-center gap-4">
                      <span className={`text-[10px] px-4 py-1.5 rounded-full font-black uppercase tracking-widest border-2 ${theme === 'blue' ? 'bg-primary-50 text-primary-600 border-primary-100' : 'bg-slate-50 text-slate-600 border-slate-200'}`}>
                        {faq.category}
                      </span>
                      <span 
                        onClick={() => handleToggleActive(faq)}
                        className={`text-[10px] px-4 py-1.5 rounded-full font-black uppercase tracking-widest cursor-pointer transition-all border-2 ${
                          faq.is_active ? 'bg-emerald-500 text-white border-emerald-400' : 'bg-slate-400 text-white border-slate-300'
                        }`}
                      >
                        {faq.is_active ? 'Aktif' : 'Non-aktif'}
                      </span>
                    </div>
                    <h4 className={`text-xl font-black ${theme === 'blue' ? 'text-primary-900' : 'text-slate-800'} tracking-tight`}>{faq.question}</h4>
                    <p className="text-slate-500 font-medium text-sm line-clamp-2 italic">{faq.answer}</p>
                  </div>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => handleDelete(faq.id)}
                      className="p-4 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-2xl transition-all shadow-sm active:scale-90"
                    >
                      <Trash2 size={20} strokeWidth={3} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default AdminFAQ;
