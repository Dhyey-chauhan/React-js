import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

const App = () => {

  const [num, setNum] = useState(0)
  const [num2, setNum2] = useState(100)
 
  useEffect(function(){
    console.log("useeffect is running");
  },[num2]);
  
  return (
    <div>
      <h1>value of num is {num}</h1>
      <h1>value of num2 is {num2}</h1>
      <button onClick={() => {
        setNum(num + 1);
      }}
      onDoubleClick={() => {
        setNum2(num2 + 10);
      }}>click</button>
    </div>
  )
}

export default App
