const express = require('express');
const app = express();
const  exphbs = require('express-handlebars');

const userroutes = require('./routes/userroutes');

app.engine('hbs', exphbs.engine({
    extname: 'hbs',
    defaultLayout: false,
}));

app.set('view engine', 'hbs');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/', userroutes);

app.listen(3000, ()=> {
    console.log('Server is running on port 3000');
})