import { Link } from 'react-router-dom';
import { MessageSquare, BookOpen, HelpCircle, Zap } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import useAuthStore from '../store/useAuthStore';

const AdminKnowledge = () => {
  const { theme } = useAuthStore();

  return (
    <div className="min-h-screen bg-brand-cream/20 flex flex-col font-sans antialiased">
      <Navbar />
      <div className="flex flex-1 relative z-10">
        <Sidebar />
        <main className="flex-1 p-8 space-y-12 max-w-7xl mx-auto flex flex-col">
          <section className="bg-slate-900 rounded-[3rem] p-16 text-white relative overflow-hidden shadow-2xl group border-4 border-white/10 italic">
            <div className="relative z-10 space-y-6">
              <div className="inline-flex items-center gap-4 bg-brand-blue/20 px-4 py-1.5 rounded-xl border border-white/10 backdrop-blur-md shadow-lg">
                <Zap size={18} className="text-brand-soft-blue" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-soft-blue italic">Neural Intelligence Layer</span>
              </div>
              <div className="space-y-4">
                <h1 className="text-5xl font-black tracking-tighter uppercase leading-none italic">
                  <span className="text-brand-blue">Konfigurasi Chatbot</span>
                </h1>
                <p className="text-slate-300 text-lg font-bold italic opacity-100 tracking-tight max-w-xl leading-relaxed">Arsitektur Intelligent Assistant untuk Kesehatan Mental & RAG Optimization.</p>
              </div>
            </div>
            <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-brand-blue/10 rounded-full -mr-40 -mt-40 blur-[100px] group-hover:scale-125 transition-transform duration-1000"></div>
          </section>

          <section className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="bg-white p-12 rounded-[3.5rem] border-2 border-slate-100 shadow-xl space-y-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-brand-blue/[0.02] rounded-full -mr-40 -mt-40"></div>
              <div className="space-y-6 border-b border-slate-100 pb-10 relative z-10">
                <h2 className="text-3xl font-black text-slate-900 flex items-center gap-6 uppercase tracking-tighter italic">
                  <div className="p-4 bg-slate-900 text-white rounded-2xl shadow-xl border-2 border-white transition-all hover:scale-110 hover:rotate-6">
                    <MessageSquare size={32} strokeWidth={2.5} />
                  </div>
                  Knowledge Engine Architecture
                </h2>
                <p className="text-lg text-slate-600 font-bold leading-relaxed italic ml-20 max-w-3xl">
                  Sistem chatbot mengintegrasikan <span className="text-brand-blue font-black underline decoration-brand-blue/30 underline-offset-4">FAQ Pipeline</span> dan <span className="text-brand-green font-black underline decoration-brand-green/30 underline-offset-4">Clinical Article Base</span> untuk menciptakan asisten klinis cerdas.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                <Link
                  to="/admin/landing?tab=faq"
                  className="group p-8 rounded-[2.5rem] bg-brand-cream/30 border-2 border-transparent hover:border-brand-blue hover:bg-white hover:shadow-2xl transition-all duration-500 cursor-pointer relative overflow-hidden"
                >
                  <div className="flex items-start justify-between mb-6">
                    <h3 className="font-black text-xl text-slate-900 uppercase italic tracking-tight group-hover:text-brand-blue transition-colors">1. FAQ Layer</h3>
                    <div className="p-2.5 bg-brand-blue/10 text-brand-blue rounded-xl shadow-inner">
                      <HelpCircle size={24} className="transition-all group-hover:rotate-12" strokeWidth={2.5} />
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 font-bold leading-relaxed italic">Quick response system untuk pertanyaan rutin. Kelola di menu <strong className="text-brand-blue font-black underline decoration-brand-blue/20">FAQ Landing Page</strong></p>
                </Link>

                <Link
                  to="/admin/articles"
                  className="group p-8 rounded-[2.5rem] bg-brand-cream/30 border-2 border-transparent hover:border-brand-green hover:bg-white hover:shadow-2xl transition-all duration-500 cursor-pointer relative overflow-hidden"
                >
                  <div className="flex items-start justify-between mb-6">
                    <h3 className="font-black text-xl text-slate-900 uppercase italic tracking-tight group-hover:text-brand-green transition-colors">2. Article Base</h3>
                    <div className="p-2.5 bg-brand-green/10 text-brand-green rounded-xl shadow-inner">
                      <BookOpen size={24} className="transition-all group-hover:rotate-12" strokeWidth={2.5} />
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 font-bold leading-relaxed italic">Deep knowledge base untuk asupan RAG AI. Kelola di menu <strong className="text-brand-green font-black underline decoration-brand-green/20">Artikel Edukasi</strong></p>
                </Link>

                <div className="p-8 rounded-[2.5rem] bg-brand-blue border-4 border-white relative overflow-hidden group shadow-xl">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform"></div>
                  <div className="flex items-start justify-between mb-6 relative z-10">
                    <h3 className="font-black text-xl text-white uppercase italic tracking-tight">3. AI Neural</h3>
                    <div className="p-2.5 bg-white/20 text-brand-soft-blue rounded-xl shadow-inner border border-white/10">
                      <Zap size={24} className="animate-pulse" strokeWidth={2.5} />
                    </div>
                  </div>
                  <p className="text-xs text-brand-soft-blue font-bold leading-relaxed italic relative z-10">Generative AI yang memproses <span className="text-white font-black underline decoration-white/20 underline-offset-4">Context Vectors</span> untuk hasil personal.</p>
                </div>
              </div>

              <div className="p-12 rounded-[3.5rem] bg-slate-900 text-white shadow-2xl space-y-10 relative overflow-hidden border-2 border-brand-blue/20 italic">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                <div className="relative z-10 flex items-center gap-5">
                  <div className="w-12 h-12 bg-brand-blue rounded-xl flex items-center justify-center shadow-xl border border-white/10">
                    <Zap size={24} className="text-white" strokeWidth={2.5} />
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tighter italic">Intelligence Processing Flow</h3>
                </div>
                
                <ol className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                  {[
                    { n: 1, t: 'Safety Check', d: 'Analisis risiko klinis & deteksi krisis real-time', color: 'brand-red' },
                    { n: 2, t: 'Knowledge Retrieval', d: 'Pencarian data semantik di FAQ & Artikel', color: 'brand-blue' },
                    { n: 3, t: 'Context Synthesis', d: 'Penggabungan data dengan clinical history', color: 'brand-green' },
                    { n: 4, t: 'Empathetic Response', d: 'Generasi jawaban ramah & batasan etika klinis', color: 'brand-blue' }
                  ].map(item => (
                    <li key={item.n} className="flex items-center gap-5 p-5 rounded-[2rem] bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
                      <span className="w-12 h-12 rounded-xl bg-brand-blue text-white flex items-center justify-center text-xl font-black shadow-lg group-hover:scale-110 transition-all border border-white/10 italic">{item.n}</span>
                      <div className="space-y-1">
                        <p className="text-base font-black uppercase tracking-tight italic group-hover:text-brand-soft-blue transition-colors">{item.t}</p>
                        <p className="text-[11px] text-slate-400 font-bold opacity-80 leading-snug tracking-wide">{item.d}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="p-12 rounded-[3.5rem] bg-brand-cream/30 border border-brand-blue/10 space-y-8 shadow-inner relative overflow-hidden">
                <div className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-blue/70 italic flex items-center gap-4">
                  <div className="w-12 h-1 bg-brand-blue rounded-full"></div>
                  Clinical Governance Protocols
                </div>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[13px] font-bold text-slate-800 italic leading-relaxed">
                  {[
                    'Database Tunggal: AI hanya menggunakan konten tervalidasi psikolog.',
                    'Auto-Sync Pipeline: Update FAQ/Artikel terintegrasi otomatis.',
                    'Safety First: Krisis emosional diprioritaskan untuk intervensi manusia.',
                    'Kualitas Respon: AI menjaga privasi dan batasan etika klinis.'
                  ].map((text, i) => (
                    <li key={i} className="flex items-start gap-5 p-5 rounded-2xl bg-white/60 border border-white shadow-sm">
                      <span className="w-7 h-7 rounded-lg bg-brand-blue text-white flex items-center justify-center text-[10px] font-black shrink-0 shadow-md italic">
                        {i + 1}
                      </span>
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default AdminKnowledge;
