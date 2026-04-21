import { Calendar as CalIcon, Clock, MapPin, MessageSquare, CheckCircle, ArrowRight, Sparkles, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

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
    lokasi: 'Ruang BK'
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
        status: 'terjadwal'
      });
      setShowModal(true);
    } catch (err) {
      alert("Gagal mengirim pengajuan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 relative overflow-hidden">
      {/* Dekorasi Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-gradient-to-b from-indigo-500/10 to-transparent blur-3xl -z-10"></div>

      <div className="max-w-xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles size={14} /> Konseling System
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Atur Jadwal Pertemuan</h1>
          <p className="text-slate-500 italic">Pilih waktu yang paling nyaman untukmu bercerita.</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
          <form onSubmit={handleSubmit} className="p-8 md:p-10 space-y-6">
            
            {/* Judul Pertemuan */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2 ml-1">
                <MessageSquare size={16} className="text-indigo-500" /> Topik Utama
              </label>
              <input 
                required
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white outline-none transition-all duration-300 placeholder:text-slate-400"
                placeholder="Apa yang ingin kamu diskusikan?"
                onChange={(e) => setForm({...form, judulPertemuan: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Tanggal */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2 ml-1">
                  <CalIcon size={16} className="text-indigo-500" /> Pilih Tanggal
                </label>
                <input 
                  type="date" required
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white outline-none transition-all duration-300"
                  onChange={(e) => setForm({...form, tanggal: e.target.value})}
                />
              </div>

              {/* Lokasi */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2 ml-1">
                  <MapPin size={16} className="text-indigo-500" /> Lokasi
                </label>
                <input 
                  value={form.lokasi}
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white outline-none transition-all duration-300"
                  onChange={(e) => setForm({...form, lokasi: e.target.value})}
                />
              </div>
            </div>

            <div className="bg-slate-50 rounded-[1.5rem] p-5 grid grid-cols-2 gap-4 border border-slate-100">
              {/* Jam Mulai */}
              <div className="space-y-2">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Jam Mulai</label>
                <div className="relative">
                  <Clock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="time" required
                    className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    onChange={(e) => setForm({...form, jamMulai: e.target.value})}
                  />
                </div>
              </div>

              {/* Jam Selesai */}
              <div className="space-y-2">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Jam Selesai</label>
                <div className="relative">
                  <Clock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="time" required
                    className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    onChange={(e) => setForm({...form, jamSelesai: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-indigo-600 disabled:bg-slate-300 transition-all duration-300 shadow-xl shadow-slate-200 hover:shadow-indigo-200 flex items-center justify-center gap-2 group"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>Konfirmasi Jadwal <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* --- MODAL SUCCESS (MODERN & ANIMATED) --- */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md transition-opacity duration-500"></div>
          
          <div className="relative bg-white rounded-[2.5rem] p-10 max-w-sm w-full shadow-2xl flex flex-col items-center text-center transform transition-all duration-500 scale-100 animate-in fade-in zoom-in">
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-green-200 rounded-full blur-xl opacity-50 animate-pulse"></div>
              <div className="relative w-24 h-24 bg-green-50 rounded-full flex items-center justify-center border-4 border-white shadow-sm">
                <CheckCircle size={56} className="text-green-500" />
              </div>
            </div>
            
            <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Berhasil Terkirim!</h3>
            <p className="text-slate-500 leading-relaxed mb-10">
              Jadwal bimbingan kamu telah tercatat di sistem. Kami akan memberitahu Guru BK segera.
            </p>
            
            <button
              onClick={() => navigate('/konselling')}
              className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-600 active:scale-[0.98] transition-all duration-300 shadow-lg"
            >
              Kembali ke Beranda <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FormAjukanJadwal;