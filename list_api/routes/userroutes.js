const express = require('express');
const router = express.Router();
const usercontroller = require('../controllers/usercontroller')
const adduser = require('../controllers/adduser');

router.get('/', (req, res, next )=> {
    res.render('form');
})

router.get('/users', usercontroller.getUsers);
router.get('/delete-user/:id',usercontroller.deleteUsers);
router.get('/edit-user/:id',usercontroller.editUsers);
router.post('/edit-user/:id',usercontroller.updateUsers);
router.post('/add-user', adduser.adduser);

module.exports = router;