import React from 'react'

const App = () => {

//  localStorage.clear();
// localStorage.setItem(key, value);
// const user = {
//   username: "dhyey",
//   age: 21,
//   city : "surat"
// }

// localStorage.setItem('user',JSON.stringify(user));

  const user = JSON.parse(localStorage.getItem('user'))
  console.log(user.username);
  


  

  return (
    <div>
      App
    </div>
  )
}

export default App
