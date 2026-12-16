const express = require('express');
const router = express.Router();
const jadwalController = require('../controllers/jadwalController');

router.get('/', jadwalController.getJadwal);
router.post('/', jadwalController.createJadwal);
router.patch('/:id/status', jadwalController.toggleStatus);
router.delete('/:id', jadwalController.deleteJadwal);

module.exports = router;
