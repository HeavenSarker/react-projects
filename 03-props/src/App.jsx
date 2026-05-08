import React from  'react'
import Card from './components/card'



const App = ()=>{

  return(

    <div className='parent'>

<Card user='Sarthak Bhau'  age={18}  />
<Card user='Bare Bhai' age={21} />
      
      </div>


    
  )
}
export default App