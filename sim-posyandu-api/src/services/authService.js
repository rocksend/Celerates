const authRepository = require('../repositories/authRepository');
const { sanitizeText } = require('../utils/sanitize');

const login = async ({ email, password }) => {
  if (!email || !password) {
    throw new Error('Email dan kata sandi wajib diisi.');
  }
  const user = await authRepository.findByEmail(email.trim().toLowerCase());
  if (!user || user.password_hash !== password) {
    throw new Error('Email atau kata sandi tidak sesuai.');
  }
  const { password_hash, ...safeUser } = user;
  return safeUser;
};

const register = async (payload) => {
  const { nama_lengkap, email, password, no_telepon, alamat } = payload;
  if (!nama_lengkap || !email || !password) {
    throw new Error('Nama lengkap, email, dan kata sandi wajib diisi.');
  }
  const cleanEmail = email.trim().toLowerCase();
  const existing = await authRepository.findByEmail(cleanEmail);
  if (existing) {
    throw new Error('Email sudah terdaftar. Silakan masuk menggunakan akun tersebut.');
  }
  return await authRepository.createUser({
    nama_lengkap: sanitizeText(nama_lengkap),
    email: cleanEmail,
    password_hash: password,
    role: 'warga',
    no_telepon: sanitizeText(no_telepon),
    alamat: sanitizeText(alamat),
  });
};

const updateProfile = async (id, payload) => {
  if (!payload.nama_lengkap) {
    throw new Error('Nama lengkap wajib diisi.');
  }
  const updated = await authRepository.updateUser(id, {
    nama_lengkap: sanitizeText(payload.nama_lengkap),
    no_telepon: sanitizeText(payload.no_telepon),
    alamat: sanitizeText(payload.alamat),
  });
  if (!updated) {
    throw new Error('Pengguna tidak ditemukan.');
  }
  return updated;
};

module.exports = { login, register, updateProfile };
