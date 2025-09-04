const user = require("../models/user");
const{setuser,
    getuser}=require("../services/auth");

async function handleloginform(req, res) {
    const user_obj = req.body;
    // console.log(user_obj);
    const userData = await user.findOne({ email:user_obj.email, password: user_obj.password });
    // console.log(userData);
    if (userData) {
        const token = setuser(userData);
        res.cookie('token', token);
    return res.json({ message: "Login successful"});
    }
}
module.exports = { handleloginform };