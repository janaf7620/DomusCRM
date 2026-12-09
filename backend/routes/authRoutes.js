const express = require('express');
const authController = require('../controllers/authController');
const { proveriToken } = require('../middleware/auth');

const router = express.Router();

router.post('/registracija', authController.registracija);
router.post('/prijava', authController.prijava);
router.post('/odjava', proveriToken, authController.odjava);

module.exports = router;
