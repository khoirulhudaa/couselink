/**
 * KonsellingPage.tsx
 * Route: /konselling
 *
 * - role "guru"  → BimbinganKonseling (admin dashboard, light theme)
 * - role "siswa" → StudentHome
 * - no token/role → redirect /login
 */

import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BimbinganKonseling } from './bimbinganKonselling';
import StudentHome from './home';

// Override dark colors dari BimbinganKonseling ke light theme
// via CSS variable injection di wrapper
const lightOverrideStyle = `
  .bk-light-wrapper {
    --bk-bg: #F2F0EC;
    --bk-surface: #FDFCFA;
    --bk-border: #E5E2DC;
    --bk-text: #1C1917;
    --bk-muted: #78716C;
    background-color: #F2F0EC;
    color: #1C1917;
    min-height: 100vh;
  }
  /* Override zinc-950 backgrounds */
  .bk-light-wrapper .bg-zinc-950 { background-color: #FDFCFA !important; }
  .bk-light-wrapper .bg-zinc-900\\/50 { background-color: rgba(245,243,239,0.8) !important; }
  .bk-light-wrapper .bg-zinc-900\\/40 { background-color: rgba(245,243,239,0.7) !important; }
  .bk-light-wrapper .bg-zinc-900 { background-color: #F5F3EF !important; }
  .bk-light-wrapper .border-white\\/6 { border-color: rgba(0,0,0,0.07) !important; }
  .bk-light-wrapper .border-white\\/8 { border-color: rgba(0,0,0,0.09) !important; }
  .bk-light-wrapper .border-white\\/10 { border-color: rgba(0,0,0,0.10) !important; }
  .bk-light-wrapper .border-white\\/12 { border-color: rgba(0,0,0,0.12) !important; }
  /* Text overrides */
  .bk-light-wrapper .text-white { color: #1C1917 !important; }
  .bk-light-wrapper .text-zinc-400 { color: #78716C !important; }
  .bk-light-wrapper .text-zinc-500 { color: #A8A29E !important; }
  .bk-light-wrapper .text-zinc-600 { color: #C2BAB3 !important; }
  /* Input overrides */
  .bk-light-wrapper input,
  .bk-light-wrapper textarea,
  .bk-light-wrapper select {
    background-color: #F5F3EF !important;
    border-color: #E0DDD7 !important;
    color: #1C1917 !important;
  }
  .bk-light-wrapper input:focus,
  .bk-light-wrapper textarea:focus,
  .bk-light-wrapper select:focus {
    border-color: #4F46E5 !important;
    background-color: #FDFCFA !important;
  }
  /* Table row hover */
  .bk-light-wrapper tr:hover { background-color: rgba(79,70,229,0.03) !important; }
  /* Modal backdrop */
  .bk-light-wrapper .bg-zinc-950.border { background-color: #FDFCFA !important; }
  /* White/4, white/5 backgrounds */
  .bk-light-wrapper .bg-white\\/4 { background-color: rgba(0,0,0,0.03) !important; }
  .bk-light-wrapper .bg-white\\/5 { background-color: rgba(0,0,0,0.04) !important; }
  .bk-light-wrapper .bg-white\\/8 { background-color: rgba(0,0,0,0.06) !important; }
`;

const KonsellingPage = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem('role');
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token || !role) {
      navigate('/login');
    }
  }, [token, role, navigate]);

  if (!token || !role) return null;

  if (role === 'guru') {
    return (
      <>
        <style>{lightOverrideStyle}</style>
        <div className="bk-light-wrapper">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <BimbinganKonseling />
          </div>
        </div>
      </>
    );
  }

  return <StudentHome />;
};

export default KonsellingPage;