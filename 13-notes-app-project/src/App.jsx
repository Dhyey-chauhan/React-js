import  { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');

  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault();
  
    let copyTask = [...task];

    copyTask.push({title,details});
 
    setTask(copyTask);

    
    setTitle('');
    setDetails('');

  }

  const deleteNote = (idx) => {
  const copyTask = [...task];
  copyTask.splice(idx,1);

  setTask(copyTask);
  }

  return (
    <div className='h-screen lg:flex bg-black text-white overflow-auto'>
     <form onSubmit={(e) => {
      submitHandler(e);
     }}
      className='flex items-start lg:w-1/2 gap-4 p-10  items-start flex-col'>
        
      <h1 className='text-3xl font-bold'>Add notes</h1>

     {/* first input for heading */}
      <input 
      type="text" 
      placeholder='enter notes heading'  
      className='px-5 py-3 w-full font-medium  outline-none border-2 rounded'
      value={title}
      onChange={(e) => {
        setTitle(e.target.value);
      }}
      />

     {/* detailed input */}
      <textarea
      type="text"
      placeholder='Enter details Here'
      className='px-5 py-3 h-32 font-medium  w-full outline-none border-2 rounded'
      value={details}
      onChange={(e) => {
         setDetails(e.target.value);  
      }}
        />


        <button className='bg-gray-500 font-medium  w-full outline-none px-5 py-2 rounded hover:bg-amber-800'>Add notes</button>
     
      </form>

      <div className='lg:w-1/2 p-10 lg:border-l-2 '>
      <h1 className='text-3xl font-bold'>Recent notes</h1>

      <div className='flex flex-wrap items-start justify-start gap-5 mt-5 overflow-auto h-full'>
      
      {task.map((elem, idx) => {
        
        return <div key={idx} className='h-52 w-40 relative bg-cover py-8 px-4 rounded-xl bg-[url("https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png")] text-black  '>
      
      <div>
        <h3 className='leading-tight font-bold text-xl'>{elem.title}</h3>
        <p className='mt-2 leading-tight font-semi-bold text-xs text-gray-900'>{elem.details}</p>
        </div>
        <button onClick={() => {
          deleteNote(idx)
        }} className='absolute bottom-2 bg-amber-800 text-xs rounded-xl p-1'>Delete note</button>
        </div>  
      })}
      </div>

        
      </div>
    </div>
  )
}

export default App
