const express = require('express');
const cors = require('cors');
require('dotenv').config();

const pool = require('./src/config/db');
const authRoutes = require('./src/routes/authRoutes');
const jadwalRoutes = require('./src/routes/jadwalRoutes');
const balitaRoutes = require('./src/routes/balitaRoutes');
const pemeriksaanRoutes = require('./src/routes/pemeriksaanRoutes');
const keluhanRoutes = require('./src/routes/keluhanRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({ status: 'OK', neon_time: result.rows[0].now });
  } catch (err) {
    res.status(500).json({ status: 'ERROR', message: err.message });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/jadwal', jadwalRoutes);
app.use('/api/balita', balitaRoutes);
app.use('/api/pemeriksaan', pemeriksaanRoutes);
app.use('/api/keluhan', keluhanRoutes);

const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server API SIM-Posyandu berjalan di http://localhost:${PORT}`);
  });
}

module.exports = app;
