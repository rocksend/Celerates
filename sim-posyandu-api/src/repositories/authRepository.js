const pool = require('../config/db');

const findByEmail = async (email) => {
  const result = await pool.query(
    'SELECT id, nama_lengkap, email, password_hash, role, no_telepon, alamat FROM users WHERE email = $1',
    [email]
  );
  return result.rows[0];
};

const createUser = async ({ nama_lengkap, email, password_hash, role, no_telepon, alamat }) => {
  const result = await pool.query(
    `INSERT INTO users (nama_lengkap, email, password_hash, role, no_telepon, alamat)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id, nama_lengkap, email, role, no_telepon, alamat`,
    [nama_lengkap, email, password_hash, role, no_telepon || null, alamat || null]
  );
  return result.rows[0];
};

const updateUser = async (id, { nama_lengkap, no_telepon, alamat }) => {
  const result = await pool.query(
    `UPDATE users
     SET nama_lengkap = $1, no_telepon = $2, alamat = $3
     WHERE id = $4
     RETURNING id, nama_lengkap, email, role, no_telepon, alamat`,
    [nama_lengkap, no_telepon || null, alamat || null, id]
  );
  return result.rows[0];
};

module.exports = { findByEmail, createUser, updateUser };
