const express=require('express');
const app=express();
const products=require('./api/routes/product');
const orders=require('./api/routes/order');
const morgan=require('morgan');
const cors=require('cors');

app.use(express.json());
app.use(cors({
    origin:"http://localhost:3000"
}));
app.use('/product',products);
app.use('/order',orders);
app.use(morgan('dev'));
;//for body parsing i.e to get info from the req 
//parsing can be done without using express by installing body parser in project folder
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