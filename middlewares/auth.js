const{setuser,
    getuser
} = require("../services/auth.js"); 
async function restrictoLoginuseronly(req,res,next){
    if(req.path=="/login" || req.path=="/signup" || req.path=="/usersignup" || req.path=="/userlogin" || req.path=="/otp"){
        return next();
    }
    // console.log("Inside restrictoLoginuseronly");
    const token = req.cookies.token;
    if(!token){
        return res.redirect("/login");
    }
    else//else is required here as without token defined get user will malfunction as invalid syntax would be passed there
        {
        const user = getuser(token);
        if(!user){
            return res.redirect("/login");
        }
        req.user = user;
    }
    // console.log("exiting restrictoLoginuseronly");
    next();
}
module.exports = {
    restrictoLoginuseronly
};