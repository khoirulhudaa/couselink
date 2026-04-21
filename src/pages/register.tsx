import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const Register = () => {
  const [formData, setFormData] = useState({
    schoolId: '',
    nis: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: any) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
        return alert("Password tidak cocok!");
    }
    
    setLoading(true);
    try {
      // Endpoint ini perlu kamu buat di backend untuk update password siswa pertama kali
      await api.post('/siswa/activate', formData);
      alert("Aktivasi Berhasil! Silahkan Login.");
      navigate('/login');
    } catch (err: any) {
      alert(err.response?.data?.message || "Gagal aktivasi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 px-4 py-12">
      <div className="max-w-lg w-full bg-white rounded-2xl shadow-xl p-10 border-t-8 border-blue-600">
        <h2 className="text-2xl font-bold text-gray-800">Aktivasi Akun Siswa</h2>
        <p className="text-gray-500 mb-6 text-sm">Gunakan NIS dan Email untuk mulai menggunakan layanan BK.</p>

        <form onSubmit={handleRegister} className="grid grid-cols-1 gap-4">
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="School ID"
              className="p-2 border rounded"
              onChange={(e) => setFormData({...formData, schoolId: e.target.value})}
              required
            />
            <input
              type="text"
              placeholder="NIS Siswa"
              className="p-2 border rounded"
              onChange={(e) => setFormData({...formData, nis: e.target.value})}
              required
            />
          </div>
          <input
            type="email"
            placeholder="Email Aktif"
            className="p-2 border rounded"
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
          <input
            type="password"
            placeholder="Buat Password"
            className="p-2 border rounded"
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
          />
          <input
            type="password"
            placeholder="Konfirmasi Password"
            className="p-2 border rounded"
            onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
            required
          />
          <button
            className="bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition"
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Aktivasi Akun'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;