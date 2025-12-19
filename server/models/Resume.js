const mongoose=require("mongoose");

const ResumeSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    name:{
        type:String,
        unique:true
    },
    updatedAt:{
        type:Date,
        default:Date.now
    }
},{timestamps:true});

module.exports=mongoose.model("Resume",ResumeSchema);