const express=require("express");
const userModel = require("../models/userModel");
const Router=express.Router();
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");
const authMiddleware = require("../middleware/auth");
const upload = require("../middleware/upload");

Router.post("/register",async(req,res)=>{
    const {name,email,password}=req.body;
    const hashPassword=await bcrypt.hash(password,10);
    const newUser=await userModel.create({
        name,
        email,
        password:hashPassword,
        role:"User"
    });
    res.json({message:"User Created"});
});
Router.post("/login",async(req,res)=>{
    const {email,password}=req.body;
    const user=await userModel.findOne({email});
    if(!user)
        res.status(401).json({message:"Invalid Email id"});
    checkPassword=await bcrypt.compare(password,user.password);
    if(!checkPassword)
        res.status(401).json({message:"Invalid Password"});
    const token=jwt.sign({id:user._id},process.env.SECRET_KEY,{expiresIn:'1d'});
    res.json({
        user,token
    });
});
Router.post("/changepicture",authMiddleware,upload.single('picture'),async(req,res)=>{
    try {
        const user=await userModel.findByIdAndUpdate(req.user,{
            picture:req.file.filename
        },{new:true,upsert:true});
        res.json(user);
    } catch (error) {
        console.log(error);
    }
    
});

module.exports=Router;