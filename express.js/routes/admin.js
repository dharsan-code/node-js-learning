const express = require('express');
const path = require('path');
const router = express.Router();
const rootDir = require('../utils/path');

router.get('/add-product', (req, res, next)=> {
    res.sendFile(path.join(rootDir, 'views', 'add-product.html'));
});

router.post('/add-product', (req, res, next)=> {
    console.log("Form data: ", req.body);
    res.send(
        `<header>
            <nav>
              <ul class="nav">
               <li><a href=\"/\" class="link">Shop</a></li>
               <li><a href=\"/admin/add-product\" class="link">Add product</a></li>
              </ul>
            </nav>
        </header>
        <h2>Product Submitted!</h2>`
    );
    res.end();
});

module.exports =  router;
