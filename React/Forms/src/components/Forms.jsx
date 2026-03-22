import { useState } from "react"

export default function  Form({addComments}){
    let [formData,setFormData]=useState({
        username:"",
        remark:"",
        rating:"",
    })

    let handleInputs = (event) =>{
        return setFormData({...formData,[event.target.name]:event.target.value});
    }

    let handleSubmit=(event) =>{
        addComments(formData);
        event.preventDefault(); 
    }
    return(
        <>
        <form onSubmit={handleSubmit}>
        <h1>Give a comment</h1>
        <label htmlFor="userName">Username :</label>
        <input type="text" placeholder="Username" id="userName" name="username" value={formData.username} onChange={handleInputs} />
        <br /><br />
        <label htmlFor="remark">Remark:</label>
        <textarea  id="rating" name="remark" placeholder="remark" value={formData.remark} onChange={handleInputs}></textarea>
        <br /><br />
        <label htmlFor="rating">Rating</label>
        <input type="number" id="rating" name="rating" value={formData.rating} min={1} max={5} onChange={handleInputs}/>

        <br /><br />
        <button >Submit</button>
        </form>
        </>
    )
}