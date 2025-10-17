<<<<<<< HEAD
const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    name:{type:String},
    email:{type:String,required : true , unique:true,lowerCase: true},
    password:{type:String , required : true},
},{timestamps:true}
);

module.exports = mongoose.model("User",UserSchema)
=======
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
>>>>>>> f66badc1a169768054cfcc02a16fe503747358db
