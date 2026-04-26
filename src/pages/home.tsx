// import { AnimatePresence, motion } from 'framer-motion';
// import {
//   AlertTriangle,
//   ArrowRight, BookOpen, Calendar, ClipboardCheck, FileText, History,
//   LayoutGrid, ListChecks, LogOut,
//   Mail,
//   Phone,
//   Sparkles,
//   UserCircle,
//   X
// } from 'lucide-react';
// import { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// import api from '../api/axios';
// import HistoryKuis from './historyQuiz';
// import FormAjukanJadwal from './jadwal';

// const StudentHome = () => {
//   const [kuisList, setKuisList] = useState<any[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [activePanel, setActivePanel] = useState<'none' | 'history' | 'jadwal' | 'profile'>('none');
//   const [showLogoutModal, setShowLogoutModal] = useState(false);

//   const userData = localStorage.getItem('user');
//   const user: any | null = userData ? JSON.parse(userData) : null;

//   const navigate = useNavigate();
//   const role = localStorage.getItem('role');
//   const token = localStorage.getItem('token');

//   const getInitials = (name: string) => {
//     return name
//       ?.split(' ')
//       .map((n) => n[0])
//       .join('')
//       .toUpperCase()
//       .slice(0, 2);
//   };

//   useEffect(() => {
//     if (!token || !role) navigate('/login');
//   }, [token, role, navigate]);

//   const confirmLogout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     localStorage.removeItem('role');
//     navigate('/');
//   };

//   const handleLogoutClick = () => setShowLogoutModal(true);
//   const closeLogoutModal = () => setShowLogoutModal(false);

//   useEffect(() => {
//     const fetchKuis = async () => {
//       if (!user?.schoolId) return;
//       try {
//         setLoading(true);
//         const res = await api.get(`/bimbingan-konselling/kuis?schoolId=${user.schoolId}`);
//         setKuisList(res.data.data || []);
//       } catch (err) {
//         console.error("Gagal memuat kuis", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchKuis();
//   }, [user?.schoolId]);

//   const closePanel = () => setActivePanel('none');

//   const handleStartQuiz = (kuisId: number) => {
//     if (kuisId) navigate(`/bimbingan-konselling/kuis/${kuisId}`);
//   };

//   if (!user) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-600 font-medium p-4 text-center">
//         Sesi berakhir, silakan login kembali.
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] pb-20 relative overflow-x-hidden">
      
//       {/* Sidebar Panel Overlay */}
//       <AnimatePresence>
//         {activePanel !== 'none' && (
//           <motion.div 
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[40]"
//             onClick={closePanel}
//           />
//         )}
//       </AnimatePresence>

//       {/* Sidebar Panel Container */}
//       <div className={`fixed top-0 right-0 h-full w-full sm:max-w-lg bg-white shadow-2xl z-[50] transform transition-transform duration-500 ease-in-out border-l border-slate-200 ${activePanel !== 'none' ? 'translate-x-0' : 'translate-x-full'}`}>
//         <button 
//           onClick={closePanel}
//           className="absolute w-max cursor-pointer active:scale-90 top-4 right-8 md:-left-11 sm:top-6 bg-white p-2.5 rounded-xl sm:rounded-l-xl sm:rounded-r-none border border-slate-200 text-slate-400 hover:text-indigo-600 shadow-md transition-all z-[60]"
//         >
//           <X size={20} />
//         </button>
        
//         <div className="h-full overflow-y-auto p-4 sm:p-0">
//           {activePanel === 'history' && <HistoryKuis />}
//           {activePanel === 'jadwal' && <FormAjukanJadwal />}
//         </div>
//       </div>

//       {/* Header */}
//       <nav className="bg-white/80 border-b border-slate-200/60 sticky top-0 z-30 backdrop-blur-md">
//         <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
//           <div className="flex items-center gap-2">
//             <div className="bg-indigo-600 p-1.5 rounded-lg shrink-0">
//               <LayoutGrid size={18} className="text-white" />
//             </div>
//             <span className="font-bold text-slate-800 tracking-tight hidden sm:inline">Counselink</span>
//             <span className="font-bold text-slate-800 tracking-tight sm:hidden text-sm">Portal</span>
//           </div>
          
//           <div className="flex items-center gap-2 sm:gap-3">
//             {/* Button Riwayat */}
//             <button 
//               onClick={() => setActivePanel('history')}
//               className="cursor-pointer active:scale-95 flex items-center gap-2 bg-slate-100 hover:bg-slate-200 px-3 sm:px-4 py-2 rounded-full text-slate-600 transition-colors"
//             >
//               <History size={16} className="text-indigo-500" />
//               <span className="text-xs sm:text-sm font-bold">Riwayat</span>
//             </button>

//             {/* Button Jadwal */}
//             <button 
//               onClick={() => setActivePanel('jadwal')}
//               className="cursor-pointer active:scale-95 flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-700 text-white px-3 sm:px-5 py-2 rounded-full hover:brightness-110 transition-all text-xs sm:text-sm font-bold shadow-lg shadow-indigo-100"
//             >
//               <Calendar size={16} />
//               <span>Ajukan</span>
//             </button>

//             {/* Profile */}
//             <div 
//               onClick={() => setActivePanel('profile')}
//               className="cursor-pointer flex items-center gap-2 bg-white border border-slate-200 px-2 py-1.5 rounded-full hover:shadow-md transition w-max"
//             >
//               {user?.photoUrl ? (
//                 <img
//                   src={user.photoUrl}
//                   className="w-8 h-8 rounded-full object-cover"
//                 />
//               ) : (
//                 <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">
//                   {getInitials(user.name)}
//                 </div>
//               )}

//               <span className="hidden sm:block text-xs font-bold text-black whitespace-nowrap">
//                 {user.name}
//               </span>
//             </div>
//           </div>
//         </div>
//       </nav>

//       <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
//         {/* Welcome Card */}
//         <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 to-violet-700 rounded-[2rem] p-6 sm:p-10 mb-10 shadow-xl shadow-indigo-100">
//           <div className="w-max relative z-10 text-white">
//             <div className="flex items-center gap-2 text-indigo-100 mb-3 text-xs sm:text-sm font-medium">
//               <Sparkles size={16} /> WELCOME BACK
//             </div>
//             <h1 className="text-2xl sm:text-4xl font-extrabold mb-2 leading-tight">Halo, {user.name}! 👋</h1>
//             <p className="text-indigo-100/80 max-w-xs sm:max-w-md text-sm sm:text-base">
//               Isi kuis bimbingan untuk membantumu berkembang lebih baik.
//             </p>
//           </div>

//           <button
//             onClick={handleLogoutClick}
//             className="absolute top-4 right-4 sm:top-8 sm:right-8 bg-white hover:bg-red-600/80 text-red-600 cursor-pointer border border-red-500 backdrop-blur-md hover:border-white/20 hover:text-white px-3 py-2 rounded-xl text-[10px] sm:text-xs font-bold flex items-center gap-2 transition-all active:scale-[0.98]"
//           >
//             <LogOut size={14} />
//             Keluar
//           </button>

//           <div className="absolute top-[-20%] right-[-10%] w-48 h-48 sm:w-64 sm:h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
//         </div>

//         {/* Section Kuis */}
//         <div className="flex items-center justify-between mb-6">
//           <h2 className="text-lg sm:text-xl font-bold text-slate-800 flex items-center gap-2">
//             <ClipboardCheck className="text-indigo-600" size={20} />
//             Kuis Aktif
//           </h2>
//           <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full uppercase">
//             {kuisList.length} Tersedia
//           </span>
//         </div>

//         {loading ? (
//           <div className="flex justify-center py-20">
//             <div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
//             {kuisList.map((kuis) => (
//               <div 
//                 key={kuis.id} 
//                 className="group bg-white border border-slate-200 p-5 sm:p-6 rounded-[2rem] shadow-sm hover:shadow-xl transition-all flex flex-col"
//               >
//                 <div className="flex justify-between items-start mb-4">
//                   <div className="text-indigo-600 p-2 bg-indigo-50 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
//                     <BookOpen size={24} />
//                   </div>
//                   <span className="text-[9px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full">
//                     {kuis.kategori || 'Umum'}
//                   </span>
//                 </div>

//                 <h3 className="font-bold text-slate-800 text-lg sm:text-xl mb-2 group-hover:text-indigo-600 transition-colors">
//                   {kuis.judul}
//                 </h3>
                
//                 <p className="text-slate-500 text-xs sm:text-sm mb-6 line-clamp-2">
//                   {kuis.deskripsi || 'Evaluasi bimbingan konseling untuk pengembangan diri.'}
//                 </p>

//                 <div className="flex flex-wrap gap-2 mb-6">
//                   <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
//                     <ListChecks size={14} className="text-indigo-500" />
//                     <span className="text-[10px] sm:text-xs font-bold text-slate-600">
//                       {kuis.jmlSoalLikert || 0} Pilihan
//                     </span>
//                   </div>
//                   <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
//                     <FileText size={14} className="text-violet-500" />
//                     <span className="text-[10px] sm:text-xs font-bold text-slate-600">
//                       {kuis.jmlSoalEssay || 0} Essay
//                     </span>
//                   </div>
//                 </div>

//                 <button 
//                   onClick={() => handleStartQuiz(kuis.id)}
//                   className="cursor-pointer active:scale-[0.98] w-full mt-auto bg-slate-900 text-white py-3.5 sm:py-4 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 hover:bg-indigo-600 transition-all shadow-lg shadow-slate-200"
//                 >
//                   Mulai Kerjakan 
//                   <ArrowRight size={16} />
//                 </button>
//               </div>
//             ))}

//             {kuisList.length === 0 && !loading && (
//               <div className="col-span-full text-center py-16 text-slate-500 border-2 border-dashed border-slate-200 rounded-[2rem]">
//                 Belum ada kuis aktif saat ini.
//               </div>
//             )}
//           </div>
//         )}

//         {/* Informasi Kontak Section */}
//         <div className="mt-16 mb-10">
//           <h2 className="text-lg sm:text-xl font-bold text-slate-800 flex items-center gap-2 mb-8 text-center sm:text-left">
//             <Phone className="text-indigo-600" size={20} />
//             Pusat Bantuan & Kontak Guru BK
//           </h2>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
//             {/* Card Guru */}
//             <div className="bg-white border border-slate-200 rounded-[2rem] p-6 sm:p-8 shadow-sm">
//               <div className="flex items-center gap-4 mb-6">
//                 <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
//                   <UserCircle size={32} />
//                 </div>
//                 <div>
//                   <p className="text-[9px] font-black uppercase tracking-wider text-indigo-500 mb-0.5">Guru Pembimbing</p>
//                   <h4 className="text-base sm:text-lg font-bold text-slate-800">Ibu Sri Wahyuni, S.Psi.</h4>
//                 </div>
//               </div>
//               <p className="text-slate-500 text-xs sm:text-sm mb-6 leading-relaxed">
//                 Butuh teman bercerita atau bimbingan karir? Hubungi Ibu via WhatsApp.
//               </p>
//               <a href="https://wa.me/628123456789" className="flex items-center justify-center gap-3 p-3.5 bg-emerald-50 rounded-2xl text-emerald-700 hover:bg-emerald-100 transition-colors text-xs sm:text-sm font-bold">
//                 <Phone size={18} />
//                 Chat WhatsApp
//               </a>
//             </div>

//             {/* Card Info Tambahan */}
//             <div className="bg-white border border-slate-200 rounded-[2rem] p-6 sm:p-8 shadow-sm flex flex-col justify-between">
//               <div className="space-y-4">
//                 <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
//                   <Mail size={18} className="text-indigo-500 shrink-0" />
//                   <div className="min-w-0">
//                     <p className="text-[8px] text-slate-400 font-bold uppercase">Email</p>
//                     <p className="text-xs font-bold text-slate-700 truncate">bk@sekolah.sch.id</p>
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
//                   <Calendar size={18} className="text-indigo-500 shrink-0" />
//                   <div>
//                     <p className="text-[8px] text-slate-400 font-bold uppercase">Jam Kerja</p>
//                     <p className="text-xs font-bold text-slate-700">Senin - Jumat (08-15)</p>
//                   </div>
//                 </div>
//               </div>
//               <div className="mt-6 flex items-center gap-2 text-indigo-500 justify-center sm:justify-start">
//                 <Sparkles size={14} className="shrink-0" />
//                 <p className="text-[10px] font-bold italic">Privasi dijamin 100% aman.</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Modal Logout */}
//       <AnimatePresence>
//         {showLogoutModal && (
//           <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm">
//             <motion.div
//               initial={{ y: "100%" }}
//               animate={{ y: 0 }}
//               exit={{ y: "200%" }}
//               transition={{ type: "spring", damping: 25, stiffness: 200 }}
//               className="bg-white rounded-t-[2.5rem] sm:rounded-[2.5rem] shadow-2xl w-full max-w-md overflow-hidden p-8 sm:p-10"
//             >
//               <div className="text-center">
//                 <div className="mx-auto w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-6">
//                   <AlertTriangle size={32} className="text-red-600" />
//                 </div>
//                 <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mb-2">Yakin ingin keluar?</h3>
//                 <p className="text-slate-500 text-sm mb-8">Sesi Anda akan dihentikan dan Anda harus login kembali.</p>
//                 <div className="flex flex-col sm:flex-row gap-3">
//                   <button onClick={confirmLogout} className="cursor-pointer active:scale-[0.98] hover:brightness-90 w-full py-4 bg-red-600 text-white rounded-2xl font-bold order-1 sm:order-2 active:scale-95 transition-all">
//                     Ya, Keluar
//                   </button>
//                   <button onClick={closeLogoutModal} className="cursor-pointer active:scale-[0.98] hover:brightness-90 w-full py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold order-2 sm:order-1 active:scale-95 transition-all">
//                     Batal
//                   </button>
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default StudentHome;


import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight, BookOpen, Calendar, ClipboardCheck, FileText, History,
  LayoutGrid, ListChecks, LogOut,
  Mail,
  Phone,
  Sparkles,
  UserCircle,
  X
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import HistoryKuis from './historyQuiz';
import FormAjukanJadwal from './jadwal';

// ─── GLOBAL STYLE ───────────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=DM+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap');
    .sh-page * { box-sizing: border-box; }
    .sh-page { font-family: 'DM Sans', sans-serif; }
    .sh-page h1, .sh-page h2, .sh-page h3, .sh-page .display { font-family: 'Outfit', sans-serif; }
    .sh-kuis-card { transition: all 0.25s cubic-bezier(.4,0,.2,1); }
    .sh-kuis-card:hover { transform: translateY(-4px); box-shadow: 0 16px 48px rgba(37,99,235,0.14) !important; border-color: rgba(37,99,235,0.3) !important; }
    .sh-contact-card { transition: all 0.22s cubic-bezier(.4,0,.2,1); }
    .sh-contact-card:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(37,99,235,0.1) !important; }
    .sh-nav-btn { transition: all 0.18s cubic-bezier(.4,0,.2,1); }
    .sh-nav-btn:hover { opacity: 0.88; transform: translateY(-1px); }
    .sh-nav-btn:active { transform: scale(0.96); }
    @keyframes sh-spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
    .sh-spin { animation: sh-spin 0.9s linear infinite; }
    @keyframes sh-pulse-dot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.8)} }
    @keyframes sh-float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
    .sh-float { animation: sh-float 4s ease-in-out infinite; }
    @media (max-width: 640px) {
      .sh-hero-title { font-size: 26px !important; }
      .sh-kuis-grid { grid-template-columns: 1fr !important; }
      .sh-contact-grid { grid-template-columns: 1fr !important; }
      .sh-nav-name { display: none !important; }
    }
  `}</style>
);

const StudentHome = () => {
  const [kuisList, setKuisList] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activePanel, setActivePanel] = useState<'none' | 'history' | 'jadwal' | 'profile'>('none');
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const userData = localStorage.getItem('user');
  const user: any | null = userData ? JSON.parse(userData) : null;
  const navigate = useNavigate();
  const role = localStorage.getItem('role');
  const token = localStorage.getItem('token');

  const getInitials = (name: string) =>
    name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  useEffect(() => {
    if (!token || !role) navigate('/login');
  }, [token, role, navigate]);

  const confirmLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    navigate('/');
  };

  useEffect(() => {
    const fetchKuis = async () => {
      if (!user?.schoolId) return;
      try {
        setLoading(true);
        const res = await api.get(`/bimbingan-konselling/kuis?schoolId=${user.schoolId}`);
        setKuisList(res.data.data || []);
      } catch (err) {
        console.error('Gagal memuat kuis', err);
      } finally {
        setLoading(false);
      }
    };
    fetchKuis();
  }, [user?.schoolId]);

  const KATEGORI_GRADIENT: Record<string, string> = {
    pribadi: 'linear-gradient(135deg,#4338CA,#6366F1)',
    sosial:  'linear-gradient(135deg,#0EA5E9,#38BDF8)',
    belajar: 'linear-gradient(135deg,#059669,#34D399)',
    karir:   'linear-gradient(135deg,#D97706,#FBBF24)',
  };
  const KATEGORI_SHADOW: Record<string, string> = {
    pribadi: '0 6px 20px rgba(67,56,202,0.22)',
    sosial:  '0 6px 20px rgba(14,165,233,0.22)',
    belajar: '0 6px 20px rgba(5,150,105,0.22)',
    karir:   '0 6px 20px rgba(217,119,6,0.22)',
  };

  if (!user) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F0F4FF', fontFamily: 'DM Sans, sans-serif', color: '#64748B', fontSize: 14, fontWeight: 600 }}>
        Sesi berakhir, silakan login kembali.
      </div>
    );
  }

  return (
    <div className="sh-page" style={{ minHeight: '100vh', backgroundColor: '#F0F4FF', paddingBottom: 80, position: 'relative', overflowX: 'hidden' }}>
      <GlobalStyle />

      {/* Background orbs */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -100, right: -80, width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.09) 0%, transparent 70%)' }} />
        <div style={{ position: 'absolute', bottom: -80, left: -60, width: 360, height: 360, borderRadius: '50%', background: 'radial-gradient(circle, rgba(5,150,105,0.08) 0%, transparent 70%)' }} />
      </div>

      {/* Panel Overlay */}
      <AnimatePresence>
        {activePanel !== 'none' && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setActivePanel('none')}
            style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.45)', backdropFilter: 'blur(6px)', zIndex: 40 }}
          />
        )}
      </AnimatePresence>

      {/* Sidebar Panel */}
      <div style={{
        position: 'fixed', top: 0, right: 0, height: '100%',
        width: '100%', maxWidth: 480,
        background: 'linear-gradient(180deg,#fff 0%,#F8FAFF 100%)',
        boxShadow: '-8px 0 60px rgba(37,99,235,0.14)',
        zIndex: 50, transform: activePanel !== 'none' ? 'translateX(0)' : 'translateX(105%)',
        transition: 'transform 0.42s cubic-bezier(.4,0,.2,1)',
        borderLeft: '1.5px solid rgba(59,130,246,0.14)',
      }}>
        {/* Close button */}
        <button
          onClick={() => setActivePanel('none')}
          style={{
            position: 'absolute', top: 20, right: 20,
            width: 36, height: 36, borderRadius: 10, cursor: 'pointer',
            background: 'rgba(239,246,255,0.9)', border: '1.5px solid rgba(59,130,246,0.18)',
            color: '#64748B', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 10px rgba(37,99,235,0.1)', zIndex: 60, transition: 'all 0.18s',
          }}
        >
          <X size={16} />
        </button>
        <div style={{ height: '100%', overflowY: 'auto' }}>
          {activePanel === 'history' && <HistoryKuis />}
          {activePanel === 'jadwal' && <FormAjukanJadwal />}
        </div>
      </div>

      {/* Sticky Navbar */}
      <nav style={{
        background: 'rgba(255,255,255,0.88)', backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(59,130,246,0.12)',
        boxShadow: '0 1px 20px rgba(37,99,235,0.07)',
        position: 'sticky', top: 0, zIndex: 30,
      }}>
        <div style={{ maxWidth: 960, margin: '0 auto', padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 62 }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: 'linear-gradient(135deg,#2563EB,#059669)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(37,99,235,0.28)' }}>
              <LayoutGrid size={16} color="#fff" />
            </div>
            <span className='md:flex hidden' style={{ fontWeight: 900, color: '#0F172A', fontSize: 15, fontFamily: 'Outfit, sans-serif' }}>Counselink</span>
          </div>

          {/* Right actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* Riwayat */}
            <button
              className="sh-nav-btn"
              onClick={() => setActivePanel('history')}
              style={{
                display: 'flex', alignItems: 'center', gap: 7, padding: '8px 16px',
                borderRadius: 50, background: 'rgba(239,246,255,0.9)', border: '1.5px solid rgba(59,130,246,0.18)',
                color: '#2563EB', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'Outfit, sans-serif',
              }}
            >
              <History size={15} />
              <span>Riwayat</span>
            </button>

            {/* Ajukan jadwal */}
            <button
              className="sh-nav-btn"
              onClick={() => setActivePanel('jadwal')}
              style={{
                display: 'flex', alignItems: 'center', gap: 7, padding: '8px 18px',
                borderRadius: 50, background: 'linear-gradient(135deg,#2563EB,#059669)',
                color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer',
                boxShadow: '0 4px 16px rgba(37,99,235,0.28)', border: 'none', fontFamily: 'Outfit, sans-serif',
              }}
            >
              <Calendar size={15} />
              <span>Ajukan</span>
            </button>

            {/* Profile avatar */}
            <div
              onClick={() => setActivePanel('profile')}
              style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px 6px 6px',
                borderRadius: 50, background: '#fff', border: '1.5px solid rgba(59,130,246,0.15)',
                cursor: 'pointer', boxShadow: '0 2px 10px rgba(37,99,235,0.08)', transition: 'all 0.18s',
              }}
            >
              {user?.photoUrl ? (
                <img src={user.photoUrl} style={{ width: 30, height: 30, borderRadius: '50%', objectFit: 'cover' }} />
              ) : (
                <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'linear-gradient(135deg,#2563EB,#059669)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 900, color: '#fff', fontFamily: 'Outfit' }}>
                  {getInitials(user.name)}
                </div>
              )}
              <span className="sh-nav-name" style={{ fontSize: 12, fontWeight: 700, color: '#0F172A', fontFamily: 'Outfit', whiteSpace: 'nowrap' }}>
                {user.name}
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '28px 20px', position: 'relative', zIndex: 1 }}>

        {/* Hero Welcome Card */}
        <motion.div
          initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
          style={{
            position: 'relative', overflow: 'hidden',
            background: 'linear-gradient(135deg,#1E40AF 0%,#2563EB 45%,#059669 100%)',
            borderRadius: 28, padding: '40px 36px', marginBottom: 36,
            boxShadow: '0 16px 56px rgba(37,99,235,0.24)',
          }}
        >
          {/* Decorative circles */}
          <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: -30, right: 80, width: 120, height: 120, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', pointerEvents: 'none' }} />
          <div className="sh-float" style={{ position: 'absolute', top: 24, right: 36, opacity: 0.18, pointerEvents: 'none' }}>
            <Sparkles size={64} color="#fff" />
          </div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#34D399' }} />
              <span style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.75)', fontFamily: 'Outfit' }}>Welcome Back</span>
            </div>
            <h1 className="sh-hero-title" style={{ fontSize: 34, fontWeight: 900, color: '#fff', margin: '0 0 8px', lineHeight: 1.15, fontFamily: 'Outfit', letterSpacing: '-0.03em' }}>
              Halo, {user.name}! 👋
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: 14, margin: 0, maxWidth: 400, fontFamily: 'DM Sans' }}>
              Isi kuis bimbingan untuk membantumu berkembang lebih baik hari ini.
            </p>
          </div>

          {/* Logout button */}
          <button
            onClick={() => setShowLogoutModal(true)}
            style={{
              position: 'absolute', top: 20, right: 20,
              display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px',
              borderRadius: 12, background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.22)',
              color: '#fff', fontSize: 12, fontWeight: 700, cursor: 'pointer',
              backdropFilter: 'blur(8px)', transition: 'all 0.18s', fontFamily: 'Outfit',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(239,68,68,0.7)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.12)')}
          >
            <LogOut size={13} /> Keluar
          </button>
        </motion.div>

        {/* Kuis Section Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <h2 style={{ fontSize: 18, fontWeight: 900, color: '#0F172A', display: 'flex', alignItems: 'center', gap: 10, margin: 0, fontFamily: 'Outfit' }}>
            <div style={{ width: 30, height: 30, borderRadius: 9, background: 'linear-gradient(135deg,#2563EB,#059669)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ClipboardCheck size={16} color="#fff" />
            </div>
            Kuis Aktif
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 14px', borderRadius: 50, background: 'rgba(255,255,255,0.85)', border: '1.5px solid rgba(59,130,246,0.15)', boxShadow: '0 2px 8px rgba(37,99,235,0.08)' }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#059669' }} />
            <span style={{ fontSize: 11, fontWeight: 800, color: '#0F172A', fontFamily: 'Outfit', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{kuisList.length} Tersedia</span>
          </div>
        </div>

        {/* Kuis Grid */}
        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 0', gap: 14 }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', border: '3px solid rgba(37,99,235,0.15)', borderTop: '3px solid #2563EB' }} className="sh-spin" />
            <span style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', fontFamily: 'Outfit' }}>Memuat kuis...</span>
          </div>
        ) : (
          <div className="sh-kuis-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 18 }}>
            {kuisList?.map((kuis, idx) => {
              const cat = (kuis.kategori || 'pribadi').toLowerCase();
              const grad = KATEGORI_GRADIENT[cat] || KATEGORI_GRADIENT.pribadi;
              const shad = KATEGORI_SHADOW[cat] || KATEGORI_SHADOW.pribadi;
              return (
                <motion.div
                  key={kuis.id}
                  initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.06 }}
                  className="sh-kuis-card"
                  style={{
                    background: '#fff', border: '1.5px solid rgba(59,130,246,0.12)',
                    borderRadius: 24, padding: '22px 22px 18px', display: 'flex', flexDirection: 'column',
                    boxShadow: '0 4px 20px rgba(37,99,235,0.07)', cursor: 'default',
                  }}
                >
                  {/* Card top row */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
                    <div style={{ padding: 10, borderRadius: 14, background: grad, boxShadow: shad }}>
                      <BookOpen size={20} color="#fff" />
                    </div>
                    <span style={{
                      fontSize: 10, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em',
                      padding: '4px 12px', borderRadius: 50, fontFamily: 'Outfit',
                      background: 'rgba(239,246,255,0.9)', color: '#2563EB', border: '1.5px solid rgba(37,99,235,0.15)',
                    }}>
                      {kuis.kategori || 'Umum'}
                    </span>
                  </div>

                  <h3 style={{ fontWeight: 800, color: '#0F172A', fontSize: 16, margin: '0 0 8px', fontFamily: 'Outfit', lineHeight: 1.3 }}>{kuis.judul}</h3>
                  <p style={{ fontSize: 13, color: '#64748B', margin: '0 0 16px', lineHeight: 1.6, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                    {kuis.deskripsi || 'Evaluasi bimbingan konseling untuk pengembangan diri.'}
                  </p>

                  {/* Tags */}
                  <div style={{ display: 'flex', gap: 8, marginBottom: 18, flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 12px', borderRadius: 10, background: 'rgba(239,246,255,0.7)', border: '1px solid rgba(37,99,235,0.12)' }}>
                      <ListChecks size={13} color="#2563EB" />
                      <span style={{ fontSize: 11, fontWeight: 700, color: '#2563EB', fontFamily: 'Outfit' }}>{kuis.jmlSoalLikert || 0} Pilihan</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 12px', borderRadius: 10, background: 'rgba(5,150,105,0.07)', border: '1px solid rgba(5,150,105,0.15)' }}>
                      <FileText size={13} color="#059669" />
                      <span style={{ fontSize: 11, fontWeight: 700, color: '#059669', fontFamily: 'Outfit' }}>{kuis.jmlSoalEssay || 0} Essay</span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={() => kuis.id && navigate(`/bimbingan-konselling/kuis/${kuis.id}`)}
                    style={{
                      marginTop: 'auto', width: '100%', padding: '14px',
                      background: 'linear-gradient(135deg,#0F172A,#1E293B)',
                      color: '#fff', borderRadius: 16, border: 'none', cursor: 'pointer',
                      fontSize: 13, fontWeight: 800, fontFamily: 'Outfit', letterSpacing: '0.02em',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                      boxShadow: '0 4px 16px rgba(15,23,42,0.15)', transition: 'all 0.2s',
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'linear-gradient(135deg,#2563EB,#059669)'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 6px 20px rgba(37,99,235,0.28)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'linear-gradient(135deg,#0F172A,#1E293B)'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 4px 16px rgba(15,23,42,0.15)'; }}
                  >
                    Mulai Kerjakan <ArrowRight size={16} />
                  </button>
                </motion.div>
              );
            })}

            {kuisList.length === 0 && !loading && (
              <div style={{
                gridColumn: '1/-1', padding: '60px 20px', textAlign: 'center', color: '#94A3B8',
                border: '1.5px dashed rgba(37,99,235,0.2)', borderRadius: 24,
                background: 'rgba(239,246,255,0.3)', fontFamily: 'Outfit', fontWeight: 600,
              }}>
                Belum ada kuis aktif saat ini.
              </div>
            )}
          </div>
        )}

        {/* Contact Section */}
        <div style={{ marginTop: 56, marginBottom: 20 }}>
          <h2 style={{ fontSize: 18, fontWeight: 900, color: '#0F172A', display: 'flex', alignItems: 'center', gap: 10, margin: '0 0 24px', fontFamily: 'Outfit' }}>
            <div style={{ width: 30, height: 30, borderRadius: 9, background: 'linear-gradient(135deg,#059669,#34D399)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Phone size={15} color="#fff" />
            </div>
            Pusat Bantuan & Kontak Guru BK
          </h2>

          <div className="sh-contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
            {/* Guru BK Card */}
            <motion.div
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="sh-contact-card"
              style={{ background: '#fff', border: '1.5px solid rgba(59,130,246,0.12)', borderRadius: 24, padding: '28px 24px', boxShadow: '0 4px 20px rgba(37,99,235,0.07)' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
                <div style={{ width: 52, height: 52, borderRadius: 16, background: 'linear-gradient(135deg,#2563EB,#0EA5E9)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 6px 18px rgba(37,99,235,0.24)' }}>
                  <UserCircle size={26} color="#fff" />
                </div>
                <div>
                  <p style={{ fontSize: 10, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#2563EB', marginBottom: 4, fontFamily: 'Outfit' }}>Guru Pembimbing</p>
                  <h4 style={{ fontSize: 15, fontWeight: 800, color: '#0F172A', margin: 0, fontFamily: 'Outfit' }}>Ibu Sri Wahyuni, S.Psi.</h4>
                </div>
              </div>
              <p style={{ fontSize: 13, color: '#64748B', marginBottom: 18, lineHeight: 1.6 }}>
                Butuh teman bercerita atau bimbingan karir? Hubungi Ibu via WhatsApp.
              </p>
              <a
                href="https://wa.me/628123456789"
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                  padding: '13px', background: 'linear-gradient(135deg,#059669,#34D399)',
                  borderRadius: 14, color: '#fff', fontSize: 13, fontWeight: 800,
                  textDecoration: 'none', fontFamily: 'Outfit', boxShadow: '0 4px 14px rgba(5,150,105,0.25)',
                  transition: 'all 0.18s',
                }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.88')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
              >
                <Phone size={16} /> Chat WhatsApp
              </a>
            </motion.div>

            {/* Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28 }}
              className="sh-contact-card"
              style={{ background: '#fff', border: '1.5px solid rgba(59,130,246,0.12)', borderRadius: 24, padding: '28px 24px', boxShadow: '0 4px 20px rgba(37,99,235,0.07)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { icon: Mail, label: 'Email', value: 'bk@sekolah.sch.id', color: '#2563EB', bg: 'rgba(239,246,255,0.8)', border: 'rgba(37,99,235,0.12)' },
                  { icon: Calendar, label: 'Jam Kerja', value: 'Senin - Jumat (08.00 - 15.00)', color: '#059669', bg: 'rgba(5,150,105,0.07)', border: 'rgba(5,150,105,0.15)' },
                ].map(({ icon: Icon, label, value, color, bg, border }) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderRadius: 16, background: bg, border: `1.5px solid ${border}` }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                      <Icon size={17} color={color} />
                    </div>
                    <div>
                      <p style={{ fontSize: 9, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#94A3B8', marginBottom: 2, fontFamily: 'Outfit' }}>{label}</p>
                      <p style={{ fontSize: 12, fontWeight: 700, color: '#0F172A', margin: 0, fontFamily: 'Outfit' }}>{value}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 18, padding: '10px 14px', borderRadius: 12, background: 'rgba(239,246,255,0.6)', border: '1px solid rgba(37,99,235,0.1)' }}>
                <Sparkles size={13} color="#2563EB" />
                <p style={{ fontSize: 12, fontWeight: 700, color: '#2563EB', margin: 0, fontFamily: 'Outfit', fontStyle: 'italic' }}>Privasi dijamin 100% aman.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Logout Modal */}
      <AnimatePresence>
        {showLogoutModal && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', padding: '0 0 0', background: 'rgba(15,23,42,0.55)', backdropFilter: 'blur(6px)' }}>
            <motion.div
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              style={{
                background: 'linear-gradient(180deg,#fff 0%,#F8FAFF 100%)',
                borderRadius: '28px 28px 0 0', padding: '36px 32px',
                width: '100%', maxWidth: 480, overflow: 'hidden',
                boxShadow: '0 -16px 60px rgba(37,99,235,0.18)',
                border: '1.5px solid rgba(59,130,246,0.14)',
              }}
            >
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: 60, height: 60, borderRadius: 18, background: 'rgba(254,242,242,0.9)', border: '1.5px solid rgba(220,38,38,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                  <AlertTriangle size={28} color="#DC2626" />
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 900, color: '#0F172A', margin: '0 0 8px', fontFamily: 'Outfit' }}>Yakin ingin keluar?</h3>
                <p style={{ color: '#64748B', fontSize: 14, marginBottom: 28, fontFamily: 'DM Sans' }}>Sesi Anda akan dihentikan dan Anda harus login kembali.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <button
                    onClick={confirmLogout}
                    style={{ width: '100%', padding: 16, background: 'linear-gradient(135deg,#DC2626,#EF4444)', color: '#fff', borderRadius: 16, border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 800, fontFamily: 'Outfit', boxShadow: '0 4px 16px rgba(220,38,38,0.25)', transition: 'all 0.18s' }}
                    onMouseEnter={e => (e.currentTarget.style.opacity = '0.88')} onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
                  >
                    Ya, Keluar
                  </button>
                  <button
                    onClick={() => setShowLogoutModal(false)}
                    style={{ width: '100%', padding: 16, background: 'rgba(239,246,255,0.9)', color: '#2563EB', borderRadius: 16, border: '1.5px solid rgba(37,99,235,0.18)', cursor: 'pointer', fontSize: 14, fontWeight: 800, fontFamily: 'Outfit', transition: 'all 0.18s' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(239,246,255,1)')} onMouseLeave={e => (e.currentTarget.style.background = 'rgba(239,246,255,0.9)')}
                  >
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