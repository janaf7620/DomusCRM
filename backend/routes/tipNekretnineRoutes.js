const express = require('express');
const tipNekretnineController = require('../controllers/tipNekretnineController');
const { proveriToken, jeAdmin } = require('../middleware/auth');

const router = express.Router();

router.get('/', tipNekretnineController.vratiSve);
router.post('/', proveriToken, jeAdmin, tipNekretnineController.dodaj);
router.delete('/:id', proveriToken, jeAdmin, tipNekretnineController.obrisi);

module.exports = router;
