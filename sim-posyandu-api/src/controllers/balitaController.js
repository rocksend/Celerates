const balitaService = require('../services/balitaService');

const getBalita = async (req, res) => {
  try {
    const data = await balitaService.getBalitaList(req.query.user_id || null);
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const createBalita = async (req, res) => {
  try {
    const data = await balitaService.addBalita(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const updateBalita = async (req, res) => {
  try {
    const data = await balitaService.updateBalita(req.params.id, req.body);
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const deleteBalita = async (req, res) => {
  try {
    await balitaService.deleteBalita(req.params.id);
    res.status(200).json({ success: true, message: 'Data balita berhasil dihapus.' });
  } catch (err) {
    res.status(404).json({ success: false, message: err.message });
  }
};

module.exports = { getBalita, createBalita, updateBalita, deleteBalita };
