import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../Todos/todoSlice";
import { TiPlus } from "react-icons/ti";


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
    // <h1>Todo List</h1>
    // <div className="flex ">
      <form onSubmit={handleSubmit} className="todo-form flex items-center justify-center gap-5">
        <input className="input"
          type="text"
          placeholder="TodoList kiriting"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button  onClick={addTodo} type="submit" className='btn btn-info text-lg
         text-white'>
              <TiPlus/>
            </button>
      </form>
    // </div>
  );
}
