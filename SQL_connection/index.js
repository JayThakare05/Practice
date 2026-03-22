const { faker } = require('@faker-js/faker');
const mysql = require("mysql2");

const connection = mysql.createConnection({
    host:'localhost',
    user:'root',
    database:'delta_app',
    password:'123456'
});

let getRandomUser = ()=> {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
];
}

let q = "insert into user(id,username,email,password) values ?;";
let data = [];
for( let i=0;i<100;i++){
    data.push(getRandomUser());
}

try{
connection.query(
  q,[data],
  (err,res)=>{
        if(err) throw err;
        console.log(res);
    }    
)}catch(err){
    console.log(err);
}
connection.end();


console.log(getRandomUser());