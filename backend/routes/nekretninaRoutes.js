const express = require('express');
const nekretninaController = require('../controllers/nekretninaController');
const { proveriToken, jeAgent } = require('../middleware/auth');

const router = express.Router();

router.get('/', nekretninaController.vratiSve);
router.get('/:id', nekretninaController.vratiJednu);
router.post('/', proveriToken, jeAgent, nekretninaController.dodaj);
router.put('/:id', proveriToken, jeAgent, nekretninaController.izmeni);
router.delete('/:id', proveriToken, jeAgent, nekretninaController.obrisi);

module.exports = router;
