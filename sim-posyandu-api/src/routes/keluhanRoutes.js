const express = require('express');
const router = express.Router();
const keluhanController = require('../controllers/keluhanController');

router.get('/', keluhanController.getKeluhan);
router.post('/', keluhanController.createKeluhan);
router.patch('/:id', keluhanController.updateKeluhan);

module.exports = router;
