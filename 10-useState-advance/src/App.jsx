import React, { useState } from 'react'

const App = () => {

  // const [num, setnum] = useState(0);
  const [num, setnum] = useState(10);

  function btnClicked() {
    setnum(prev=> (prev + 1));
    setnum(prev=> (prev + 1));
    setnum(prev=> (prev + 1));
}

  return (
    <div>
      <h1 className='h1'>{num}</h1>
      <button onClick={btnClicked}>click</button>
    </div>
  )
}

export default App
