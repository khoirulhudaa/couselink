import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle, BarChart3, BookOpen, Calendar, Check, CheckCircle2,
  ChevronLeft, ChevronRight, ClipboardList, Clock, Edit3, Eye,
  GraduationCap, Loader2, LogOut, MapPin, Plus, Save, Search, Settings,
  Shield, Sparkles, Target, Trash2, UserCog, Users, X,
} from "lucide-react";
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// ─── TYPES ──────────────────────────────────────────────────
type Tab = "kuis" | "hasil" | "jadwal" | "manajemen_admin";
type KategoriKuis = "pribadi" | "sosial" | "belajar" | "karir";
type LevelMasalah = "baik" | "perlu_perhatian" | "perlu_intervensi";
type AdminRole = "super_admin" | "koordinator_bk" | "guru_bk" | "wali_kelas";

interface Permissions {
  canManageUsers: boolean;
  canViewStatistik: boolean;
  canViewHasilDetail: boolean;
  canManageKuis: boolean;
  canManageJadwal: boolean;
  canViewHasilSummary: boolean;
}

interface AdminUser {
  id: number;
  schoolId: number;
  nama: string;
  email: string;
  role: AdminRole;
  nip?: string;
  permissions: Permissions;
}

interface Soal {
  id?: number;
  kuisId?: number;
  tipe: "likert" | "essay";
  pertanyaan: string;
  urutan: number;
  labelOpsi0?: string;
  labelOpsi1?: string;
  labelOpsi2?: string;
}
interface Kuis {
  id?: number;
  schoolId?: number;
  judul: string;
  deskripsi?: string;
  kategori: KategoriKuis;
  isActive?: boolean;
  soal?: Soal[];
  createdAt?: string;
}
interface Hasil {
  id: number;
  kuisId: number;
  siswaId: number;
  namaSiswa: string;
  kelasSiswa?: string;
  totalSkorLikert: number;
  maxSkorLikert: number;
  persentaseSkor: number;
  levelMasalah: LevelMasalah;
  tindakLanjut: string;
  catatanGuru?: string;
  sudahDitindaklanjuti: boolean;
  createdAt: string;
}
interface Jadwal {
  id?: number;
  schoolId?: number;
  siswaId: number;
  namaSiswa: string;
  kelasSiswa?: string;
  judulPertemuan: string;
  deskripsi?: string;
  tanggal: string;
  jamMulai: string;
  jamSelesai: string;
  lokasi?: string;
  status: "terjadwal" | "selesai" | "dibatalkan";
  catatan?: string;
}
interface Statistik {
  total: number;
  baik: number;
  perluPerhatian: number;
  perluIntervensi: number;
  belumDitindaklanjuti: number;
}

// ─── CONSTANTS ──────────────────────────────────────────────
const BASE = "https://be-school.kiraproject.id/bimbingan-konselling";
const BASE_ADMIN = "https://be-school.kiraproject.id/bk-admin";

const KATEGORI_OPTIONS: KategoriKuis[] = ["pribadi", "sosial", "belajar", "karir"];

// Light-theme aware color maps
const KATEGORI_META: Record<KategoriKuis, { label: string; textColor: string; bgColor: string; borderColor: string }> = {
  pribadi: { label: "Pribadi", textColor: "#7C3AED", bgColor: "#F5F3FF", borderColor: "#DDD6FE" },
  sosial:  { label: "Sosial",  textColor: "#0369A1", bgColor: "#F0F9FF", borderColor: "#BAE6FD" },
  belajar: { label: "Belajar", textColor: "#15803D", bgColor: "#F0FDF4", borderColor: "#BBF7D0" },
  karir:   { label: "Karir",   textColor: "#B45309", bgColor: "#FFFBEB", borderColor: "#FDE68A" },
};

const LEVEL_META: Record<string, { label: string; textColor: string; bgColor: string; borderColor: string; dotColor: string }> = {
  baik:             { label: "Baik",             textColor: "#15803D", bgColor: "#F0FDF4", borderColor: "#BBF7D0", dotColor: "#22C55E" },
  perlu_perhatian:  { label: "Perlu Perhatian",  textColor: "#B45309", bgColor: "#FFFBEB", borderColor: "#FDE68A", dotColor: "#F59E0B" },
  perlu_intervensi: { label: "Perlu Intervensi", textColor: "#B91C1C", bgColor: "#FFF1F2", borderColor: "#FECDD3", dotColor: "#EF4444" },
};

const STATUS_META = {
  terjadwal:  { label: "Terjadwal",  textColor: "#1D4ED8", bgColor: "#EFF6FF", borderColor: "#BFDBFE" },
  selesai:    { label: "Selesai",    textColor: "#15803D", bgColor: "#F0FDF4", borderColor: "#BBF7D0" },
  dibatalkan: { label: "Dibatalkan", textColor: "#B91C1C", bgColor: "#FFF1F2", borderColor: "#FECDD3" },
};

const ROLE_META: Record<AdminRole, { label: string; textColor: string; bgColor: string; borderColor: string }> = {
  super_admin:    { label: "Super Admin",    textColor: "#6D28D9", bgColor: "#F5F3FF", borderColor: "#DDD6FE" },
  koordinator_bk: { label: "Koordinator BK", textColor: "#0369A1", bgColor: "#F0F9FF", borderColor: "#BAE6FD" },
  guru_bk:        { label: "Guru BK",        textColor: "#15803D", bgColor: "#F0FDF4", borderColor: "#BBF7D0" },
  wali_kelas:     { label: "Wali Kelas",     textColor: "#B45309", bgColor: "#FFFBEB", borderColor: "#FDE68A" },
};

const cx = (...args: any[]) => args.filter(Boolean).join(" ");
const fmt = (d: string) => new Date(d).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });

// ─── HOOKS ──────────────────────────────────────────────────
const useAlert = () => {
  const [alert, setAlert] = useState<{ msg: string; visible: boolean }>({ msg: "", visible: false });
  const show = useCallback((msg: string) => {
    setAlert({ msg, visible: true });
    setTimeout(() => setAlert({ msg: "", visible: false }), 3500);
  }, []);
  return { alert, show };
};

// ─── LIGHT DESIGN SYSTEM ────────────────────────────────────
const s = {
  page:    { backgroundColor: '#F5F3EF', minHeight: '100vh' } as React.CSSProperties,
  card:    { backgroundColor: '#FDFCFA', border: '1px solid #E8E4DE', borderRadius: 20, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' } as React.CSSProperties,
  cardHover: { backgroundColor: '#FDFCFA', border: '1.5px solid #C7D2FE', borderRadius: 20, boxShadow: '0 4px 20px rgba(79,70,229,0.10)' } as React.CSSProperties,
  input:   { backgroundColor: '#F5F3EF', border: '1.5px solid #E0DDD7', borderRadius: 12, padding: '10px 14px', fontSize: 14, color: '#1C1917', outline: 'none', width: '100%' } as React.CSSProperties,
  inputFocus: { borderColor: '#4F46E5', backgroundColor: '#FDFCFA' } as React.CSSProperties,
  header:  { backgroundColor: '#FDFCFA', borderBottom: '1px solid #E8E4DE', boxShadow: '0 1px 6px rgba(0,0,0,0.04)' } as React.CSSProperties,
  tableBg: { backgroundColor: '#FDFCFA', border: '1px solid #E8E4DE', borderRadius: 16, overflow: 'hidden' } as React.CSSProperties,
  divider: { borderTop: '1px solid #EDE9E3' } as React.CSSProperties,
};

// ─── BASE COMPONENTS ────────────────────────────────────────
const Toast = ({ msg, onClose }: { msg: string; onClose: () => void }) => {
  const ok = msg.toLowerCase().includes("berhasil");
  return (
    <motion.div
      initial={{ opacity: 0, y: -16, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16, scale: 0.95 }}
      style={{
        position: 'fixed', top: 24, right: 24, zIndex: 9999,
        display: 'flex', alignItems: 'center', gap: 12,
        padding: '14px 20px', borderRadius: 16, minWidth: 280,
        backgroundColor: ok ? '#F0FDF4' : '#FFF1F2',
        border: `1px solid ${ok ? '#86EFAC' : '#FECDD3'}`,
        color: ok ? '#15803D' : '#BE123C',
        boxShadow: '0 8px 30px rgba(0,0,0,0.10)',
      }}
    >
      {ok ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
      <span style={{ fontWeight: 600, fontSize: 14, flex: 1 }}>{msg}</span>
      <button onClick={onClose} style={{ opacity: 0.5, cursor: 'pointer', background: 'none', border: 'none' }}>
        <X size={16} />
      </button>
    </motion.div>
  );
};

const LightInput = ({ style: extStyle, ...props }: React.InputHTMLAttributes<HTMLInputElement>) => {
  const [focused, setFocused] = useState(false);
  return (
    <input
      {...props}
      style={{ ...s.input, ...(focused ? s.inputFocus : {}), ...extStyle }}
      onFocus={e => { setFocused(true); props.onFocus?.(e); }}
      onBlur={e => { setFocused(false); props.onBlur?.(e); }}
    />
  );
};

const LightTextarea = ({ style: extStyle, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => {
  const [focused, setFocused] = useState(false);
  return (
    <textarea
      {...props}
      style={{
        ...s.input, minHeight: 90, resize: 'none',
        ...(focused ? s.inputFocus : {}), ...extStyle,
      }}
      onFocus={e => { setFocused(true); props.onFocus?.(e); }}
      onBlur={e => { setFocused(false); props.onBlur?.(e); }}
    />
  );
};

const LightSelect = ({ style: extStyle, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) => {
  const [focused, setFocused] = useState(false);
  return (
    <select
      {...props}
      style={{ ...s.input, ...(focused ? s.inputFocus : {}), ...extStyle, appearance: 'none' }}
      onFocus={e => { setFocused(true); props.onFocus?.(e); }}
      onBlur={e => { setFocused(false); props.onBlur?.(e); }}
    />
  );
};

type BtnVariant = "primary" | "ghost" | "danger" | "success" | "warning";
const Btn = ({
  children, variant = "primary", size = "md", style: extStyle, ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: BtnVariant; size?: "sm" | "md" }) => {
  const baseStyle: React.CSSProperties = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
    fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s',
    fontSize: size === "sm" ? 12 : 14,
    padding: size === "sm" ? '6px 12px' : '10px 20px',
    borderRadius: 12, opacity: props.disabled ? 0.5 : 1,
  };
  const variantStyle: Record<BtnVariant, React.CSSProperties> = {
    primary: { background: 'linear-gradient(135deg,#4F46E5,#6D28D9)', color: '#fff', boxShadow: '0 4px 16px rgba(79,70,229,0.25)' },
    ghost:   { backgroundColor: 'transparent', color: '#57534E', border: '1.5px solid #E0DDD7' },
    danger:  { backgroundColor: '#FFF1F2', color: '#BE123C', border: '1.5px solid #FECDD3' },
    success: { background: 'linear-gradient(135deg,#16A34A,#15803D)', color: '#fff', boxShadow: '0 4px 16px rgba(22,163,74,0.25)' },
    warning: { backgroundColor: '#FFFBEB', color: '#92400E', border: '1.5px solid #FDE68A' },
  };
  return (
    <button {...props} style={{ ...baseStyle, ...variantStyle[variant], ...extStyle }}>
      {children}
    </button>
  );
};

const Badge = ({ children, textColor, bgColor, borderColor }: {
  children: React.ReactNode; textColor: string; bgColor: string; borderColor: string;
}) => (
  <span style={{
    display: 'inline-flex', alignItems: 'center', gap: 5,
    padding: '2px 10px', borderRadius: 8, fontSize: 11, fontWeight: 700,
    textTransform: 'uppercase', letterSpacing: '0.06em',
    color: textColor, backgroundColor: bgColor, border: `1px solid ${borderColor}`,
  }}>
    {children}
  </span>
);

const StatCard = ({ icon: Icon, label, value, sub, accent }: {
  icon: any; label: string; value: number; sub?: string;
  accent: { text: string; bg: string; light: string };
}) => (
  <div style={{ ...s.card, padding: 20, position: 'relative', overflow: 'hidden' }}>
    <div style={{
      position: 'absolute', top: -16, right: -16, width: 80, height: 80,
      borderRadius: '50%', backgroundColor: accent.light, opacity: 0.6,
    }} />
    <div style={{
      display: 'inline-flex', padding: 10, borderRadius: 12, marginBottom: 12,
      backgroundColor: accent.light,
    }}>
      <Icon size={18} color={accent.text} />
    </div>
    <div style={{ fontSize: 26, fontWeight: 900, color: '#1C1917', lineHeight: 1 }}>{value}</div>
    <div style={{ fontSize: 12, fontWeight: 600, color: '#78716C', marginTop: 4 }}>{label}</div>
    {sub && <div style={{ fontSize: 10, color: '#A8A29E', marginTop: 4 }}>{sub}</div>}
  </div>
);

// ─── MODAL ──────────────────────────────────────────────────
const Modal = ({ open, onClose, title, children, width = 640 }: {
  open: boolean; onClose: () => void; title: string; children: React.ReactNode; width?: number;
}) => (
  <AnimatePresence>
    {open && (
      <div style={{ position: 'fixed', inset: 0, zIndex: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(4px)' }}
          onClick={onClose}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
          style={{
            position: 'relative', backgroundColor: '#FDFCFA',
            border: '1px solid #E8E4DE', borderRadius: 24,
            boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
            width: '100%', maxWidth: width, maxHeight: '90vh',
            display: 'flex', flexDirection: 'column', overflow: 'hidden',
          }}
        >
          {/* Header */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '20px 28px', borderBottom: '1px solid #EDE9E3', flexShrink: 0,
          }}>
            <h2 style={{ fontWeight: 900, color: '#1C1917', fontSize: 16, margin: 0 }}>{title}</h2>
            <button
              onClick={onClose}
              style={{ padding: 8, borderRadius: 10, cursor: 'pointer', background: 'none', border: 'none', color: '#78716C' }}
            >
              <X size={18} />
            </button>
          </div>
          {/* Body */}
          <div style={{ overflowY: 'auto', padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {children}
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

// ─── FORM LABEL ─────────────────────────────────────────────
const FL = ({ children }: { children: React.ReactNode }) => (
  <label style={{ display: 'block', fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#78716C', marginBottom: 6 }}>
    {children}
  </label>
);

// ═══════════════════════════════════════════════════════════
// SOAL BUILDER
// ═══════════════════════════════════════════════════════════
const SoalBuilder = ({ soal, onChange }: { soal: Soal[]; onChange: (s: Soal[]) => void }) => {
  const add = (tipe: "likert" | "essay") => {
    onChange([...soal, { tipe, pertanyaan: "", urutan: soal.length, labelOpsi0: "Tidak Pernah", labelOpsi1: "Kadang-Kadang", labelOpsi2: "Sering" }]);
  };
  const remove = (i: number) => {
    if (!confirm(`Hapus soal nomor ${i + 1}?`)) return;
    onChange(soal.filter((_, idx) => idx !== i));
  };
  const update = (i: number, patch: Partial<Soal>) => {
    const c = [...soal]; c[i] = { ...c[i], ...patch }; onChange(c);
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <span style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#A8A29E' }}>
          Daftar Soal ({soal.length})
        </span>
        <div style={{ display: 'flex', gap: 8 }}>
          <Btn size="sm" variant="ghost" onClick={() => add("likert")}><Plus size={12} /> Likert</Btn>
          <Btn size="sm" variant="ghost" onClick={() => add("essay")}><Plus size={12} /> Essay</Btn>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 400, overflowY: 'auto' }}>
        {soal.length === 0 && (
          <div style={{ padding: '40px 20px', textAlign: 'center', color: '#A8A29E', border: '1.5px dashed #E0DDD7', borderRadius: 14, fontSize: 13 }}>
            Belum ada soal. Klik tombol di atas untuk menambahkan.
          </div>
        )}
        {soal.map((item, i) => {
          const isTipeLikert = item.tipe === "likert";
          return (
            <div key={item.id || `new-${i}`} style={{ backgroundColor: '#F9F7F4', border: '1px solid #E8E4DE', borderRadius: 14, padding: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <span style={{ fontSize: 11, fontWeight: 800, color: '#A8A29E', width: 20, textAlign: 'center' }}>{i + 1}</span>
                <Badge
                  textColor={isTipeLikert ? "#1D4ED8" : "#7C3AED"}
                  bgColor={isTipeLikert ? "#EFF6FF" : "#F5F3FF"}
                  borderColor={isTipeLikert ? "#BFDBFE" : "#DDD6FE"}
                >
                  {item.tipe.toUpperCase()}
                </Badge>
                <div style={{ flex: 1 }} />
                <button onClick={() => remove(i)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#D1B8B0', padding: 4 }}>
                  <Trash2 size={14} />
                </button>
              </div>
              <LightTextarea
                value={item.pertanyaan}
                onChange={e => update(i, { pertanyaan: e.target.value })}
                placeholder={isTipeLikert ? "Tulis pertanyaan likert..." : "Tulis pertanyaan essay..."}
                style={{ minHeight: 70 }}
              />
              {isTipeLikert && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginTop: 10 }}>
                  {(["labelOpsi0", "labelOpsi1", "labelOpsi2"] as const).map((k, idx) => (
                    <div key={k}>
                      <p style={{ fontSize: 10, color: '#A8A29E', marginBottom: 4 }}>Opsi {idx} (skor {idx})</p>
                      <LightInput value={item[k] || ""} onChange={e => update(i, { [k]: e.target.value })} placeholder={`Label opsi ${idx}`} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// KUIS MODAL
// ═══════════════════════════════════════════════════════════
const DEFAULT_KUIS: Kuis = { judul: "", deskripsi: "", kategori: "pribadi", soal: [] };

const KuisModal = ({ open, kuis, schoolId, onClose, onSaved }: any) => {
  const [form, setForm] = useState<Kuis>(DEFAULT_KUIS);
  const [saving, setSaving] = useState(false);
  useEffect(() => { if (open) setForm(kuis ? { ...kuis, soal: kuis.soal || [] } : DEFAULT_KUIS); }, [open, kuis]);
  const upd = (p: Partial<Kuis>) => setForm(f => ({ ...f, ...p }));

  const save = async () => {
    if (!form.judul?.trim()) { alert("Judul wajib diisi"); return; }
    setSaving(true);
    try {
      const payload = {
        judul: form.judul.trim(), deskripsi: form.deskripsi?.trim() || null, kategori: form.kategori, schoolId,
        soal: (form.soal || []).filter(s => s.pertanyaan.trim()).map((s, idx) => ({
          tipe: s.tipe, pertanyaan: s.pertanyaan.trim(), urutan: idx,
          labelOpsi0: s.labelOpsi0 || "Tidak Pernah", labelOpsi1: s.labelOpsi1 || "Kadang-Kadang", labelOpsi2: s.labelOpsi2 || "Sering",
        })),
      };
      const res = await fetch(form.id ? `${BASE}/kuis/${form.id}` : `${BASE}/kuis`, {
        method: form.id ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (!res.ok || !result.success) throw new Error(result.message || "Gagal menyimpan kuis");
      onSaved("Kuis berhasil disimpan"); onClose();
    } catch (err: any) { onSaved(err.message || "Gagal menyimpan kuis"); }
    finally { setSaving(false); }
  };

  const km = KATEGORI_META[form.kategori];
  return (
    <Modal open={open} onClose={onClose} title={form.id ? `Edit Kuis — ${form.judul}` : "Tambah Kuis Baru"} width={760}>
      {form.id && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 10, backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE', color: '#1D4ED8', fontSize: 12, fontWeight: 600 }}>
          <AlertCircle size={14} />
          Mode edit: semua soal lama akan diganti saat disimpan.
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <div style={{ gridColumn: '1/-1' }}>
          <FL>Judul Kuis *</FL>
          <LightInput value={form.judul} onChange={e => upd({ judul: e.target.value })} placeholder="Nama kuis bimbingan..." />
        </div>
        <div>
          <FL>Kategori *</FL>
          <LightSelect value={form.kategori} onChange={e => upd({ kategori: e.target.value as KategoriKuis })}>
            {KATEGORI_OPTIONS.map(k => <option key={k} value={k}>{KATEGORI_META[k].label}</option>)}
          </LightSelect>
        </div>
        <div>
          <FL>Preview Kategori</FL>
          <div style={{ padding: '10px 14px', borderRadius: 12, backgroundColor: km.bgColor, border: `1px solid ${km.borderColor}`, color: km.textColor, fontWeight: 700, fontSize: 13 }}>
            {km.label}
          </div>
        </div>
        <div style={{ gridColumn: '1/-1' }}>
          <FL>Deskripsi</FL>
          <LightTextarea value={form.deskripsi || ""} onChange={e => upd({ deskripsi: e.target.value })} placeholder="Deskripsi singkat kuis..." />
        </div>
      </div>
      <div style={{ ...s.divider, paddingTop: 16 }}>
        <SoalBuilder soal={form.soal || []} onChange={s => upd({ soal: s })} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, ...s.divider, paddingTop: 16 }}>
        <Btn variant="ghost" onClick={onClose} disabled={saving}>Batal</Btn>
        <Btn onClick={save} disabled={saving}>
          {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
          {saving ? "Menyimpan..." : "Simpan Kuis"}
        </Btn>
      </div>
    </Modal>
  );
};

// ═══════════════════════════════════════════════════════════
// DETAIL HASIL MODAL
// ═══════════════════════════════════════════════════════════
const HasilDetailModal = ({ open, hasilId, onClose, onUpdated, canEdit }: any) => {
  const [catatanUmum, setCatatanUmum] = useState("");
  const [saving, setSaving] = useState(false);
  const [essayScores, setEssayScores] = useState<Record<number, number>>({});
  const [essayCatatan, setEssayCatatan] = useState<Record<number, string>>({});

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["hasilDetail", hasilId],
    queryFn: async () => { const res = await fetch(`${BASE}/hasil/${hasilId}`); return res.json(); },
    enabled: !!hasilId && open,
  });
  const hasil = data?.data;

  useEffect(() => {
    if (hasil) {
      setCatatanUmum(hasil.catatanGuru || "");
      const scores: Record<number, number> = {};
      if (hasil.skorEssay) Object.keys(hasil.skorEssay).forEach(k => { scores[parseInt(k)] = hasil.skorEssay[k]; });
      setEssayScores(scores);
      setEssayCatatan(hasil.catatanEssay || {});
    }
  }, [hasil]);

  const saveAll = async () => {
    setSaving(true);
    try {
      if (Object.keys(essayScores).length > 0) {
        await fetch(`${BASE}/${hasilId}/essay`, {
          method: "PATCH", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ skorEssay: essayScores, catatanEssay: essayCatatan }),
        });
      }
      await fetch(`${BASE}/hasil/${hasilId}/catatan`, {
        method: "PATCH", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ catatanGuru: catatanUmum, sudahDitindaklanjuti: true }),
      });
      onUpdated("Semua data berhasil disimpan"); refetch(); onClose();
    } catch (err: any) { onUpdated(err.message || "Gagal menyimpan"); }
    finally { setSaving(false); }
  };

  const essaySoal = hasil?.soal?.filter((s: Soal) => s.tipe === "essay") || [];

  return (
    <Modal open={open} onClose={onClose} title="Detail Hasil Kuis" width={760}>
      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '40px 0' }}><Loader2 className="animate-spin" size={28} color="#4F46E5" /></div>
      ) : hasil ? (
        <>
          {/* Info siswa */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div style={{ gridColumn: '1/-1', ...s.card, padding: 16, display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <GraduationCap size={20} color="#3B82F6" />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 700, color: '#1C1917', margin: 0 }}>{hasil.namaSiswa}</p>
                <p style={{ fontSize: 12, color: '#78716C', margin: '2px 0 0' }}>{hasil.kelasSiswa || "—"} · Diisi {fmt(hasil.createdAt)}</p>
              </div>
              {hasil.levelMasalah && LEVEL_META[hasil.levelMasalah] && (
                <Badge {...LEVEL_META[hasil.levelMasalah]}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: LEVEL_META[hasil.levelMasalah].dotColor }} />
                  {LEVEL_META[hasil.levelMasalah].label}
                </Badge>
              )}
            </div>
            <div style={{ ...s.card, padding: 16, textAlign: 'center' }}>
              <div style={{ fontSize: 32, fontWeight: 900, color: '#4F46E5' }}>{hasil.persentaseSkor}%</div>
              <div style={{ fontSize: 12, color: '#78716C', marginTop: 4 }}>Persentase Skor</div>
              <div style={{ fontSize: 11, color: '#A8A29E', marginTop: 2 }}>{hasil.totalSkorLikert} / {hasil.maxSkorLikert}</div>
            </div>
            <div style={{ ...s.card, padding: 16 }}>
              <div style={{ fontSize: 11, color: '#A8A29E', marginBottom: 6 }}>Tindak Lanjut</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#1C1917', textTransform: 'capitalize', marginBottom: 10 }}>
                {hasil.tindakLanjut?.replace(/_/g, " ") || "—"}
              </div>
              <Badge
                textColor={hasil.sudahDitindaklanjuti ? "#15803D" : "#78716C"}
                bgColor={hasil.sudahDitindaklanjuti ? "#F0FDF4" : "#F9F7F4"}
                borderColor={hasil.sudahDitindaklanjuti ? "#BBF7D0" : "#E8E4DE"}
              >
                {hasil.sudahDitindaklanjuti ? <><Check size={10} /> Sudah Ditindaklanjuti</> : "Belum Ditindaklanjuti"}
              </Badge>
            </div>
          </div>

          {/* Penilaian Essay — hanya jika canEdit */}
          {canEdit && essaySoal.length > 0 && (
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#A8A29E', marginBottom: 12 }}>Penilaian Essay</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {essaySoal.map((item: Soal) => {
                  const jawaban = hasil.jawabanEssay?.[item.id!] || "—";
                  const skor = essayScores[item.id!] ?? (hasil.skorEssay?.[item.id!] || 0);
                  return (
                    <div key={item.id} style={{ ...s.card, padding: 16 }}>
                      <p style={{ fontSize: 12, color: '#A8A29E', marginBottom: 4 }}>Pertanyaan:</p>
                      <p style={{ fontSize: 13, color: '#1C1917', marginBottom: 12 }}>{item.pertanyaan}</p>
                      <p style={{ fontSize: 12, color: '#A8A29E', marginBottom: 6 }}>Jawaban Siswa:</p>
                      <div style={{ backgroundColor: '#F5F3EF', border: '1px solid #E8E4DE', borderRadius: 10, padding: 12, fontSize: 13, color: '#292524', minHeight: 70, marginBottom: 14 }}>
                        {jawaban}
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                        <div>
                          <p style={{ fontSize: 12, color: '#78716C', marginBottom: 6 }}>Nilai Essay (0–100)</p>
                          <LightInput
                            type="number" min="0" max="100"
                            value={skor || ""}
                            placeholder="0 - 100"
                            style={{ textAlign: 'center', fontSize: 22, fontWeight: 900, padding: '12px 14px' }}
                            onChange={e => {
                              const v = e.target.value === "" ? 0 : Number(e.target.value);
                              setEssayScores(prev => ({ ...prev, [item.id!]: Math.max(0, Math.min(100, v)) }));
                            }}
                          />
                        </div>
                        <div>
                          <p style={{ fontSize: 12, color: '#78716C', marginBottom: 6 }}>Catatan Guru (Opsional)</p>
                          <LightTextarea
                            value={essayCatatan[item.id!] || ""}
                            onChange={e => setEssayCatatan(prev => ({ ...prev, [item.id!]: e.target.value }))}
                            placeholder="Tulis catatan..."
                            style={{ minHeight: 88 }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Catatan umum — hanya jika canEdit */}
          {canEdit && (
            <div>
              <FL>Catatan Umum Guru BK</FL>
              <LightTextarea value={catatanUmum} onChange={e => setCatatanUmum(e.target.value)} placeholder="Catatan keseluruhan untuk siswa ini..." style={{ minHeight: 100 }} />
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, ...s.divider, paddingTop: 16 }}>
            <Btn variant="ghost" onClick={onClose} disabled={saving}>Tutup</Btn>
            {canEdit && (
              <Btn variant="success" onClick={saveAll} disabled={saving} style={{ minWidth: 220 }}>
                {saving ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle2 size={14} />}
                Simpan Semua & Tandai Selesai
              </Btn>
            )}
          </div>
        </>
      ) : (
        <div style={{ textAlign: 'center', padding: '32px 0', color: '#A8A29E' }}>Data tidak ditemukan.</div>
      )}
    </Modal>
  );
};

// ═══════════════════════════════════════════════════════════
// JADWAL MODAL
// ═══════════════════════════════════════════════════════════
const DEFAULT_JADWAL: Jadwal = { siswaId: 0, namaSiswa: "", kelasSiswa: "", judulPertemuan: "", tanggal: "", jamMulai: "", jamSelesai: "", lokasi: "Ruang BK", status: "terjadwal" };

const JadwalModal = ({ open, jadwal, schoolId, onClose, onSaved }: any) => {
  const [form, setForm] = useState<Jadwal>(DEFAULT_JADWAL);
  const [saving, setSaving] = useState(false);
  useEffect(() => { if (open) setForm(jadwal || DEFAULT_JADWAL); }, [open, jadwal]);
  const upd = (p: Partial<Jadwal>) => setForm(f => ({ ...f, ...p }));
  const save = async () => {
    setSaving(true);
    try {
      const url = form.id ? `${BASE}/jadwal/${form.id}` : `${BASE}/jadwal`;
      const res = await fetch(url, { method: form.id ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, schoolId }) });
      if (!res.ok) throw new Error();
      onSaved("Jadwal berhasil disimpan"); onClose();
    } catch { onSaved("Gagal menyimpan jadwal"); }
    finally { setSaving(false); }
  };

  return (
    <Modal open={open} onClose={onClose} title={form.id ? "Edit Jadwal" : "Buat Jadwal Konseling"} width={640}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <div style={{ gridColumn: '1/-1' }}><FL>Judul Pertemuan *</FL><LightInput value={form.judulPertemuan} onChange={e => upd({ judulPertemuan: e.target.value })} placeholder="Topik bimbingan..." /></div>
        <div><FL>Nama Siswa *</FL><LightInput value={form.namaSiswa} onChange={e => upd({ namaSiswa: e.target.value })} placeholder="Nama siswa" /></div>
        <div><FL>Kelas</FL><LightInput value={form.kelasSiswa || ""} onChange={e => upd({ kelasSiswa: e.target.value })} placeholder="XII RPL 1" /></div>
        <div><FL>Tanggal *</FL><LightInput type="date" value={form.tanggal} onChange={e => upd({ tanggal: e.target.value })} /></div>
        <div><FL>Lokasi</FL><LightInput value={form.lokasi || ""} onChange={e => upd({ lokasi: e.target.value })} placeholder="Ruang BK" /></div>
        <div><FL>Jam Mulai *</FL><LightInput type="time" value={form.jamMulai} onChange={e => upd({ jamMulai: e.target.value })} /></div>
        <div><FL>Jam Selesai *</FL><LightInput type="time" value={form.jamSelesai} onChange={e => upd({ jamSelesai: e.target.value })} /></div>
        {form.id && (
          <div style={{ gridColumn: '1/-1' }}>
            <FL>Status</FL>
            <LightSelect value={form.status} onChange={e => upd({ status: e.target.value as any })}>
              <option value="terjadwal">Terjadwal</option>
              <option value="selesai">Selesai</option>
              <option value="dibatalkan">Dibatalkan</option>
            </LightSelect>
          </div>
        )}
        <div style={{ gridColumn: '1/-1' }}><FL>Catatan</FL><LightTextarea value={form.catatan || ""} onChange={e => upd({ catatan: e.target.value })} placeholder="Catatan tambahan..." /></div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, ...s.divider, paddingTop: 16 }}>
        <Btn variant="ghost" onClick={onClose}>Batal</Btn>
        <Btn onClick={save} disabled={saving}>
          {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
          {saving ? "Menyimpan..." : "Simpan Jadwal"}
        </Btn>
      </div>
    </Modal>
  );
};

// ═══════════════════════════════════════════════════════════
// TAB KUIS
// ═══════════════════════════════════════════════════════════
const TabKuis = ({ schoolId, toast, canEdit }: { schoolId: number; toast: (m: string) => void; canEdit: boolean }) => {
  const qc = useQueryClient();
  const [modal, setModal] = useState<{ open: boolean; kuis: Kuis | null }>({ open: false, kuis: null });
  const [search, setSearch] = useState("");
  const [filterKategori, setFilterKategori] = useState("");
  const [loadingId, setLoadingId] = useState<number | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["bkKuis", schoolId],
    queryFn: async () => { const r = await fetch(`${BASE}/kuis?schoolId=${schoolId}&limit=50`); return r.json(); },
    enabled: !!schoolId,
  });

  const kuisList: Kuis[] = data?.data || [];
  const filtered = kuisList.filter(k =>
    (!search || k.judul.toLowerCase().includes(search.toLowerCase())) &&
    (!filterKategori || k.kategori === filterKategori)
  );

  const openEdit = async (id: number) => {
    setLoadingId(id);
    try {
      const res = await fetch(`${BASE}/kuis/${id}`);
      const json = await res.json();
      if (json.success) setModal({ open: true, kuis: json.data });
      else toast("Gagal memuat detail kuis");
    } catch { toast("Gagal memuat detail kuis"); }
    finally { setLoadingId(null); }
  };

  const deleteKuis = async (id: number) => {
    if (!confirm("Hapus kuis ini?")) return;
    await fetch(`${BASE}/kuis/${id}`, { method: "DELETE" });
    qc.invalidateQueries({ queryKey: ["bkKuis", schoolId] });
    toast("Kuis berhasil dihapus");
  };

  const onSaved = (msg: string) => { qc.invalidateQueries({ queryKey: ["bkKuis", schoolId] }); toast(msg); };

  return (
    <>
      {/* Toolbar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 20, alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <Search size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#A8A29E' }} />
          <LightInput value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari judul kuis..." style={{ paddingLeft: 40 }} />
        </div>
        <LightSelect value={filterKategori} onChange={e => setFilterKategori(e.target.value)} style={{ width: 170 }}>
          <option value="">Semua Kategori</option>
          {KATEGORI_OPTIONS.map(k => <option key={k} value={k}>{KATEGORI_META[k].label}</option>)}
        </LightSelect>
        {canEdit && (
          <Btn onClick={() => setModal({ open: true, kuis: null })}><Plus size={15} /> Tambah Kuis</Btn>
        )}
      </div>

      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '60px 0' }}><Loader2 className="animate-spin" size={28} color="#4F46E5" /></div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 16 }}>
          {filtered.length === 0 && (
            <div style={{ gridColumn: '1/-1', padding: '60px 20px', textAlign: 'center', color: '#A8A29E', border: '1.5px dashed #E0DDD7', borderRadius: 16 }}>
              Belum ada kuis.
            </div>
          )}
          {filtered.map(k => {
            const meta = KATEGORI_META[k.kategori];
            return (
              <motion.div key={k.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ ...s.card, padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                  <div style={{ padding: 10, borderRadius: 12, backgroundColor: meta.bgColor, border: `1px solid ${meta.borderColor}` }}>
                    <BookOpen size={18} color={meta.textColor} />
                  </div>
                  <Badge textColor={meta.textColor} bgColor={meta.bgColor} borderColor={meta.borderColor}>{meta.label}</Badge>
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontWeight: 700, color: '#1C1917', fontSize: 15, margin: '0 0 6px' }}>{k.judul}</h3>
                  <p style={{ fontSize: 12, color: '#A8A29E', margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {k.deskripsi || "—"}
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 12, borderTop: '1px solid #EDE9E3' }}>
                  <span style={{ fontSize: 11, color: '#C2BAB3' }}>{k.createdAt ? fmt(k.createdAt) : ""}</span>
                  {canEdit && (
                    <div style={{ display: 'flex', gap: 6 }}>
                      <Btn size="sm" variant="ghost" onClick={() => openEdit(k.id!)} disabled={loadingId === k.id}>
                        {loadingId === k.id ? <Loader2 size={12} className="animate-spin" /> : <Edit3 size={12} />}
                      </Btn>
                      <Btn size="sm" variant="danger" onClick={() => deleteKuis(k.id!)}><Trash2 size={12} /></Btn>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
      {canEdit && (
        <KuisModal open={modal.open} kuis={modal.kuis} schoolId={schoolId} onClose={() => setModal({ open: false, kuis: null })} onSaved={onSaved} />
      )}
    </>
  );
};

// ═══════════════════════════════════════════════════════════
// TAB HASIL
// ═══════════════════════════════════════════════════════════
const TabHasil = ({ schoolId, toast, permissions }: { schoolId: number; toast: (m: string) => void; permissions: Permissions }) => {
  const qc = useQueryClient();
  const [page, setPage] = useState(1);
  const [filterLevel, setFilterLevel] = useState("");
  const [filterDitindak, setFilterDitindak] = useState("");
  const [detailId, setDetailId] = useState<number | null>(null);

  const { data: statData } = useQuery({
    queryKey: ["bkStatistik", schoolId],
    queryFn: async () => { const r = await fetch(`${BASE}/hasil/statistik?schoolId=${schoolId}`); return r.json(); },
    enabled: !!schoolId && permissions.canViewStatistik,
  });
  const stat: Statistik = statData?.data || { total: 0, baik: 0, perluPerhatian: 0, perluIntervensi: 0, belumDitindaklanjuti: 0 };

  const { data, isLoading } = useQuery({
    queryKey: ["bkHasil", schoolId, page, filterLevel, filterDitindak],
    queryFn: async () => {
      let url = `${BASE}/hasil?schoolId=${schoolId}&page=${page}&limit=10`;
      if (filterLevel) url += `&level=${filterLevel}`;
      if (filterDitindak !== "") url += `&sudahDitindaklanjuti=${filterDitindak}`;
      const r = await fetch(url); return r.json();
    },
    enabled: !!schoolId && permissions.canViewHasilSummary,
  });
  const hasil: any[] = data?.data || [];
  const totalPages = data?.totalPages || 1;

  const onUpdated = (msg: string) => {
    qc.invalidateQueries({ queryKey: ["bkHasil", schoolId] });
    qc.invalidateQueries({ queryKey: ["bkStatistik", schoolId] });
    toast(msg);
  };

  // Wali kelas tidak punya akses ke halaman ini
  if (!permissions.canViewHasilSummary) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 20px' }}>
        <Shield size={48} color="#E0DDD7" style={{ marginBottom: 16 }} />
        <p style={{ color: '#A8A29E', fontWeight: 600 }}>Akses dibatasi untuk role Anda.</p>
      </div>
    );
  }

  return (
    <>
      {/* Statistik — hanya untuk koordinator ke atas */}
      {permissions.canViewStatistik && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 12, marginBottom: 20 }}>
          <StatCard icon={Users} label="Total Responden" value={stat.total} accent={{ text: "#1D4ED8", bg: "#EFF6FF", light: "#DBEAFE" }} />
          <StatCard icon={CheckCircle2} label="Level Baik" value={stat.baik} accent={{ text: "#15803D", bg: "#F0FDF4", light: "#DCFCE7" }} />
          <StatCard icon={AlertCircle} label="Perlu Perhatian" value={stat.perluPerhatian} accent={{ text: "#B45309", bg: "#FFFBEB", light: "#FEF9C3" }} />
          <StatCard icon={Target} label="Perlu Intervensi" value={stat.perluIntervensi} accent={{ text: "#B91C1C", bg: "#FFF1F2", light: "#FFE4E6" }} />
          <StatCard icon={Clock} label="Belum Ditindak" value={stat.belumDitindaklanjuti} sub="Segera tindak lanjuti" accent={{ text: "#6D28D9", bg: "#F5F3FF", light: "#EDE9FE" }} />
        </div>
      )}

      {/* Filter */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
        <LightSelect value={filterLevel} style={{ width: 200 }} onChange={e => { setFilterLevel(e.target.value); setPage(1); }}>
          <option value="">Semua Level</option>
          <option value="baik">Baik</option>
          <option value="perlu_perhatian">Perlu Perhatian</option>
          <option value="perlu_intervensi">Perlu Intervensi</option>
        </LightSelect>
        <LightSelect value={filterDitindak} style={{ width: 200 }} onChange={e => { setFilterDitindak(e.target.value); setPage(1); }}>
          <option value="">Semua Status</option>
          <option value="false">Belum Ditindaklanjuti</option>
          <option value="true">Sudah Ditindaklanjuti</option>
        </LightSelect>
      </div>

      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '60px 0' }}><Loader2 className="animate-spin" size={28} color="#4F46E5" /></div>
      ) : (
        <div style={s.tableBg}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #EDE9E3' }}>
                  {["Siswa", "Kelas", "Level", "Skor", "Tindak Lanjut", "Status", "Tanggal", ""].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '12px 18px', fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#A8A29E' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {hasil.length === 0 && (
                  <tr><td colSpan={8} style={{ textAlign: 'center', padding: '50px 0', color: '#C2BAB3' }}>Belum ada data hasil.</td></tr>
                )}
                {hasil.map(h => {
                  const lm = LEVEL_META[h.levelMasalah] || LEVEL_META.baik;
                  return (
                    <tr key={h.id} style={{ borderBottom: '1px solid #F5F3EF' }}>
                      <td style={{ padding: '12px 18px', fontWeight: 700, color: '#1C1917' }}>{h.namaSiswa}</td>
                      <td style={{ padding: '12px 18px', color: '#78716C' }}>{h.kelasSiswa || "—"}</td>
                      <td style={{ padding: '12px 18px' }}>
                        <Badge textColor={lm.textColor} bgColor={lm.bgColor} borderColor={lm.borderColor}>
                          <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: lm.dotColor }} />
                          {lm.label}
                        </Badge>
                      </td>
                      <td style={{ padding: '12px 18px' }}>
                        <div style={{ fontWeight: 800, color: '#4F46E5', fontSize: 14 }}>{h.persentaseSkor}%</div>
                        <div style={{ fontSize: 10, color: '#A8A29E' }}>L: {h.totalSkorLikert} | E: {h.totalSkorEssay ?? 0}</div>
                      </td>
                      <td style={{ padding: '12px 18px', color: '#78716C', fontSize: 12, textTransform: 'capitalize' }}>{h.tindakLanjut.replace(/_/g, " ")}</td>
                      <td style={{ padding: '12px 18px' }}>
                        <Badge
                          textColor={h.sudahDitindaklanjuti ? "#15803D" : "#78716C"}
                          bgColor={h.sudahDitindaklanjuti ? "#F0FDF4" : "#F9F7F4"}
                          borderColor={h.sudahDitindaklanjuti ? "#BBF7D0" : "#E8E4DE"}
                        >
                          {h.sudahDitindaklanjuti ? <><Check size={10} /> Sudah</> : "Belum"}
                        </Badge>
                      </td>
                      <td style={{ padding: '12px 18px', color: '#A8A29E', fontSize: 12 }}>{fmt(h.createdAt)}</td>
                      <td style={{ padding: '12px 18px' }}>
                        {permissions.canViewHasilDetail && (
                          <Btn size="sm" variant="ghost" onClick={() => setDetailId(h.id)}><Eye size={12} /></Btn>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {totalPages > 1 && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 14 }}>
          <Btn size="sm" variant="ghost" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}><ChevronLeft size={14} /></Btn>
          <span style={{ fontSize: 12, color: '#78716C' }}>Hal {page} / {totalPages}</span>
          <Btn size="sm" variant="ghost" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}><ChevronRight size={14} /></Btn>
        </div>
      )}

      <HasilDetailModal
        open={!!detailId} hasilId={detailId}
        onClose={() => setDetailId(null)} onUpdated={onUpdated}
        canEdit={permissions.canViewHasilDetail}
      />
    </>
  );
};

// ═══════════════════════════════════════════════════════════
// TAB JADWAL
// ═══════════════════════════════════════════════════════════
const TabJadwal = ({ schoolId, toast, canEdit }: { schoolId: number; toast: (m: string) => void; canEdit: boolean }) => {
  const qc = useQueryClient();
  const [modal, setModal] = useState<{ open: boolean; jadwal: Jadwal | null }>({ open: false, jadwal: null });
  const [filterStatus, setFilterStatus] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ["bkJadwal", schoolId, page, filterStatus],
    queryFn: async () => {
      let url = `${BASE}/jadwal?schoolId=${schoolId}&page=${page}&limit=10`;
      if (filterStatus) url += `&status=${filterStatus}`;
      const r = await fetch(url); return r.json();
    },
    enabled: !!schoolId,
  });
  const jadwalList: Jadwal[] = data?.data || [];
  const totalPages = data?.totalPages || 1;

  const deleteJadwal = async (id: number) => {
    if (!confirm("Hapus jadwal ini?")) return;
    await fetch(`${BASE}/jadwal/${id}`, { method: "DELETE" });
    qc.invalidateQueries({ queryKey: ["bkJadwal", schoolId] });
    toast("Jadwal berhasil dihapus");
  };

  const onSaved = (msg: string) => { qc.invalidateQueries({ queryKey: ["bkJadwal", schoolId] }); toast(msg); };

  return (
    <>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 20, alignItems: 'center' }}>
        <LightSelect value={filterStatus} style={{ width: 200 }} onChange={e => { setFilterStatus(e.target.value); setPage(1); }}>
          <option value="">Semua Status</option>
          <option value="terjadwal">Terjadwal</option>
          <option value="selesai">Selesai</option>
          <option value="dibatalkan">Dibatalkan</option>
        </LightSelect>
        <div style={{ flex: 1 }} />
        {canEdit && (
          <Btn onClick={() => setModal({ open: true, jadwal: null })}><Plus size={15} /> Buat Jadwal</Btn>
        )}
      </div>

      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '60px 0' }}><Loader2 className="animate-spin" size={28} color="#4F46E5" /></div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {jadwalList.length === 0 && (
            <div style={{ padding: '60px 20px', textAlign: 'center', color: '#A8A29E', border: '1.5px dashed #E0DDD7', borderRadius: 16 }}>
              Belum ada jadwal bimbingan.
            </div>
          )}
          {jadwalList.map((j: any) => {
            const sm = STATUS_META[j.status as keyof typeof STATUS_META] || STATUS_META.terjadwal;
            return (
              <motion.div key={j.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                style={{ ...s.card, padding: '16px 20px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 220, flex: '0 0 auto' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Calendar size={18} color="#3B82F6" />
                  </div>
                  <div>
                    <p style={{ fontWeight: 700, color: '#1C1917', fontSize: 13, margin: 0 }}>{j.judulPertemuan}</p>
                    <p style={{ fontSize: 11, color: '#A8A29E', margin: '2px 0 0' }}>{j.namaSiswa} · {j.kelasSiswa || "—"}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, flex: 1, fontSize: 12, color: '#78716C', alignItems: 'center' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><Calendar size={12} />{fmt(j.tanggal)}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><Clock size={12} />{j.jamMulai} – {j.jamSelesai}</span>
                  {j.lokasi && <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><MapPin size={12} />{j.lokasi}</span>}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                  <Badge textColor={sm.textColor} bgColor={sm.bgColor} borderColor={sm.borderColor}>{sm.label}</Badge>
                  {canEdit && (
                    <>
                      <Btn size="sm" variant="ghost" onClick={() => setModal({ open: true, jadwal: j })}><Edit3 size={12} /></Btn>
                      <Btn size="sm" variant="danger" onClick={() => deleteJadwal(j.id)}><Trash2 size={12} /></Btn>
                    </>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {totalPages > 1 && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 14 }}>
          <Btn size="sm" variant="ghost" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}><ChevronLeft size={14} /></Btn>
          <span style={{ fontSize: 12, color: '#78716C' }}>Hal {page} / {totalPages}</span>
          <Btn size="sm" variant="ghost" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}><ChevronRight size={14} /></Btn>
        </div>
      )}
      {canEdit && (
        <JadwalModal open={modal.open} jadwal={modal.jadwal} schoolId={schoolId} onClose={() => setModal({ open: false, jadwal: null })} onSaved={onSaved} />
      )}
    </>
  );
};

// ═══════════════════════════════════════════════════════════
// TAB MANAJEMEN ADMIN (super_admin only)
// ═══════════════════════════════════════════════════════════
const DEFAULT_ADMIN_FORM = { nama: "", email: "", password: "", role: "guru_bk" as AdminRole, nip: "" };

const TabManajemenAdmin = ({ schoolId, toast }: { schoolId: number; toast: (m: string) => void }) => {
  const qc = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState<any>(null);
  const [form, setForm] = useState(DEFAULT_ADMIN_FORM);
  const [saving, setSaving] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["bkAdmins", schoolId],
    queryFn: async () => { const r = await fetch(`${BASE_ADMIN}?schoolId=${schoolId}`, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }); return r.json(); },
    enabled: !!schoolId,
  });
  const admins: any[] = data?.data || [];

  const openCreate = () => { setEditData(null); setForm(DEFAULT_ADMIN_FORM); setModalOpen(true); };
  const openEdit = (a: any) => {
    setEditData(a);
    setForm({ nama: a.nama, email: a.email, password: "", role: a.role, nip: a.nip || "" });
    setModalOpen(true);
  };

  const save = async () => {
    if (!form.nama || !form.email || (!editData && !form.password)) { alert("Nama, email, dan password wajib."); return; }
    setSaving(true);
    try {
      const url = editData ? `${BASE_ADMIN}/${editData.id}` : BASE_ADMIN;
      const method = editData ? "PUT" : "POST";
      const payload: any = { schoolId, nama: form.nama, email: form.email, role: form.role, nip: form.nip };
      if (form.password) payload.password = form.password;
      const res = await fetch(url, {
        method, headers: { "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem('token')}` },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (!result.success) throw new Error(result.message);
      qc.invalidateQueries({ queryKey: ["bkAdmins", schoolId] });
      toast(editData ? "Admin berhasil diperbarui" : "Admin berhasil dibuat");
      setModalOpen(false);
    } catch (err: any) { toast(err.message || "Gagal menyimpan"); }
    finally { setSaving(false); }
  };

  const deactivate = async (id: number) => {
    if (!confirm("Nonaktifkan admin ini?")) return;
    await fetch(`${BASE_ADMIN}/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
    qc.invalidateQueries({ queryKey: ["bkAdmins", schoolId] });
    toast("Admin berhasil dinonaktifkan");
  };

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 20 }}>
        <Btn onClick={openCreate}><Plus size={15} /> Tambah Admin</Btn>
      </div>

      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '60px 0' }}><Loader2 className="animate-spin" size={28} color="#4F46E5" /></div>
      ) : (
        <div style={s.tableBg}>
          <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #EDE9E3' }}>
                {["Nama", "Email", "NIP", "Role", "Aksi"].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '12px 18px', fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#A8A29E' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {admins.length === 0 && (
                <tr><td colSpan={5} style={{ textAlign: 'center', padding: '50px 0', color: '#C2BAB3' }}>Belum ada admin.</td></tr>
              )}
              {admins.map(a => {
                const rm = ROLE_META[a.role as AdminRole];
                return (
                  <tr key={a.id} style={{ borderBottom: '1px solid #F5F3EF' }}>
                    <td style={{ padding: '12px 18px', fontWeight: 700, color: '#1C1917' }}>{a.nama}</td>
                    <td style={{ padding: '12px 18px', color: '#78716C' }}>{a.email}</td>
                    <td style={{ padding: '12px 18px', color: '#A8A29E' }}>{a.nip || "—"}</td>
                    <td style={{ padding: '12px 18px' }}>
                      <Badge textColor={rm.textColor} bgColor={rm.bgColor} borderColor={rm.borderColor}>{rm.label}</Badge>
                    </td>
                    <td style={{ padding: '12px 18px' }}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <Btn size="sm" variant="ghost" onClick={() => openEdit(a)}><Edit3 size={12} /></Btn>
                        <Btn size="sm" variant="danger" onClick={() => deactivate(a.id)}><Trash2 size={12} /></Btn>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editData ? "Edit Admin" : "Tambah Admin Baru"} width={520}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div style={{ gridColumn: '1/-1' }}><FL>Nama Lengkap *</FL><LightInput value={form.nama} onChange={e => setForm(f => ({ ...f, nama: e.target.value }))} placeholder="Nama admin" /></div>
          <div style={{ gridColumn: '1/-1' }}><FL>Email *</FL><LightInput type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="email@sekolah.com" /></div>
          <div><FL>NIP</FL><LightInput value={form.nip} onChange={e => setForm(f => ({ ...f, nip: e.target.value }))} placeholder="Optional" /></div>
          <div>
            <FL>Role *</FL>
            <LightSelect value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value as AdminRole }))}>
              <option value="super_admin">Super Admin</option>
              <option value="koordinator_bk">Koordinator BK</option>
              <option value="guru_bk">Guru BK</option>
              <option value="wali_kelas">Wali Kelas</option>
            </LightSelect>
          </div>
          <div style={{ gridColumn: '1/-1' }}>
            <FL>Password {editData ? "(kosongkan jika tidak diubah)" : "*"}</FL>
            <LightInput type="password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} placeholder="••••••••" />
          </div>
          {/* Role description */}
          {form.role && ROLE_META[form.role] && (
            <div style={{ gridColumn: '1/-1', padding: '10px 14px', borderRadius: 10, backgroundColor: ROLE_META[form.role].bgColor, border: `1px solid ${ROLE_META[form.role].borderColor}`, color: ROLE_META[form.role].textColor, fontSize: 12, fontWeight: 600 }}>
              <div style={{ fontWeight: 800, marginBottom: 4 }}>{ROLE_META[form.role].label}</div>
              <div style={{ fontWeight: 500, opacity: 0.8 }}>
                {{
                  super_admin: "Kelola akun user, konfigurasi sistem. Tidak bisa melihat detail konseling.",
                  koordinator_bk: "Pantau statistik, bagi tugas guru BK, setujui laporan.",
                  guru_bk: "Akses penuh kuis, hasil, dan jadwal untuk siswa yang ditangani.",
                  wali_kelas: "Hanya melihat ringkasan/rekomendasi hasil akhir siswa.",
                }[form.role]}
              </div>
            </div>
          )}
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, ...s.divider, paddingTop: 16 }}>
          <Btn variant="ghost" onClick={() => setModalOpen(false)}>Batal</Btn>
          <Btn onClick={save} disabled={saving}>
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            {saving ? "Menyimpan..." : "Simpan Admin"}
          </Btn>
        </div>
      </Modal>
    </>
  );
};

// ═══════════════════════════════════════════════════════════
// MAIN PAGE
// ═══════════════════════════════════════════════════════════
export function BimbinganKonseling() {
  const [activeTab, setActiveTab] = useState<Tab>("kuis");
  const { alert, show } = useAlert();

  
  const navigate = useNavigate();
  const role2  = localStorage.getItem('role');
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token || !role2) navigate('/login');
  }, [token, role2, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    navigate('/');
  };

  const userData = localStorage.getItem('user');
  const admin: AdminUser | null = userData ? JSON.parse(userData) : null;
  const schoolId = admin?.schoolId;
  const permissions: Permissions = admin?.permissions || {
    canManageUsers: false, canViewStatistik: false, canViewHasilDetail: false,
    canManageKuis: false, canManageJadwal: false, canViewHasilSummary: false,
  };
  const role = admin?.role as AdminRole;

  // Build tab list berdasarkan role
  type TabCfg = { id: Tab; label: string; icon: React.ElementType; show: boolean };
  const hasAccess = (requiredPermission: keyof Permissions | null = null) => {
    if (isSuperAdmin) return true;
    if (!requiredPermission) return true;
    return permissions[requiredPermission] === true;
  };

  const isSuperAdmin = role === "super_admin";

    const TAB_CONFIG: TabCfg[] = [
    { 
        id: "kuis", 
        label: "Manajemen Kuis", 
        icon: ClipboardList, 
        show: hasAccess("canManageKuis") || role === 'koordinator_bk' 
    },
    { 
        id: "hasil", 
        label: "Hasil & Analitik", 
        icon: BarChart3, 
        show: hasAccess("canViewHasilSummary") 
    },
    { 
        id: "jadwal", 
        label: "Jadwal Konseling", 
        icon: Calendar, 
        show: hasAccess("canManageJadwal") || role === 'wali_kelas' 
    },
    { 
        id: "manajemen_admin", 
        label: "Manajemen Admin", 
        icon: UserCog, 
        show: hasAccess("canManageUsers") 
    },
    ];

    const visibleTabs = TAB_CONFIG.filter(t => t.show);

  if (!schoolId) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '96px 0', color: '#A8A29E' }}>
      <Loader2 className="animate-spin" size={22} style={{ marginRight: 10 }} />
      <span style={{ fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Memuat data...</span>
    </div>
  );

  return (
    <div style={{ paddingBottom: 80 }}>
      <AnimatePresence>
        {alert.visible && <Toast msg={alert.msg} onClose={() => {}} />}
      </AnimatePresence>

        <button
            onClick={handleLogout}
            className='active:scale-[0.98]'
            style={{
                position: 'absolute', top: 35, right: 62, zIndex: 999,
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '8px 14px', borderRadius: 12,
                backgroundColor: '#FDFCFA', border: '1.5px solid #E0DDD7',
                color: '#EF4444', fontSize: 12, fontWeight: 700,
                cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                transition: 'all 0.15s',
                borderColor: '#EF4444',
            }}
            onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = '#E0DDD7';
                (e.currentTarget as HTMLButtonElement).style.color = '#78716C';
            }}
            onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.color = '#EF4444';
                (e.currentTarget as HTMLButtonElement).style.borderColor = '#EF4444';
            }}
            >
            <LogOut size={14} />
            Keluar
        </button>

      {/* Header */}
      <div style={{ marginBottom: 32, paddingBottom: 28, borderBottom: '1px solid #EDE9E3' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
          <Sparkles size={13} color="#4F46E5" fill="#4F46E5" />
          <span style={{ fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.3em', color: '#4F46E5' }}>Student Guidance Module</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ fontSize: 36, fontWeight: 900, letterSpacing: '-0.03em', color: '#1C1917', margin: 0, lineHeight: 1 }}>
              Bimbingan <span style={{ color: '#4F46E5' }}>Konseling</span>
            </h1>
            <p style={{ color: '#A8A29E', fontSize: 13, margin: '8px 0 0' }}>Kelola kuis, pantau hasil, dan atur jadwal konseling siswa.</p>
          </div>
          {/* Role badge */}
          {role && ROLE_META[role] && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px',
                borderRadius: 12, backgroundColor: ROLE_META[role].bgColor,
                border: `1px solid ${ROLE_META[role].borderColor}`, color: ROLE_META[role].textColor,
              }}>
                <Settings size={14} />
                <span style={{ fontSize: 12, fontWeight: 700 }}>{ROLE_META[role].label}</span>
                <span style={{ fontSize: 12, color: '#A8A29E' }}>· {admin?.nama}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 28, overflowX: 'auto', paddingBottom: 4 }}>
        {visibleTabs.map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '10px 18px', borderRadius: 14, fontSize: 13, fontWeight: 700,
              cursor: 'pointer', border: 'none', whiteSpace: 'nowrap', transition: 'all 0.15s',
              ...(activeTab === t.id
                ? { background: 'linear-gradient(135deg,#4F46E5,#6D28D9)', color: '#fff', boxShadow: '0 4px 16px rgba(79,70,229,0.25)' }
                : { backgroundColor: '#FDFCFA', color: '#78716C', border: '1px solid #E8E4DE' }
              ),
            }}
          >
            <t.icon size={15} /> {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.16 }}
        >
         {activeTab === "kuis" && (
            <TabKuis 
                schoolId={schoolId} 
                toast={show} 
                canEdit={isSuperAdmin || permissions.canManageKuis} 
            />
            )}

            {activeTab === "hasil" && (
            <TabHasil 
                schoolId={schoolId} 
                toast={show} 
                permissions={{
                ...permissions,
                canViewHasilSummary: isSuperAdmin || permissions.canViewHasilSummary,
                canViewStatistik: isSuperAdmin || permissions.canViewStatistik,
                canViewHasilDetail: isSuperAdmin || permissions.canViewHasilDetail,
                }} 
            />
            )}

            {activeTab === "jadwal" && (
            <TabJadwal 
                schoolId={schoolId} 
                toast={show} 
                canEdit={isSuperAdmin || permissions.canManageJadwal} 
            />
            )}

            {activeTab === "manajemen_admin" && (isSuperAdmin || permissions.canManageUsers) && (
            <TabManajemenAdmin schoolId={schoolId} toast={show} />
            )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}