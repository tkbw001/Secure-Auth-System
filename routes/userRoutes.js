const express = require('express');
const router = express.Router();
const { verifyToken, authorizeRole } = require('../middleware/authMiddleware');

// Route for Admins only [cite: 76, 111, 124]
router.get('/admin', verifyToken, authorizeRole(['Admin']), (req, res) => {
    res.json({ message: 'Welcome Admin! This is the Admin Dashboard.' });
});

// Route for Managers and Admins [cite: 77, 112, 125]
router.get('/manager', verifyToken, authorizeRole(['Admin', 'Manager']), (req, res) => {
    res.json({ message: 'Welcome Manager! Access granted.' });
});

// Profile page accessible to all authenticated users [cite: 78, 110, 113, 126]
router.get('/profile', verifyToken, (req, res) => {
    res.json({ 
        message: 'Welcome to your profile!', 
        user: req.user 
    });
});

module.exports = router;