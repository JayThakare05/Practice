const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const {v4 : uuidv4} = require("uuid")
const method = require("method-override")
// Middleware to read form data
app.use(express.urlencoded({ extended: true }));
app.use(method('_method'));
// Set EJS as view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// Dummy posts
let posts = [
    {
        id:uuidv4(),
        username: "apnacollege",
        content: "I love coding!"
    },
    {
        id:uuidv4(),
        username: "shradhakhapra",
        content: "Hard work is important to achieve success"
    },
    {
        id:uuidv4(),
        username: "rahulkumar",
        content: "I got selected for my 1st internship!"
    }
];

// Route - Show all posts
app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
});

app.get("/posts/new", (req, res) => {
    res.render("new.ejs", { posts });
});

app.get("/posts/:id/edit", (req, res) => {
    let {id} = req.params;
    let post = posts.find((p)=> id===p.id);
    res.render("edit.ejs",{post})

});

app.patch("/posts/:id",(req,res)=>{
    let {id} = req.params;
    let newContent = req.body.content;
    let post = posts.find((p)=> id===p.id);
    post.content=newContent;
     res.redirect("/posts");
})
app.post("/posts",(req,res)=>{
    let {username,content}=req.body;
    let id = uuidv4();
    posts.push({username,content,id});
    res.redirect("/posts");
})

app.get("/posts/:id",(req,res)=>{
    let {id} = req.params;
    let post = posts.find((p)=> id===p.id);
    res.render("show.ejs", {post});
})

app.delete("/posts/:id",(req,res)=>{
    let {id} = req.params;
    posts = posts.filter((p)=> id !=p.id);
    res.redirect("/posts");
})

// Start server
app.listen(port, () => {
    console.log(`listening to port : ${port}`);
});
