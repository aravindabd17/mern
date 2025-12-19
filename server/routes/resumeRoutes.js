const express=require("express");
const authMiddleware = require("../middleware/auth");
const uploadResume=require("../middleware/uploadResume");
const Resume = require("../models/Resume");
const Router=express.Router();

Router.post("/upload",authMiddleware,uploadResume.single('resume'),async(req,res)=>{
    try {
        if(!req.file)
            res.status(400).json({message:"file not found"});
        const resumeData={
            user:req.user.id,
            name:req.file.filename
        };
        await Resume.findOneAndUpdate(
            {user:req.params.id},
            resumeData,
            {new:true,upsert:true}
        );
        res.json({message:"Resume Updated"});
    } catch (error) {
        res.json(error);
    }
});
Router.get("/me",authMiddleware,async(req,res)=>{
    const resume=await Resume.findOne({user:req.user.id});
    if(!resume)
        res.status(404).json({message:"Resume not found"});

    res.json(resume);
});
Router.get("/:id",async(req,res)=>{
    const resume=await Resume.findOne({user:req.params.id});
    if(!resume)
        res.status(404).json({message:"Resume not found"});

    res.json(resume);
});

module.exports=Router;
