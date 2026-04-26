import { ArrowLeft, Save } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function ProfilePage() {
  const navigate = useNavigate();

  const userData = localStorage.getItem('user');
  const user = userData ? JSON.parse(userData) : null;

  const [form, setForm] = useState({
    nama: user?.nama || '',  
    email: user?.email || '',
    photoUrl: user?.photoUrl || '',
  });

  const [password, setPassword] = useState({
    oldPassword: '',
    newPassword: '',
  });

  const handleUpdateProfile = async () => {
    try {
      const res = await api.put('/guruTendik/' + user?.id, form); // ✅
      localStorage.setItem('user', JSON.stringify(res.data.data));
      alert('Profil berhasil diupdate');
    } catch (err) {
      alert('Gagal update profil');
    }
  };

  // handleUpdatePassword — GuruTendik tidak punya endpoint change-password
  // Pakai updateGuruTendik dengan field password baru
  const handleUpdatePassword = async () => {
    try {
      if (!password.newPassword) return alert('Password baru wajib diisi');
      await api.put('/guruTendik/' + user?.id, { password: password.newPassword });
      alert('Password berhasil diubah');
    } catch (err) {
      alert('Gagal ubah password');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6">
      <div className="max-w-xl mx-auto bg-white rounded-3xl p-6 shadow">

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate(-1)}>
            <ArrowLeft />
          </button>
          <h1 className="text-lg font-bold">Profil Saya</h1>
        </div>

        {/* Form Profile */}
        <div className="space-y-4">
          <input
            type="text"
            value={form.nama}
            onChange={(e) => setForm({ ...form, nama: e.target.value })}
            placeholder="Nama"
            className="w-full border p-3 rounded-xl"
          />

          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="Email"
            className="w-full border p-3 rounded-xl"
          />

          <input
            type="text"
            value={form.photoUrl}
            onChange={(e) => setForm({ ...form, photoUrl: e.target.value })}
            placeholder="URL Foto"
            className="w-full border p-3 rounded-xl"
          />

          <button
            onClick={handleUpdateProfile}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl flex items-center justify-center gap-2"
          >
            <Save size={16} /> Simpan Profil
          </button>
        </div>

        {/* Divider */}
        <div className="my-6 border-t" />

        {/* Password */}
        <div className="space-y-4">
          <input
            type="password"
            placeholder="Password Lama"
            onChange={(e) => setPassword({ ...password, oldPassword: e.target.value })}
            className="w-full border p-3 rounded-xl"
          />

          <input
            type="password"
            placeholder="Password Baru"
            onChange={(e) => setPassword({ ...password, newPassword: e.target.value })}
            className="w-full border p-3 rounded-xl"
          />

          <button
            onClick={handleUpdatePassword}
            className="w-full bg-slate-900 text-white py-3 rounded-xl"
          >
            Update Password
          </button>
        </div>

      </div>
    </div>
  );
}