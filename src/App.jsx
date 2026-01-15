import React, { useState } from 'react'

const App = () => {
  const [title,setTitle] = useState('');
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

function submitHandler(e){
  e.preventDefault();

  const copyTask=[...task];
  copyTask.push({title,details});
  setTask(copyTask);

  setTitle('');
  setDetails('');
}
function deleteNote(idx){
  const copyTask = [...task];
  copyTask.splice(idx,1);
  setTask(copyTask);
}
  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form onSubmit={(e)=>{
        submitHandler(e);
      }} className='flex flex-col lg:w-1/2 items-start p-10 gap-5'>
          <h1 className='text-3xl font-bold'>Add Notes</h1>
          <input onChange={(e)=>{
            setTitle(e.target.value);
          }} value={title} className='w-full px-2 py-2 h-10 font-medium flex items-center rounded border-2 outline-none ' type="text" placeholder='Enter Notes Heading' />
          <textarea onChange={(e)=>{
            setDetails(e.target.value);
          }} value={details} className='w-full px-2 py-2 h-30 font-medium flex items-start rounded border-2 outline-none ' type="text" placeholder='Write details' />
          <button className=' active:scale-95 self-center font-medium w-full px-2 py-2 bg-white text-black  rounded'>Add Note</button>
      </form>
      <div className='p-10 lg:border-l-2 h-screen lg:w-1/2'>
      <h1 className='text-3xl font-bold'>Recent Notes</h1>
      <div className='flex flex-wrap gap-5 mt-5 h-[80vh] overflow-auto'>
        {task.map(function(elem,idx){
          return(<div key={idx} className="flex justify-between flex-col items  bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] bg-cover text-black py-8 pb-4 px-4 rounded-xl h-52 w-52">
            <div>
              <h3 className='text-2xl mt-1 font-bold'>{elem.title}</h3>
              <p className='text-medium text-gray-700'>{elem.details}</p>
            </div>
            <div>
              <button onClick={()=>{
                deleteNote(idx);
              }} className='w-full active:scale-95 font-bold rounded bg-red-500 p-2'>Delete</button>
            </div>
          </div>)
        })}
        
      </div>
      </div>
    </div>
  )
}

export default App
