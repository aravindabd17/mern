const express=require("express");
const Router=express.Router();
const Notes=require("../models/Notes");
const authMiddleware = require("../middleware/auth");

/** Get all the notes */
Router.get("/",authMiddleware,async(req,res)=>{
    const page=req.query.page || 1;
    const limit=req.query.limit || 10;
    const skip=(page-1) * limit;
    const search=req.query.search || "";

    const query={
        user:req.user,
        $or:[
            {title:{$regex:search,$options:'i'}},
            {description:{$regex:search,$options:'i'}},
        ]
    };

    const [allNotes,totalNotes]=await Promise.all([
        Notes.find(query)
        .sort({createAt:-1})
        .skip(skip)
        .limit(limit),
        Notes.countDocuments()
    ]);

    res.json({
        allNotes,
        page,
        totalCount:Math.ceil(totalNotes/limit)
    });
});

/** Create Notes */
Router.post("/create",authMiddleware,async(req,res)=>{
    const newNotes=await Notes.create({
        user:req.user,
        title:req.body.title,
        description:req.body.description
    });

    res.status(201).json(newNotes);
});

/** Update Notes */
Router.put("/:id",authMiddleware,async(req,res)=>{
    const updatedNotes=await Notes.findByIdAndUpdate(
        {_id:req.params.id,user:req.user},
        {
            title:req.body.title,
            description:req.body.description
        },
        {new:true}
    );
    res.json(updatedNotes);
})

/** Delete Notes */
Router.delete("/:id",authMiddleware,async(req,res)=>{
    const updatedNotes=await Notes.findByIdAndDelete({_id:req.params.id,user:req.user});
    res.json({message:"Note Deleted Successfully!"});
});

module.exports=Router;

