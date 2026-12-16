const pool = require('../config/db');

const findAll = async (userId = null) => {
  if (userId) {
    const result = await pool.query(
      `SELECT id, user_id, nama_balita, nama_ibu,
              TO_CHAR(tanggal_lahir, 'YYYY-MM-DD') AS tanggal_lahir,
              jenis_kelamin
       FROM balita
       WHERE user_id = $1
       ORDER BY id DESC`,
      [userId]
    );
    return result.rows;
  }
  const result = await pool.query(
    `SELECT id, user_id, nama_balita, nama_ibu,
            TO_CHAR(tanggal_lahir, 'YYYY-MM-DD') AS tanggal_lahir,
            jenis_kelamin
     FROM balita
     ORDER BY nama_balita ASC`
  );
  return result.rows;
};

const create = async ({ user_id, nama_balita, nama_ibu, tanggal_lahir, jenis_kelamin }) => {
  const result = await pool.query(
    `INSERT INTO balita (user_id, nama_balita, nama_ibu, tanggal_lahir, jenis_kelamin)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, user_id, nama_balita, nama_ibu,
               TO_CHAR(tanggal_lahir, 'YYYY-MM-DD') AS tanggal_lahir,
               jenis_kelamin`,
    [user_id || null, nama_balita, nama_ibu, tanggal_lahir, jenis_kelamin]
  );
  return result.rows[0];
};

const update = async (id, { nama_balita, nama_ibu, tanggal_lahir, jenis_kelamin }) => {
  const result = await pool.query(
    `UPDATE balita
     SET nama_balita = $1, nama_ibu = $2, tanggal_lahir = $3, jenis_kelamin = $4
     WHERE id = $5
     RETURNING id, user_id, nama_balita, nama_ibu,
               TO_CHAR(tanggal_lahir, 'YYYY-MM-DD') AS tanggal_lahir,
               jenis_kelamin`,
    [nama_balita, nama_ibu, tanggal_lahir, jenis_kelamin, id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  const result = await pool.query('DELETE FROM balita WHERE id = $1 RETURNING id', [id]);
  return result.rows[0];
};

module.exports = { findAll, create, update, remove };
