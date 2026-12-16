const jadwalService = require('../services/jadwalService');

const getJadwal = async (req, res) => {
  try {
    const data = await jadwalService.getAllJadwal();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const createJadwal = async (req, res) => {
  try {
    const data = await jadwalService.addJadwal(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const toggleStatus = async (req, res) => {
  try {
    const data = await jadwalService.toggleJadwalStatus(req.params.id);
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(404).json({ success: false, message: err.message });
  }
};

const deleteJadwal = async (req, res) => {
  try {
    await jadwalService.deleteJadwal(req.params.id);
    res.status(200).json({ success: true, message: 'Jadwal berhasil dihapus.' });
  } catch (err) {
    res.status(404).json({ success: false, message: err.message });
  }
};

module.exports = { getJadwal, createJadwal, toggleStatus, deleteJadwal };
