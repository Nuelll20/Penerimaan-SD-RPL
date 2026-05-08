import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Calendar, FileCheck, CreditCard, HelpCircle, Check, Users, School, Star } from 'lucide-react';
import { DB } from '../db';

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  const [quotaRemaining, setQuotaRemaining] = useState(0);
  const settings = DB.getSettings();

  useEffect(() => {
    const students = DB.getStudents();
    const approved = students.filter(s => s.status === 'LULUS').length;
    setQuotaRemaining(settings.quotaTotal - approved);
    
    // Simulate real-time update
    const interval = setInterval(() => {
      // Just a small oscillation to show "real-time"
      setQuotaRemaining(prev => Math.max(0, prev));
    }, 30000);
    
    return () => clearInterval(interval);
  }, [settings.quotaTotal]);

  const steps = [
    { title: 'Daftar Akun', desc: 'Lengkapi biodata orang tua dan anak', icon: <Users /> },
    { title: 'Verifikasi', desc: 'Tim kami akan memverifikasi dokumen Anda', icon: <FileCheck /> },
    { title: 'Pengumuman', desc: 'Cek hasil kelulusan secara online', icon: <Star /> },
    { title: 'Daftar Ulang', desc: 'Selesaikan administrasi & ambil perlengkapan', icon: <CreditCard /> },
  ];

  return (
    <div className="flex flex-col bg-background-soft font-sans">
      {/* Hero Section */}
      <section className="relative h-[650px] flex items-center overflow-hidden bg-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/70 to-transparent z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=1200" 
            alt="School background"
            className="w-full h-full object-cover object-center"
          />
        </div>
        
        <div className="container mx-auto px-6 relative z-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-light text-primary rounded-full text-xs font-bold mb-8 uppercase tracking-widest border border-primary/10">
              <School className="w-3.5 h-3.5" /> PENERIMAAN SISWA BARU SD IT CAHAYA
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-extrabold text-slate-900 leading-[1.05] mb-8">
              Tempat Terbaik <br /><span className="text-primary">Bertumbuh</span> & Belajar
            </h1>
            <p className="text-xl text-slate-500 mb-10 max-w-xl leading-relaxed font-medium">
              Mewujudkan generasi cerdas berkarakter melalui pendidikan inklusif dan kurikulum holistik yang menyenangkan.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 items-center">
              <button 
                onClick={onStart}
                className="w-full sm:w-auto px-10 py-4.5 bg-primary text-white font-bold rounded-2xl shadow-blue-glow hover:bg-primary-dark transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 text-lg"
              >
                Mulai Pendaftaran <ChevronRight className="w-5 h-5" />
              </button>
              
              <div className="flex items-center gap-5 px-8 py-3.5 bg-white rounded-2xl border border-soft shadow-soft">
                <div className="text-center">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest border-b border-primary/20 pb-0.5 mb-1">Kuota Tersisa</p>
                  <p className="text-2xl font-display font-black text-slate-800 leading-none">{quotaRemaining}</p>
                </div>
                <div className="w-px h-10 bg-slate-100"></div>
                <p className="text-xs text-slate-500 font-bold">DARI {settings.quotaTotal} KURSI <br />TA 2024/2025</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Alur Pendaftaran */}
      <section className="py-24 bg-background-soft">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
            <div className="max-w-2xl">
              <div className="w-12 h-1.5 bg-primary rounded-full mb-6"></div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 leading-tight">Langkah Mudah <br />Mendaftarkan Buah Hati</h2>
            </div>
            <p className="text-slate-500 max-w-sm font-medium">Sistem PPDB online kami dirancang agar proses admisi berjalan transparan, cepat, dan akurat.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-soft shadow-soft hover:border-primary/20 transition-all group"
              >
                <div className="w-14 h-14 bg-background-soft rounded-2xl flex items-center justify-center mb-6 text-primary shadow-inner group-hover:bg-primary-light transition-colors">
                  <div className="relative">
                    {step.icon}
                    <div className="absolute -top-3 -right-3 w-6 h-6 bg-accent text-[11px] font-black text-slate-900 rounded-full flex items-center justify-center border-2 border-white shadow-sm">{idx + 1}</div>
                  </div>
                </div>
                <h3 className="font-bold text-xl text-slate-800 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-500 font-medium leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Jadwal & Syarat */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10">
            <div>
              <span className="text-primary font-bold text-sm mb-4 block uppercase tracking-widest">Informasi Penting</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 leading-tight">Persiapkan Berkas & <br />Perhatikan Jadwalnya</h2>
            </div>
            
            <div className="space-y-6">
              <div className="flex gap-5 p-6 bg-background-soft rounded-3xl border border-soft">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary shrink-0 shadow-sm border border-slate-100">
                  <Calendar className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-lg">Masa Pendaftaran Online</h4>
                  <p className="text-sm text-slate-500 font-medium mt-1">Gelombang I: 1 Mei - 31 Mei 2024</p>
                  <p className="text-sm text-slate-500 font-medium tracking-tight">Gelombang II: 1 Juni - 30 Juni 2024</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-2">
                {[
                  'Fotokopi Akta Kelahiran',
                  'Fotokopi Kartu Keluarga',
                  'Fotokopi Ijazah TK/RA',
                  'Pas Foto Anak Terbaru',
                  'Surat Keterangan Sehat',
                  'Dokumen Prestasi'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-slate-600 font-semibold group">
                    <div className="w-6 h-6 rounded-lg bg-green-50 flex items-center justify-center text-green-500 shrink-0 border border-green-100 group-hover:bg-green-500 group-hover:text-white transition-all">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="bg-primary rounded-[48px] p-10 md:p-14 text-white relative shadow-blue-glow overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-6">Butuh Panduan?</h3>
              <p className="text-white/80 mb-10 text-lg leading-relaxed font-medium">Panitia PPDB siap melayani Bapak/Ibu setiap hari kerja dari jam 08.00 hingga 15.00 WIB.</p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-5 p-4 bg-white/10 rounded-2xl border border-white/5 backdrop-blur-sm">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-primary text-xl">📱</div>
                  <div>
                    <p className="text-xs text-white/60 font-bold uppercase tracking-widest">WhatsApp Panitia</p>
                    <p className="text-xl font-bold">0812-3456-7890</p>
                  </div>
                </div>
                <div className="flex items-center gap-5 p-4 bg-white/10 rounded-2xl border border-white/5 backdrop-blur-sm">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-primary text-xl">📧</div>
                  <div>
                    <p className="text-xs text-white/60 font-bold uppercase tracking-widest">Email Support</p>
                    <p className="text-xl font-bold">ppdb@sd-itcahaya.sch.id</p>
                  </div>
                </div>
              </div>
              
              <button className="mt-12 w-full py-4.5 bg-accent text-slate-900 font-extrabold rounded-2xl flex items-center justify-center gap-2 hover:bg-accent-dark transition-all transform hover:scale-[1.02] shadow-lg">
                Hubungi Panitia Sekarang <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">Pertanyaan Sering Diajukan (FAQ)</h2>
            <p className="text-slate-500 italic">Kami telah merangkum beberapa pertanyaan untuk memudahkan Anda.</p>
          </div>
          
          <div className="space-y-4">
            {[
              { q: 'Kapan pengumuman hasil seleksi dilakukan?', a: 'Pengumuman biasanya dilakukan 7 hari kerja setelah penutupan gelombang pendaftaran melalui dashboard masing-masing.' },
              { q: 'Apakah ada batasan usia untuk masuk kelas 1 SD?', a: 'Sesuai aturan pemerintah, calon siswa kelas 1 minimal berusia 6 tahun per 1 Juli tahun berjalan.' },
              { q: 'Bisakah saya mengedit data setelah mendaftar?', a: 'Selama status masih "Menunggu Verifikasi", Anda dapat menghubungi admin untuk pembaruan data penting.' },
              { q: 'Berapa biaya pendaftaran awal?', a: 'Biaya pendaftaran adalah gratis. Biaya hanya dikenakan saat daftar ulang setelah dinyatakan lulus.' }
            ].map((item, i) => (
              <details key={i} className="bg-white rounded-xl border border-slate-200 overflow-hidden group">
                <summary className="p-4 font-bold flex justify-between items-center cursor-pointer list-none hover:bg-slate-50 transition-colors">
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-primary" /> {item.q}
                  </span>
                  <ChevronRight className="w-5 h-5 group-open:rotate-90 transition-transform" />
                </summary>
                <div className="p-4 pt-0 text-slate-600 text-sm leading-relaxed bg-slate-50/50">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
