import { AnimatePresence, motion } from 'framer-motion';
import { Brain, ChevronRight, Eye, EyeOff, GraduationCap, Lock, Mail, Sparkles, User, UserCircle, Users } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

type Role = 'siswa' | 'guru';

const Login = () => {
  const [role, setRole] = useState<Role>('siswa');
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const endpoint = role === 'siswa' ? '/siswa/login' : '/bk-admin/login';
      const response = await api.post(endpoint, {
        email: formData.email,
        password: formData.password,
      });

      if (response.data.success) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.data));
        localStorage.setItem('role', role);
        navigate('/konselling');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Email atau password salah');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen md:min-h-screen bg-[#F8FAFC] flex items-center justify-center p-0 md:p-4 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-50 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-violet-50 blur-[120px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-6xl h-full md:h-[90vh] bg-white md:rounded-[32px] shadow-2xl shadow-indigo-100/50 border border-slate-100 flex flex-col md:flex-row overflow-hidden"
      >
        {/* ================= LEFT SIDE (Branding & Info) ================= */}
        <div className="hidden md:flex md:w-[45%] bg-indigo-600 relative overflow-hidden p-12 flex-col justify-center text-white">
          {/* Subtle Patterns */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <div className="w-12 h-12 bg-white text-blue-700 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/30">
              <Brain size={24} />
            </div>
            <h1 className="text-4xl font-black leading-tight mb-4 tracking-tight">
              Bimbingan <br /> Konseling Digital
            </h1>
            <p className="text-indigo-100 text-lg font-medium opacity-90 leading-relaxed">
              Solusi modern untuk mendukung perkembangan mental dan akademik siswa secara terintegrasi.
            </p>
          </div>

          <div className="relative z-10 space-y-2 mt-10">
            <div className="flex items-center gap-4 group">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-white/20 transition-colors">
                <Users size={20} />
              </div>
              <span className="font-semibold">Konsultasi Real-time</span>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-white/20 transition-colors">
                <GraduationCap size={20} />
              </div>
              <span className="font-semibold">Pemantauan Progres Siswa</span>
            </div>
          </div>
        </div>

        {/* ================= RIGHT SIDE (Form) ================= */}
        <div className="flex-1 flex flex-col justify-center p-8 px-12 sm:py-12 md:py-16 relative bg-white">
          <div className="max-w-full mx-auto w-full">
            {/* Mobile Header Only */}
            <div className="md:hidden flex flex-col items-center mb-8">
              <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center mb-4">
                <Sparkles size={24} className="text-white" />
              </div>
              <h2 className="text-2xl font-black text-slate-900">BK Digital</h2>
            </div>

            {/* <div className="mb-10 text-center md:text-left">
              <h2 className="text-3xl font-black text-slate-900 mb-2">Selamat Datang</h2>
              <p className="text-slate-500 font-medium">Masuk untuk mengelola bimbingan Anda.</p>
            </div> */}

            {/* Role Switcher Modern */}
            <div className="relative flex bg-slate-200 p-1.5 rounded-2xl mb-8 border border-slate-200/50">
              <motion.div 
                layoutId="activeRole"
                className="absolute inset-y-1.5 rounded-xl bg-white shadow-sm border border-slate-200/50"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                style={{ 
                  left: role === 'siswa' ? '6px' : '50%',
                  width: 'calc(50% - 6px)'
                }}
              />
              <button
                type="button"
                onClick={() => { setRole('siswa'); setError(''); }}
                className={`cursor-pointer active:scale-[0.98] hover:brightness-90 flex items-center gap-2 justify-center relative z-10 flex-1 py-3 text-sm font-bold transition-colors duration-300 ${role === 'siswa' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
              >
                <UserCircle size={16} />
                Siswa
              </button>
              <button
                type="button"
                onClick={() => { setRole('guru'); setError(''); }}
                className={`cursor-pointer active:scale-[0.98] hover:brightness-90 flex items-center gap-2 justify-center relative z-10 flex-1 py-2.5 text-sm font-bold transition-colors duration-300 ${role === 'guru' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
              >
                <UserCircle size={16} />
                Guru BK
              </button>
            </div>

            <AnimatePresence mode='wait'>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 text-sm font-semibold"
                >
                  <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Email Sekolah</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
                  <input
                    type="email"
                    required
                    placeholder={role === 'guru' ? 'xxxxx@example.com' : 'xxxxx@example.com'}
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-200 border-2 border-transparent focus:border-indigo-600 focus:bg-white outline-none transition-all font-medium text-slate-700 shadow-sm shadow-slate-100/50"
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    className="w-full pl-12 pr-12 py-4 rounded-2xl bg-slate-200 border-2 border-transparent focus:border-indigo-600 focus:bg-white outline-none transition-all font-medium text-slate-700 shadow-sm shadow-slate-100/50"
                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="cursor-pointer active:scale-[0.98] hover:brightness-90 w-full py-4 rounded-2xl bg-indigo-600 text-white font-black text-sm uppercase tracking-[0.15em] flex items-center justify-center gap-3 shadow-lg shadow-indigo-200/50 hover:bg-indigo-700 transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-4"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Masuk Sebagai {role === 'siswa' ? 'Siswa' : 'Guru'}
                    <ChevronRight size={18} />
                  </>
                )}
              </motion.button>
            </form>

            <div className="mt-6 border-t border-slate-100 text-center">
              <p className="text-sm text-slate-400 font-medium">
                Belum memiliki akun? <span className="text-indigo-600 font-bold cursor-pointer hover:underline">Hubungi Admin</span>
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;