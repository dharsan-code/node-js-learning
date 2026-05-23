require('dotenv').config();
const express = require('express');
const {engine} = require('express-handlebars');
const path = require('path');
const pool = require('./db/db');
const authroute = require('./routes/authroute');
const app = express();

app.engine('hbs', engine({extname: 'hbs', defaultLayout: false}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({extended: false}));
app.use(express.json());


app.get('/', (req, res, next) => {
    res.render('register');
});

app.get('/login', (req, res, next) => {
    res.render('login');
});

app.use('/api', authroute);

app.listen(process.env.PORT, ()=> {
    console.log('Server is running on port ' + process.env.PORT);
});