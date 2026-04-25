const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Route: POST /api/auth/register
router.post('/register', authController.register);

module.exports = router;

// Route: GET /api/auth/qr/:email
router.get('/qr/:email', authController.generateQR);

// Route: POST /api/auth/login
router.post('/login', authController.login);