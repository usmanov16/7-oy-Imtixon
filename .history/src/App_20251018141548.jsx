import React from 'react'
import { useDispatch, useState } from 'react-redux'

const inputSubmit = (e)=> {
  e.preventDefault()

  const [info, setInfo] = useState(null)
  setInfo = inputS
}


function App() {
  const dispatch = useDispatch()
  return (
    <div>
      <input onSubmit={} type="text" placeholder="Type here" className="input" />
    </div>
  )
}

export default App