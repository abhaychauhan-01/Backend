const express=require('express');
const router=express.Router();
router.get('/',(req,res)=>{
    res.status(200).json({
        message:"Get req for product",
    })
})
router.post('/',(req,res)=>{
    res.status(201).json({
        message:"Post req for product",
    })
})
router.get('/:id',(req,res)=>{
    res.status(201).json({
        message:"Get req for product id",
    })
})
router.patch('/:id',(req,res)=>{
    res.status(201).json({
        message:"Patch req for Product id",
    })
})
router.delete('/:id',(req,res)=>{
    res.status(201).json({
        message:"delete req for product id",
    })
})
module.exports=router;