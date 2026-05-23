const { getUser } = require("../models/usermodel");

exports.loginpage = (req, res, next) => {
     res.render('login')
}

exports.dashboardpage = (req, res, next) => {
     const user = getUser(req.query.email);

     res.render('dashboard', { user });
}

exports.loginprocess = (req, res, next) => {
     // get user data

     const user = getUser(req.body.email);
     if(user !== null && user.password === req.body.password){
          res.redirect('/dashboard?email=' + req.body.email);
     }else if(user === null){
          res.render('error',{
               message: 'User not found'
          })
     }else{
          res.render('error',{
               message: 'Invalid password'
          })
     }
}