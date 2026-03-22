import { useState } from "react";
import Form from "./Forms";
import './comments.css'
export default function Comments(){
    let [comments,setComments]=useState([{
        username:"jay",
        remark:'Great Job',
        rating:4,
    }])
    let addComments=(obj)=>{
      setComments((currComments)=>[...currComments,obj])
  }
    return(
    <>
            {comments.map((com, idx) => (
        <div className="comment" key={idx}>
          <p>{com.remark}(Rating:{com.rating})</p>
          <p> -{com.username}</p>
        </div>))
}
        <Form addComments={addComments}/>
    </>);
}