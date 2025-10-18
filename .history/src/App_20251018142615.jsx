import React from 'react'
import { useDispatch, useState } from 'react-redux'
import TodoReducer  from "./features/todos/todoSlice"

import { addTodo, removeTodo } from './features/todos/todoSlice'

const inputSubmit = (e)=> {
  e.preventDefault()

  const [info, setInfo] = useState(null)
  
}


function App() {
  const dispatch = useDispatch()
  return (
    <div>
      <input type="text" placeholder="Type here" className="input" />
    </div>
  )
}

export default App