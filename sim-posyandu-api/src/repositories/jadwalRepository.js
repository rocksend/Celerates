const pool = require('../config/db');

const findAll = async () => {
  const result = await pool.query(
    `SELECT id, nama_kegiatan,
            TO_CHAR(tanggal_kegiatan, 'YYYY-MM-DD') AS tanggal_kegiatan,
            waktu_mulai, waktu_selesai, lokasi, keterangan, status, created_by
     FROM jadwal_kegiatan
     ORDER BY tanggal_kegiatan ASC, waktu_mulai ASC`
  );
  return result.rows;
};

const create = async (data) => {
  const { nama_kegiatan, tanggal_kegiatan, waktu_mulai, waktu_selesai, lokasi, keterangan, created_by } = data;
  const result = await pool.query(
    `INSERT INTO jadwal_kegiatan (nama_kegiatan, tanggal_kegiatan, waktu_mulai, waktu_selesai, lokasi, keterangan, created_by)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id, nama_kegiatan,
               TO_CHAR(tanggal_kegiatan, 'YYYY-MM-DD') AS tanggal_kegiatan,
               waktu_mulai, waktu_selesai, lokasi, keterangan, status, created_by`,
    [nama_kegiatan, tanggal_kegiatan, waktu_mulai, waktu_selesai, lokasi, keterangan || null, created_by || null]
  );
  return result.rows[0];
};

const toggleStatus = async (id) => {
  const result = await pool.query(
    `UPDATE jadwal_kegiatan
     SET status = CASE WHEN status = 'terjadwal' THEN 'selesai' ELSE 'terjadwal' END
     WHERE id = $1
     RETURNING id, nama_kegiatan,
               TO_CHAR(tanggal_kegiatan, 'YYYY-MM-DD') AS tanggal_kegiatan,
               waktu_mulai, waktu_selesai, lokasi, keterangan, status`,
    [id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  const result = await pool.query('DELETE FROM jadwal_kegiatan WHERE id = $1 RETURNING id', [id]);
  return result.rows[0];
};

module.exports = { findAll, create, toggleStatus, remove };
