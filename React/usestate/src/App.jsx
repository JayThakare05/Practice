import { useState } from 'react';
import {v4 as uuidv4} from 'uuid'
import './app.css';
export default function App(){
  let [todos,setTodos]=useState([]);
  let[newTodo,setNewTodo]= useState('');
  let handleClick=(event)=>{
    setNewTodo(event.target.value);
  }
  let addTask=()=>{
    setTodos((preTodo)=>{
       return [...preTodo,{task:newTodo,id:uuidv4(),isDone:false}]
    })
    setNewTodo('');
  }

let deleteTodo=(id)=>{
  setTodos(todos.filter((todo)=>{
    return (todo.id!=id);
  }))
}

let UpperCase = () => {
  setTodos((prevTodos) =>
    prevTodos.map((todo) => {
      return {
        ...todo,
        task: todo.task.toUpperCase()
      };
    })
  );
};

let MarkAllDone=()=>{
  setTodos((prevTodos) =>
    prevTodos.map((todo) => {
      return {
        ...todo,
        isDone: todo.isDone=true
      };
    })
  );
}

let MarkDone=(id)=>{
  setTodos((prevTodos) =>
    prevTodos.map((todo) => {
      if(todo.id==id){
      return {
        ...todo,
        isDone: todo.isDone=true
      };
    }else{
      return{
        ...todo,
      }
    }}
  )
  );
}


  return(
  <>
  <input type="text" value={newTodo}  onChange={handleClick}  />
  <button onClick={addTask}>Add Task</button>
  <br /><br /><br /><hr />
  <h2>Todo List</h2>
  <ul>
    {todos.map((todo)=>{
      return <li key={todo.id} style={ {textDecoration:todo.isDone==true?'line-through': 'none'}}>
        <span>{todo.task}</span>
        <button onClick={()=>{
          deleteTodo(todo.id);
        }}>Delete</button>
        <button onClick={()=>{
          MarkDone(todo.id);
        }}>Done</button>
        </li>
})}
  </ul>
  <button onClick={UpperCase}>UpperCase All</button>
  <button onClick={MarkAllDone}>Mark All as Done</button>
  </>
  )
}