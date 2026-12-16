const jadwalRepository = require('../repositories/jadwalRepository');
const { sanitizeText } = require('../utils/sanitize');

const getAllJadwal = async () => {
  return await jadwalRepository.findAll();
};

const addJadwal = async (payload) => {
  if (!payload.nama_kegiatan || !payload.tanggal_kegiatan || !payload.waktu_mulai || !payload.waktu_selesai || !payload.lokasi) {
    throw new Error('Nama kegiatan, tanggal, waktu mulai/selesai, dan lokasi wajib diisi.');
  }
  return await jadwalRepository.create({
    nama_kegiatan: sanitizeText(payload.nama_kegiatan),
    tanggal_kegiatan: payload.tanggal_kegiatan,
    waktu_mulai: payload.waktu_mulai,
    waktu_selesai: payload.waktu_selesai,
    lokasi: sanitizeText(payload.lokasi),
    keterangan: sanitizeText(payload.keterangan),
    created_by: payload.created_by || null,
  });
};

const toggleJadwalStatus = async (id) => {
  const updated = await jadwalRepository.toggleStatus(id);
  if (!updated) throw new Error('Jadwal tidak ditemukan.');
  return updated;
};

const deleteJadwal = async (id) => {
  const deleted = await jadwalRepository.remove(id);
  if (!deleted) throw new Error('Jadwal tidak ditemukan.');
  return deleted;
};

module.exports = { getAllJadwal, addJadwal, toggleJadwalStatus, deleteJadwal };
