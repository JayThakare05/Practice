const mongoose = require("mongoose");
const Chat = require("./models/chat.js");
main()
.then((res)=>{console.log("Connection Successful")})
.catch((err)=>{
    console.log(err)
})

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp')
}

let chats = [
  {
    from: "Jay",
    to: "Om",
    message: "Hey, what's up?",
    created_at: new Date()
  },
  {
    from: "Om",
    to: "Jay",
    message: "All good, you?",
    created_at: new Date()
  },
  {
    from: "Jay",
    to: "Riya",
    message: "Did you complete the notes?",
    created_at: new Date()
  },
  {
    from: "Riya",
    to: "Jay",
    message: "Yes, sending in 2 mins!",
    created_at: new Date()
  },
  {
    from: "Sam",
    to: "Om",
    message: "Match today?",
    created_at: new Date()
  },
  {
    from: "Om",
    to: "Sam",
    message: "Yes bro, ready!",
    created_at: new Date()
  },
  {
    from: "Aarav",
    to: "Jay",
    message: "Call me when free",
    created_at: new Date()
  },
  {
    from: "Jay",
    to: "Aarav",
    message: "Give me 10 mins",
    created_at: new Date()
  },
  {
    from: "Neha",
    to: "Om",
   	message: "Are you coming tomorrow?",
    created_at: new Date()
  },
  {
    from: "Om",
    to: "Neha",
    message: "Yeah, see you!",
    created_at: new Date()
  }
];



Chat.insertMany(chats,)