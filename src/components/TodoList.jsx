import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeTodo } from "../features/Todos/todoSlice";
import { FaPen } from "react-icons/fa";
import { MdDelete } from "react-icons/md";


function TodoList() {
  const todos = useSelector((state) => state.todos.list);
  const dispatch = useDispatch();

  if (todos.length === 0) {
    return <span>Hozircha Todo List yo'q</span>;
  }

  return (
    <div className="flex  items-center shadow-2xl p-5 gap-8 ">
      <ul className="flex flex-col gap-7 ">
        {todos.map((todo) => {
          return (
            <li className="flex gap-3 max-w-[700px]" key={todo.id}>
              <span className="gap-5">{todo.text}</span>
              <button className="btn btn-accent"><FaPen/></button>
              <button
                className="btn btn-error"
                onClick={() => dispatch(removeTodo(todo.id))}
              >
                <MdDelete className="text-lg"/>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default TodoList;
