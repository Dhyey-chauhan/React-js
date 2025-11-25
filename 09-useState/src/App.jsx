import React from 'react'
import { useState } from 'react'

const App = () => {

  const [Num, setnum] = useState(0)
 
  function increaseNum() {
    setnum(Num+1)
  }

  function decreaseNum() {
    setnum(Num-1)
  }

  

  return (
    <div>
      <h1 className='h1'>{Num}</h1>
      <button className='btn' onClick={increaseNum}>increase</button>
      <button className='btn' onClick={decreaseNum}>decrease</button>
      
    </div>
  )
}

export default App
