const express = require('express');
const app = express();

app.use((req,res,next)=>{
    req.responseTime= new Date(Date.now()).toString();
    console.log('hii');
    console.log(req.method,req.path,req.responseTime,req.hostname);
    next();
})

// app.use((req,res,next)=>{
//     console.log('1st')
//     next();
//     console.log('2nd')
// })

app.use((req,res,next)=>{
    const userpass = req.query.query;
    console.log(userpass);
    if(userpass!='123456'){
        res.send("Issue in Authentication");
    }
    next();

})

app.get('/',(req,res)=>{
    console.log('nice')
    res.send('Hello')
})

app.get('/app',(req,res)=>{
    console.log('nice')
    res.send('Hello app')
})

app.listen(3000,()=>{
    console.log('server');
})