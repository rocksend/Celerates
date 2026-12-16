const pool = require('../config/db');

const findAll = async (userId = null) => {
  if (userId) {
    const result = await pool.query(
      `SELECT id, user_id, nama_pengirim, judul_keluhan, isi_keluhan, status, tanggapan_kader,
              TO_CHAR(created_at, 'YYYY-MM-DD HH24:MI') AS created_at
       FROM keluhan_warga
       WHERE user_id = $1
       ORDER BY id DESC`,
      [userId]
    );
    return result.rows;
  }
  const result = await pool.query(
    `SELECT id, user_id, nama_pengirim, judul_keluhan, isi_keluhan, status, tanggapan_kader,
            TO_CHAR(created_at, 'YYYY-MM-DD HH24:MI') AS created_at
     FROM keluhan_warga
     ORDER BY id DESC`
  );
  return result.rows;
};

const create = async ({ user_id, nama_pengirim, judul_keluhan, isi_keluhan }) => {
  const result = await pool.query(
    `INSERT INTO keluhan_warga (user_id, nama_pengirim, judul_keluhan, isi_keluhan)
     VALUES ($1, $2, $3, $4)
     RETURNING id, user_id, nama_pengirim, judul_keluhan, isi_keluhan, status, tanggapan_kader,
               TO_CHAR(created_at, 'YYYY-MM-DD HH24:MI') AS created_at`,
    [user_id || null, nama_pengirim, judul_keluhan, isi_keluhan]
  );
  return result.rows[0];
};

const updateStatus = async (id, { status, tanggapan_kader }) => {
  const result = await pool.query(
    `UPDATE keluhan_warga
     SET status = COALESCE($1, status),
         tanggapan_kader = COALESCE($2, tanggapan_kader)
     WHERE id = $3
     RETURNING id, user_id, nama_pengirim, judul_keluhan, isi_keluhan, status, tanggapan_kader,
               TO_CHAR(created_at, 'YYYY-MM-DD HH24:MI') AS created_at`,
    [status || null, tanggapan_kader || null, id]
  );
  return result.rows[0];
};

module.exports = { findAll, create, updateStatus };
