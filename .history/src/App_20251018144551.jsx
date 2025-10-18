import React from 'react'
import TodoList from './components/TodoList';

function App() {
  return (
    <div className='flex items-center justify-center flex-col mt-10 gap-5'>
      <h1>Todo List</h1>
      <TodoList/>
      <input type="text" placeholder="Type here" className="input items-center justify-center flex" autoComplete='off'/>
    </div>
  )
}

export default App;

  