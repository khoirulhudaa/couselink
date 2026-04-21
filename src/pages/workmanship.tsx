import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle,
  ChevronLeft,
  Home,
  Loader2,
  Send,
  Sparkles,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';

// ─────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────

interface Soal {
  id: number;
  tipe: 'likert' | 'essay';
  pertanyaan: string;
  urutan: number;
  labelOpsi0: string;
  labelOpsi1: string;
  labelOpsi2: string;
}

interface KuisDetail {
  id: number;
  judul: string;
  deskripsi?: string;
  kategori: string;
  soal: Soal[];
}

interface HasilResponse {
  hasilId: number;
  totalSkor: number;
  maxSkor: number;
  persentase: number;
  levelMasalah: 'baik' | 'perlu_perhatian' | 'perlu_intervensi';
  tindakLanjut: string;
}

type LikertValue = 0 | 1 | 2;

// ─────────────────────────────────────────────────
// CONSTANTS
// ─────────────────────────────────────────────────

const LEVEL_CONFIG = {
  baik: {
    label: 'Kondisi Baik',
    sub: 'Pertahankan semangat dan kondisi positifmu!',
    emoji: '🌟',
    color: 'from-emerald-400 to-teal-500',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-700',
    bar: 'bg-emerald-400',
    glow: 'shadow-emerald-200',
  },
  perlu_perhatian: {
    label: 'Perlu Perhatian',
    sub: 'Kami akan mendampingimu melalui sesi konseling individu.',
    emoji: '💛',
    color: 'from-amber-400 to-orange-400',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-700',
    bar: 'bg-amber-400',
    glow: 'shadow-amber-200',
  },
  perlu_intervensi: {
    label: 'Perlu Intervensi',
    sub: 'Guru BK akan segera menghubungimu untuk konseling intensif.',
    emoji: '❤️',
    color: 'from-rose-400 to-red-500',
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    text: 'text-rose-700',
    bar: 'bg-rose-400',
    glow: 'shadow-rose-200',
  },
};

const LIKERT_ICONS = ['😌', '😐', '😟'];

// ─────────────────────────────────────────────────
// SUB-COMPONENTS
// ─────────────────────────────────────────────────

// Animated progress dots
const StepDots = ({ total, current }: { total: number; current: number }) => {
  const MAX_VISIBLE = 9;
  const dots = total <= MAX_VISIBLE ? total : MAX_VISIBLE;
  const scale = total <= MAX_VISIBLE ? 1 : total / MAX_VISIBLE;

  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: dots }).map((_, i) => {
        const realIdx = Math.round(i * scale);
        const isDone = realIdx < current;
        const isActive = realIdx === current;
        return (
          <div
            key={i}
            className={`rounded-full transition-all duration-300 ${
              isActive
                ? 'w-5 h-2 bg-indigo-600'
                : isDone
                ? 'w-2 h-2 bg-indigo-300'
                : 'w-2 h-2 bg-slate-200'
            }`}
          />
        );
      })}
    </div>
  );
};

// Likert option button
const LikertOption = ({
  value,
  label,
  selected,
  onClick,
}: {
  value: LikertValue;
  label: string;
  selected: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`group cursor-pointer active:scale-[0.98] relative w-full flex items-center gap-4 px-5 py-4 rounded-2xl border-2 transition-all duration-200 text-left
      ${
        selected
          ? 'border-indigo-500 bg-indigo-50 shadow-lg shadow-indigo-100'
          : 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/50'
      }`}
  >
    {/* Radio indicator */}
    <div
      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all
        ${selected ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300 group-hover:border-indigo-400'}`}
    >
      {selected && <div className="w-2 h-2 rounded-full bg-white" />}
    </div>

    {/* Emoji */}
    <span className="text-xl leading-none">{LIKERT_ICONS[value]}</span>

    {/* Label */}
    <span
      className={`font-semibold text-sm transition-colors
        ${selected ? 'text-indigo-700' : 'text-slate-700 group-hover:text-indigo-600'}`}
    >
      {label}
    </span>

    {/* Skor badge */}
    {/* <span
      className={`ml-auto text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-lg transition-all
        ${selected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'}`}
    >
      Skor {value}
    </span> */}
  </button>
);

// ─────────────────────────────────────────────────
// RESULT SCREEN
// ─────────────────────────────────────────────────

const ResultScreen = ({ hasil, nama }: { hasil: HasilResponse; nama: string }) => {
  const navigate = useNavigate();
  const cfg = LEVEL_CONFIG[hasil.levelMasalah];
  const barRef = useRef<HTMLDivElement>(null);
  const [barWidth, setBarWidth] = useState("0%");

  useEffect(() => {
    // Jeda kecil untuk memicu transisi CSS
    const timeout = setTimeout(() => {
      setBarWidth(`${hasil.persentase}%`);
    }, 200);
    return () => clearTimeout(timeout);
  }, [hasil.persentase]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4 md:p-8">
      {/* Background Decorative */}
      {/* <div className="absolute inset-0 overflow-hidden -z-10">
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[120px] opacity-20 bg-gradient-to-br ${cfg.color}`} />
      </div> */}

      {/* Main Card - Menggunakan max-w-4xl agar bisa melebar ke samping */}
      <div className="w-full max-w-5xl animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className={`bg-white rounded-[2.5rem] border-2 ${cfg.border} shadow-2xl overflow-hidden`}>
          <div className={`h-1 bg-gradient-to-r ${cfg.color}`} />

          {/* Grid Layout: Vertical di HP, Horizontal di Tablet/Desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 md:divide-x divide-slate-100">
            
            {/* Bagian Kiri: Identitas & Status */}
            <div className="p-8 md:p-12 flex flex-col items-center justify-center text-center">
              <div className={`w-28 h-28 rounded-full flex items-center justify-center text-5xl mb-6 ${cfg.bg} border-4 border-white shadow-xl ${cfg.glow}`}>
                {cfg.emoji}
              </div>
              <p className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 mb-1">Hasil Analisis</p>
              <h2 className="text-3xl font-black text-slate-900 mb-2">{cfg.label}</h2>
              <p className={`text-sm font-medium leading-relaxed ${cfg.text} max-w-[90%]`}>
                Halo {nama}, {cfg.sub}
              </p>
            </div>

            {/* Bagian Kanan: Detail Skor & Tindak Lanjut */}
            <div className="p-8 md:p-12 bg-slate-50/50 flex flex-col justify-center">
              {/* Score Box */}
              <div className="w-full bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mb-6">
                <div className="flex justify-between items-end mb-4">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Skor Persentase</span>
                  <span className="text-4xl font-black text-slate-900">
                    {hasil.persentase}<span className="text-xl text-slate-400">%</span>
                  </span>
                </div>
                {/* Progress bar */}
                <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden mb-3 border border-slate-200">
                  <div
                    style={{ 
                      width: barWidth, // Menggunakan state barWidth
                      transition: 'width 1.5s cubic-bezier(0.34, 1.56, 0.64, 1)' 
                    }}
                    // Gunakan bg-blue-500 secara langsung untuk memastikan warna muncul
                    className={`h-full rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]`}
                  />
                </div>
                <div className="flex justify-between text-[11px] text-slate-400 font-bold">
                  <span>0%</span>
                  <span>{hasil.totalSkor} / {hasil.maxSkor} POIN</span>
                  <span>100%</span>
                </div>
              </div>

              {/* Action Box */}
              <div className={`w-full ${cfg.bg} border ${cfg.border} rounded-2xl p-4 mb-8 flex items-center gap-4`}>
                <div className={`p-2 rounded-lg bg-white shadow-sm`}>
                  <CheckCircle size={20} className={cfg.text} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Rekomendasi</p>
                  <p className={`text-sm font-bold capitalize ${cfg.text}`}>
                    {hasil.tindakLanjut.replace(/_/g, ' ')}
                  </p>
                </div>
              </div>

              {/* CTA Button */}
              <button
                onClick={() => navigate('/konselling')}
                className="cursor-pointer active:scale-90 hover:brightness-90 w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-600 transition-all duration-300 shadow-lg group"
              >
                <Home size={18} />
                Kembali ke Beranda
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>
        </div>
        <p className="text-center text-xs text-slate-400 mt-6">
          Data ini bersifat rahasia dan hanya dapat diakses oleh Guru BK dan Siswa bersangkutan.
        </p>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────────

const KerjakanKuis = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const [kuis, setKuis] = useState<KuisDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [step, setStep] = useState(0); // -1 = intro, 0..n-1 = soal, n = done
  const [started, setStarted] = useState(false);
  const [jawaban, setJawaban] = useState<Record<number, LikertValue | string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [hasil, setHasil] = useState<HasilResponse | null>(null);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [animating, setAnimating] = useState(false);

  // ── Fetch kuis ──
  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get(`/bimbingan-konselling/kuis/${id}`);
        setKuis(res.data.data);
      } catch {
        setError('Gagal memuat kuis. Silakan coba lagi.');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  // ── Derived ──
  const soalList = kuis?.soal ?? [];
  const currentSoal = soalList[step];
  const totalSoal = soalList.length;
  const progress = totalSoal > 0 ? ((step) / totalSoal) * 100 : 0;
  const isAnswered = currentSoal
    ? currentSoal.tipe === 'likert'
      ? jawaban[currentSoal.id] !== undefined
      : (jawaban[currentSoal.id] as string)?.trim().length > 0
    : false;

  const allAnswered = soalList.every((s) =>
    s.tipe === 'likert' ? jawaban[s.id] !== undefined : (jawaban[s.id] as string)?.trim().length > 0
  );

  // ── Navigation with animation ──
  const goTo = (nextStep: number, dir: 'next' | 'prev') => {
    if (animating) return;
    setAnimating(true);
    setDirection(dir);
    setTimeout(() => {
      setStep(nextStep);
      setAnimating(false);
    }, 200);
  };

  const handleNext = () => {
    if (step < totalSoal - 1) goTo(step + 1, 'next');
  };

  const handlePrev = () => {
    if (step > 0) goTo(step - 1, 'prev');
  };

  // ── Submit ──
  const handleSubmit = async () => {
    if (!kuis || !user?.id) return;
    setSubmitting(true);
    try {
      const res = await api.post('/bimbingan-konselling/submit', {
        kuisId: kuis.id,
        siswaId: user.id,
        namaSiswa: user.name,
        kelasSiswa: user.class || user.kelas || '',
        schoolId: user.schoolId,
        jawaban,
      });
      setHasil(res.data.data);
    } catch {
      setError('Gagal mengirim jawaban. Coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  // ─────────── LOADING ───────────
  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center gap-4">
        <div className="w-14 h-14 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
        <p className="text-slate-400 font-medium animate-pulse">Memuat kuis...</p>
      </div>
    );
  }

  if (error && !kuis) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">
        <div className="text-center bg-white rounded-3xl p-10 shadow-xl border border-slate-100 max-w-sm w-full">
          <AlertCircle size={48} className="text-red-400 mx-auto mb-4" />
          <h3 className="font-bold text-slate-800 text-lg mb-2">Terjadi Kesalahan</h3>
          <p className="text-slate-500 text-sm mb-6">{error}</p>
          <button
            onClick={() => navigate('/konselling')}
            className="bg-slate-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-600 transition-all"
          >
            Kembali
          </button>
        </div>
      </div>
    );
  }

  // ─────────── HASIL ───────────
  if (hasil) {
    return <ResultScreen hasil={hasil} nama={user.name} />;
  }

  // ─────────── INTRO SCREEN ───────────
  if (!started) {
    return (
      <div className="min-h-screen pb-8 bg-[#F8FAFC] flex items-center justify-center p-6 relative overflow-hidden">
        {/* BG decoration */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-100/60 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-violet-100/40 rounded-full blur-3xl -z-10" />

        <div className="w-full max-w-lg">
          {/* Back button */}
          <button
            onClick={() => navigate('/konselling')}
            className="flex items-center gap-2 text-slate-500 hover:text-slate-800 mb-8 transition-colors group"
          >
            <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-semibold">Kembali</span>
          </button>

          <div className="bg-white rounded-[2.5rem] border border-slate-200/80 shadow-2xl shadow-slate-200/60 overflow-hidden">
            {/* Header gradient */}
            <div className="bg-gradient-to-br from-indigo-600 to-violet-600 p-8 relative overflow-hidden">
              <div className="absolute top-[-30%] right-[-10%] w-48 h-48 bg-white/10 rounded-full blur-2xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-indigo-200 mb-4">
                  <Sparkles size={16} />
                  <span className="text-xs font-bold uppercase tracking-[0.25em]">Bimbingan Konseling</span>
                </div>
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-3">
                  <BookOpen size={12} />
                  {kuis?.kategori}
                </div>
                <h1 className="text-2xl md:text-3xl font-black text-white leading-tight">{kuis?.judul}</h1>
              </div>
            </div>

            <div className="p-8">
              {kuis?.deskripsi && (
                <p className="text-slate-600 leading-relaxed mb-8 border-l-4 border-indigo-200 pl-4 italic">
                  {kuis.deskripsi}
                </p>
              )}

              {/* Quiz info */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                <div className="bg-slate-50 rounded-2xl p-4 text-center border border-slate-100">
                  <p className="text-2xl font-black text-indigo-600">{totalSoal}</p>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Soal</p>
                </div>
                <div className="bg-slate-50 rounded-2xl p-4 text-center border border-slate-100">
                  <p className="text-2xl font-black text-indigo-600">
                    {soalList.filter((s) => s.tipe === 'likert').length}
                  </p>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Pilihan Ganda</p>
                </div>
              </div>

              {/* Instructions */}
              <div className="bg-indigo-50 rounded-2xl p-4 mb-8 border border-indigo-100">
                <p className="text-xs font-black uppercase tracking-widest text-indigo-400 mb-2">Petunjuk Pengerjaan</p>
                <ul className="text-sm text-indigo-700 space-y-1.5">
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-400 font-bold mt-0.5">·</span>
                    Jawab setiap soal dengan <strong>jujur</strong> sesuai kondisimu.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-400 font-bold mt-0.5">·</span>
                    Tidak ada jawaban benar atau salah.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-400 font-bold mt-0.5">·</span>
                    Kamu dapat mengubah jawaban sebelum submit.
                  </li>
                </ul>
              </div>

              <button
                onClick={() => setStarted(true)}
                className="cursor-pointer active:scale-[0.98] w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-base hover:bg-indigo-600 transition-all duration-300 shadow-xl shadow-slate-200 hover:shadow-indigo-200 flex items-center justify-center gap-2 group"
              >
                Mulai Mengerjakan
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ─────────── QUIZ SCREEN ───────────
  if (!currentSoal) return null;

  const answerableCount = soalList.filter((s) =>
    s.tipe === 'likert' ? jawaban[s.id] !== undefined : (jawaban[s.id] as string)?.trim().length > 0
  ).length;

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      {/* ── TOP BAR ── */}
      <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-slate-200/60">
        <div className="max-w-2xl mx-auto px-5 py-3">
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={() => navigate('/konselling')}
              className="text-slate-400 hover:text-slate-700 transition-colors p-1 -ml-1 rounded-lg hover:bg-slate-100"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="text-center">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-slate-400">
                {kuis?.judul}
              </p>
            </div>

            <div className="text-right">
              <span className="text-xs font-black text-slate-500">
                <span className="text-indigo-600 text-sm">{answerableCount}</span>/{totalSoal}
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-500"
              style={{ width: `${(answerableCount / totalSoal) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="flex-1 flex flex-col items-center justify-center px-5 py-10">
        <div className="w-full max-w-2xl">
          {/* Step dots */}
          <div className="flex items-center justify-center mb-8">
            <StepDots total={totalSoal} current={step} />
          </div>

          {/* Question card */}
          <div
            className={`transition-all duration-200 ${
              animating
                ? direction === 'next'
                  ? 'opacity-0 translate-x-4'
                  : 'opacity-0 -translate-x-4'
                : 'opacity-100 translate-x-0'
            }`}
          >
            <div className="bg-white rounded-[2.5rem] border border-slate-200/80 shadow-xl shadow-slate-200/40 overflow-hidden mb-6">
              {/* Question header */}
              <div className="px-8 pt-8 pb-6 border-b border-slate-100">
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center text-sm font-black shadow-lg shadow-indigo-200">
                    {step + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-lg border ${
                          currentSoal.tipe === 'likert'
                            ? 'bg-blue-50 text-blue-500 border-blue-100'
                            : 'bg-purple-50 text-purple-500 border-purple-100'
                        }`}
                      >
                        {currentSoal.tipe === 'likert' ? '⚖️ Pilihan' : '✏️ Essay'}
                      </span>
                      <span className="text-[10px] text-slate-400 font-semibold">
                        Soal {step + 1} dari {totalSoal}
                      </span>
                    </div>
                    <p className="text-slate-800 font-semibold text-base leading-relaxed">
                      {currentSoal.pertanyaan}
                    </p>
                  </div>
                </div>
              </div>

              {/* Answer area */}
              <div className="px-8 pb-8 pt-6">
                {currentSoal.tipe === 'likert' ? (
                  <div className="space-y-3">
                    {(
                      [
                        { value: 0, label: currentSoal.labelOpsi0 || 'Tidak Pernah' },
                        { value: 1, label: currentSoal.labelOpsi1 || 'Kadang-Kadang' },
                        { value: 2, label: currentSoal.labelOpsi2 || 'Sering' },
                      ] as { value: LikertValue; label: string }[]
                    ).map((opt) => (
                      <LikertOption
                        key={opt.value}
                        value={opt.value}
                        label={opt.label}
                        selected={jawaban[currentSoal.id] === opt.value}
                        onClick={() => {
                          setJawaban((prev) => ({ ...prev, [currentSoal.id]: opt.value }));
                        }}
                      />
                    ))}
                  </div>
                ) : (
                  <div>
                    <p className="text-xs text-slate-400 font-semibold mb-3 ml-1">
                      Tuliskan jawabanmu secara jujur dan terbuka:
                    </p>
                    <textarea
                      rows={5}
                      value={(jawaban[currentSoal.id] as string) || ''}
                      onChange={(e) =>
                        setJawaban((prev) => ({ ...prev, [currentSoal.id]: e.target.value }))
                      }
                      placeholder="Ceritakan pengalamanmu di sini..."
                      className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl resize-none text-sm text-slate-700 placeholder:text-slate-400 outline-none focus:border-indigo-400 focus:bg-white transition-all duration-300 leading-relaxed"
                    />
                    <p className="text-[11px] text-slate-400 mt-2 ml-1">
                      {((jawaban[currentSoal.id] as string) || '').length} karakter
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-3">
              {/* Prev */}
              <button
                onClick={handlePrev}
                disabled={step === 0}
                className="cursor-pointer active:scale-[0.98] hover:brightness-90 flex items-center gap-2 px-5 py-3.5 rounded-2xl border border-slate-200 bg-white text-slate-600 font-semibold text-sm hover:border-slate-300 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm"
              >
                <ArrowLeft size={16} />
                Sebelumnya
              </button>

              <div className="flex-1" />

              {/* Next / Submit */}
              {step < totalSoal - 1 ? (
                <button
                  onClick={handleNext}
                  disabled={!isAnswered}
                  className="cursor-pointer active:scale-[0.98] flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-900 text-white font-bold text-sm hover:bg-indigo-600 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-all shadow-lg shadow-slate-200 hover:shadow-indigo-200 group"
                >
                  Selanjutnya
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={!allAnswered || submitting}
                  className={`cursor-pointer active:scale-[0.98] hover:brightness-90 flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-500 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-all shadow-lg ${!allAnswered ? '' :  'shadow-emerald-200'} group`}
                >
                  {submitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Kumpulkan Jawaban
                    </>
                  )}
                </button>
              )}
            </div>

            {/* Submit hint on last question */}
            {step === totalSoal - 1 && !allAnswered && (
              <p className="text-center text-xs text-amber-500 font-medium mt-10">
                ⚠️ Masih ada {totalSoal - answerableCount} soal yang belum dijawab.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* ── BOTTOM OVERVIEW BAR ── */}
      <div className="sticky bottom-0 bg-white/80 backdrop-blur-md border-t border-slate-200/60 px-5 py-3">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
            {soalList.map((s, i) => {
              const answered =
                s.tipe === 'likert'
                  ? jawaban[s.id] !== undefined
                  : (jawaban[s.id] as string)?.trim().length > 0;
              const isCurrent = i === step;
              return (
                <button
                  key={s.id}
                  onClick={() => goTo(i, i > step ? 'next' : 'prev')}
                  className={`shrink-0 w-8 h-8 rounded-xl text-[11px] font-black transition-all ${
                    isCurrent
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 scale-110'
                      : answered
                      ? 'bg-emerald-100 text-emerald-600 border border-emerald-200'
                      : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default KerjakanKuis;