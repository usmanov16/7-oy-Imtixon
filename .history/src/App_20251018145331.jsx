import React from 'react'
import TodoList from './components/TodoList';
import { TiPlus } from "react-icons/ti";



function App() {
  return (
    <div className='flex items-center justify-center flex-col mt-10 gap-5'>
      <h1>Todo List</h1>
      
      <div className="container flex items-center justify-center gap-3">
        <input type="text" placeholder="Type here" className="input items-center justify-center flex" autoComplete='off'/>
        <button onClick={add} className='btn btn-info '>
          <TiPlus/>
        </button>
      </div>
      <TodoList/>
    </div>
  )
}

export default App;

  