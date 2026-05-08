import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  CreditCard, 
  FileText, 
  ChevronRight, 
  ArrowRight,
  Download,
  AlertTriangle,
  Info,
  QrCode,
  Smartphone,
  Building,
  Upload,
  X,
  User as UserIcon
} from 'lucide-react';
import { DB } from '../db';
import { User, ChildData, RegistrationStatus, PaymentStatus } from '../types';
import { cn } from '../lib/utils';
import confetti from 'canvas-confetti';

interface DashboardOrangTuaProps {
  user: User;
  addNotification: (message: string) => void;
}

export default function DashboardOrangTua({ user, addNotification }: DashboardOrangTuaProps) {
  const [children, setChildren] = useState<ChildData[]>([]);
  const [selectedChild, setSelectedChild] = useState<ChildData | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentStep, setPaymentStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'BANK_TRANSFER' | 'QRIS' | 'OFFLINE' | null>(null);
  const [paymentProof, setPaymentProof] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    const allStudents = DB.getStudents();
    const userChildren = allStudents.filter(s => user.children.includes(s.id));
    setChildren(userChildren);
  }, [user.children]);

  const getStatusBadge = (status: RegistrationStatus) => {
    switch (status) {
      case 'MENUNGGU_VERIFIKASI':
        return <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold border border-yellow-200 flex items-center gap-1.5"><Clock className="w-3 h-3" /> Menunggu Verifikasi</span>;
      case 'SEDANG_DIVERIFIKASI':
        return <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold border border-blue-200 flex items-center gap-1.5"><Info className="w-3 h-3" /> Sedang Diverifikasi</span>;
      case 'LULUS':
        return <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold border border-green-200 flex items-center gap-1.5"><CheckCircle2 className="w-3 h-3" /> Lulus Seleksi</span>;
      case 'TIDAK_LULUS':
        return <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold border border-red-200 flex items-center gap-1.5"><AlertCircle className="w-3 h-3" /> Tidak Lulus</span>;
      case 'PERLU_PEMBAYARAN':
        return <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-bold border border-orange-200 flex items-center gap-1.5"><CreditCard className="w-3 h-3" /> Perlu Pembayaran</span>;
      default:
        return null;
    }
  };

  const handleOpenPayment = (child: ChildData) => {
    setSelectedChild(child);
    setShowPaymentModal(true);
    setPaymentStep(1);
    setPaymentMethod(null);
    setPaymentProof(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPaymentProof(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const submitPayment = () => {
    if (!selectedChild || !paymentProof) return;
    setIsUploading(true);

    setTimeout(() => {
      const allStudents = DB.getStudents();
      const updatedStudents = allStudents.map(s => {
        if (s.id === selectedChild.id) {
          return { 
            ...s, 
            paymentStatus: 'MENUNGGU_KONFIRMASI' as PaymentStatus,
            paymentProof: paymentProof 
          };
        }
        return s;
      });
      DB.setStudents(updatedStudents);
      setChildren(updatedStudents.filter(s => user.children.includes(s.id)));
      
      DB.addLog({
        userId: user.id,
        action: 'PAYMENT_UPLOAD',
        details: `Bukti bayar untuk ${selectedChild.fullName} diunggah`,
      });

      addNotification(`Bukti pembayaran ${selectedChild.fullName} berhasil dikirim!`);
      setIsUploading(false);
      setShowPaymentModal(false);
      
      // Trigger confetti if they just paid
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }, 1500);
  };

  return (
    <div className="flex-1 flex overflow-hidden min-h-[calc(100vh-140px)]">
      {/* SIDEBAR NAVIGATION */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-soft p-6 flex-col justify-between shrink-0">
        <div className="space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-primary-light text-primary rounded-xl font-bold transition-all">
             🏠 Beranda Saya
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 rounded-xl font-medium transition-all group">
             📝 <span className="group-hover:text-slate-800 transition-colors">Form Pendaftaran</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 rounded-xl font-medium transition-all group">
             💰 <span className="group-hover:text-slate-800 transition-colors">Pembayaran</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 rounded-xl font-medium transition-all group">
             📄 <span className="group-hover:text-slate-800 transition-colors">Berkas Saya</span>
          </button>
        </div>
        
        <div className="bg-accent-light p-4 rounded-2xl border border-accent/20">
          <p className="text-[10px] font-bold text-accent-dark uppercase tracking-widest mb-1">Bantuan Panitia</p>
          <p className="text-xs text-slate-600 leading-relaxed">Kesulitan mengisi form? Hubungi WhatsApp Panitia:</p>
          <button className="mt-3 w-full py-2 bg-accent hover:bg-accent-dark text-slate-900 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-sm">
             Chat WhatsApp
          </button>
        </div>
      </aside>

      <main className="flex-1 p-4 md:p-8 overflow-y-auto flex flex-col gap-8 bg-background-soft">
        
        {/* HERO WELCOME SECTION */}
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-display font-bold text-slate-900 leading-tight">Halo, Bapak/Ibu {user.fullName.split(' ')[0]}! 👋</h2>
            <p className="text-slate-500 font-medium">Selamat datang kembali di Portal PPDB SD IT Cahaya.</p>
          </div>
          <div className="flex gap-4">
            <div className="bg-white px-6 py-3 rounded-2xl border border-soft shadow-soft flex flex-col justify-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Sisa Kuota</span>
              <span className="text-xl font-bold text-primary">42 / 120</span>
            </div>
            <button className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-blue-glow transition-all">
              <span>+</span> Daftar Anak Baru
            </button>
          </div>
        </section>

        {/* PROGRESS STEP - Simplified version for the whole flow */}
        <div className="bg-white p-6 rounded-3xl border border-soft shadow-soft">
          <div className="flex justify-between items-center mb-8">
             <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <span className="w-2 h-6 bg-primary rounded-full"></span>
              Alur Pendaftaran Anda
             </h3>
             <span className="text-xs font-medium text-slate-400 italic">Update terakhir: Hari ini, 10:24</span>
          </div>
          <div className="relative flex items-center justify-between px-4 md:px-10">
            <div className="absolute h-0.5 bg-slate-100 left-20 right-20 z-0"></div>
            <div className="absolute h-0.5 bg-primary left-20 w-[40%] z-0"></div>
            
            {[
              { label: 'Akun Dibuat', status: 'Selesai', active: false, done: true, icon: '✓' },
              { label: 'Verifikasi Berkas', status: 'Proses', active: true, done: false, icon: '2' },
              { label: 'Hasil Seleksi', status: 'Menunggu', active: false, done: false, icon: '3' },
              { label: 'Daftar Ulang', status: 'Belum', active: false, done: false, icon: '4' }
            ].map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center gap-3">
                <div className={cn(
                  "w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center font-bold transition-all",
                  step.done ? "bg-primary text-white shadow-lg shadow-blue-100" :
                  step.active ? "bg-primary text-white shadow-lg shadow-blue-100 ring-8 ring-primary-light" :
                  "bg-white border-2 border-slate-200 text-slate-300"
                )}>
                  {step.icon}
                </div>
                <div className="text-center hidden sm:block">
                  <p className={cn("text-[11px] font-bold", step.done || step.active ? "text-slate-800" : "text-slate-400")}>{step.label}</p>
                  <p className={cn("text-[10px] uppercase font-bold tracking-tight", step.active ? "text-primary" : "text-slate-400")}>{step.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CHILDREN LIST */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {children.map((child, idx) => (
            <motion.div 
              key={child.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-3xl border border-soft shadow-soft p-6 flex flex-col gap-6 hover:border-primary/30 transition-all group"
            >
              <div className="flex justify-between items-start">
                <div className="flex gap-4">
                  <div className="w-16 h-16 bg-slate-100 rounded-2xl overflow-hidden border border-slate-100 group-hover:shadow-inner transition-shadow text-slate-300 flex items-center justify-center">
                    {child.photoBase64 ? (
                      <img src={child.photoBase64} alt={child.fullName} className="w-full h-full object-cover" />
                    ) : (
                      <UserIcon className="w-8 h-8" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-lg leading-tight">{child.fullName}</h4>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-1">ID: {child.registrationNumber}</p>
                  </div>
                </div>
                {getStatusBadge(child.status)}
              </div>

              <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-50">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Tanggal Lahir</p>
                  <p className="text-sm font-semibold text-slate-700">{new Date(child.birthDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Jenis Kelamin</p>
                  <p className="text-sm font-semibold text-slate-700">{child.gender === 'L' ? 'Laki-laki' : 'Perempuan'}</p>
                </div>
              </div>

              <div className="flex gap-3">
                {child.status === 'LULUS' && child.paymentStatus === 'BELUM_BAYAR' ? (
                  <button 
                    onClick={() => handleOpenPayment(child)}
                    className="flex-1 py-3 bg-primary text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-100 hover:bg-primary-dark transition-all flex items-center justify-center gap-2"
                  >
                     Bayar Daftar Ulang
                  </button>
                ) : (
                  <button className="flex-1 py-3 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl text-xs font-bold transition-all">
                    Lihat Detail Data
                  </button>
                )}
                
                <button className="flex-1 py-3 bg-primary-light text-primary rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-blue-100 transition-all">
                  <span>📂</span> Lengkapi Berkas
                </button>
              </div>
            </motion.div>
          ))}

          {/* EMPTY STATE PROMPT */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: children.length * 0.1 }}
            className="bg-background-soft border-2 border-dashed border-slate-200 rounded-3xl p-8 flex flex-col items-center justify-center text-center gap-4 group hover:bg-white hover:border-primary/40 transition-all cursor-pointer"
          >
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-3xl text-slate-300 shadow-sm group-hover:scale-110 transition-transform">
              👶
            </div>
            <div>
              <h4 className="font-bold text-slate-500 group-hover:text-slate-800 transition-colors">Daftarkan Anak Lain?</h4>
              <p className="text-xs text-slate-400 max-w-[200px] mx-auto mt-1">Anda bisa mendaftarkan beberapa anak dalam satu akun orang tua.</p>
            </div>
            <button className="px-8 py-3 bg-white border border-slate-200 text-slate-600 rounded-xl text-xs font-bold shadow-sm hover:border-primary hover:text-primary transition-all">
              + Tambah Data Anak
            </button>
          </motion.div>
        </div>
      </main>

      {/* Payment Modal */}
      <AnimatePresence>
        {showPaymentModal && selectedChild && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPaymentModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[32px] shadow-2xl overflow-hidden"
            >
              <div className="p-8">
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h2 className="text-2xl font-display font-black text-slate-900">Pembayaran Daftar Ulang</h2>
                    <p className="text-sm text-slate-500">Siswa: <span className="font-bold text-slate-700">{selectedChild.fullName}</span></p>
                  </div>
                  <button 
                    onClick={() => setShowPaymentModal(false)}
                    className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {paymentStep === 1 ? (
                  <div className="space-y-6">
                    <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                      <div className="flex justify-between mb-4">
                        <span className="text-slate-500 text-sm">SPP & Administrasi</span>
                        <span className="font-bold">Rp 1.500.000</span>
                      </div>
                      <div className="flex justify-between mb-4">
                        <span className="text-slate-500 text-sm">Seragam & Buku</span>
                        <span className="font-bold">Rp 2.250.000</span>
                      </div>
                      <div className="h-px bg-slate-200 mb-4"></div>
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-900">Total Pembayaran</span>
                        <span className="text-2xl font-display font-black text-primary">Rp 3.750.000</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <p className="text-sm font-bold text-slate-700">Pilih Metode Pembayaran:</p>
                      <button 
                        onClick={() => setPaymentMethod('BANK_TRANSFER')}
                        className={cn("w-full p-4 rounded-xl border flex items-center gap-4 transition-all", 
                          paymentMethod === 'BANK_TRANSFER' ? "bg-primary/10 border-primary ring-2 ring-primary/20" : "bg-white border-slate-200 hover:border-slate-300")}
                      >
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-primary"><Building className="w-6 h-6" /></div>
                        <div className="text-left">
                          <p className="font-bold text-sm">Transfer Antar Bank</p>
                          <p className="text-[10px] text-slate-500">Virtual Account / Transfer Manual</p>
                        </div>
                      </button>
                      <button 
                        onClick={() => setPaymentMethod('QRIS')}
                        className={cn("w-full p-4 rounded-xl border flex items-center gap-4 transition-all", 
                          paymentMethod === 'QRIS' ? "bg-primary/10 border-primary ring-2 ring-primary/20" : "bg-white border-slate-200 hover:border-slate-300")}
                      >
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600"><QrCode className="w-6 h-6" /></div>
                        <div className="text-left">
                          <p className="font-bold text-sm">OVO, GoPay, Dana, LinkAja (QRIS)</p>
                          <p className="text-[10px] text-slate-500">Scan QR Code praktis & otomatis</p>
                        </div>
                      </button>
                      <button 
                        onClick={() => setPaymentMethod('OFFLINE')}
                        className={cn("w-full p-4 rounded-xl border flex items-center gap-4 transition-all", 
                          paymentMethod === 'OFFLINE' ? "bg-primary/10 border-primary ring-2 ring-primary/20" : "bg-white border-slate-200 hover:border-slate-300")}
                      >
                        <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600"><Smartphone className="w-6 h-6" /></div>
                        <div className="text-left">
                          <p className="font-bold text-sm">Bayar Langsung di Sekolah</p>
                          <p className="text-[10px] text-slate-500">Datang ke tata usaha di jam kerja</p>
                        </div>
                      </button>
                    </div>

                    <button 
                      disabled={!paymentMethod}
                      onClick={() => setPaymentStep(2)}
                      className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-xl shadow-primary/20 hover:bg-primary-dark transition-all disabled:opacity-30 disabled:grayscale"
                    >
                      Lanjut ke Instruksi Bayar
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {paymentMethod === 'BANK_TRANSFER' && (
                      <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center">
                        <p className="text-xs text-slate-500 font-bold uppercase mb-2">Transfer ke Rekening BCA</p>
                        <div className="flex items-center justify-center gap-4 mb-4">
                          <span className="text-2xl font-black font-display tracking-wider">88019-9922-881</span>
                          <button className="text-[10px] font-black uppercase text-primary border border-primary px-2 py-1 rounded-md hover:bg-primary hover:text-white transition-colors">Salin</button>
                        </div>
                        <p className="text-xs text-slate-400 uppercase">a.n. Yayasan Pendidikan Maju Sejahtera</p>
                      </div>
                    )}

                    {paymentMethod === 'QRIS' && (
                      <div className="bg-white p-6 rounded-2xl border-2 border-slate-100 flex flex-col items-center">
                        <div className="w-48 h-48 bg-slate-100 rounded-xl mb-4 flex items-center justify-center border border-slate-200 overflow-hidden shadow-inner">
                          <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=SD-MAJU-SEJATRE-PPDB" alt="QRIS Code" className="w-full h-full p-2" />
                        </div>
                        <p className="text-xs font-bold text-slate-500">Scan QRIS melalui aplikasi e-wallet Anda</p>
                      </div>
                    )}

                    <div className="space-y-4">
                      <p className="text-sm font-bold text-slate-700">Upload Bukti Transfer:</p>
                      <div className="relative group rounded-2xl border-2 border-dashed border-slate-300 p-8 flex flex-col items-center justify-center hover:border-primary transition-colors bg-slate-50/50">
                        {paymentProof ? (
                          <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-200">
                            <img src={paymentProof} alt="Bukti Pembayaran" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <button onClick={() => setPaymentProof(null)} className="p-2 bg-white rounded-full text-red-500 shadow-xl"><X className="w-5 h-5" /></button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <Upload className="w-10 h-10 text-slate-300 mb-2" />
                            <p className="text-sm font-bold text-slate-500">Klik untuk pilih gambar</p>
                            <p className="text-[10px] text-slate-400 uppercase mt-1">JPG, PNG atau PDF (Maks. 2MB)</p>
                          </>
                        )}
                        <input 
                          type="file" 
                          accept="image/*"
                          className="absolute inset-0 opacity-0 cursor-pointer"
                          onChange={handleFileChange}
                        />
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button 
                        onClick={() => setPaymentStep(1)}
                        className="flex-1 py-4 text-slate-500 font-bold hover:bg-slate-50 rounded-xl transition-colors border border-slate-200"
                      >
                        Batal
                      </button>
                      <button 
                        disabled={!paymentProof || isUploading}
                        onClick={submitPayment}
                        className={cn("flex-[2] py-4 bg-primary text-white font-bold rounded-xl shadow-xl shadow-primary/20", 
                          (isUploading || !paymentProof) ? "opacity-50" : "hover:bg-primary-dark transition-all transform hover:-translate-y-1")}
                      >
                        {isUploading ? "Mengirim..." : "Kirim Konfirmasi"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
