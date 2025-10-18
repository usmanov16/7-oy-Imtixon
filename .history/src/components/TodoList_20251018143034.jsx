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



export default TodoList;