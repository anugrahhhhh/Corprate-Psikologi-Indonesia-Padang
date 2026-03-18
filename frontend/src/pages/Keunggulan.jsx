import React, { useState, useEffect } from 'react';
import PublicNavbar from '../components/PublicNavbar';
import * as LucideIcons from 'lucide-react';
import api from '../api/axios';
import { Loader2, ShieldCheck, CheckCircle } from 'lucide-react';
import Footer from '../components/Footer';

const DynamicIcon = ({ name, className }) => {
  const Icon = LucideIcons[name] || LucideIcons.HelpCircle;
  return <Icon className={className} />;
};

const Keunggulan = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLanding();
  }, []);

  const fetchLanding = async () => {
    try {
      const res = await api.get('/landing');
      setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
    </div>
  );

  const { sections, advantages } = data || {};
  const keunggulanSec = sections?.keunggulan || {};

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      <PublicNavbar />
      
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-12">
              <div className="space-y-6">
                <span className="text-blue-600 font-black uppercase text-xs tracking-[0.5em] flex items-center gap-3">
                  <span className="w-10 h-0.5 bg-blue-600"></span>
                  Why Choose Us
                </span>
                <h2 className="text-6xl font-black tracking-tighter text-gray-900 leading-tight uppercase italic">
                  {keunggulanSec.title || 'Keunggulan Kami'}
                </h2>
                <p className="text-2xl text-gray-500 font-bold leading-relaxed opacity-80 tracking-tight italic">
                  {keunggulanSec.subtitle || 'Kepercayaan Anda adalah prioritas kami dalam memberikan dukungan kesehatan mental.'}
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center gap-6 p-8 bg-blue-50/50 rounded-4xl border border-blue-100 shadow-sm group hover:scale-105 transition-all cursor-pointer">
                  <CheckCircle size={40} className="text-blue-600" strokeWidth={3} />
                  <div>
                    <p className="text-lg font-black text-gray-900 uppercase">Tervalidasi Psikolog</p>
                    <p className="text-sm font-bold text-gray-500 italic">Konten dan layanan diawasi oleh profesional.</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 p-8 bg-blue-50/50 rounded-4xl border border-blue-100 shadow-sm group hover:scale-105 transition-all cursor-pointer">
                  <ShieldCheck size={40} className="text-blue-600" strokeWidth={3} />
                  <div>
                    <p className="text-lg font-black text-gray-900 uppercase">Data Aman & Rahasia</p>
                    <p className="text-sm font-bold text-gray-500 italic">Keamanan data Anda adalah standar utama kami.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {advantages?.map((adv, i) => (
                <div key={i} className="p-12 bg-white border border-gray-100 rounded-[50px] shadow-sm hover:shadow-2xl hover:translate-y-[-10px] transition-all duration-700 group relative overflow-hidden">
                  <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mb-10 group-hover:rotate-6 transition-all relative z-10">
                    <DynamicIcon name={adv.icon || 'ShieldCheck'} className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 mb-6 relative z-10 tracking-tight uppercase leading-none">{adv.title}</h3>
                  <p className="text-gray-500 leading-relaxed font-bold italic relative z-10 text-base">
                    {adv.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Keunggulan;
