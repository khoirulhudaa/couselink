import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import HistoryKuis from './pages/historyQuiz';
import FormAjukanJadwal from './pages/jadwal';
import KonsellingPage from './pages/konsellingPage';
import Login from './pages/login';
import KerjakanKuis from './pages/workmanship';
import './App.css'
import ProfilePage from './pages/profile';

// Komponen sederhana untuk proteksi route
const PrivateRoute = ({ children }: { children: any }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/" />;
};

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login sebagai Landing */}
        <Route path="/" element={<Login />} />

        {/* Grouping Route Konselling */}
        <Route path="/konselling" element={
          <PrivateRoute>
            <KonsellingPage />
          </PrivateRoute>
        } />

        <Route path="/bimbingan-konselling/riwayat" element={
          <PrivateRoute>
            <HistoryKuis />
          </PrivateRoute>
        } />

        <Route path="/profile" element={
          <PrivateRoute>
            <ProfilePage />
          </PrivateRoute>
        } />

        <Route path="/bimbingan-konselling/kuis/:id" element={
          <PrivateRoute><KerjakanKuis /></PrivateRoute>
        } />

        <Route path="/bimbingan-konselling/jadwal" element={
          <PrivateRoute>
            <FormAjukanJadwal />
          </PrivateRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}