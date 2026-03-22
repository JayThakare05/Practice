const express = require('express');

const app = express();

app.set('view engine','ejs');
app.use(express.static("public"))
app.get("/",(req,res)=>{
    res.render("home.ejs");
});

app.get("/rolldice",(req,res)=>{
    let dice = Math.floor(Math.random()*6)+1;
    res.render("roll.ejs",{num:dice});
});

app.get("/id/:username",(req,res)=>{
    const {username} = req.params;
    const instadata = require("./data.json")
    
    const data = instadata[username];
    console.log(data);
    res.render("insta",{data});
});


app.listen(3000,()=>{
    console.log('3000');
});