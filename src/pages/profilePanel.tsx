import { useState } from "react";
import api from "../api/axios";
import { User, Mail, Lock, ShieldCheck, Save, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// --- KOMPONEN MODAL MODERN ---
const StatusModal = ({ isOpen, type, message, onClose }: { isOpen: boolean, type: 'success' | 'error', message: string, onClose: () => void }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white rounded-[32px] p-8 max-w-sm w-full shadow-2xl border border-slate-100 text-center"
        >
          <div className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-6 ${type === 'success' ? 'bg-emerald-50 text-emerald-500' : 'bg-rose-50 text-rose-500'}`}>
            {type === 'success' ? <CheckCircle2 size={40} strokeWidth={2.5} /> : <XCircle size={40} strokeWidth={2.5} />}
          </div>
          <h3 className="text-xl font-black text-slate-900 mb-2">
            {type === 'success' ? 'Berhasil!' : 'Ops, Gagal!'}
          </h3>
          <p className="text-slate-500 font-medium leading-relaxed mb-8">
            {message}
          </p>
          <button 
            onClick={onClose}
            className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${type === 'success' ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-100' : 'bg-slate-900 hover:bg-black text-white shadow-lg shadow-slate-200'}`}
          >
            Tutup
          </button>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

export const ProfilePanel = () => {
  const userData = localStorage.getItem('user');
  const user = userData ? JSON.parse(userData) : null;

  // State Form
  const [form, setForm] = useState({
    name: user?.nama || user?.name || '',
    email: user?.email || '',
  });

  const [password, setPassword] = useState({
    oldPassword: '',
    newPassword: '',
  });

  // State UI
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [loadingPassword, setLoadingPassword] = useState(false);
  
  // State Modal
  const [modal, setModal] = useState({
    isOpen: false,
    type: 'success' as 'success' | 'error',
    message: ''
  });

  const showModal = (type: 'success' | 'error', message: string) => {
    setModal({ isOpen: true, type, message });
  };

  const handleUpdateProfile = async () => {
    setLoadingProfile(true);
    try {
      const res = await api.put('/bk-admin/me', {
        nama: form.name,
        email: form.email
      });
      localStorage.setItem('user', JSON.stringify(res.data.data));
      showModal('success', 'Informasi profil Anda telah berhasil diperbarui ke sistem Counselink.');
    } catch (err: any) {
      showModal('error', err.response?.data?.message || 'Terjadi kesalahan saat mencoba memperbarui profil Anda.');
    } finally {
      setLoadingProfile(false);
    }
  };

  const handleUpdatePassword = async () => {
    setLoadingPassword(true);
    try {
      await api.put('/bk-admin/change-password', password);
      showModal('success', 'Keamanan akun Anda terjaga. Password telah berhasil diganti.');
      setPassword({ oldPassword: '', newPassword: '' });
    } catch (err: any) {
      showModal('error', err.response?.data?.message || 'Password lama salah atau terjadi gangguan pada server.');
    } finally {
      setLoadingPassword(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-10">
      
      {/* Modal Status */}
      <StatusModal 
        isOpen={modal.isOpen} 
        type={modal.type} 
        message={modal.message} 
        onClose={() => setModal({ ...modal, isOpen: false })} 
      />

      <div className="grid grid-cols-1 lg:grid-cols-1 gap-10">
        
        {/* ================= SECTION: PERSONAL INFO ================= */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
              <User size={20} />
            </div>
            <h3 className="font-bold text-slate-800 tracking-tight">Informasi Pribadi</h3>
          </div>

          <div className="space-y-4 bg-white p-6 sm:p-8 rounded-[32px] border border-slate-100 shadow-sm transition-all hover:shadow-md">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Nama Lengkap</label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={18} />
                    <input
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-white border-2 border-slate-100 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 rounded-2xl pl-12 pr-4 py-3.5 text-sm outline-none transition-all font-medium text-slate-700"
                      placeholder="Nama Anda"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Alamat Email</label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={18} />
                    <input
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-white border-2 border-slate-100 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 rounded-2xl pl-12 pr-4 py-3.5 text-sm outline-none transition-all font-medium text-slate-700"
                      placeholder="email@sekolah.com"
                    />
                  </div>
                </div>
            </div>

            <button
              onClick={handleUpdateProfile}
              disabled={loadingProfile}
              className="w-full bg-indigo-600 hover:bg-indigo-700 cursor-pointer active:scale-[0.98] !text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-indigo-100 transition-all disabled:opacity-50 mt-2"
            >
              <Save size={18} className="!text-white" />
              {loadingProfile ? 'Menyimpan...' : 'Simpan Perubahan'}
            </button>
          </div>
        </section>

        {/* ================= SECTION: SECURITY ================= */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
              <ShieldCheck size={20} />
            </div>
            <h3 className="font-bold text-slate-800 tracking-tight">Keamanan Akun</h3>
          </div>

          <div className="space-y-4 bg-white p-6 sm:p-8 rounded-[32px] border border-slate-100 shadow-sm transition-all hover:shadow-md">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Password Saat Ini</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-amber-500 transition-colors" size={18} />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password.oldPassword}
                    onChange={(e) => setPassword({ ...password, oldPassword: e.target.value })}
                    className="w-full bg-white border-2 border-slate-100 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/5 rounded-2xl pl-12 pr-4 py-3.5 text-sm outline-none transition-all font-medium text-slate-700"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Password Baru</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-amber-500 transition-colors" size={18} />
                  <input
                    type="password"
                    placeholder="Min. 8 karakter"
                    value={password.newPassword}
                    onChange={(e) => setPassword({ ...password, newPassword: e.target.value })}
                    className="w-full bg-white border-2 border-slate-100 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/5 rounded-2xl pl-12 pr-4 py-3.5 text-sm outline-none transition-all font-medium text-slate-700"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-amber-50/50 rounded-[20px] border border-amber-100/50 mb-2">
              <AlertCircle className="text-amber-500 shrink-0" size={16} />
              <p className="text-[11px] text-amber-700 leading-relaxed font-medium">
                <strong>Tips Keamanan:</strong> Gunakan kombinasi huruf kapital, angka, dan simbol untuk melindungi akses portal bimbingan Anda.
              </p>
            </div>

            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleUpdatePassword}
              disabled={loadingPassword}
              className="w-full bg-slate-900 hover:bg-black cursor-pointer !text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-slate-200 transition-all disabled:opacity-50"
            >
              <ShieldCheck size={18} className="!text-white" />
              {loadingPassword ? 'Memproses...' : 'Ubah Password'}
            </motion.button>
          </div>
        </section>
      </div>
    </div>
  );
};