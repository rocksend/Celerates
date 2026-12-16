const express = require('express');
const router = express.Router();
const balitaController = require('../controllers/balitaController');

router.get('/', balitaController.getBalita);
router.post('/', balitaController.createBalita);
router.put('/:id', balitaController.updateBalita);
router.delete('/:id', balitaController.deleteBalita);

module.exports = router;
