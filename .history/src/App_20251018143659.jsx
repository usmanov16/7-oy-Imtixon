import React from 'react'

function App() {
  return (
    <div>
      <h1>Todo List</h1>
    </div>
  )
}

export default App;
 <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          <span>{todo.text}</span>
          <button onClick={() => dispatch(removeTodo(todo.id))}>delete</button>
        </li>
      ))}
    </ul>
  