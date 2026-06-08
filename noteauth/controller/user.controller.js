const mongoose=require("mongoose");
const User = require("../models/User");
const register=async (req,res)=>{
try{
  const {name,email}=req.body;
  const userExisted=await User.findOne({email});
  if(userExisted){
    return res.status(400).json({
        status:"failure",
        message:"USER ALREADY EXISTS"
    })
  }
   const user=await User.create(req.body);
   return res.status(201).json({
    status:"success",
    message:"USER REGISTERED!"
   })
}
catch(err){
 return res.status(500).json({Message:err.message});
}
}