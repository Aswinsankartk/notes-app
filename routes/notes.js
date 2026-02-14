const express=require("express");
const router=express.Router();
const Note=require("../models/note");

//CREATE
router.post("/",async (req ,res) =>{
    try{
        const note = new Note(req.body);
        const savedNote=await note.save();
        res.status(201).json(savedNote);
    } catch (err){
        res.status(500).json({error: err.message});
    }
});

//READ ALL
router.get("/",async(req , res)=>{
    try{
        const notes=await Note.find();
        res.json(notes);
    } catch (err){
        res.status(500).json({error: err.message});
    }
});

//UPDATE
router.put("/:id",async(req,res)=>{
    try{
        const updatedNote=await Note.findByIdAndUpdate(req.params.id,
        req.body,
        {new: true}
        );
        res.json(updatedNote);
    } catch(err){
        res.status(500).json({error:err.message});
    }
});

//DELETE
router.delete("/:id",async(req,res)=>{
    await Note.findByIdAndDelete(req.params.id);
    res.json({message: "Deleted successfully!"}
    );
});

module.exports=router;
