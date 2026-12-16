const keluhanRepository = require('../repositories/keluhanRepository');
const { sanitizeText } = require('../utils/sanitize');

const getKeluhanList = async (userId) => {
  return await keluhanRepository.findAll(userId);
};

const addKeluhan = async (payload) => {
  if (!payload.nama_pengirim || !payload.judul_keluhan || !payload.isi_keluhan) {
    throw new Error('Nama pengirim, judul keluhan, dan isi keluhan wajib diisi.');
  }
  return await keluhanRepository.create({
    user_id: payload.user_id || null,
    nama_pengirim: sanitizeText(payload.nama_pengirim),
    judul_keluhan: sanitizeText(payload.judul_keluhan),
    isi_keluhan: sanitizeText(payload.isi_keluhan),
  });
};

const respondKeluhan = async (id, payload) => {
  const updated = await keluhanRepository.updateStatus(id, {
    status: payload.status,
    tanggapan_kader: sanitizeText(payload.tanggapan_kader),
  });
  if (!updated) throw new Error('Data keluhan tidak ditemukan.');
  return updated;
};

module.exports = { getKeluhanList, addKeluhan, respondKeluhan };
