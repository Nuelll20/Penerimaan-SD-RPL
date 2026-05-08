import React, { useState } from 'react';
import { User as UserIcon, Phone, Mail, Lock, Users, Upload, ChevronRight, ChevronLeft, Check, Camera, MousePointer2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DB } from '../db';
import { User, ChildData, RegistrationStatus } from '../types';

interface RegisterPageProps {
  onRegister: (user: User) => void;
  onSwitch: () => void;
}

export default function RegisterPage({ onRegister, onSwitch }: RegisterPageProps) {
  const [step, setStep] = useState(1);
  const [parentData, setParentData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    childCount: 1,
  });

  const [children, setChildren] = useState<Partial<ChildData>[]>([
    { fullName: '', birthDate: '', gender: 'L', previousSchool: '', fatherName: '', motherName: '', address: '' }
  ]);

  const [loading, setLoading] = useState(false);

  // Parent form validation logic (simplified)
  const isParentFormValid = 
    parentData.fullName && 
    parentData.email && 
    parentData.phone && 
    parentData.password && 
    parentData.password === parentData.confirmPassword;

  const handleNext = () => {
    if (step === 1 && isParentFormValid) {
      // Adjust children array size
      const currentChildren = [...children];
      if (parentData.childCount > currentChildren.length) {
        for (let i = currentChildren.length; i < parentData.childCount; i++) {
          currentChildren.push({ fullName: '', birthDate: '', gender: 'L', previousSchool: '', fatherName: parentData.fullName, motherName: '', address: '' });
        }
      } else {
        currentChildren.splice(parentData.childCount);
      }
      setChildren(currentChildren);
      setStep(2);
    }
  };

  const handleChildChange = (index: number, field: keyof ChildData, value: any) => {
    const updatedChildren = [...children];
    updatedChildren[index] = { ...updatedChildren[index], [field]: value };
    setChildren(updatedChildren);
  };

  const handlePhotoUpload = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleChildChange(index, 'photoBase64', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const users = DB.getUsers();
      const students = DB.getStudents();
      
      const userId = `u-${Date.now()}`;
      const childDocs: ChildData[] = children.map((c, i) => ({
        ...c as ChildData,
        id: `c-${Date.now()}-${i}`,
        registrationNumber: `PPDB2024${Math.floor(1000 + Math.random() * 9000)}`,
        status: 'MENUNGGU_VERIFIKASI',
        paymentStatus: 'BELUM_BAYAR',
      }));

      const newUser: User = {
        id: userId,
        fullName: parentData.fullName,
        email: parentData.email,
        phone: parentData.phone,
        password: parentData.password,
        role: 'ORANG_TUA',
        children: childDocs.map(c => c.id),
      };

      DB.setUsers([...users, newUser]);
      DB.setStudents([...students, ...childDocs]);
      DB.addLog({
        userId,
        action: 'REGISTER',
        details: `User ${newUser.fullName} registered with ${childDocs.length} children`,
      });

      onRegister(newUser);
    }, 1500);
  };

  return (
    <div className="py-20 px-4 bg-background-soft min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Progress Stepper */}
        <div className="flex items-center justify-center mb-16 relative">
          <div className="flex items-center gap-6 z-10">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black transition-all ${step >= 1 ? 'bg-primary text-white shadow-blue-glow' : 'bg-white text-slate-300 border border-soft'}`}>1</div>
            <div className={`w-24 h-1 rounded-full transition-all ${step >= 2 ? 'bg-primary' : 'bg-slate-200'}`}></div>
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black transition-all ${step >= 2 ? 'bg-primary text-white shadow-blue-glow' : 'bg-white text-slate-300 border border-soft'}`}>2</div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[40px] shadow-soft border border-soft overflow-hidden"
        >
          {step === 1 ? (
            <div className="p-10 md:p-14">
              <div className="text-center mb-12">
                <div className="w-16 h-1 bg-primary rounded-full mx-auto mb-6"></div>
                <h2 className="text-4xl font-display font-bold text-slate-900 leading-tight">Data Orang Tua / Wali</h2>
                <p className="text-slate-500 mt-2 font-medium">Langkah awal untuk memulai pendaftaran putra-putri Anda.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Nama Lengkap Orang Tua</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-300 group-focus-within:text-primary transition-colors"><UserIcon className="w-5 h-5" /></div>
                    <input 
                      type="text"
                      placeholder="Nama Sesuai KTP"
                      className="block w-full pl-12 pr-4 py-4 bg-slate-50 border border-soft rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium placeholder:text-slate-300"
                      value={parentData.fullName}
                      onChange={(e) => setParentData({...parentData, fullName: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">WhatsApp Aktif</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-300 group-focus-within:text-primary transition-colors"><Phone className="w-5 h-5" /></div>
                    <input 
                      type="tel"
                      placeholder="0812-xxxx-xxxx"
                      className="block w-full pl-12 pr-4 py-4 bg-slate-50 border border-soft rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium placeholder:text-slate-300"
                      value={parentData.phone}
                      onChange={(e) => setParentData({...parentData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Alamat Email</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-300 group-focus-within:text-primary transition-colors"><Mail className="w-5 h-5" /></div>
                    <input 
                      type="email"
                      placeholder="username@email.com"
                      className="block w-full pl-12 pr-4 py-4 bg-slate-50 border border-soft rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium placeholder:text-slate-300"
                      value={parentData.email}
                      onChange={(e) => setParentData({...parentData, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Jumlah Anak</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-300 group-focus-within:text-primary transition-colors"><Users className="w-5 h-5" /></div>
                    <select 
                      className="block w-full pl-12 pr-10 py-4 bg-slate-50 border border-soft rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-bold appearance-none cursor-pointer"
                      value={parentData.childCount}
                      onChange={(e) => setParentData({...parentData, childCount: parseInt(e.target.value)})}
                    >
                      <option value={1}>1 Anak</option>
                      <option value={2}>2 Anak</option>
                      <option value={3}>3 Anak</option>
                    </select>
                    <ChevronRight className="absolute inset-y-0 right-4 my-auto w-5 h-5 text-slate-300 rotate-90 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Kata Sandi</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-300 group-focus-within:text-primary transition-colors"><Lock className="w-5 h-5" /></div>
                    <input 
                      type="password"
                      placeholder="Min. 6 Karakter"
                      className="block w-full pl-12 pr-4 py-4 bg-slate-50 border border-soft rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium placeholder:text-slate-300"
                      value={parentData.password}
                      onChange={(e) => setParentData({...parentData, password: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Konfirmasi Sandi</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-300 group-focus-within:text-primary transition-colors"><Lock className="w-5 h-5" /></div>
                    <input 
                      type="password"
                      placeholder="Ketik ulang sandi"
                      className="block w-full pl-12 pr-4 py-4 bg-slate-50 border border-soft rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium placeholder:text-slate-300"
                      value={parentData.confirmPassword}
                      onChange={(e) => setParentData({...parentData, confirmPassword: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              {parentData.confirmPassword && parentData.password !== parentData.confirmPassword && (
                <p className="mt-6 text-sm text-red-500 font-bold bg-red-50 px-4 py-2 rounded-xl inline-block border border-red-100">⚠️ Kata sandi tidak cocok!</p>
              )}

              <div className="mt-14 pt-8 border-t border-slate-50 flex justify-between items-center">
                <button onClick={onSwitch} className="text-slate-400 hover:text-primary font-bold transition-colors">Batal & Masuk</button>
                <button 
                  onClick={handleNext}
                  disabled={!isParentFormValid}
                  className="px-10 py-4.5 bg-primary text-white font-bold rounded-2xl shadow-blue-glow hover:bg-primary-dark transition-all disabled:opacity-30 flex items-center gap-3 text-lg group"
                >
                  Lanjut Isi Data Anak <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-10 md:p-14">
              <div className="text-center mb-12">
                <div className="w-16 h-1 bg-primary rounded-full mx-auto mb-6"></div>
                <h2 className="text-4xl font-display font-bold text-slate-900 leading-tight">Biodata Calon Siswa</h2>
                <p className="text-slate-500 mt-2 font-medium">Lengkapi biodata untuk {parentData.childCount} anak yang akan didaftarkan.</p>
              </div>

              <div className="space-y-12">
                {children.map((child, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-8 bg-background-soft rounded-[32px] border border-soft relative"
                  >
                    <div className="absolute -top-4 left-8 px-6 py-1.5 bg-accent font-black text-slate-900 rounded-2xl text-xs uppercase shadow-sm">Anak Ke-{idx+1}</div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                      {/* Photo Upload */}
                      <div className="md:col-span-1 space-y-4">
                        <label className="text-[10px] font-bold text-slate-400 ml-1 uppercase tracking-widest">Foto (3x4)</label>
                        <div className="relative group overflow-hidden bg-white aspect-[3/4] rounded-[24px] border-2 border-dashed border-slate-200 flex items-center justify-center transition-all hover:border-primary shadow-inner">
                          {child.photoBase64 ? (
                            <img src={child.photoBase64} alt="Preview" className="w-full h-full object-cover" />
                          ) : (
                            <div className="text-center p-6 bg-slate-50/50 w-full h-full flex flex-col items-center justify-center">
                              <Camera className="w-12 h-12 text-slate-200 mb-3" />
                              <p className="text-[11px] text-slate-400 font-bold leading-tight">UNGGAH <br /> FOTO</p>
                            </div>
                          )}
                          <input 
                            type="file" 
                            accept="image/*"
                            className="absolute inset-0 opacity-0 cursor-pointer"
                            onChange={(e) => handlePhotoUpload(idx, e)}
                          />
                        </div>
                      </div>

                      {/* Bio Data */}
                      <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Nama Lengkap</label>
                          <input 
                            required
                            type="text"
                            placeholder="Sesuai Akta"
                            className="w-full px-5 py-3.5 bg-white border border-soft rounded-2xl focus:ring-4 focus:ring-primary/5 focus:outline-none focus:border-primary font-medium placeholder:text-slate-200"
                            value={child.fullName}
                            onChange={(e) => handleChildChange(idx, 'fullName', e.target.value)}
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Tanggal Lahir</label>
                          <input 
                            required
                            type="date"
                            className="w-full px-5 py-3.5 bg-white border border-soft rounded-2xl focus:ring-4 focus:ring-primary/5 focus:outline-none focus:border-primary font-bold text-slate-700"
                            value={child.birthDate}
                            onChange={(e) => handleChildChange(idx, 'birthDate', e.target.value)}
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Jenis Kelamin</label>
                          <div className="flex gap-3">
                            <button 
                              type="button"
                              onClick={() => handleChildChange(idx, 'gender', 'L')}
                              className={`flex-1 py-3.5 rounded-2xl border font-bold text-sm transition-all ${child.gender === 'L' ? 'bg-primary text-white border-primary shadow-blue-glow' : 'bg-white text-slate-400 border-soft hover:bg-slate-50'}`}
                            >
                              Laki-laki
                            </button>
                            <button 
                              type="button"
                              onClick={() => handleChildChange(idx, 'gender', 'P')}
                              className={`flex-1 py-3.5 rounded-2xl border font-bold text-sm transition-all ${child.gender === 'P' ? 'bg-primary text-white border-primary shadow-blue-glow' : 'bg-white text-slate-400 border-soft hover:bg-slate-50'}`}
                            >
                              Perempuan
                            </button>
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Asal Sekolah TK</label>
                          <input 
                            required
                            type="text"
                            placeholder="Nama TK/RA Asal"
                            className="w-full px-5 py-3.5 bg-white border border-soft rounded-2xl focus:ring-4 focus:ring-primary/5 focus:outline-none focus:border-primary font-medium placeholder:text-slate-200"
                            value={child.previousSchool}
                            onChange={(e) => handleChildChange(idx, 'previousSchool', e.target.value)}
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Nama Ayah</label>
                          <input 
                            required
                            type="text"
                            placeholder="Ayah Kandung"
                            className="w-full px-5 py-3.5 bg-white border border-soft rounded-2xl focus:ring-4 focus:ring-primary/5 focus:outline-none focus:border-primary font-medium placeholder:text-slate-200"
                            value={child.fatherName}
                            onChange={(e) => handleChildChange(idx, 'fatherName', e.target.value)}
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Nama Ibu</label>
                          <input 
                            required
                            type="text"
                            placeholder="Ibu Kandung"
                            className="w-full px-5 py-3.5 bg-white border border-soft rounded-2xl focus:ring-4 focus:ring-primary/5 focus:outline-none focus:border-primary font-medium placeholder:text-slate-200"
                            value={child.motherName}
                            onChange={(e) => handleChildChange(idx, 'motherName', e.target.value)}
                          />
                        </div>
                        <div className="space-y-1.5 sm:col-span-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Alamat Domisili</label>
                          <textarea 
                            required
                            rows={3}
                            placeholder="Tuliskan alamat lengkap saat ini..."
                            className="w-full px-5 py-4 bg-white border border-soft rounded-3xl focus:ring-4 focus:ring-primary/5 focus:outline-none focus:border-primary font-medium resize-none placeholder:text-slate-200"
                            value={child.address}
                            onChange={(e) => handleChildChange(idx, 'address', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-12 p-6 bg-blue-50 rounded-3xl border border-blue-100 flex gap-5 items-center">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shrink-0 text-primary shadow-sm">📝</div>
                <div className="text-xs text-blue-800 leading-relaxed font-bold">
                  DENGAN MENEKAN TOMBOL DAFTAR, ANDA MENYATAKAN BAHWA DATA DI ATAS ADALAH BENAR. 
                  Tim seleksi akan memverifikasi keaslian dokumen saat proses wawancara.
                </div>
              </div>

              <div className="mt-14 pt-8 border-t border-slate-50 flex justify-between items-center">
                <button type="button" onClick={() => setStep(1)} className="flex items-center gap-2 text-slate-400 font-bold hover:text-primary transition-colors">
                  <ChevronLeft className="w-6 h-6" /> Kembali
                </button>
                <button 
                  type="submit"
                  disabled={loading}
                  className="px-12 py-4.5 bg-primary text-white font-bold rounded-2xl shadow-blue-glow hover:bg-primary-dark transition-all transform hover:-translate-y-1 flex items-center gap-3 text-lg"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                      Memproses...
                    </>
                  ) : (
                    <>Daftar Akun Sekarang <Check className="w-6 h-6 opacity-50" /></>
                  )}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
