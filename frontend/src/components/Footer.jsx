import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Twitter, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-24 pb-12 px-6 lg:px-24 rounded-t-[60px] relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] -ml-20 -mt-20"></div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 relative z-10">
        {/* Brand Section */}
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white p-1 rounded-2xl flex items-center justify-center">
              <img src="/logo-copin.jpeg" alt="Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <p className="text-xl font-black tracking-tighter uppercase leading-none">Copin</p>
              <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mt-1">Mental Health Node</p>
            </div>
          </div>
          <p className="text-gray-400 text-sm font-medium leading-relaxed italic">
            Platform edukasi dan layanan kesehatan mental profesional yang tervalidasi oleh psikolog klinis terbaik di Indonesia.
          </p>
          <div className="flex items-center gap-4">
            {[Instagram, Twitter, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-8">
          <h4 className="text-sm font-black uppercase tracking-[0.3em] text-blue-400">Navigasi</h4>
          <ul className="space-y-4">
            {[
              { label: 'Fitur Digital', to: '/fitur' },
              { label: 'Layanan Biro', to: '/layanan' },
              { label: 'Keunggulan', to: '/keunggulan' },
              { label: 'Kontak & Jadwal', to: '/kontak' },
              { label: 'Artikel Edukasi', to: '/articles' }
            ].map((link, i) => (
              <li key={i}>
                <Link to={link.to} className="text-gray-400 text-sm font-bold hover:text-white transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full opacity-0 group-hover:opacity-100 transition-all"></span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="space-y-8">
          <h4 className="text-sm font-black uppercase tracking-[0.3em] text-blue-400">Layanan</h4>
          <ul className="space-y-4 text-gray-400 text-sm font-bold">
            <li className="flex items-center gap-3 italic">
              <Heart size={14} className="text-blue-500" /> Chatbot AI 24/7
            </li>
            <li className="flex items-center gap-3 italic">
              <Heart size={14} className="text-blue-500" /> Mental Health Node
            </li>
            <li className="flex items-center gap-3 italic">
              <Heart size={14} className="text-blue-500" /> Konsultasi Privat
            </li>
            <li className="flex items-center gap-3 italic">
              <Heart size={14} className="text-blue-500" /> Assessment Institusi
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="space-y-8">
          <h4 className="text-sm font-black uppercase tracking-[0.3em] text-blue-400">Kontak</h4>
          <ul className="space-y-6">
            <li className="flex items-start gap-4">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-blue-400 shrink-0">
                <Mail size={18} />
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Email</p>
                <p className="text-sm font-bold">support@copin.id</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-blue-400 shrink-0">
                <Phone size={18} />
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">WhatsApp</p>
                <p className="text-sm font-bold">+62 812-3456-7890</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
        <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.4em]">
          © 2024 Corporate Psikologi Indonesia. Secured Infrastructure.
        </p>
        <div className="flex items-center gap-8 text-[10px] text-gray-500 font-black uppercase tracking-widest">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
