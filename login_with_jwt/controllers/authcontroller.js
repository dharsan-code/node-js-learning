const pool = require('../db/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.register = async (req, res, next) => {

    const {name, email, password} = req.body;

    try{
        const hashedPassword = await bcrypt.hash(password, 10);

        await pool.query('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', [name, email, hashedPassword]);

        res.status(201).send('<h2>Registration successful</h2>');
    }       
    catch(err){
        console.log(err);
        res.status(500).json({message: 'Internal server error'});
    }
}


exports.login = async (req, res, next) => {
    const {email, password} = req.body;

    try{
        const [ rows ]  = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
        if(rows.length === 0) {
            return res.send('<h2>Invalid email or password</h2>');
        }

        const user = rows[0];

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if(!isPasswordValid){
            return res.send('<h2>Invalid email or password</h2>');
        }

        const token = jwt.sign(
            {id: user.id},
            process.env.JWT_SECRET,
            { expiresIn: '1h'}
        )
        res.send('<h2>Login successful</h2><p>Your token: ' + token + '</p>');
           
    }
    catch(err){
        if (err.name === "TokenExpiredError") {
        return res.status(401).json({ message: "Token Expired" });
    }
    res.status(401).json({ message: "Invalid Token" });
    }
}