const express = require('express');
const routes = express.Router();
const {engine} = require('express-handlebars');
const userroutes = require('./routes/userroutes');
const path = require('path');
const app = express();

app.engine('hbs', engine({extname: 'hbs', defaultLayout: false}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({extended: false}));
app.use(express.json());

app.use('/', userroutes);

app.listen(3000, () =>{
    console.log("Working in port : 3000")
});