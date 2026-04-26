// import { useQuery } from '@tanstack/react-query';
// import { format } from 'date-fns';
// import { id as localeId } from 'date-fns/locale';
// import { AlertTriangle, Award, Calendar, CheckCircle, Loader2, TrendingUp } from 'lucide-react';
// import { useState } from 'react';

// const LEVEL_META = {
//   baik: { 
//     label: "Kondisi Baik", 
//     color: "text-emerald-600", 
//     bg: "bg-emerald-50", 
//     border: "border-emerald-100",
//     icon: CheckCircle 
//   },
//   perlu_perhatian: { 
//     label: "Perlu Perhatian", 
//     color: "text-amber-600", 
//     bg: "bg-amber-50", 
//     border: "border-amber-100",
//     icon: AlertTriangle 
//   },
//   perlu_intervensi: { 
//     label: "Perlu Intervensi", 
//     color: "text-rose-600", 
//     bg: "bg-rose-50", 
//     border: "border-rose-100",
//     icon: TrendingUp 
//   },
// };

// const KategoriBadge: Record<string, string> = {
//   pribadi: "bg-indigo-100 text-indigo-700",
//   sosial: "bg-sky-100 text-sky-700",
//   belajar: "bg-emerald-100 text-emerald-700",
//   karir: "bg-amber-100 text-amber-700",
// };

// const HistoryKuis = () => {
//   const user = JSON.parse(localStorage.getItem('user') || '{}');
//   const [searchTerm] = useState("");

//   const { data, isLoading } = useQuery({
//     queryKey: ["riwayatKuis", user.schoolId, user.id], 
//     queryFn: async () => {
//       const res = await fetch(`https://be-school.kiraproject.id/bimbingan-konselling/hasil?schoolId=${user.schoolId}&siswaId=${user.id}&limit=20`);
//       return res.json();
//     }
//   });

//   const riwayat = data?.data || [];
//  // Tambahkan pengecekan optional chaining (?.) atau default value ""
//     const filteredRiwayat = riwayat.filter((item: any) => {
//     const judul = item?.judulKuis?.toLowerCase() || "";
//     const kategori = item?.kategori?.toLowerCase() || "";
//     const search = searchTerm.toLowerCase();

//     return judul.includes(search) || kategori.includes(search);
//     });

//   return (
//     <div className="flex flex-col h-full bg-slate-50/50 backdrop-blur-xl">
//       {/* Sticky Header Inside Sidebar */}
//       <div className="p-8 pb-4 bg-white/80 sticky top-0 z-[99999] border-b border-slate-100">
//         <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-1">Riwayat Kuis</h2>
//         <p className="text-slate-500 text-sm mb-6">Pantau perkembangan hasil bimbinganmu.</p>
        
//         {/* Search Bar */}
//         {/* <div className="relative">
//           <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
//           <input 
//             type="text"
//             placeholder="Cari judul kuis..."
//             className="w-full pl-10 pr-4 py-2.5 bg-slate-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//         </div> */}
//       </div>

//       <div className="flex-1 p-6 px-4 overflow-y-auto">
//         {isLoading ? (
//           <div className="h-40 flex flex-col items-center justify-center gap-3">
//             <Loader2 className="animate-spin text-indigo-600" size={32} />
//             <p className="text-slate-400 text-sm font-medium">Memuat riwayat...</p>
//           </div>
//         ) : filteredRiwayat.length === 0 ? (
//           <div className="text-center py-20">
//             <div className="w-16 h-16 bg-white rounded-3xl shadow-sm flex items-center justify-center mx-auto mb-4 border border-slate-100">
//               <Award size={32} className="text-slate-300" />
//             </div>
//             <p className="text-slate-400 text-sm">Belum ada aktivitas yang ditemukan.</p>
//           </div>
//         ) : (
//           <div className="space-y-4">
//             {filteredRiwayat.map((item: any) => {
//               const meta = LEVEL_META[item.levelMasalah as keyof typeof LEVEL_META] || LEVEL_META.baik;
//               return (
//                 <div 
//                   key={item.id} 
//                   className="group bg-white border border-slate-200/60 p-5 rounded-[2rem] hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 cursor-pointer"
//                 >
//                   <div className="flex justify-between items-start mb-4">
//                     <span className={`text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-widest ${KategoriBadge[(item?.kategori || 'umum').toLowerCase()] || 'bg-slate-100 text-slate-600'}`}>
//                         {item?.kategori || 'Umum'}
//                     </span>
//                     <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-lg">
//                       <Calendar size={12} />
//                       {format(new Date(item.createdAt), 'dd MMM yyyy', { locale: localeId })}
//                     </div>
//                   </div>

//                   <h3 className="text-slate-800 font-bold text-base mb-4 leading-tight group-hover:text-indigo-600 transition-colors">
//                     {item.judulKuis}
//                   </h3>

//                   <div className="flex items-center justify-between pt-4 border-t border-slate-50">
//                     <div className="flex items-center gap-3">
//                       <div className="text-3xl font-black text-slate-900 tracking-tighter">
//                         {item.persentaseSkor}<span className="text-xl ml-1.5 relative top-[-3px] text-slate-400">%</span>
//                       </div>
//                       <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border ${meta.bg} ${meta.color} ${meta.border}`}>
//                         <meta.icon size={12} />
//                         {meta.label}
//                       </div>
//                     </div>
//                     {/* <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-indigo-600 group-hover:text-white transition-all">
//                       <ChevronRight size={18} />
//                     </div> */}
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default HistoryKuis;


import { useQuery } from '@tanstack/react-query';
import { format } from 'date-fns';
import { id as localeId } from 'date-fns/locale';
import { AlertTriangle, Award, Calendar, CheckCircle, TrendingUp } from 'lucide-react';
import { useState } from 'react';

// ─── STYLES ─────────────────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=DM+Sans:wght@400;500;600&display=swap');
    .hk-page * { box-sizing: border-box; }
    .hk-page { font-family: 'DM Sans', sans-serif; }
    .hk-card { transition: all 0.22s cubic-bezier(.4,0,.2,1); }
    .hk-card:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(37,99,235,0.12) !important; border-color: rgba(37,99,235,0.28) !important; }
    @keyframes hk-spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
    .hk-spin { animation: hk-spin 0.9s linear infinite; }
  `}</style>
);

const LEVEL_META = {
  baik: {
    label: 'Kondisi Baik',
    textColor: '#059669',
    bgColor: 'rgba(5,150,105,0.1)',
    borderColor: 'rgba(5,150,105,0.22)',
    dotColor: '#10B981',
    icon: CheckCircle,
    gradient: 'linear-gradient(135deg,#059669,#34D399)',
  },
  perlu_perhatian: {
    label: 'Perlu Perhatian',
    textColor: '#D97706',
    bgColor: 'rgba(217,119,6,0.1)',
    borderColor: 'rgba(217,119,6,0.22)',
    dotColor: '#F59E0B',
    icon: AlertTriangle,
    gradient: 'linear-gradient(135deg,#D97706,#FBBF24)',
  },
  perlu_intervensi: {
    label: 'Perlu Intervensi',
    textColor: '#DC2626',
    bgColor: 'rgba(220,38,38,0.1)',
    borderColor: 'rgba(220,38,38,0.22)',
    dotColor: '#EF4444',
    icon: TrendingUp,
    gradient: 'linear-gradient(135deg,#DC2626,#F87171)',
  },
};

const KATEGORI_META: Record<string, { text: string; bg: string; border: string }> = {
  pribadi: { text: '#4338CA', bg: 'rgba(67,56,202,0.09)', border: 'rgba(67,56,202,0.2)' },
  sosial:  { text: '#0EA5E9', bg: 'rgba(14,165,233,0.09)', border: 'rgba(14,165,233,0.2)' },
  belajar: { text: '#059669', bg: 'rgba(5,150,105,0.09)',  border: 'rgba(5,150,105,0.2)' },
  karir:   { text: '#D97706', bg: 'rgba(217,119,6,0.09)',  border: 'rgba(217,119,6,0.2)' },
};

const HistoryKuis = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [searchTerm] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['riwayatKuis', user.schoolId, user.id],
    queryFn: async () => {
      const res = await fetch(
        `https://be-school.kiraproject.id/bimbingan-konselling/hasil?schoolId=${user.schoolId}&siswaId=${user.id}&limit=20`
      );
      return res.json();
    },
  });

  const riwayat = data?.data || [];
  const filteredRiwayat = riwayat.filter((item: any) => {
    const judul = item?.judulKuis?.toLowerCase() || '';
    const kategori = item?.kategori?.toLowerCase() || '';
    const search = searchTerm.toLowerCase();
    return judul.includes(search) || kategori.includes(search);
  });

  return (
    <div className="hk-page" style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'transparent' }}>
      <GlobalStyle />

      {/* Sticky Header */}
      <div style={{
        padding: '28px 28px 20px',
        background: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(59,130,246,0.1)',
        position: 'sticky', top: 0, zIndex: 10,
      }}>
        {/* Accent bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <div style={{ width: 4, height: 22, borderRadius: 4, background: 'linear-gradient(180deg,#2563EB,#059669)' }} />
          <h2 style={{ fontSize: 22, fontWeight: 900, color: '#0F172A', margin: 0, fontFamily: 'Outfit', letterSpacing: '-0.02em' }}>
            Riwayat Kuis
          </h2>
        </div>
        <p style={{ fontSize: 13, color: '#64748B', margin: '0 0 0 12px', fontFamily: 'DM Sans' }}>
          Pantau perkembangan hasil bimbinganmu.
        </p>

        {/* Stats chips */}
        {!isLoading && filteredRiwayat.length > 0 && (
          <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 12px', borderRadius: 50, background: 'rgba(239,246,255,0.8)', border: '1.5px solid rgba(37,99,235,0.15)', fontSize: 11, fontWeight: 800, color: '#2563EB', fontFamily: 'Outfit' }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#2563EB' }} />
              {filteredRiwayat.length} Riwayat
            </div>
            {/* Avg score */}
            {(() => {
              const avg = Math.round(filteredRiwayat.reduce((s: number, i: any) => s + (i.persentaseSkor || 0), 0) / filteredRiwayat.length);
              return (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 12px', borderRadius: 50, background: 'rgba(5,150,105,0.08)', border: '1.5px solid rgba(5,150,105,0.18)', fontSize: 11, fontWeight: 800, color: '#059669', fontFamily: 'Outfit' }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#059669' }} />
                  Rata-rata {avg}%
                </div>
              );
            })()}
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: '20px 24px', overflowY: 'auto' }}>
        {isLoading ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 200, gap: 14 }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', border: '3px solid rgba(37,99,235,0.15)', borderTop: '3px solid #2563EB' }} className="hk-spin" />
            <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, fontFamily: 'Outfit' }}>Memuat riwayat...</p>
          </div>
        ) : filteredRiwayat.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ width: 64, height: 64, background: 'rgba(239,246,255,0.8)', border: '1.5px solid rgba(59,130,246,0.15)', borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <Award size={28} color="#94A3B8" />
            </div>
            <p style={{ color: '#94A3B8', fontSize: 13, fontWeight: 600, fontFamily: 'Outfit' }}>Belum ada aktivitas yang ditemukan.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {filteredRiwayat.map((item: any, idx: number) => {
              const meta = LEVEL_META[item.levelMasalah as keyof typeof LEVEL_META] || LEVEL_META.baik;
              const catKey = (item?.kategori || 'umum').toLowerCase();
              const catMeta = KATEGORI_META[catKey] || { text: '#64748B', bg: 'rgba(100,116,139,0.09)', border: 'rgba(100,116,139,0.2)' };
              const Icon = meta.icon;
              const pct = item.persentaseSkor || 0;
              return (
                <div
                  key={item.id}
                  className="hk-card"
                  style={{
                    background: '#fff', border: '1.5px solid rgba(59,130,246,0.1)',
                    borderRadius: 20, padding: '18px 20px',
                    boxShadow: '0 3px 16px rgba(37,99,235,0.06)',
                    opacity: 0, animation: `hk-fadein 0.35s ease ${idx * 0.05}s forwards`,
                  }}
                >
                  {/* Top row */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                    <span style={{
                      fontSize: 10, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em',
                      padding: '4px 12px', borderRadius: 50, fontFamily: 'Outfit',
                      color: catMeta.text, background: catMeta.bg, border: `1.5px solid ${catMeta.border}`,
                    }}>
                      {item?.kategori || 'Umum'}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, fontWeight: 700, color: '#94A3B8', fontFamily: 'Outfit' }}>
                      <Calendar size={12} color="#94A3B8" />
                      {format(new Date(item.createdAt), 'dd MMM yyyy', { locale: localeId })}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 style={{ fontSize: 14, fontWeight: 800, color: '#0F172A', margin: '0 0 14px', lineHeight: 1.35, fontFamily: 'Outfit' }}>
                    {item.judulKuis}
                  </h3>

                  {/* Score bar */}
                  <div style={{ marginBottom: 14 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span style={{ fontSize: 10, fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'Outfit' }}>Skor</span>
                      <span style={{ fontSize: 18, fontWeight: 900, color: '#0F172A', fontFamily: 'Outfit', letterSpacing: '-0.02em' }}>
                        {pct}<span style={{ fontSize: 13, color: '#94A3B8', marginLeft: 2 }}>%</span>
                      </span>
                    </div>
                    {/* Progress bar */}
                    <div style={{ height: 6, borderRadius: 6, background: 'rgba(59,130,246,0.1)', overflow: 'hidden' }}>
                      <div style={{
                        height: '100%', borderRadius: 6,
                        background: meta.gradient,
                        width: `${pct}%`, transition: 'width 0.6s ease',
                      }} />
                    </div>
                  </div>

                  {/* Level badge */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', borderRadius: 12, background: meta.bgColor, border: `1.5px solid ${meta.borderColor}` }}>
                    <div style={{ width: 24, height: 24, borderRadius: 8, background: meta.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={13} color="#fff" />
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 800, color: meta.textColor, fontFamily: 'Outfit' }}>{meta.label}</span>
                    <div style={{ marginLeft: 'auto', width: 7, height: 7, borderRadius: '50%', background: meta.dotColor }} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <style>{`
        @keyframes hk-fadein { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
    </div>
  );
};

export default HistoryKuis;