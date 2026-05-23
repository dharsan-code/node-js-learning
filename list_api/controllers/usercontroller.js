const pool = require('../db/db');


exports.getUsers = async (req, res) => {
    try{
        const [rows] = await pool.query('SELECT * FROM users');
        res.render('users', {users: rows});
    }catch (err){
        console.error(err);
        res.status(500).send('Database error');
    }
}

exports.deleteUsers = async (req, res, next) => {
    try {
        const userId = req.params.id;
        await pool.query('DELETE FROM users WHERE id = ?', [userId]);
        res.redirect('/users'); 
    }catch(error){
        console.error(error);
        res.status(500).send('Database error');
    }
}


exports.editUsers = async (req, res, next) => {
    try {
        const userId = req.params.id;
        const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [userId]);
        res.render('edituser', {user: rows[0]});     
    }catch(error){
        console.error(error);
        res.status(500).send('Database error');
    }
}


exports.updateUsers = async (req, res, next) => {
    try {
        const userId = req.params.id;
        const { name, email } = req.body;
        await pool.query('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, userId]);
        res.redirect('/users');     
    }catch(error){
        console.error(error);
        res.status(500).send('Database error');
    }
}