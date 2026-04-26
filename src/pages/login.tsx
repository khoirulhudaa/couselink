import { AnimatePresence, motion } from 'framer-motion';
import { Brain, ChevronRight, Eye, EyeOff, GraduationCap, Lock, Mail, Sparkles, UserCircle, Users } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

// ─── GLOBAL STYLE ───────────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=DM+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap');
    .lg-page * { box-sizing: border-box; }
    .lg-page { font-family: 'DM Sans', sans-serif; }
    .lg-page h1, .lg-page h2, .lg-page .display { font-family: 'Outfit', sans-serif; }
    .lg-input:focus { outline: none; border-color: #2563EB !important; background: #fff !important; box-shadow: 0 0 0 4px rgba(37,99,235,0.1) !important; }
    .lg-submit:hover:not(:disabled) { opacity: 0.92; transform: translateY(-1px); box-shadow: 0 10px 32px rgba(37,99,235,0.35) !important; }
    .lg-submit:active:not(:disabled) { transform: scale(0.98); }
    .lg-role-btn { transition: all 0.2s cubic-bezier(.4,0,.2,1); }
    .lg-role-btn:hover { opacity: 0.88; }
    @keyframes lg-float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
    @keyframes lg-fadein { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
    .lg-fadein { animation: lg-fadein 0.45s ease both; }
    @keyframes lg-spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
    .lg-spin { animation: lg-spin 0.9s linear infinite; }
    @media (max-width: 768px) {
      .lg-left-panel { display: none !important; }
      .lg-right-panel { border-radius: 0 !important; }
      .lg-container { border-radius: 0 !important; height: 100dvh !important; max-height: unset !important; }
    }
  `}</style>
);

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
      let endpoint: string;
      if (role === 'siswa') {
        endpoint = '/siswa/login';
      } else if (formData.email === 'superadmin_111counselink@gmail.com') {
        endpoint = '/bk-admin/login';
      } else {
        endpoint = '/guruTendik/login';
      }
      const response = await api.post(endpoint, { email: formData.email, password: formData.password });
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

  const inputBaseStyle: React.CSSProperties = {
    width: '100%', padding: '14px 16px 14px 48px',
    background: 'rgba(239,246,255,0.6)', border: '1.5px solid rgba(59,130,246,0.2)',
    borderRadius: 16, fontSize: 14, color: '#0F172A',
    fontFamily: 'DM Sans, sans-serif', transition: 'all 0.2s',
  };

  const features = [
    { icon: Users,        label: 'Konsultasi Real-time',        desc: 'Terhubung langsung dengan Guru BK kapanpun.' },
    { icon: GraduationCap, label: 'Pemantauan Progres Siswa',   desc: 'Lacak perkembangan akademik & mental siswa.' },
    { icon: Brain,        label: 'Analisis Psikologis Cerdas',  desc: 'AI-powered insight untuk bimbingan personal.' },
  ];

  return (
    <div className="lg-page" style={{ height: '100dvh', minHeight: '100vh', background: 'linear-gradient(135deg,#EFF6FF 0%,#F0FDF9 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, overflow: 'hidden', position: 'relative' }}>
      <GlobalStyle />

      {/* Ambient background */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        <div style={{ position: 'absolute', top: '-15%', left: '-10%', width: '45%', height: '45%', borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.1) 0%, transparent 70%)', filter: 'blur(40px)' }} />
        <div style={{ position: 'absolute', bottom: '-15%', right: '-10%', width: '45%', height: '45%', borderRadius: '50%', background: 'radial-gradient(circle, rgba(5,150,105,0.09) 0%, transparent 70%)', filter: 'blur(40px)' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
        className="lg-container md:w-[88vw] w-[100vw]"
        style={{
          position: 'relative', zIndex: 1,
          // width: '100%', maxWidth: 1140,
          height: '88vh', maxHeight: 680,
          background: '#fff',
          borderRadius: 32, overflow: 'hidden',
          boxShadow: '0 32px 100px rgba(37,99,235,0.16), 0 2px 0 rgba(59,130,246,0.12)',
          border: '1.5px solid rgba(59,130,246,0.14)',
          display: 'flex',
        }}
      >
        {/* ── LEFT PANEL (Branding) ── */}
        <div
          className="lg-left-panel"
          style={{
            width: '45%', flexShrink: 0,
            background: 'linear-gradient(145deg,#1E40AF 0%,#2563EB 55%,#059669 100%)',
            position: 'relative', overflow: 'hidden',
            display: 'flex', flexDirection: 'column', justifyContent: 'center',
            padding: '52px 48px',
          }}
        >
          {/* Grid pattern overlay */}
          <div style={{ position: 'absolute', inset: 0, opacity: 0.07, backgroundImage: 'radial-gradient(circle at 2px 2px,rgba(255,255,255,0.9) 1px,transparent 0)', backgroundSize: '22px 22px' }} />
          {/* Glow orbs */}
          <div style={{ position: 'absolute', top: -60, right: -60, width: 220, height: 220, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', filter: 'blur(30px)' }} />
          <div style={{ position: 'absolute', bottom: -40, left: -40, width: 160, height: 160, borderRadius: '50%', background: 'rgba(5,150,105,0.25)', filter: 'blur(40px)' }} />
          {/* Floating accent shape */}
          <div style={{ position: 'absolute', top: 60, right: 40, width: 80, height: 80, borderRadius: 24, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', transform: 'rotate(15deg)', animation: 'lg-float 5s ease-in-out infinite' }} />
          <div style={{ position: 'absolute', bottom: 80, right: 28, width: 44, height: 44, borderRadius: 14, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', animation: 'lg-float 4s ease-in-out 0.8s infinite' }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 36 }}>
              <div style={{ width: 46, height: 46, background: 'rgba(255,255,255,0.15)', borderRadius: 16, border: '1px solid rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(8px)' }}>
                <Brain size={22} color="#fff" />
              </div>
              <h2 style={{ fontSize: 24, fontWeight: 900, color: '#fff', margin: 0, fontFamily: 'Outfit', letterSpacing: '-0.02em' }}>Counselink</h2>
            </div>

            {/* Headline */}
            <h1 style={{ fontSize: 30, fontWeight: 900, color: '#fff', margin: '0 0 14px', lineHeight: 1.2, fontFamily: 'Outfit', letterSpacing: '-0.03em' }}>
              Bercerita, Terbuka &<br />Sayangi Dirimu
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, margin: '0 0 36px', lineHeight: 1.65, fontFamily: 'DM Sans' }}>
              Solusi modern untuk mendukung perkembangan mental dan akademik siswa secara terintegrasi.
            </p>

            {/* Feature list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {features.map(({ icon: Icon, label, desc }, i) => (
                <div key={label} style={{ display: 'flex', alignItems: 'flex-start', gap: 14, animation: `lg-fadein 0.45s ease ${0.1 + i * 0.1}s both` }}>
                  <div style={{ width: 36, height: 36, borderRadius: 12, background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={17} color="#fff" />
                  </div>
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 800, color: '#fff', margin: '0 0 2px', fontFamily: 'Outfit' }}>{label}</p>
                    <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', margin: 0 }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT PANEL (Form) ── */}
        <div
          className="lg-right-panel md:px-0 px-4"
          style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', background: '#fff', overflowY: 'auto' }}
        >
          {/* Mobile logo */}
          <div style={{ display: 'none', flexDirection: 'column', alignItems: 'center', marginBottom: 28 }} className="lg-mobile-logo">
            <div style={{ width: 44, height: 44, borderRadius: 14, background: 'linear-gradient(135deg,#2563EB,#059669)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10, boxShadow: '0 6px 20px rgba(37,99,235,0.28)' }}>
              <Sparkles size={22} color="#fff" />
            </div>
            <h2 style={{ fontSize: 20, fontWeight: 900, color: '#0F172A', fontFamily: 'Outfit' }}>Counselink</h2>
          </div>

          <div style={{ maxWidth: 540, width: '100%', margin: '0 auto' }}>
            {/* Welcome text */}
            {/* <div style={{ marginBottom: 28 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8 }}>
                <div style={{ width: 4, height: 20, borderRadius: 4, background: 'linear-gradient(180deg,#2563EB,#059669)' }} />
                <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.25em', color: '#2563EB', fontFamily: 'Outfit' }}>Selamat Datang</span>
              </div>
              <h2 style={{ fontSize: 26, fontWeight: 900, color: '#0F172A', margin: '0 0 6px', fontFamily: 'Outfit', letterSpacing: '-0.03em' }}>
                Masuk ke Akun
              </h2>
              <p style={{ color: '#64748B', fontSize: 14, margin: 0 }}>Gunakan kredensial dari sekolahmu.</p>
            </div> */}

            {/* Role Switcher */}
            <div style={{ position: 'relative', display: 'flex', background: 'rgba(239,246,255,0.7)', border: '1.5px solid rgba(59,130,246,0.15)', borderRadius: 18, padding: 5, marginBottom: 24 }}>
              {/* Sliding indicator */}
              <motion.div
                layout
                layoutId="role-indicator"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.55 }}
                style={{
                  position: 'absolute', top: 5, bottom: 5,
                  borderRadius: 13, background: 'linear-gradient(135deg,#2563EB,#059669)',
                  boxShadow: '0 4px 16px rgba(37,99,235,0.25)',
                  left: role === 'siswa' ? 5 : 'calc(50%)',
                  width: 'calc(50% - 5px)',
                }}
              />
              {[
                { key: 'siswa' as Role, label: 'Role Siswa', icon: UserCircle },
                { key: 'guru' as Role,  label: 'Role Guru', icon: UserCircle },
              ].map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  type="button"
                  className="lg-role-btn"
                  onClick={() => { setRole(key); setError(''); }}
                  style={{
                    flex: 1, padding: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
                    fontSize: 13, fontWeight: 800, border: 'none', background: 'transparent',
                    color: role === key ? '#fff' : '#64748B',
                    cursor: 'pointer', position: 'relative', zIndex: 1, borderRadius: 13,
                    fontFamily: 'Outfit', transition: 'color 0.2s',
                  }}
                >
                  <Icon size={15} /> {label}
                </button>
              ))}
            </div>

            {/* Error */}
            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginBottom: 16 }}
                  exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                  style={{ padding: '12px 16px', background: 'rgba(254,242,242,0.9)', border: '1.5px solid rgba(220,38,38,0.22)', borderRadius: 14, display: 'flex', alignItems: 'center', gap: 10, color: '#DC2626', fontSize: 13, fontWeight: 600 }}
                >
                  <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#DC2626', flexShrink: 0 }} />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Email */}
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 800, letterSpacing: '0.14em', color: '#64748B', marginBottom: 8, fontFamily: 'Outfit' }}>
                  Email Sekolah
                </label>
                <div style={{ position: 'relative' }}>
                  <Mail size={17} color="#2563EB" style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                  <input
                    type="email" required
                    placeholder="xxxxx@example.com"
                    className="lg-input"
                    style={inputBaseStyle}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 800, letterSpacing: '0.14em', color: '#64748B', marginBottom: 8, fontFamily: 'Outfit' }}>
                  Password
                </label>
                <div style={{ position: 'relative' }}>
                  <Lock size={17} color="#2563EB" style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                  <input
                    type={showPassword ? 'text' : 'password'} required
                    placeholder="••••••••"
                    className="lg-input"
                    style={{ ...inputBaseStyle, paddingRight: 48 }}
                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#94A3B8', padding: 4, display: 'flex', alignItems: 'center' }}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit" disabled={loading}
                className="lg-submit"
                style={{
                  width: '100%', padding: '15px', marginTop: 4, borderRadius: 18, border: 'none',
                  background: loading ? 'rgba(37,99,235,0.55)' : 'linear-gradient(135deg,#2563EB,#059669)',
                  color: '#fff', fontSize: 13, fontWeight: 900, fontFamily: 'Outfit',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                  boxShadow: '0 6px 24px rgba(37,99,235,0.24)',
                  transition: 'all 0.2s cubic-bezier(.4,0,.2,1)',
                 letterSpacing: '0.08em',
                }}
              >
                {loading ? (
                  <div style={{ width: 18, height: 18, borderRadius: '50%', border: '2.5px solid rgba(255,255,255,0.35)', borderTopColor: '#fff' }} className="lg-spin" />
                ) : (
                  <>
                    Masuk Sebagai {role === 'siswa' ? 'Siswa' : 'Guru'}
                    <ChevronRight size={17} />
                  </>
                )}
              </button>
            </form>

            {/* Footer note */}
            <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid rgba(59,130,246,0.1)', textAlign: 'center' }}>
              <p style={{ fontSize: 13, color: '#94A3B8', margin: 0 }}>
                Belum memiliki akun?{' '}
                <span style={{ color: '#2563EB', fontWeight: 700, cursor: 'pointer', fontFamily: 'Outfit' }}>
                  Hubungi Admin
                </span>
              </p>
            </div>

            {/* Trust badges */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginTop: 20 }}>
              {['🔒 Aman', '🛡️ Terenkripsi', '✅ Terpercaya'].map(badge => (
                <span key={badge} style={{ fontSize: 11, fontWeight: 700, color: '#94A3B8', fontFamily: 'Outfit' }}>{badge}</span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;