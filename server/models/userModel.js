const { default: mongoose } = require("mongoose");

const userSchema=new mongoose.Schema({
    name:String,
    email:{
        type:String,
        unique:true,
    },
    password:String,
    role:{
        type:String,
        enum:['Admin',"User","Manager"],
        default:"User"
    },
    picture:{
        type:String,
        unique:true
    }
});

module.exports=mongoose.model("User",userSchema);