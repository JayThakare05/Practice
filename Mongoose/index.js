const mongoose = require('mongoose');

main()
.then((res)=>{
    console.log("res");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');

}

const newSchema = mongoose.Schema(
    {
        name:String,
        email:String,
        age:Number,

    }
)

const User = mongoose.model("User",newSchema);

// const User1 = new User({name:"Jay",email:"jay12@gmail.com",age:20});
// const User3 = new User({name:"eve",email:"eve12@gmail.com"});

// User3.save().then((res)=>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// })

// User.insertMany([
//     {name:"May",email:"May@gmail.com",age:15},
//     {name:"Sneha",email:"Sneha@gmail.com",age:99},
// ]).then((res)=>{
//     console.log("Saved");
// })
// .catch((err)=>{
//     console.log(err);
// })

// User.find({age:{$lt:15}}).then((res)=>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// })

// User.updateMany({name:"Jay"},{$set:{age:21}}).then((res)=>{
//     console.log(res);
// })

// User.findByIdAndUpdate("692fcade38edf4bc181e46bc",{age:21},{new:true}).then((res)=>{
//     console.log(res);
// })

User.deleteMany({name:"eve"}).then((res)=>{
    console.log(res);
})
