import React from 'react'
import axios from 'axios'
import { useState } from 'react'

const App = () => {
  
 const [data, setData] = useState([]);
  
  // data fetch using fetch
  //   const response =  await fetch("https://jsonplaceholder.typicode.com/users");
  //   const data =  await (response.json());
  // console.log(data);

    const getData = async () => {
     const response = await axios.get("https://picsum.photos/v2/list");

     setData(response.data);
   }
    


  return (
    <div>
     <button onClick={getData} className='btn'>Get Data</button>

     <div>
      {data.map(function(elem,idx) {

        return <h5>{elem.author}</h5>;
      })}
     </div>
    </div>
  )
}

export default App
