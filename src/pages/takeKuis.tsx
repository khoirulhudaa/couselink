import { ArrowRight, BookOpen, Calendar } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const TakeKuis = () => {
  const [kuisList, setKuisList] = useState([]);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const fetchKuis = async () => {
      try {
        // Mengambil kuis berdasarkan schoolId siswa
        const res = await api.get(`/bimbingan-konselling/kuis?schoolId=${user.schoolId}`);
        setKuisList(res.data.data);
      } catch (err) {
        console.error("Gagal memuat kuis");
      }
    };
    fetchKuis();
  }, [user.schoolId]);

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Layanan Bimbingan Konseling</h1>
            <p className="text-slate-500 italic">Halo {user.name}, pilih kuis yang ingin kamu isi hari ini.</p>
          </div>
          <Link 
            to="/jadwal/ajukan" 
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition font-medium"
          >
            <Calendar size={18} /> Ajukan Bimbingan
          </Link>
        </div>

        <div className="grid gap-4">
          {kuisList.length > 0 ? kuisList.map((kuis: any) => (
            <div key={kuis.id} className="bg-white border border-slate-200 rounded-xl p-5 flex justify-between items-center shadow-sm hover:shadow-md transition">
              <div className="flex gap-4 items-center">
                <div className="bg-indigo-100 text-indigo-600 p-3 rounded-lg">
                  <BookOpen size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">{kuis.judul}</h3>
                  <p className="text-slate-500 text-sm line-clamp-1">{kuis.deskripsi}</p>
                  <span className="inline-block mt-2 text-[10px] font-bold uppercase tracking-wider bg-slate-100 px-2 py-0.5 rounded text-slate-600 border border-slate-200">
                    Kategori: {kuis.kategori}
                  </span>
                </div>
              </div>
              <Link 
                to={`/kuis/kerjakan/${kuis.id}`}
                className="bg-slate-900 text-white px-5 py-2 rounded-lg text-sm font-semibold flex items-center gap-2"
              >
                Mulai <ArrowRight size={16} />
              </Link>
            </div>
          )) : (
            <div className="text-center py-20 text-slate-400 border-2 border-dashed border-slate-200 rounded-xl bg-white">
              Belum ada kuis aktif saat ini.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TakeKuis;