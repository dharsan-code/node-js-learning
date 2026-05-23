const express = require('express');
const app = express();
const {engine} = require('express-handlebars');
const path = require('path');
const userRoutes = require('./routes/user');

//routing handlebars
app.engine('hbs', engine({extname: 'hbs', defaultLayout: false}));
app.set('view engine', 'hbs');

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(userRoutes);

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});