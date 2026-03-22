const express = require('express');
const ExpressError = require('./ExpressError');
const app = express();


app.get('/admin',(req,res)=>{
    // console.log('admin');
    throw new ExpressError(403,'Error Denied');
})

app.listen('3000',()=>{
    console.log('Server Started');
    
})

