const express = require('express');
const app = express();
const path = require("path");
const mongoose = require('mongoose');
const{handlecreateuser}=require("./controllers/signup_controller.js");
const{handleloginform}=require("./controllers/login_controller.js");
const{restrictoLoginuseronly}=require("./middlewares/auth.js");
// const{verifyotp}=require("./services/otp_service.js");
const{verifyotp}=require("./controllers/otp_controller.js");
const cookieParser = require('cookie-parser');


mongoose.connect('mongodb://localhost:27017/test').then(() => {
    console.log('Connected to MongoDB');
}).catch(err => {
    console.error('Failed to connect to MongoDB', err);
});
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use("/", restrictoLoginuseronly);


app.get('/login', (req, res) => {
    res.render('login');
});
app.get('/signup', (req, res) => {
    res.render('signup');
});
app.get('/otp', (req, res) => {
    res.render('otp');
});
app.post('/usersignup',handlecreateuser);
app.post('/userlogin', handleloginform);
app.post('/otp', verifyotp);
app.get('/', (req, res) => {
    res.render('home');
});
app.get('/logout', (req, res) => {
    res.clearCookie('token');
    res.redirect('/login');
});
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});