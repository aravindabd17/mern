const mongoose = require("mongoose");

const tasksSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    title:String,
    body:String,
    status:{
        type:String,
        enum:["pending","completed"],
        default:"pending"
    }
},{timestamps:true}
);

module.exports=mongoose.model("Task",tasksSchema);