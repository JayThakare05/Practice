const express = require('express');
const mysql = require("mysql2");
const ejs = require('ejs');
const app = express();
const methodOverride = require('method-override');
app.use(express.urlencoded({ extended: true }));

app.set('view engine','ejs');
app.use(methodOverride('_method'));
const connection = mysql.createConnection({
    host:'localhost',
    user:'root',
    database:'delta_app',
    password:'123456'
});
// Show user counts users
app.get('/',(req,res)=>{
    connection.query(
        "select count(id) as total from user",
        (err,result)=>{
            if(err) throw err;
            let users =result[0].total;
            res.render("home",{users});
        }
    )
});
 
// show all users
app.get('/users',(req,res)=>{
    connection.query(
        "Select * from user",
        (err,result)=>{
            if(err) throw err;
            let users = result;
            res.render("users",{users});
        }
    )
});


// show user as per id 
app.get('/users/:id',(req,res)=>{
        let userid = req.params.id;
    connection.query(
        "Select id,username,email from user where id =?",[userid],
        (err,result)=>{
            if(err) throw err;
            user = result;
            res.render("user",user)
        }
    )
});

// add user interface
app.get('/user/add',(req,res)=>{
    res.render("adduser.ejs");
    }
    );

// add user
app.post('/user/add', (req, res) => {
    const { id, username, email, password } = req.body;

    connection.query(
        "INSERT INTO user (id, username, email, password) VALUES (?, ?, ?, ?)",
        [id, username, email, password],
        (err, result) => {
            if (err) throw err;
            res.redirect("/users");
        }
    );
});


app.get('/users/:id/update',(req,res)=>{
        let userid = req.params.id;
        connection.query(
            "select id,username,email,password from user where id = ?",userid,
            (err,result)=>{
                user = result[0];
                if(err) throw err;
                res.render("update",user);
            }
        )
    })

app.patch('/users/:id/update', (req, res) => {
  const userid = req.params.id;
  const { username, email, password } = req.body;

  // First, get the existing user and check password
  connection.query(
    "SELECT password FROM user WHERE id = ?",
    [userid],
    (err, result) => {
      if (err) throw err;

      if (result.length === 0) {
        return res.send("User not found");
      }

      const dbPassword = result[0].password;

      if (password !== dbPassword) {
        return res.send("Password Mismatched");
      }

      // Password correct → perform update
      connection.query(
        "UPDATE user SET username = ?, email = ? WHERE id = ?",
        [username, email, userid],
        (err, updateResult) => {
          if (err) throw err;
          res.redirect("/users");
        }
      );
    }
  );
});


// Delete
app.delete("/users/:id", (req, res) => {
  const userid = req.params.id;
  console.log("Delete route hit with id:", userid);

  connection.query(
    "DELETE FROM user WHERE id = ?",
    [userid],
    (err, result) => {
      if (err) throw err;
      console.log("Deleted rows:", result.affectedRows);
      res.redirect("/users");
    }
  );
});

app.listen('8080',()=>{
    console.log("done");
})
