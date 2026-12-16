const pool = require('../config/db');

const findAllWithBalita = async () => {
  const result = await pool.query(
    `SELECT p.id, p.balita_id, p.jadwal_id,
            TO_CHAR(p.tanggal_periksa, 'YYYY-MM-DD') AS tanggal_periksa,
            p.usia_bulan, p.posisi_ukur,
            CAST(p.berat_badan AS FLOAT) AS berat_badan,
            CAST(p.tinggi_badan AS FLOAT) AS tinggi_badan,
            p.status_gizi, p.catatan,
            b.user_id, b.nama_balita, b.nama_ibu, b.jenis_kelamin,
            TO_CHAR(b.tanggal_lahir, 'YYYY-MM-DD') AS tanggal_lahir
     FROM pemeriksaan p
     JOIN balita b ON p.balita_id = b.id
     ORDER BY p.tanggal_periksa DESC, p.id DESC`
  );
  return result.rows;
};

const create = async (data) => {
  const {
    balita_id, jadwal_id, tanggal_periksa, usia_bulan,
    posisi_ukur, berat_badan, tinggi_badan, status_gizi, catatan, created_by
  } = data;

  const inserted = await pool.query(
    `INSERT INTO pemeriksaan
     (balita_id, jadwal_id, tanggal_periksa, usia_bulan, posisi_ukur, berat_badan, tinggi_badan, status_gizi, catatan, created_by)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
     RETURNING id`,
    [balita_id, jadwal_id || null, tanggal_periksa, usia_bulan, posisi_ukur, berat_badan, tinggi_badan, status_gizi, catatan || null, created_by || null]
  );

  const detail = await pool.query(
    `SELECT p.id, p.balita_id, p.jadwal_id,
            TO_CHAR(p.tanggal_periksa, 'YYYY-MM-DD') AS tanggal_periksa,
            p.usia_bulan, p.posisi_ukur,
            CAST(p.berat_badan AS FLOAT) AS berat_badan,
            CAST(p.tinggi_badan AS FLOAT) AS tinggi_badan,
            p.status_gizi, p.catatan,
            b.user_id, b.nama_balita, b.nama_ibu, b.jenis_kelamin,
            TO_CHAR(b.tanggal_lahir, 'YYYY-MM-DD') AS tanggal_lahir
     FROM pemeriksaan p
     JOIN balita b ON p.balita_id = b.id
     WHERE p.id = $1`,
    [inserted.rows[0].id]
  );
  return detail.rows[0];
};

module.exports = { findAllWithBalita, create };
