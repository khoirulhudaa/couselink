import {
  ArrowRight, BookOpen, Calendar, ClipboardCheck, FileText, History,
  LayoutGrid, ListChecks, LogOut, Sparkles, X, AlertTriangle,
  Phone,
  UserCircle,
  Mail
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

import api from '../api/axios';
import HistoryKuis from './historyQuiz';
import FormAjukanJadwal from './jadwal';

interface StudentProfile {
  id: number;
  name: string;
  schoolId: number;
  class: string;
}

const StudentHome = () => {
  const [kuisList, setKuisList] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activePanel, setActivePanel] = useState<'none' | 'history' | 'jadwal'>('none');
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const userData = localStorage.getItem('user');
  const user: StudentProfile | null = userData ? JSON.parse(userData) : null;

  const navigate = useNavigate();
  const role = localStorage.getItem('role');
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token || !role) navigate('/login');
  }, [token, role, navigate]);

  const confirmLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    navigate('/');
  };

  const handleLogoutClick = () => setShowLogoutModal(true);
  const closeLogoutModal = () => setShowLogoutModal(false);

  useEffect(() => {
    const fetchKuis = async () => {
      if (!user?.schoolId) return;
      try {
        setLoading(true);
        const res = await api.get(`/bimbingan-konselling/kuis?schoolId=${user.schoolId}`);
        setKuisList(res.data.data || []);
      } catch (err) {
        console.error("Gagal memuat kuis", err);
      } finally {
        setLoading(false);
      }
    };
    fetchKuis();
  }, [user?.schoolId]);

  const closePanel = () => setActivePanel('none');

  const handleStartQuiz = (kuisId: number) => {
    if (kuisId) navigate(`/bimbingan-konselling/kuis/${kuisId}`);
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-600 font-medium p-4 text-center">
        Sesi berakhir, silakan login kembali.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-20 relative overflow-x-hidden">
      
      {/* Sidebar Panel Overlay */}
      <AnimatePresence>
        {activePanel !== 'none' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[40]"
            onClick={closePanel}
          />
        )}
      </AnimatePresence>

      {/* Sidebar Panel Container */}
      <div className={`fixed top-0 right-0 h-full w-full sm:max-w-lg bg-white shadow-2xl z-[50] transform transition-transform duration-500 ease-in-out border-l border-slate-200 ${activePanel !== 'none' ? 'translate-x-0' : 'translate-x-full'}`}>
        <button 
          onClick={closePanel}
          className="absolute w-max cursor-pointer active:scale-90 top-4 right-8 md:-left-11 sm:top-6 bg-white p-2.5 rounded-xl sm:rounded-l-xl sm:rounded-r-none border border-slate-200 text-slate-400 hover:text-indigo-600 shadow-md transition-all z-[60]"
        >
          <X size={20} />
        </button>
        
        <div className="h-full overflow-y-auto p-4 sm:p-0">
          {activePanel === 'history' && <HistoryKuis />}
          {activePanel === 'jadwal' && <FormAjukanJadwal />}
        </div>
      </div>

      {/* Header */}
      <nav className="bg-white/80 border-b border-slate-200/60 sticky top-0 z-30 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg shrink-0">
              <LayoutGrid size={18} className="text-white" />
            </div>
            <span className="font-bold text-slate-800 tracking-tight hidden sm:inline">StudentPortal</span>
            <span className="font-bold text-slate-800 tracking-tight sm:hidden text-sm">Portal</span>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-3">
            <button 
              onClick={() => setActivePanel('history')}
              className="cursor-pointer active:scale-95 flex items-center gap-2 bg-slate-100 hover:bg-slate-200 px-3 sm:px-4 py-2 rounded-full text-slate-600 transition-colors"
            >
              <History size={16} className="text-indigo-500" />
              <span className="text-xs sm:text-sm font-bold">Riwayat</span>
            </button>

            <button 
              onClick={() => setActivePanel('jadwal')}
              className="cursor-pointer active:scale-95 flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-700 text-white px-3 sm:px-5 py-2 rounded-full hover:brightness-110 transition-all text-xs sm:text-sm font-bold shadow-lg shadow-indigo-100"
            >
              <Calendar size={16} className="shrink-0" />
              <span className="whitespace-nowrap">Ajukan Bimbingan</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
        {/* Welcome Card */}
        <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 to-violet-700 rounded-[2rem] p-6 sm:p-10 mb-10 shadow-xl shadow-indigo-100">
          <div className="w-max relative z-10 text-white">
            <div className="flex items-center gap-2 text-indigo-100 mb-3 text-xs sm:text-sm font-medium">
              <Sparkles size={16} /> WELCOME BACK
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold mb-2 leading-tight">Halo, {user.name}! 👋</h1>
            <p className="text-indigo-100/80 max-w-xs sm:max-w-md text-sm sm:text-base">
              Isi kuis bimbingan untuk membantumu berkembang lebih baik.
            </p>
          </div>

          <button
            onClick={handleLogoutClick}
            className="absolute top-4 right-4 sm:top-8 sm:right-8 bg-white hover:bg-red-600/80 text-red-600 cursor-pointer border border-red-500 backdrop-blur-md hover:border-white/20 hover:text-white px-3 py-2 rounded-xl text-[10px] sm:text-xs font-bold flex items-center gap-2 transition-all active:scale-[0.98]"
          >
            <LogOut size={14} />
            Keluar
          </button>

          <div className="absolute top-[-20%] right-[-10%] w-48 h-48 sm:w-64 sm:h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        </div>

        {/* Section Kuis */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg sm:text-xl font-bold text-slate-800 flex items-center gap-2">
            <ClipboardCheck className="text-indigo-600" size={20} />
            Kuis Aktif
          </h2>
          <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full uppercase">
            {kuisList.length} Tersedia
          </span>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {kuisList.map((kuis) => (
              <div 
                key={kuis.id} 
                className="group bg-white border border-slate-200 p-5 sm:p-6 rounded-[2rem] shadow-sm hover:shadow-xl transition-all flex flex-col"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="text-indigo-600 p-2 bg-indigo-50 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    <BookOpen size={24} />
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full">
                    {kuis.kategori || 'Umum'}
                  </span>
                </div>

                <h3 className="font-bold text-slate-800 text-lg sm:text-xl mb-2 group-hover:text-indigo-600 transition-colors">
                  {kuis.judul}
                </h3>
                
                <p className="text-slate-500 text-xs sm:text-sm mb-6 line-clamp-2">
                  {kuis.deskripsi || 'Evaluasi bimbingan konseling untuk pengembangan diri.'}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                    <ListChecks size={14} className="text-indigo-500" />
                    <span className="text-[10px] sm:text-xs font-bold text-slate-600">
                      {kuis.jmlSoalLikert || 0} Pilihan
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                    <FileText size={14} className="text-violet-500" />
                    <span className="text-[10px] sm:text-xs font-bold text-slate-600">
                      {kuis.jmlSoalEssay || 0} Essay
                    </span>
                  </div>
                </div>

                <button 
                  onClick={() => handleStartQuiz(kuis.id)}
                  className="cursor-pointer active:scale-[0.98] w-full mt-auto bg-slate-900 text-white py-3.5 sm:py-4 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 hover:bg-indigo-600 transition-all shadow-lg shadow-slate-200"
                >
                  Mulai Kerjakan 
                  <ArrowRight size={16} />
                </button>
              </div>
            ))}

            {kuisList.length === 0 && !loading && (
              <div className="col-span-full text-center py-16 text-slate-500 border-2 border-dashed border-slate-200 rounded-[2rem]">
                Belum ada kuis aktif saat ini.
              </div>
            )}
          </div>
        )}

        {/* Informasi Kontak Section */}
        <div className="mt-16 mb-10">
          <h2 className="text-lg sm:text-xl font-bold text-slate-800 flex items-center gap-2 mb-8 text-center sm:text-left">
            <Phone className="text-indigo-600" size={20} />
            Pusat Bantuan & Kontak Guru BK
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {/* Card Guru */}
            <div className="bg-white border border-slate-200 rounded-[2rem] p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                  <UserCircle size={32} />
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase tracking-wider text-indigo-500 mb-0.5">Guru Pembimbing</p>
                  <h4 className="text-base sm:text-lg font-bold text-slate-800">Ibu Sri Wahyuni, S.Psi.</h4>
                </div>
              </div>
              <p className="text-slate-500 text-xs sm:text-sm mb-6 leading-relaxed">
                Butuh teman bercerita atau bimbingan karir? Hubungi Ibu via WhatsApp.
              </p>
              <a href="https://wa.me/628123456789" className="flex items-center justify-center gap-3 p-3.5 bg-emerald-50 rounded-2xl text-emerald-700 hover:bg-emerald-100 transition-colors text-xs sm:text-sm font-bold">
                <Phone size={18} />
                Chat WhatsApp
              </a>
            </div>

            {/* Card Info Tambahan */}
            <div className="bg-white border border-slate-200 rounded-[2rem] p-6 sm:p-8 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <Mail size={18} className="text-indigo-500 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[8px] text-slate-400 font-bold uppercase">Email</p>
                    <p className="text-xs font-bold text-slate-700 truncate">bk@sekolah.sch.id</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <Calendar size={18} className="text-indigo-500 shrink-0" />
                  <div>
                    <p className="text-[8px] text-slate-400 font-bold uppercase">Jam Kerja</p>
                    <p className="text-xs font-bold text-slate-700">Senin - Jumat (08-15)</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 flex items-center gap-2 text-indigo-500 justify-center sm:justify-start">
                <Sparkles size={14} className="shrink-0" />
                <p className="text-[10px] font-bold italic">Privasi dijamin 100% aman.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Logout */}
      <AnimatePresence>
        {showLogoutModal && (
          <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "200%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-white rounded-t-[2.5rem] sm:rounded-[2.5rem] shadow-2xl w-full max-w-md overflow-hidden p-8 sm:p-10"
            >
              <div className="text-center">
                <div className="mx-auto w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-6">
                  <AlertTriangle size={32} className="text-red-600" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mb-2">Yakin ingin keluar?</h3>
                <p className="text-slate-500 text-sm mb-8">Sesi Anda akan dihentikan dan Anda harus login kembali.</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button onClick={confirmLogout} className="cursor-pointer active:scale-[0.98] hover:brightness-90 w-full py-4 bg-red-600 text-white rounded-2xl font-bold order-1 sm:order-2 active:scale-95 transition-all">
                    Ya, Keluar
                  </button>
                  <button onClick={closeLogoutModal} className="cursor-pointer active:scale-[0.98] hover:brightness-90 w-full py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold order-2 sm:order-1 active:scale-95 transition-all">
                    Batal
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StudentHome;