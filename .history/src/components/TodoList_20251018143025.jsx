import React from 'react'

function TodoList() {
    const todos = useSelector((state) =>state.todos.list)
    const dispatch = useDispatch()
  return (
    <div></div>
  )
}
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeTodo } from "../features/todos/todoSlice";

export default function TodoList() {
  const todos = useSelector((state) => state.todos.list);
  const dispatch = useDispatch();

  if (todos.length === 0) {
    return <p>Список задач пуст.</p>;
  }

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          <span>{todo.text}</span>
          <button onClick={() => dispatch(removeTodo(todo.id))}>❌</button>
        </li>
      ))}
    </ul>
  );
}

export default TodoList;