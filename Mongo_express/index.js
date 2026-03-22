const express = require("express");
const app=express();
const mongoose = require("mongoose");
const Chat = require("./models/chat.js");
const path=require('path');
const methodOverride=require('method-override')
const ExpressError = require('./ExpressError.js')


app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");

main()
.then((res)=>{console.log("Connection Successful")})
.catch((err)=>{
    console.log(err)
})

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp')
}

app.get("/chats", async(req,res)=>{
    let chats = await Chat.find()
    // console.log(chats);
    res.render("chats.ejs",{chats});
})

app.get("/chats/new", (req,res)=>{
    throw new ExpressError(404,'page not found')
    res.render("addchat.ejs");
})

app.post("/chats",(req,res)=>{
    const {from,to,message} = req.body;
    let chat = new Chat({
        from:`${from}`,
        to:`${to}`,
        message:`${message}`,
        created_at: new Date(),
    })
    chat.save();
    res.redirect("/chats");
})

// edit
app.get("/chats/:id/edit",async (req,res)=>{
    const id = req.params.id;
    // console.log(id);
    let idChat =await Chat.findById(id);
    res.render("edit",{idChat});
})

app.patch("/chats/:id", async(req,res)=>{
    const id = req.params.id;
    const message = req.body.message;
    const update = await Chat.findByIdAndUpdate(id,{message:message});
    res.redirect("/chats")
})


app.use((err,req,res,next)=>{
    let {status= 500,message='Some Error Occured'}=err;
    res.status(status).send(message);
})

// delete
app.delete("/chats/:id",(req,res)=>{
    const id = req.params.id;
    console.log(id);
    Chat.findByIdAndDelete(id).then((res)=> console.log(res));
    res.redirect("/chats");
})

app.listen(3000,()=>{
    console.log("3000");
})