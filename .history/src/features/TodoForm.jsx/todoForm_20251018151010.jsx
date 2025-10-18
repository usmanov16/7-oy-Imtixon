import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todos/todoSlice";

export default function TodoForm() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    dispatch(addTodo(text));
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
       <h1>Todo List</h1>
      
      <div className="container flex items-center justify-center gap-3">
        <input type="text" placeholder="Type here" className="input items-center justify-center flex" autoComplete='off'/>
        <button onClick={addTodo} className='btn btn-info text-xl text-white'>
          <TiPlus/>
        </button>
    </form>
  );
}
