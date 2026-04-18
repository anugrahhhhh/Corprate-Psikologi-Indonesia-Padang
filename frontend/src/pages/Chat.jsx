import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Send, User, Bot, Sparkles, MessageCircle, Calendar, FileText, ChevronRight, Clock, Check, X } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import useAuthStore from '../store/useAuthStore';

const Chat = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Halo! Saya asisten Corporate Psikologi Indonesia. Kami siap membantu Anda dalam perjalanan kesehatan emosional Anda hari ini.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef();

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const renderBookingButton = (msg) => {
    const level = msg.curhat_level;
    
    // LEVEL 2 & 3: MEDIUM & HIGH -> Show Booking Button
    if (level === 2 || level === 3) {
      return (
        <button 
          onClick={() => navigate(msg.bookingLink || '/booking')}
          className="mt-6 bg-sky-600 text-white px-8 py-3 rounded-2xl flex items-center gap-3 hover:bg-sky-700 transition-all font-black text-sm uppercase tracking-tighter shadow-xl shadow-sky-200 border-2 border-white/20 hover:scale-105 active:scale-95 group"
        >
          <Calendar size={20} strokeWidth={2.5} className="group-hover:rotate-12 transition-transform" />
          Jadwalkan Konsultasi
        </button>
      );
    }
    
    // LEVEL 4: CRISIS -> Show Emergency Info Button
    if (level === 4) {
      return (
        <div className="mt-6 p-6 bg-rose-50 border-2 border-rose-200 rounded-3xl space-y-4">
          <div className="flex items-center gap-3 text-rose-600 font-black uppercase text-xs tracking-widest">
            <Sparkles size={18} className="animate-pulse" />
            Bantuan Darurat Tersedia
          </div>
          <p className="text-rose-900 text-sm font-bold leading-relaxed">
            Jika Anda atau seseorang yang Anda kenal dalam bahaya segera, silakan hubungi layanan darurat.
          </p>
          <a 
            href="tel:119"
            className="w-full bg-rose-600 text-white px-8 py-3 rounded-2xl flex items-center justify-center gap-3 hover:bg-rose-700 transition-all font-black text-sm uppercase tracking-tighter shadow-xl shadow-rose-200 border-2 border-white/20 hover:scale-105 active:scale-95 group"
          >
            Hubungi 119 (Darurat)
          </a>
        </div>
      );
    }
    
    return null;
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    try {
      const { data } = await api.post('/chat', { message: userMessage });
      const response = data.response;
      
      const botText = typeof response === 'string' ? response : response.message;
      
      // Mapping string level from backend to numeric level for frontend
      const levelMap = {
        'none': 0,
        'low': 1,
        'medium': 2,
        'high': 3,
        'crisis': 4
      };
      const curhat_level = levelMap[response?.curhat_level] || 0;
      
      const bookingLink = response?.booking_link;

      setMessages(prev => [...prev, { 
        role: 'bot', 
        text: botText, 
        curhat_level, 
        bookingLink 
      }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'bot', text: 'Maaf, terjadi kesalahan. Silakan coba lagi.' }]);
    } finally {
      setLoading(false);
    }
  };

  const getPaths = () => {
    const role = user?.role;
    return {
      chat: '/chat',
      booking: role === 'psikolog' ? '/psikolog/schedule' : '/booking'
    };
  };

  const paths = getPaths();

  return (
    <div className="min-h-screen bg-sky-100 flex flex-col font-sans relative overflow-hidden">
      {/* Decorative Blue Orbs */}
      <div className="absolute top-0 -left-20 w-[600px] h-[600px] bg-sky-400/30 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-0 -right-20 w-[600px] h-[600px] bg-primary-500/20 rounded-full blur-[120px]"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-tr from-sky-200/50 via-white to-primary-100/50 opacity-60"></div>

      <Navbar />
      <div className="flex flex-1 relative z-10">
        <Sidebar />
        <main className="flex-1 p-10 space-y-10 max-w-7xl mx-auto flex flex-col">
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8 shrink-0">
            {[
              { to: paths.chat, icon: MessageCircle, color: "bg-sky-600 text-white", title: "Chat AI", desc: "Dukungan Emosional" },
              { to: paths.booking, icon: paths.booking === '/booking' ? Calendar : Clock, color: "bg-primary-600 text-white", title: paths.booking === '/booking' ? "Spesialis" : "Jadwal", desc: paths.booking === '/booking' ? "Sesi Profesional" : "Kelola Sesi" }
            ].map((item, i) => (
              <Link key={i} to={item.to} className="bg-white/95 backdrop-blur-xl p-10 rounded-5xl border border-sky-100 hover:shadow-2xl hover:shadow-sky-200/50 hover:-translate-y-2 transition-all duration-500 group shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-sky-50 rounded-full -mr-16 -mt-16 group-hover:scale-125 transition-transform duration-700"></div>
                <div className={`w-16 h-16 ${item.color} rounded-3xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-xl relative z-10`}>
                  <item.icon size={32} strokeWidth={2.5} />
                </div>
                <div className="mt-6 space-y-2 relative z-10">
                  <h3 className="text-2xl font-black text-sky-900 uppercase tracking-tight">{item.title}</h3>
                  <p className="text-sky-600 text-sm font-black leading-relaxed italic">{item.desc}</p>
                </div>
              </Link>
            ))}
          </section>

          {/* Chat Interface Section */}
          <section className="flex-1 bg-white/95 backdrop-blur-2xl rounded-5xl border border-sky-100 shadow-2xl overflow-hidden flex flex-col min-h-[600px] mb-10 relative">
            <div className="p-8 border-b border-sky-100 bg-sky-50/50 flex items-center justify-between relative z-10">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-sky-600 text-white rounded-3xl flex items-center justify-center shadow-xl">
                  <Bot size={32} strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="font-black text-sky-900 uppercase tracking-tighter text-lg">Asisten CPI</h3>
                  <p className="text-[10px] text-sky-600 font-black flex items-center gap-2 uppercase tracking-[0.2em]">
                    <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse shadow-sm shadow-emerald-200"></span> System Online
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="px-4 py-2 rounded-2xl font-black text-xs uppercase tracking-tight flex items-center gap-2 bg-sky-100 text-sky-900 border border-sky-200">
                  <span className="w-2 h-2 rounded-full bg-sky-500"></span>
                  Chat Mode
                </div>
                <Sparkles className="text-sky-300 animate-pulse" size={32} strokeWidth={2.5} />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-12 space-y-10 bg-gradient-to-b from-sky-50/20 to-white/20 relative z-10">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-4 duration-700`}>
                  <div className={`max-w-[80%] p-8 rounded-4xl shadow-2xl relative ${
                    msg.role === 'user' 
                      ? 'bg-sky-600 text-white rounded-tr-sm shadow-sky-200/50' 
                      : 'bg-white text-sky-900 rounded-tl-sm border border-sky-100'
                  }`}>
                    <p className="text-[16px] leading-relaxed font-black whitespace-pre-wrap">{msg.text}</p>
                    
                    {msg.role === 'bot' && renderBookingButton(msg)}

                    <div className={`text-[10px] mt-6 font-black uppercase tracking-[0.2em] flex items-center gap-2 ${msg.role === 'user' ? 'text-white/60' : 'text-sky-300'}`}>
                      <Clock size={12} strokeWidth={3} />
                      {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white p-8 rounded-4xl rounded-tl-sm shadow-2xl border border-sky-100">
                    <div className="flex gap-3">
                      <span className="w-3 h-3 bg-sky-300 rounded-full animate-bounce shadow-sm"></span>
                      <span className="w-3 h-3 bg-sky-300 rounded-full animate-bounce [animation-delay:0.2s] shadow-sm"></span>
                      <span className="w-3 h-3 bg-sky-300 rounded-full animate-bounce [animation-delay:0.4s] shadow-sm"></span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={scrollRef} />
            </div>

            <div className="p-8 bg-sky-50/50 border-t border-sky-100 relative z-10">
              <form onSubmit={handleSend} className="flex gap-6 items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ceritakan perasaanmu hari ini..."
                  className="flex-1 bg-white border-2 border-sky-100 rounded-3xl px-8 py-5 text-sky-900 font-black focus:outline-none focus:ring-4 focus:ring-sky-200/50 focus:border-sky-400 transition-all shadow-inner text-sm italic"
                  disabled={loading}
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="w-16 h-16 bg-sky-600 text-white rounded-3xl flex items-center justify-center hover:bg-sky-700 disabled:opacity-50 disabled:bg-sky-300 transition-all shadow-xl shadow-sky-200 active:scale-95 group"
                >
                  <Send size={24} strokeWidth={2.5} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
              <p className="text-[9px] text-center mt-6 text-sky-400 font-black uppercase tracking-[0.3em] italic">
                Support Bot • Early Emotional Support System • Non-Clinical Support
              </p>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Chat;
