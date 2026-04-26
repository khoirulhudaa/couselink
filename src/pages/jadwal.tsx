// import { Calendar as CalIcon, Clock, MapPin, MessageSquare, CheckCircle, ArrowRight, Sparkles, Loader2 } from 'lucide-react';
// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import api from '../api/axios';

// const FormAjukanJadwal = () => {
//   const navigate = useNavigate();
//   const userData = localStorage.getItem('user');
//   const user = userData ? JSON.parse(userData) : null;
  
//   const [loading, setLoading] = useState(false);
//   const [showModal, setShowModal] = useState(false);
//   const [form, setForm] = useState({
//     judulPertemuan: '',
//     deskripsi: '',
//     tanggal: '',
//     jamMulai: '',
//     jamSelesai: '',
//     lokasi: 'Ruang BK'
//   });

//   const handleSubmit = async (e: any) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       await api.post('/bimbingan-konselling/jadwal', {
//         ...form,
//         schoolId: user?.schoolId,
//         siswaId: user?.id,
//         namaSiswa: user?.name,
//         kelasSiswa: user?.class,
//         status: 'terjadwal'
//       });
//       setShowModal(true);
//     } catch (err) {
//       alert("Gagal mengirim pengajuan.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 relative overflow-hidden">
//       {/* Dekorasi Background */}
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-gradient-to-b from-indigo-500/10 to-transparent blur-3xl -z-10"></div>

//       <div className="max-w-xl mx-auto">
//         {/* Header Section */}
//         <div className="text-center mb-10">
//           <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
//             <Sparkles size={14} /> Konseling System
//           </div>
//           <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Atur Jadwal Pertemuan</h1>
//           <p className="text-slate-500 italic">Pilih waktu yang paling nyaman untukmu bercerita.</p>
//         </div>

//         {/* Form Card */}
//         <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
//           <form onSubmit={handleSubmit} className="p-8 md:p-10 space-y-6">
            
//             {/* Judul Pertemuan */}
//             <div className="space-y-2">
//               <label className="text-sm font-bold text-slate-700 flex items-center gap-2 ml-1">
//                 <MessageSquare size={16} className="text-indigo-500" /> Topik Utama
//               </label>
//               <input 
//                 required
//                 className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white outline-none transition-all duration-300 placeholder:text-slate-400"
//                 placeholder="Apa yang ingin kamu diskusikan?"
//                 onChange={(e) => setForm({...form, judulPertemuan: e.target.value})}
//               />
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//               {/* Tanggal */}
//               <div className="space-y-2">
//                 <label className="text-sm font-bold text-slate-700 flex items-center gap-2 ml-1">
//                   <CalIcon size={16} className="text-indigo-500" /> Pilih Tanggal
//                 </label>
//                 <input 
//                   type="date" required
//                   className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white outline-none transition-all duration-300"
//                   onChange={(e) => setForm({...form, tanggal: e.target.value})}
//                 />
//               </div>

//               {/* Lokasi */}
//               <div className="space-y-2">
//                 <label className="text-sm font-bold text-slate-700 flex items-center gap-2 ml-1">
//                   <MapPin size={16} className="text-indigo-500" /> Lokasi
//                 </label>
//                 <input 
//                   value={form.lokasi}
//                   className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white outline-none transition-all duration-300"
//                   onChange={(e) => setForm({...form, lokasi: e.target.value})}
//                 />
//               </div>
//             </div>

//             <div className="bg-slate-50 rounded-[1.5rem] p-5 grid grid-cols-2 gap-4 border border-slate-100">
//               {/* Jam Mulai */}
//               <div className="space-y-2">
//                 <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Jam Mulai</label>
//                 <div className="relative">
//                   <Clock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
//                   <input 
//                     type="time" required
//                     className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
//                     onChange={(e) => setForm({...form, jamMulai: e.target.value})}
//                   />
//                 </div>
//               </div>

//               {/* Jam Selesai */}
//               <div className="space-y-2">
//                 <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Jam Selesai</label>
//                 <div className="relative">
//                   <Clock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
//                   <input 
//                     type="time" required
//                     className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
//                     onChange={(e) => setForm({...form, jamSelesai: e.target.value})}
//                   />
//                 </div>
//               </div>
//             </div>

//             <button 
//               type="submit"
//               disabled={loading}
//               className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-indigo-600 disabled:bg-slate-300 transition-all duration-300 shadow-xl shadow-slate-200 hover:shadow-indigo-200 flex items-center justify-center gap-2 group"
//             >
//               {loading ? (
//                 <Loader2 className="animate-spin" size={20} />
//               ) : (
//                 <>Konfirmasi Jadwal <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></>
//               )}
//             </button>
//           </form>
//         </div>
//       </div>

//       {/* --- MODAL SUCCESS (MODERN & ANIMATED) --- */}
//       {showModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//           <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md transition-opacity duration-500"></div>
          
//           <div className="relative bg-white rounded-[2.5rem] p-10 max-w-sm w-full shadow-2xl flex flex-col items-center text-center transform transition-all duration-500 scale-100 animate-in fade-in zoom-in">
//             <div className="relative mb-8">
//               <div className="absolute inset-0 bg-green-200 rounded-full blur-xl opacity-50 animate-pulse"></div>
//               <div className="relative w-24 h-24 bg-green-50 rounded-full flex items-center justify-center border-4 border-white shadow-sm">
//                 <CheckCircle size={56} className="text-green-500" />
//               </div>
//             </div>
            
//             <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Berhasil Terkirim!</h3>
//             <p className="text-slate-500 leading-relaxed mb-10">
//               Jadwal bimbingan kamu telah tercatat di sistem. Kami akan memberitahu Guru BK segera.
//             </p>
            
//             <button
//               onClick={() => navigate('/konselling')}
//               className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-600 active:scale-[0.98] transition-all duration-300 shadow-lg"
//             >
//               Kembali ke Beranda <ArrowRight size={18} />
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default FormAjukanJadwal;


import { Calendar as CalIcon, Clock, MapPin, MessageSquare, CheckCircle, ArrowRight, Sparkles, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

// ─── GLOBAL STYLE ───────────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=DM+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap');
    .faj-page * { box-sizing: border-box; }
    .faj-page { font-family: 'DM Sans', sans-serif; }
    .faj-page h1, .faj-page h2, .faj-page h3, .faj-page .display { font-family: 'Outfit', sans-serif; }
    .faj-input:focus { outline: none; border-color: #2563EB !important; background: #fff !important; box-shadow: 0 0 0 3px rgba(37,99,235,0.12) !important; }
    .faj-submit:hover:not(:disabled) { opacity: 0.9; transform: translateY(-1px); box-shadow: 0 8px 28px rgba(37,99,235,0.32) !important; }
    .faj-submit:active:not(:disabled) { transform: scale(0.98); }
    @keyframes faj-spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
    .faj-spin { animation: faj-spin 0.9s linear infinite; }
    @keyframes faj-fadein { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
    .faj-fadein { animation: faj-fadein 0.4s ease both; }
    @media (max-width: 640px) {
      .faj-grid-2 { grid-template-columns: 1fr !important; }
      .faj-time-grid { grid-template-columns: 1fr 1fr !important; }
    }
  `}</style>
);

const FormAjukanJadwal = () => {
  const navigate = useNavigate();
  const userData = localStorage.getItem('user');
  const user = userData ? JSON.parse(userData) : null;

  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    judulPertemuan: '',
    deskripsi: '',
    tanggal: '',
    jamMulai: '',
    jamSelesai: '',
    lokasi: 'Ruang BK',
  });

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/bimbingan-konselling/jadwal', {
        ...form,
        schoolId: user?.schoolId,
        siswaId: user?.id,
        namaSiswa: user?.name,
        kelasSiswa: user?.class,
        status: 'terjadwal',
      });
      setShowModal(true);
    } catch (err) {
      alert('Gagal mengirim pengajuan.');
    } finally {
      setLoading(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '13px 16px',
    background: 'rgba(239,246,255,0.5)', border: '1.5px solid rgba(59,130,246,0.2)',
    borderRadius: 14, fontSize: 14, color: '#0F172A',
    fontFamily: 'DM Sans, sans-serif', transition: 'all 0.18s',
  };

  const labelStyle: React.CSSProperties = {
    display: 'flex', alignItems: 'center', gap: 7,
    fontSize: 11, fontWeight: 800, textTransform: 'uppercase' as const,
    letterSpacing: '0.12em', color: '#64748B', marginBottom: 8,
    fontFamily: 'Outfit, sans-serif',
  };

  const FormField = ({ icon: Icon, label, color, children }: { icon: any; label: string; color: string; children: React.ReactNode }) => (
    <div>
      <label style={labelStyle}>
        <Icon size={13} color={color} /> {label}
      </label>
      {children}
    </div>
  );

  return (
    <div className="faj-page faj-fadein" style={{ minHeight: '100%', background: 'linear-gradient(180deg,#F0F4FF 0%,#F8FAFF 100%)', padding: '32px 20px 48px', position: 'relative', overflow: 'hidden' }}>
      <GlobalStyle />

      {/* Background decoration */}
      <div style={{ position: 'absolute', top: -60, left: '50%', transform: 'translateX(-50%)', width: '80%', height: 200, background: 'linear-gradient(180deg,rgba(37,99,235,0.07),transparent)', borderRadius: '50%', filter: 'blur(40px)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 520, margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 18px', borderRadius: 50, background: 'rgba(37,99,235,0.08)', border: '1.5px solid rgba(37,99,235,0.18)', marginBottom: 16 }}>
            <Sparkles size={13} color="#2563EB" />
            <span style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#2563EB', fontFamily: 'Outfit' }}>Konseling System</span>
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 900, color: '#0F172A', margin: '0 0 8px', fontFamily: 'Outfit', letterSpacing: '-0.03em', lineHeight: 1.2 }}>
            Atur Jadwal{' '}
            <span style={{ background: 'linear-gradient(135deg,#2563EB,#059669)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Pertemuan
            </span>
          </h1>
          <p style={{ color: '#64748B', fontSize: 14, margin: 0, fontStyle: 'italic', fontFamily: 'DM Sans' }}>
            Pilih waktu yang paling nyaman untukmu bercerita.
          </p>
        </div>

        {/* Form Card */}
        <div style={{
          background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(16px)',
          border: '1.5px solid rgba(59,130,246,0.14)', borderRadius: 28,
          boxShadow: '0 12px 48px rgba(37,99,235,0.12)',
          overflow: 'hidden',
        }}>
          {/* Card header accent */}
          <div style={{ height: 4, background: 'linear-gradient(90deg,#2563EB,#059669)' }} />

          <form onSubmit={handleSubmit} style={{ padding: '28px 28px 32px', display: 'flex', flexDirection: 'column', gap: 22 }}>

            {/* Topik */}
            <FormField icon={MessageSquare} label="Topik Utama" color="#2563EB">
              <input
                required
                className="faj-input"
                style={inputStyle}
                placeholder="Apa yang ingin kamu diskusikan?"
                onChange={e => setForm({ ...form, judulPertemuan: e.target.value })}
              />
            </FormField>

            {/* Tanggal & Lokasi */}
            <div className="faj-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
              <FormField icon={CalIcon} label="Tanggal" color="#2563EB">
                <input
                  type="date" required
                  className="faj-input"
                  style={inputStyle}
                  onChange={e => setForm({ ...form, tanggal: e.target.value })}
                />
              </FormField>
              <FormField icon={MapPin} label="Lokasi" color="#059669">
                <input
                  value={form.lokasi}
                  className="faj-input"
                  style={inputStyle}
                  onChange={e => setForm({ ...form, lokasi: e.target.value })}
                />
              </FormField>
            </div>

            {/* Time block */}
            <div style={{ background: 'linear-gradient(135deg,rgba(37,99,235,0.04),rgba(5,150,105,0.04))', border: '1.5px solid rgba(59,130,246,0.12)', borderRadius: 20, padding: '20px 18px' }}>
              <label style={{ ...labelStyle, marginBottom: 14 }}>
                <Clock size={13} color="#2563EB" /> Waktu Pertemuan
              </label>
              <div className="faj-time-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                {[
                  { label: 'Jam Mulai', key: 'jamMulai' as const },
                  { label: 'Jam Selesai', key: 'jamSelesai' as const },
                ].map(({ label, key }) => (
                  <div key={key}>
                    <p style={{ fontSize: 10, fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8, fontFamily: 'Outfit' }}>{label}</p>
                    <div style={{ position: 'relative' }}>
                      <Clock size={14} color="#2563EB" style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                      <input
                        type="time" required
                        className="faj-input"
                        style={{ ...inputStyle, paddingLeft: 38, background: 'rgba(255,255,255,0.8)' }}
                        onChange={e => setForm({ ...form, [key]: e.target.value })}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Deskripsi */}
            <div>
              <label style={labelStyle}>
                <MessageSquare size={13} color="#64748B" /> Catatan (Opsional)
              </label>
              <textarea
                className="faj-input"
                style={{ ...inputStyle, minHeight: 90, resize: 'none' }}
                placeholder="Tambahkan keterangan atau hal yang ingin disampaikan..."
                onChange={e => setForm({ ...form, deskripsi: e.target.value })}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="faj-submit"
              style={{
                width: '100%', padding: '15px', borderRadius: 18, border: 'none',
                background: loading ? 'rgba(37,99,235,0.5)' : 'linear-gradient(135deg,#2563EB,#059669)',
                color: '#fff', fontSize: 14, fontWeight: 800, fontFamily: 'Outfit',
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                boxShadow: '0 6px 24px rgba(37,99,235,0.26)', transition: 'all 0.2s cubic-bezier(.4,0,.2,1)',
                letterSpacing: '0.01em',
              }}
            >
              {loading ? (
                <Loader2 size={18} className="faj-spin" />
              ) : (
                <>Konfirmasi Jadwal <ArrowRight size={17} /></>
              )}
            </button>

          </form>
        </div>

        {/* Info note */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', marginTop: 20, padding: '10px 18px', borderRadius: 12, background: 'rgba(5,150,105,0.07)', border: '1px solid rgba(5,150,105,0.15)' }}>
          <Sparkles size={13} color="#059669" />
          <p style={{ fontSize: 12, color: '#059669', fontWeight: 700, margin: 0, fontFamily: 'Outfit', fontStyle: 'italic' }}>
            Privasimu terjaga sepenuhnya. Ceritamu aman bersama kami.
          </p>
        </div>
      </div>

      {/* Success Modal */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, background: 'rgba(15,23,42,0.55)', backdropFilter: 'blur(8px)' }}>
          <div
            style={{
              background: 'linear-gradient(180deg,#fff 0%,#F8FAFF 100%)',
              border: '1.5px solid rgba(59,130,246,0.14)', borderRadius: 28,
              padding: '44px 36px', maxWidth: 400, width: '100%',
              boxShadow: '0 24px 80px rgba(37,99,235,0.2)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
              animation: 'faj-fadein 0.38s ease both',
            }}
          >
            {/* Success icon */}
            <div style={{ position: 'relative', marginBottom: 28 }}>
              <div style={{ position: 'absolute', inset: -8, borderRadius: '50%', background: 'rgba(5,150,105,0.12)', animation: 'faj-pulse 2s ease-in-out infinite' }} />
              <div style={{ width: 80, height: 80, background: 'linear-gradient(135deg,#059669,#34D399)', borderRadius: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 36px rgba(5,150,105,0.28)' }}>
                <CheckCircle size={40} color="#fff" />
              </div>
            </div>

            <h3 style={{ fontSize: 24, fontWeight: 900, color: '#0F172A', margin: '0 0 10px', fontFamily: 'Outfit', letterSpacing: '-0.03em' }}>
              Berhasil Terkirim!
            </h3>
            <p style={{ color: '#64748B', fontSize: 14, lineHeight: 1.65, marginBottom: 32, fontFamily: 'DM Sans' }}>
              Jadwal bimbingan kamu telah tercatat di sistem. Kami akan memberitahu Guru BK segera.
            </p>

            <button
              onClick={() => navigate('/konselling')}
              style={{
                width: '100%', padding: 16, background: 'linear-gradient(135deg,#2563EB,#059669)',
                color: '#fff', borderRadius: 18, border: 'none', cursor: 'pointer',
                fontSize: 14, fontWeight: 800, fontFamily: 'Outfit',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                boxShadow: '0 6px 24px rgba(37,99,235,0.26)', transition: 'all 0.18s',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.9')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              Kembali ke Beranda <ArrowRight size={17} />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes faj-pulse { 0%,100%{transform:scale(1);opacity:0.6} 50%{transform:scale(1.12);opacity:0.3} }
      `}</style>
    </div>
  );
};

export default FormAjukanJadwal;