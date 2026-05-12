 import React, { useState } from 'react'
  const App =()=>{

const [title,setTitle]= useState('am') 

 const submitHandler = (e) => {
 e.preventDefault()
   console.log('form Submitted')
 }
 
 return(
 
   <div>
 <form onSubmit={(e)=>{submitHandler(e)}}>
 <input type="text" placeholder='Enteryourname'
 value={title}
 onChange ={(e)=>{
    setTitle(e.target.value);
 }}
 
 
 />
 
 <button>Submit</button>
 
 </form>
   </div>
 )
 
  }
 
  export default App