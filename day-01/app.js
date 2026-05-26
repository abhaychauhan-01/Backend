const express=require('express');
const app=express();
const products=require('./api/routes/product');
const orders=require('./api/routes/order');
app.use('/product',products);
app.use('/order',orders);
app.use('/home',(req,res,next)=>{
    res.send('Backend-Series');
});

module.exports=app;