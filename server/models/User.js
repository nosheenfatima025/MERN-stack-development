let mongoose = require("mongoose");
let schema = mongoose.Schema;

let UserSchema = new schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        minLength:6
    }
})
module.exports = mongoose.model("User",UserSchema);