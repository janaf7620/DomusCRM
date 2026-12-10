const express = require('express');
const ugovorController = require('../controllers/ugovorController');
const { proveriToken, jeAgent } = require('../middleware/auth');

const router = express.Router();

router.get('/', proveriToken, ugovorController.vratiSve);
router.post('/', proveriToken, jeAgent, ugovorController.kreiraj);

module.exports = router;
