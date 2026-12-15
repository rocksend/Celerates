import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import JadwalKader from './pages/JadwalKader';
import PemeriksaanBalita from './pages/PemeriksaanBalita';
import LaporanPosyandu from './pages/LaporanPosyandu';
import KeluhanKader from './pages/KeluhanKader';
import DasborWarga from './pages/DasborWarga';
import JadwalWarga from './pages/JadwalWarga';
import DataAnakWarga from './pages/DataAnakWarga';

export default function App() {
  // Simpan sesi user di localStorage agar tidak hilang saat halaman di-refresh
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('sim_posyandu_user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogin = (userData) => {
    localStorage.setItem('sim_posyandu_user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('sim_posyandu_user');
    setUser(null);
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Halaman Pertama: Login & Register */}
        <Route
          path="/masuk"
          element={
            user ? (
              <Navigate
                to={user.role === 'kader' ? '/kader/jadwal' : '/warga/dasbor'}
                replace
              />
            ) : (
              <Login onLogin={handleLogin} />
            )
          }
        />
        <Route path="/daftar" element={<Register />} />

        {/* Rute Khusus Kader */}
        <Route
          element={
            user?.role === 'kader' ? (
              <Layout user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/masuk" replace />
            )
          }
        >
          <Route path="/kader/jadwal" element={<JadwalKader />} />
          <Route path="/kader/pemeriksaan" element={<PemeriksaanBalita />} />
          <Route path="/kader/laporan" element={<LaporanPosyandu />} />
          <Route path="/kader/keluhan" element={<KeluhanKader />} />
        </Route>

        {/* Rute Khusus Warga */}
        <Route
          element={
            user?.role === 'warga' ? (
              <Layout user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/masuk" replace />
            )
          }
        >
          <Route path="/warga/dasbor" element={<DasborWarga />} />
          <Route path="/warga/jadwal" element={<JadwalWarga />} />
          <Route path="/warga/dasbor" element={<DasborWarga />} />
          <Route
            path="/warga/data-anak"
            element={<DataAnakWarga user={user} />}
          />

          <Route path="/warga/jadwal" element={<JadwalWarga />} />
        </Route>

        {/* Semua rute tak dikenal / halaman awal diarahkan ke /masuk */}
        <Route path="*" element={<Navigate to="/masuk" replace />} />
      </Routes>
    </BrowserRouter>
  );
}