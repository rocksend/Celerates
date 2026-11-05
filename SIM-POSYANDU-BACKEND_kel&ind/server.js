// 1. Memanggil modul-modul yang dibutuhkan
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config(); // Modul untuk membaca file .env

const app = express();
const port = process.env.PORT || 3000;

// 2. Middleware (Agar aplikasi bisa menerima data JSON dan tidak diblokir browser)
app.use(cors());
app.use(express.json());

// 3. Konfigurasi Koneksi ke Database PostgreSQL
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD, // Otomatis mengambil password dari .env
    port: process.env.DB_PORT,
});

// 4. Mengetes apakah berhasil terhubung ke database
pool.connect((err, client, release) => {
    if (err) {
        return console.error('Error menghubungkan ke database:', err.stack);
    }
    console.log('Berhasil terhubung ke database PostgreSQL sim_posyandu_individu!');
    release();
    //console.log('Berhasil terhubung ke database PostgreSQL sim_posyandu!');
   // release();
});

// --- 6 RUTE API SIM-POSYANDU ---

// 1. POST: Menyimpan data pemeriksaan baru
app.post('/api/pemeriksaan', async (req, res) => {
    try {
        const { nama_balita, umur_bulan, tanggal_periksa, berat_badan, tinggi_badan, status_gizi, catatan } = req.body;
        const newPemeriksaan = await pool.query(
            "INSERT INTO pemeriksaan (nama_balita, umur_bulan, tanggal_periksa, berat_badan, tinggi_badan, status_gizi, catatan) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *",
            [nama_balita, umur_bulan, tanggal_periksa, berat_badan, tinggi_badan, status_gizi, catatan]
        );
        res.json(newPemeriksaan.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

// 2. GET: Mendapatkan semua data pemeriksaan
app.get('/api/pemeriksaan', async (req, res) => {
    try {
        const allPemeriksaan = await pool.query("SELECT * FROM pemeriksaan");
        res.json(allPemeriksaan.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

// 3. GET berdasarkan ID: Mendapatkan satu data spesifik
app.get('/api/pemeriksaan/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const pemeriksaan = await pool.query("SELECT * FROM pemeriksaan WHERE id = $1", [id]);
        res.json(pemeriksaan.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

// 4. GET berdasarkan kolom spesifik (Mencari berdasarkan nama balita)
app.get('/api/pemeriksaan/cari/:nama', async (req, res) => {
    try {
        const { nama } = req.params;
        // ILIKE digunakan agar pencarian tidak sensitif terhadap huruf besar/kecil
        const pemeriksaan = await pool.query("SELECT * FROM pemeriksaan WHERE nama_balita ILIKE $1", [`%${nama}%`]);
        res.json(pemeriksaan.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

// 5. PUT: Memperbarui/mengedit data pemeriksaan berdasarkan ID
app.put('/api/pemeriksaan/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { nama_balita, umur_bulan, tanggal_periksa, berat_badan, tinggi_badan, status_gizi, catatan } = req.body;
        const updatePemeriksaan = await pool.query(
            "UPDATE pemeriksaan SET nama_balita = $1, umur_bulan = $2, tanggal_periksa = $3, berat_badan = $4, tinggi_badan = $5, status_gizi = $6, catatan = $7 WHERE id = $8 RETURNING *",
            [nama_balita, umur_bulan, tanggal_periksa, berat_badan, tinggi_badan, status_gizi, catatan, id]
        );
        res.json(updatePemeriksaan.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

// 6. DELETE: Menghapus data pemeriksaan
app.delete('/api/pemeriksaan/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query("DELETE FROM pemeriksaan WHERE id = $1", [id]);
        res.json({ message: "Data pemeriksaan berhasil dihapus!" });
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

// 6. Menyalakan Server
app.listen(port, () => {
    console.log(`Server menyala di http://localhost:${port}`);
});