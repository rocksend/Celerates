const pemeriksaanRepository = require('../repositories/pemeriksaanRepository');
const balitaRepository = require('../repositories/balitaRepository');
const { sanitizeText } = require('../utils/sanitize');

const getAllPemeriksaan = async () => {
  return await pemeriksaanRepository.findAllWithBalita();
};

const addPemeriksaan = async (payload) => {
  let balitaId = payload.balita_id;

  if (!balitaId) {
    if (!payload.nama_balita || !payload.nama_ibu || !payload.tanggal_lahir || !payload.jenis_kelamin) {
      throw new Error('Data identitas balita (nama balita, nama ibu, tanggal lahir, jenis kelamin) wajib diisi.');
    }
    const newBalita = await balitaRepository.create({
      user_id: payload.user_id || null,
      nama_balita: sanitizeText(payload.nama_balita),
      nama_ibu: sanitizeText(payload.nama_ibu),
      tanggal_lahir: payload.tanggal_lahir,
      jenis_kelamin: payload.jenis_kelamin,
    });
    balitaId = newBalita.id;
  }

  if (!payload.tanggal_periksa || !payload.berat_badan || !payload.tinggi_badan || !payload.status_gizi) {
    throw new Error('Tanggal periksa, berat badan, tinggi badan, dan status gizi wajib diisi.');
  }

  return await pemeriksaanRepository.create({
    balita_id: balitaId,
    jadwal_id: payload.jadwal_id || null,
    tanggal_periksa: payload.tanggal_periksa,
    usia_bulan: Number(payload.usia_bulan) || 0,
    posisi_ukur: sanitizeText(payload.posisi_ukur || 'Berdiri'),
    berat_badan: Number(payload.berat_badan),
    tinggi_badan: Number(payload.tinggi_badan),
    status_gizi: sanitizeText(payload.status_gizi),
    catatan: sanitizeText(payload.catatan),
    created_by: payload.created_by || null,
  });
};

module.exports = { getAllPemeriksaan, addPemeriksaan };
