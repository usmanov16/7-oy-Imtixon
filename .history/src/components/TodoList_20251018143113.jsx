import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { removeTodo } from '../features/todos/todoSlice';

function TodoList() {
    const todos = useSelector((state) =>state.todos.list)
    const dispatch = useDispatch()
  return (
    <div>
        
    </div>
  )
}




export default TodoList;