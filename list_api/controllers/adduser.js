const pool = require('../db/db');

exports.adduser = async (req, res, next )=> {
    try{
        const { username, email } = req.body;
        const [result] = await pool.query('INSERT INTO users (name, email) VALUES (?, ?)', [username, email]);
        res.status(201).render('adduser');     
    }catch (error){
        console.error(error);
        res.status(500).send('Database error');
    }
}