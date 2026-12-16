const balitaRepository = require('../repositories/balitaRepository');
const { sanitizeText } = require('../utils/sanitize');

const getBalitaList = async (userId) => {
  return await balitaRepository.findAll(userId);
};

const addBalita = async (payload) => {
  if (!payload.nama_balita || !payload.nama_ibu || !payload.tanggal_lahir || !payload.jenis_kelamin) {
    throw new Error('Nama balita, nama ibu, tanggal lahir, dan jenis kelamin wajib diisi.');
  }
  return await balitaRepository.create({
    user_id: payload.user_id || null,
    nama_balita: sanitizeText(payload.nama_balita),
    nama_ibu: sanitizeText(payload.nama_ibu),
    tanggal_lahir: payload.tanggal_lahir,
    jenis_kelamin: payload.jenis_kelamin,
  });
};

const updateBalita = async (id, payload) => {
  if (!payload.nama_balita || !payload.nama_ibu || !payload.tanggal_lahir || !payload.jenis_kelamin) {
    throw new Error('Semua kolom data anak wajib diisi.');
  }
  const updated = await balitaRepository.update(id, {
    nama_balita: sanitizeText(payload.nama_balita),
    nama_ibu: sanitizeText(payload.nama_ibu),
    tanggal_lahir: payload.tanggal_lahir,
    jenis_kelamin: payload.jenis_kelamin,
  });
  if (!updated) throw new Error('Data balita tidak ditemukan.');
  return updated;
};

const deleteBalita = async (id) => {
  const deleted = await balitaRepository.remove(id);
  if (!deleted) throw new Error('Data balita tidak ditemukan.');
  return deleted;
};

module.exports = { getBalitaList, addBalita, updateBalita, deleteBalita };
