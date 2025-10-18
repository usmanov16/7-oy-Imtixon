import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { removeTodo } from '../features/todos/todoSlice';

function TodoList() {
    const todos = useSelector((state) =>state.todos.list)
    const dispatch = useDispatch()

    if (todos.length === 0) {
        return <p>Список задач пуст.</p>;
      }
    
  return (
    <div>
 

    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          <span>{todo.text}</span>
          <button onClick={() => dispatch(removeTodo(todo.id))}>delete</button>
        </li>
      ))}
    </ul>
  


    </div>
  )
}




export default TodoList;