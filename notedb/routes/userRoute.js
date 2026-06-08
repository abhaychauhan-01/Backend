const express=require('express');
const router=express.Router();
const Note=require("../models/Note");
const notes=[];
router.get('/',(req,res,next)=>{
    
    res.status(200).json({
        notes,
    })
})
router.get('/:id',(req,res,next)=>{
    const id=parseInt(req.params.id);
    if(id>notes.length)res.status(400).json({
        message:"INVALID ID"
    })
    const note=notes.find(n=>n.id===id);

    res.status(200).json({
        note,
    })
})
router.get('/search',(req,res,next)=>{
    const search=req.query.title;
    console.log(search);
    console.log("hi");
    res.status(400).json({search});
})


router.post('/',async (req,res,next)=>{
    try{
   const note=await Note.create(req.body);
   res.status(201).json({
    note,
    message:"Note Created"});
       }   
catch(err){
    res.status(500).json({message:err.message});
   }
})
router.patch('/:id',(req,res,next)=>{
     const id=parseInt(req.params.id);
     const note=notes.find(n=>n.id===id);
     if(!note){
        res.status(400).json({
            message:"NO NOTE FOUND",
        })
     }
     note.title=req.body.title,
     note.content=req.body.content,
res.status(201).json({
    message:"hello bro i am a patch req by user",
    notes
})
})
router.delete('/:id',(req,res,next)=>{
    const id=parseInt(req.params.id);
    const note=notes.filter(n=>n.id!==id);
    notes.length=0;
    notes.push(...note);
    res.status(200).json({
        message:"Note is deleled",
        notes
    })
})
module.exports=router;