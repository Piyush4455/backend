const moongose = require("mongoose");

const userSchema = new moongose.Schema({
    name:String,
    email:String,
    password:String,
    isAdmin:Boolean
})

const User = moongose.model("users", userSchema);
module.exports = User;