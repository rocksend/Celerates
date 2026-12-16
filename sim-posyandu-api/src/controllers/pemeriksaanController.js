const pemeriksaanService = require('../services/pemeriksaanService');

const getPemeriksaan = async (req, res) => {
  try {
    const data = await pemeriksaanService.getAllPemeriksaan();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const createPemeriksaan = async (req, res) => {
  try {
    const data = await pemeriksaanService.addPemeriksaan(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

module.exports = { getPemeriksaan, createPemeriksaan };
