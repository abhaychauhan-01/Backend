const express=require('express');
const router=express.Router();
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


router.post('/',(req,res,next)=>{
    const title=req.body.title;
    const content=req.body.content;
    if(!title)res.status(400).json({
        message:"ENTER TITLE"
    })
     if(!content)res.status(400).json({
        message:"ENTER CONTENT"
    })
    const note={
        id:notes.length + 1,
        title:title,
        content:content,
    }
    notes.push(note);
    res.status(201).json({
        message:"note is created",
        notes,
    })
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