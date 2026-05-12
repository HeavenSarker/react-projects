import React from 'react'
 const App =()=>{
const submitHandler = (e) => {
e.preventDefault()
  console.log('form Submitted')
}

return(

  <div>
<form onSubmit={(e)=>{submitHandler(e)}}>
<input type="text" placeholder='Enteryourname'/>

<button>Submit</button>

</form>
  </div>
)

 }

 export default App