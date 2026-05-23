const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');
const bcrypt = require('bcrypt');

exports.login = async (req, res, next) => {
    const {email, password } = req.body;

    try{
        const user = await userModel.findUserByEmail(email);

        if(!user){
            res.status(401).send('Invalid email or password');
        }

        const isValidPassword = await bcrypt.compare(password, user.password);

        if(!isValidPassword){
            res.status(401).send('Invalid email or password');
        }

        const token = jwt.sign(
            {id: user.id},
            process.env.JWT_SECRET,
            {expiresIn: '1h'}
        )
        res.json({token});

    }catch(err){
        console.log(err);
        res.status(500).json({message: 'Internal server error'});
    }
}

exports.register = async (req, res, next) => {
    const{name, email, password} = req.body;

    try{
        const hashedpassword = await bcrypt.hash(password, 10);
        await userModel.createUser(name, email, hashedpassword);
        res.status(201).json({message: 'User created successfully'});
    } catch (err) {
        console.log(err);
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ message: "Email already exists" });
        }
        res.status(500).json({ message: "Internal server error" });
    }
}

