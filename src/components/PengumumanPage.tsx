import React, { useState } from 'react';
import { Search, ChevronRight, CheckCircle2, XCircle, Printer, Download, ArrowRight, Star, AlertCircle, HelpCircle, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { DB } from '../db';
import { ChildData } from '../types';
import { cn } from '../lib/utils';

export default function PengumumanPage() {
  const [regNumber, setRegNumber] = useState('');
  const [result, setResult] = useState<ChildData | null>(null);
  const [isSearched, setIsSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regNumber) return;
    
    setLoading(true);
    setError('');
    setIsSearched(false);
    setResult(null);

    setTimeout(() => {
      const students = DB.getStudents();
      const student = students.find(s => s.registrationNumber.toLowerCase() === regNumber.toLowerCase());

      if (student) {
        setResult(student);
        setIsSearched(true);
        if (student.status === 'LULUS') {
          confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#3B82F6', '#FBBF24', '#10B981']
          });
        }
      } else {
        setError('Nomor pendaftaran tidak ditemukan. Silakan periksa kembali.');
      }
      setLoading(false);
    }, 1000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="py-24 px-4 bg-background-soft min-h-[calc(100vh-140px)] flex flex-col items-center">
      <div className="max-w-2xl w-full text-center mb-16">
        <div className="w-16 h-1 bg-primary rounded-full mx-auto mb-8"></div>
        <h1 className="text-4xl md:text-5xl font-display font-black text-slate-900 mb-6 leading-tight">Pengumuman <br />Hasil Seleksi PPDB</h1>
        <p className="text-lg text-slate-500 max-w-md mx-auto font-medium">Masukkan nomor pendaftaran untuk melihat status kelulusan putra/putri Anda.</p>
      </div>

      <div className="max-w-md w-full mb-16">
        <form onSubmit={handleSearch} className="relative group p-1 bg-white rounded-[24px] shadow-soft border border-soft">
          <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none text-slate-300 group-focus-within:text-primary transition-colors">
            <Search className="w-6 h-6" />
          </div>
          <input 
            type="text" 
            placeholder="PPDB20241234"
            className="w-full pl-14 pr-44 py-5 bg-transparent rounded-2xl focus:outline-none font-bold text-xl placeholder:text-slate-200 uppercase tracking-widest"
            value={regNumber}
            onChange={(e) => setRegNumber(e.target.value)}
          />
          <button 
            type="submit"
            disabled={loading}
            className="absolute right-2 top-2 bottom-2 px-8 bg-primary text-white font-bold rounded-2xl shadow-blue-glow hover:bg-primary-dark transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {loading ? <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div> : 'Cek Status'}
          </button>
        </form>
        {error && (
          <motion.p 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-red-500 text-sm font-bold mt-4 flex items-center justify-center gap-2 bg-red-50 py-2 rounded-xl border border-red-100"
          >
            <AlertCircle className="w-4 h-4" /> {error}
          </motion.p>
        )}
      </div>

      <AnimatePresence>
        {isSearched && result && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            className="max-w-xl w-full"
          >
            <div className={cn(
              "rounded-[48px] shadow-blue-glow p-10 md:p-14 relative overflow-hidden bg-white border border-soft",
              result.status === 'LULUS' ? "ring-8 ring-green-50/50" : 
              result.status === 'TIDAK_LULUS' ? "ring-8 ring-red-50/50" : ""
            )}>
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="mb-10">
                  {result.status === 'LULUS' ? (
                    <div className="w-28 h-28 bg-green-50 rounded-[32px] flex items-center justify-center text-green-500 mb-4 shadow-inner border border-green-100">
                      <Star className="w-14 h-14 fill-green-500" />
                    </div>
                  ) : result.status === 'TIDAK_LULUS' ? (
                    <div className="w-28 h-28 bg-red-50 rounded-[32px] flex items-center justify-center text-red-500 mb-4 shadow-inner border border-red-100">
                      <XCircle className="w-14 h-14" />
                    </div>
                  ) : (
                    <div className="w-28 h-28 bg-slate-50 rounded-[32px] flex items-center justify-center text-slate-300 mb-4 shadow-inner border border-slate-100">
                      <HelpCircle className="w-14 h-14" />
                    </div>
                  )}
                </div>

                <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mb-4">HASIL SELEKSI AKADEMIK</p>
                <h2 className="text-4xl font-display font-black text-slate-900 mb-3 tracking-tight">{result.fullName}</h2>
                <div className="flex items-center gap-3 mb-10">
                  <span className="text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-100 uppercase tracking-widest">{result.registrationNumber}</span>
                  <span className="w-1.5 h-1.5 bg-slate-200 rounded-full"></span>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-tight">{result.previousSchool}</span>
                </div>

                <div className={cn(
                  "inline-block px-12 py-6 rounded-[32px] mb-12 w-full",
                  result.status === 'LULUS' ? "bg-green-500 text-white shadow-xl shadow-green-500/20" : 
                  result.status === 'TIDAK_LULUS' ? "bg-red-500 text-white shadow-xl shadow-red-500/20" : "bg-slate-100 text-slate-500"
                )}>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-2 opacity-80">STATUS AKHIR:</p>
                  <h3 className="text-5xl font-display font-black tracking-tighter">
                    {result.status === 'LULUS' ? 'LULUS' : 
                     result.status === 'TIDAK_LULUS' ? 'TIDAK LULUS' : 'PROSES'}
                  </h3>
                </div>

                {result.status === 'LULUS' ? (
                  <div className="space-y-8 w-full">
                    <div className="p-8 bg-green-50/50 rounded-[32px] border border-green-100/50 text-left relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-4 opacity-5"><CheckCircle2 className="w-20 h-20" /></div>
                      <h4 className="font-bold text-green-900 text-lg mb-4 flex items-center gap-2">Langkah Selanjutnya:</h4>
                      <ul className="text-sm text-green-700 space-y-4 font-semibold">
                        <li className="flex items-start gap-3">
                          <span className="w-6 h-6 bg-white rounded-lg flex items-center justify-center shrink-0 shadow-sm text-[10px]">01</span>
                          <span>Silakan login ke dashboard orang tua untuk menyelesaikan administrasi.</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="w-6 h-6 bg-white rounded-lg flex items-center justify-center shrink-0 shadow-sm text-[10px]">02</span>
                          <span>Pengambilan perlengkapan sekolah pada tanggal 10-12 Juli 2024.</span>
                        </li>
                      </ul>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-5">
                      <button onClick={handlePrint} className="flex-1 py-4 bg-slate-900 text-white font-bold rounded-2xl flex items-center justify-center gap-3 hover:bg-slate-800 transition-all shadow-lg active:scale-95">
                        <Printer className="w-5 h-5 opacity-50" /> Cetak Kartu
                      </button>
                      <button className="flex-1 py-4 bg-primary text-white font-bold rounded-2xl flex items-center justify-center gap-3 hover:bg-primary-dark transition-all shadow-blue-glow active:scale-95">
                        Daftar Ulang <ArrowRight className="w-5 h-5 opacity-50" />
                      </button>
                    </div>
                  </div>
                ) : result.status === 'TIDAK_LULUS' ? (
                  <div className="space-y-8 w-full">
                    <div className="p-8 bg-slate-50 rounded-[32px] border border-soft text-left italic">
                      <h4 className="font-bold text-slate-400 not-italic uppercase text-[10px] tracking-widest mb-4">Catatan Panitia:</h4>
                      <p className="text-sm text-slate-600 leading-relaxed font-medium">
                        "{result.rejectionReason || 'Mohon maaf, pendaftaran Anda belum dapat kami teruskan ke tahap selanjutnya dikarenakan keterbatasan kuota tahun ini. Kami mendoakan yang terbaik untuk masa depan Ananda.'}"
                      </p>
                    </div>
                    <p className="text-xs text-slate-400 px-6 font-bold uppercase tracking-widest leading-loose">Pendaftaran Gelombang II akan dibuka pada 1 Agustus 2024</p>
                  </div>
                ) : (
                   <div className="p-10 bg-slate-50 rounded-[32px] border border-soft text-center">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm"><Clock className="w-6 h-6 text-primary" /></div>
                      <p className="text-sm text-slate-500 font-bold leading-relaxed px-4 italic">"Berkas pendaftaran sedang dalam proses validasi. Silakan periksa kembali halaman ini beberapa jam lagi."</p>
                   </div>
                )}
              </div>
            </div>
            
            <div className="mt-8 p-6 bg-slate-50 rounded-[32px] border border-soft text-center">
               <p className="text-[10px] text-slate-400 font-bold uppercase mb-2 tracking-[0.2em]">Penting</p>
               <p className="text-[11px] text-slate-500 font-medium leading-relaxed">Pastikan data yang tertera di atas sesuai dengan dokumen asli Anda. Jika ada kekeliruan nama atau identitas, segera lapor ke admin melalui WhatsApp Panitia.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
