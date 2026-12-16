const keluhanService = require('../services/keluhanService');

const getKeluhan = async (req, res) => {
  try {
    const data = await keluhanService.getKeluhanList(req.query.user_id || null);
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const createKeluhan = async (req, res) => {
  try {
    const data = await keluhanService.addKeluhan(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const updateKeluhan = async (req, res) => {
  try {
    const data = await keluhanService.respondKeluhan(req.params.id, req.body);
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

module.exports = { getKeluhan, createKeluhan, updateKeluhan };
