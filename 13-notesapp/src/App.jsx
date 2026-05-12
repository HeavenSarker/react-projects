import React, {useState} from 'react'

const App =()=>{

const [title,setTitle] = useState('')
const [details,setDetails] = useState('')
const [task,setTask] = useState([])
const submitHandler = (e)=>{
 
  e.preventDefault()
   

  const copyTask =[...task]

  copyTask.push({title,details})



 setTask(copyTask)

console.log(task);

console.log(copyTask);
setTitle('')
setDetails('')
}



return(

  <div className='h-screen lg:flex bg-black text-white '>



<form onSubmit={(e)=>{
  submitHandler(e)
}} className='flex lg:w-1/2 items-start    p-10 '>

 <div className='flex gap-4 w-1/2 items-start flex-col'>
 <h1 className='text-3xl font-bold'>Add Notes</h1>

 {/*first input for heading*/}

   <input
    type='text' placeholder='enter notes Heading'
  className='px-5 w-full outline-none py-2 border-2 rounded ' value={title}
  
  onChange={(e)=>{

setTitle(e.target.value);
  
}}
  
  />


{/*DETAILED INPUT*/}

 <textarea type="text" className='px-5 outline-none h-32 py-2 w-full border-2 rounded' placeholder='Write Details'
 
 value={details}
 onChange={(e)=>{

setDetails(e.target.value)
 }}
 >
 </textarea>
<button className='bg-white w-full text-black px-5 py-2 rounded outline-none active:bg-amber-600'>Add Notes</button>
 </div>
 


</form>
<div className="  p-10 lg:w-1/2 lg:border-l-2 ">

<h1 className='text-3xl font-bold'>Your Notes</h1>

<div className="flex h-full flex-wrap gap-5 mt-5 overflow-auto">

{task.map(function(elem,idx){

  return  (
    <div key={idx} className="h-52 bg-cover  content-center text-center w-40 p-4 rounded-2xl text-black bg-[url('https://static.vecteezy.com/system/resources/thumbnails/027/205/608/small_2x/cute-sticky-paper-note-pastel-doodle-creative-office-supplies-illustration-png.png')]">
 
 <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
 <p>{elem.details}</p> 
  </div>
  )

  


})}
  





</div>


</div>
  </div>
)

}
export default App