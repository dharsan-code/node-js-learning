const express = require('express');
const app = express();
const path = require('path');
const router = express.Router();

app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'pug');

router.get('/about', (req,res,next)=>{
    res.status(200).render('about', {
        docTitle: "Welcome to portfolio"
    });
});

router.get('/services', (req,res,next)=>{
    res.status(200).sendFile(path.join(__dirname, 'views', 'services.html'));
});

router.get('/contact', (req,res,next)=>{
    res.status(200).sendFile(path.join(__dirname, 'views', 'contact.html'));
});

router.get('/', (req, res, next)=>{
    res.status(200).sendFile(path.join(__dirname, 'views', 'index.html'));
});

router.use((req,res,next)=>{
    res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});

app.use(router);
app.listen(3000);
