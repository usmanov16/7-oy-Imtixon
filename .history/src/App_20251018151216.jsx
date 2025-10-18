import React from 'react'
import TodoList from './components/TodoList';
import { TiPlus } from "react-icons/ti";
import { addTodo } from './features/todos/todoSlice.js';
import TodoForm from './features/TodoForm/todoForm.jsx';

function App() {
  return (
    
      <div className='flex items-center justify-center flex-col mt-10 gap-5'>
        {/* <h1>Todo List</h1>
      
        <div className="container flex items-center justify-center gap-3">
          <input type="text" placeholder="Type here" className="input items-center justify-center flex" autoComplete='off'/>
          <button onClick={addTodo} className='btn btn-info text-xl text-white'>
            <TiPlus/>
          </button>
        </div> */}
        <TodoForm/>
      
      <TodoList/>    
    </div>
    
  )
}

export default App;

  