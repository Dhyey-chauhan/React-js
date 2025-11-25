import React from 'react'
import { useState } from 'react'

const App = () => {

  const [title, settitle] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()
    console.log("form submitted by", title);

    settitle("");
  }
  return (
    <div>
      <form onSubmit={(e) => {
        submitHandler(e);

      }}>
        <input 
        type="text" 
        placeholder='enter ur name' 
        value={title}
        onChange={(elem) => {
          settitle(elem.target.value);
          
        }}
        />
        <button >Submit </button>
      </form>
    </div>
  )
}

export default App
