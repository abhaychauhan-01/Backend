const express=require('express');
const app=express();
const userRoute=require('./routes/userRoute');
app.use(express.json());
app.use('/user',userRoute);
app.use('/',(req,res,next)=>{
  res.status(201).json({
    message:"hello there!"
  })
});
module.exports=app;