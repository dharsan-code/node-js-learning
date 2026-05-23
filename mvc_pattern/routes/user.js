const express = require('express');
const router = express.Router();
const {loginpage, dashboardpage, loginprocess} = require('../controllers/usercontroller');

router.get('/', loginpage);
router.get('/dashboard', dashboardpage);
router.post('/login', loginprocess);

module.exports = router;