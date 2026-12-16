const express = require('express');
const router = express.Router();
const pemeriksaanController = require('../controllers/pemeriksaanController');

router.get('/', pemeriksaanController.getPemeriksaan);
router.post('/', pemeriksaanController.createPemeriksaan);

module.exports = router;
