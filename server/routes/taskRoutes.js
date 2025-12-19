const express=require("express");
const authMiddleware = require("../middleware/auth");
const Task = require("../models/Task");
const Router=express.Router();

Router.post("/create",authMiddleware,async(req,res)=>{
    try {
        const {title,body,status}=req.body;
        if(req.user)
        {
            const post=await Task.create({
                user:req.user,
                title,
                body,
                status
            });
            res.status(201).json(post);
        }
    } catch (error) {
        console.log(error);
    }
});
Router.get("/",authMiddleware,async(req,res)=>{
    const page=req.query.page || 1;
    const limit=req.query.limit || 10;
    const skip=(page-1) * limit;

    const [posts,total]=await Promise.all([
        Task.find({user:req.user})
        .sort({createdAt:-1})
        .skip(skip)
        .limit(limit),
        Task.countDocuments({user:req.user})
    ]);

    res.json({
        posts,
        total,
        page,
        totalPages:Math.ceil(total/limit)
    });
});
Router.put("/:id",authMiddleware,async(req,res)=>{
    const post=await Task.findByIdAndUpdate(
        {_id:req.params.id,user:req.user},
        req.body,
        {new:true}
    );
    res.json(post);
})
Router.delete("/:id",authMiddleware,async(req,res)=>{
    const post=await Task.findByIdAndDelete({_id:req.params.id,user:req.user});
    res.json(post);
});

module.exports=Router;