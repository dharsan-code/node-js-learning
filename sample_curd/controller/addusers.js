const pool = require('../db/db');

exports.addusers = async (req, res, next) => {
    try{
        const {name, email, phone} = req.body;
        const [rows] = await pool.query('INSERT INTO users (name, email, phone) VALUES (?, ?, ?)', [name, email, phone]);
        res.redirect('/getuser');
    }catch(err){
        res.send(err);
        console.log('Database Error : ', err);
    }
}

exports.getusers = async (req, res, next ) => {
    try{
        const [rows] = await pool.query('SELECT * FROM users');
        res.render('getuser', {users: rows});
    }
    catch(err){
        res.send(err);
        console.log('Database Error : ', err);
    }
}

exports.delectusers = async (req, res, next) => {
    try{
        const id = req.params.id;
        await pool.query('DELETE FROM users WHERE id = ?', [id]);
        res.redirect('/getuser');
    }
    catch(err){
       res.send(err);
       console.log('Database Error : ', err);
    }
}

exports.editusers = async (req, res, next ) => {
    try{
        const id = req.params.id;
        const [rows] = await pool.query('SELECT * FROM users WHERE id =?', [id]);
        res.render('edituser', {user: rows[0]});  
    }catch(err){
        res.render(err);
        console.log('Database Error : ', err);
    }
}

exports.updateusers = async (req, res, next) => {
    try{
        const id = req.params.id;
        const {name, email, phone} = req.body;
        await pool.query('UPDATE users SET name = ?, email = ?, phone = ? WHERE id = ?', [name, email, phone, id]);
        res.redirect('/getuser');
    }catch(err){
        res.render(err);
        console.log('Database Error : ' + err);
    }
}