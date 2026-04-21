import { useQuery } from '@tanstack/react-query';
import { format } from 'date-fns';
import { id as localeId } from 'date-fns/locale';
import { AlertTriangle, Award, Calendar, CheckCircle, Loader2, TrendingUp } from 'lucide-react';
import { useState } from 'react';

const LEVEL_META = {
  baik: { 
    label: "Kondisi Baik", 
    color: "text-emerald-600", 
    bg: "bg-emerald-50", 
    border: "border-emerald-100",
    icon: CheckCircle 
  },
  perlu_perhatian: { 
    label: "Perlu Perhatian", 
    color: "text-amber-600", 
    bg: "bg-amber-50", 
    border: "border-amber-100",
    icon: AlertTriangle 
  },
  perlu_intervensi: { 
    label: "Perlu Intervensi", 
    color: "text-rose-600", 
    bg: "bg-rose-50", 
    border: "border-rose-100",
    icon: TrendingUp 
  },
};

const KategoriBadge: Record<string, string> = {
  pribadi: "bg-indigo-100 text-indigo-700",
  sosial: "bg-sky-100 text-sky-700",
  belajar: "bg-emerald-100 text-emerald-700",
  karir: "bg-amber-100 text-amber-700",
};

const HistoryKuis = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [searchTerm, setSearchTerm] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["riwayatKuis", user.schoolId, user.id], 
    queryFn: async () => {
      const res = await fetch(`https://be-school.kiraproject.id/bimbingan-konselling/hasil?schoolId=${user.schoolId}&siswaId=${user.id}&limit=20`);
      return res.json();
    }
  });

  const riwayat = data?.data || [];
 // Tambahkan pengecekan optional chaining (?.) atau default value ""
    const filteredRiwayat = riwayat.filter((item: any) => {
    const judul = item?.judulKuis?.toLowerCase() || "";
    const kategori = item?.kategori?.toLowerCase() || "";
    const search = searchTerm.toLowerCase();

    return judul.includes(search) || kategori.includes(search);
    });

  return (
    <div className="flex flex-col h-full bg-slate-50/50 backdrop-blur-xl">
      {/* Sticky Header Inside Sidebar */}
      <div className="p-8 pb-4 bg-white/80 sticky top-0 z-[99999] border-b border-slate-100">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-1">Riwayat Kuis</h2>
        <p className="text-slate-500 text-sm mb-6">Pantau perkembangan hasil bimbinganmu.</p>
        
        {/* Search Bar */}
        {/* <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text"
            placeholder="Cari judul kuis..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div> */}
      </div>

      <div className="flex-1 p-6 px-4 overflow-y-auto">
        {isLoading ? (
          <div className="h-40 flex flex-col items-center justify-center gap-3">
            <Loader2 className="animate-spin text-indigo-600" size={32} />
            <p className="text-slate-400 text-sm font-medium">Memuat riwayat...</p>
          </div>
        ) : filteredRiwayat.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-white rounded-3xl shadow-sm flex items-center justify-center mx-auto mb-4 border border-slate-100">
              <Award size={32} className="text-slate-300" />
            </div>
            <p className="text-slate-400 text-sm">Belum ada aktivitas yang ditemukan.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredRiwayat.map((item: any) => {
              const meta = LEVEL_META[item.levelMasalah as keyof typeof LEVEL_META] || LEVEL_META.baik;
              return (
                <div 
                  key={item.id} 
                  className="group bg-white border border-slate-200/60 p-5 rounded-[2rem] hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className={`text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-widest ${KategoriBadge[(item?.kategori || 'umum').toLowerCase()] || 'bg-slate-100 text-slate-600'}`}>
                        {item?.kategori || 'Umum'}
                    </span>
                    <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-lg">
                      <Calendar size={12} />
                      {format(new Date(item.createdAt), 'dd MMM yyyy', { locale: localeId })}
                    </div>
                  </div>

                  <h3 className="text-slate-800 font-bold text-base mb-4 leading-tight group-hover:text-indigo-600 transition-colors">
                    {item.judulKuis}
                  </h3>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl font-black text-slate-900 tracking-tighter">
                        {item.persentaseSkor}<span className="text-xl ml-1.5 relative top-[-3px] text-slate-400">%</span>
                      </div>
                      <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border ${meta.bg} ${meta.color} ${meta.border}`}>
                        <meta.icon size={12} />
                        {meta.label}
                      </div>
                    </div>
                    {/* <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                      <ChevronRight size={18} />
                    </div> */}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryKuis;