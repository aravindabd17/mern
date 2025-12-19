const express=require("express");
const authMiddleware = require("../middleware/auth");
const upload = require("../middleware/upload");
const Router=express.Router();
const Post=require("../models/Post");

Router.post("/create",authMiddleware,upload.single("image"),async(req,res)=>{
    const {title,description}=req.body;
    const newpost=await Post.create({
        title,
        description,
        image:req.file?req.file.filename:null,
        user:req.user
    })
    res.status(201).json({newpost});
});
Router.get("/",authMiddleware,async(req,res)=>{
    const allpost=await Post.find({user:req.user}).sort({createdAt:-1});
    res.json({allpost});
});
Router.put("/:id",authMiddleware,upload.single("image"),async(req,res)=>{
    const {title,description}=req.body;
    const currentpost=await Post.findById(req.params.id);
    if(!currentpost)
        res.status(404).json({message:"Post not found"});
    if(currentpost.user.toString()!==req.user)
        res.status(401).json({message:"Unauthorized User!"});
    currentpost.title=title;
    currentpost.description=description;
    if(req.file)
        currentpost.image=req.file.filename;
    await currentpost.save();
    res.json(currentpost);
});
Router.delete("/:id",authMiddleware,async(req,res)=>{
    const currentpost=await Post.findById(req.params.id);
    console.log("currentpost:",currentpost);
    if(!currentpost)
        res.status(404).json({message:"Post not found"});
    if(req.user!==currentpost.user.toString())
        res.status(401).json({message:"Unauthorized User!"});
    await currentpost.deleteOne();
    res.json({message:"Post Deleted"});
});

module.exports=Router;