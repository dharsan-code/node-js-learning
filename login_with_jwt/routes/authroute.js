const express = require('express');
const router = express.Router();
const authcontroller = require('../controllers/authcontroller');
const {verifyToken} = require('../middleware/auth')

router.post('/register', authcontroller.register);
router.post('/login', authcontroller.login);

router.get('/profile', verifyToken, (req, res) => {
    res.json({message: "Protected route accessed"});
});

module.exports = router;