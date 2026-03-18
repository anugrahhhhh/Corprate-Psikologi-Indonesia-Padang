import React, { useState, useEffect } from 'react';
import PublicNavbar from '../components/PublicNavbar';
import * as LucideIcons from 'lucide-react';
import api from '../api/axios';
import { Loader2, Mail, Phone, Clock, MapPin } from 'lucide-react';
import Footer from '../components/Footer';

const KontakJadwal = () => {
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

  const { sections, operational_hours } = data || {};
  const contactSec = sections?.contact || {};

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      <PublicNavbar />
      
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
            <div className="space-y-16">
              <div className="space-y-8">
                <span className="text-blue-600 font-black uppercase text-xs tracking-[0.5em] flex items-center gap-3">
                  <span className="w-10 h-0.5 bg-blue-600"></span>
                  Get in Touch
                </span>
                <h2 className="text-6xl font-black tracking-tighter text-gray-900 leading-none uppercase italic">
                  {contactSec.title || 'Hubungi Kami'}
                </h2>
                <p className="text-2xl text-gray-500 font-bold leading-relaxed opacity-80 tracking-tight italic">
                  {contactSec.subtitle || 'Kami siap mendengarkan dan membantu Anda kapan saja.'}
                </p>
              </div>
              
              <div className="space-y-8">
                <div className="flex items-center gap-8 p-10 bg-white border border-gray-100 rounded-[50px] shadow-sm group hover:shadow-2xl hover:translate-x-4 transition-all duration-500">
                  <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center group-hover:rotate-6 transition-all">
                    <Mail size={32} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Email Official</p>
                    <p className="text-2xl font-black text-gray-900 tracking-tight">support@copin.id</p>
                  </div>
                </div>
                <div className="flex items-center gap-8 p-10 bg-white border border-gray-100 rounded-[50px] shadow-sm group hover:shadow-2xl hover:translate-x-4 transition-all duration-500">
                  <div className="w-20 h-20 bg-green-50 text-green-600 rounded-3xl flex items-center justify-center group-hover:rotate-6 transition-all">
                    <Phone size={32} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">WhatsApp Hub</p>
                    <p className="text-2xl font-black text-gray-900 tracking-tight">+62 812-3456-7890</p>
                  </div>
                </div>
                <div className="flex items-center gap-8 p-10 bg-white border border-gray-100 rounded-[50px] shadow-sm group hover:shadow-2xl hover:translate-x-4 transition-all duration-500">
                  <div className="w-20 h-20 bg-amber-50 text-amber-600 rounded-3xl flex items-center justify-center group-hover:rotate-6 transition-all">
                    <MapPin size={32} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Head Office</p>
                    <p className="text-xl font-black text-gray-900 tracking-tight italic opacity-90">Jakarta, Indonesia</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50/50 p-16 rounded-[60px] border border-gray-100 shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100/20 rounded-full -mr-32 -mt-32 blur-3xl animate-pulse"></div>
              <h3 className="text-3xl font-black text-gray-900 mb-12 flex items-center gap-6 uppercase tracking-tighter relative z-10">
                <Clock className="text-blue-600" size={36} /> Jam Operasional
              </h3>
              <div className="space-y-6 relative z-10">
                {operational_hours?.map((h, i) => (
                  <div key={i} className="flex items-center justify-between py-6 border-b border-gray-100 last:border-0 hover:translate-x-2 transition-transform">
                    <span className="text-lg font-black text-gray-600 uppercase tracking-widest">{h.day}</span>
                    <div className="text-right">
                      {h.open ? (
                        <div className="flex flex-col items-end">
                          <span className="text-xl font-black text-blue-600 tracking-tight">{h.open} - {h.close}</span>
                          <span className="text-[10px] text-gray-400 font-bold italic">By Appointment</span>
                        </div>
                      ) : (
                        <span className="text-lg font-black text-red-400 uppercase tracking-widest bg-red-50 px-6 py-2 rounded-2xl">{h.note || 'Tutup'}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-16 p-8 bg-blue-600 text-white rounded-4xl flex items-center justify-between shadow-2xl shadow-blue-200 cursor-pointer group hover:bg-black transition-all">
                 <div className="space-y-1">
                    <p className="text-xs font-black uppercase tracking-[0.3em] opacity-80">Konsultasi Sekarang</p>
                    <p className="text-xl font-black uppercase">Hubungi Customer Service</p>
                 </div>
                 <LucideIcons.ArrowRight size={32} className="group-hover:translate-x-2 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default KontakJadwal;
