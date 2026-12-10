const express = require('express');
const razgledanjeController = require('../controllers/razgledanjeController');
const { proveriToken, jeAgent, jeKlijent } = require('../middleware/auth');

const router = express.Router();

router.get('/', proveriToken, razgledanjeController.vratiSve);
router.post('/', proveriToken, jeKlijent, razgledanjeController.zakazi);
router.put('/:id', proveriToken, jeAgent, razgledanjeController.promeniStatus);

module.exports = router;
