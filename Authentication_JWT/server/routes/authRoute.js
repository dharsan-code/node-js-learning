const express = require('express');
const router = express.Router();

const {verifyToken}  = require('../middleware/authMiddleware');
const authController = require('../controllers/authController');

router.post('/login', authController.login);

router.post('/register', authController.register);

router.get('/profile', verifyToken, (req, res, next) => {
    res.json({user: req.user});
});

module.exports = router;