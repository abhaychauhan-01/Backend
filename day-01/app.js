const express=require('express');
const app=express();
const products=require('./api/routes/product');
const orders=require('./api/routes/order');
const morgan=require('morgan');
app.use('/product',products);
app.use('/order',orders);
app.use(morgan('dev'));

app.use('/home',(req,res,next)=>{
    res.send('Backend-Series');
});
app.use((req,res,next)=>{
    const err=new Error('Not FOUND');
    err.status=404;
    next(err);
})
app.use((error,req,res,next)=>{
    res.status(error.status||500).json({
        message:error.message,
    })
})


module.exports=app;