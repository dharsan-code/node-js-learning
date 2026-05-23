const express = require('express');
const router = express.Router();
const adduser = require('../controller/addusers');


router.get('/', (req, res, next) => {
    res.render('home');
})

router.post('/add-user', adduser.addusers);
router.get('/getuser', adduser.getusers);
router.get('/delete-user/:id', adduser.delectusers);
router.get('/edit-user/:id', adduser.editusers);
router.post('/update-user/:id', adduser.updateusers);

module.exports = router;