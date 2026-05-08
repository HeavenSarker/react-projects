import React from 'react'

import Img1 from './img1.jpg'
import Img2 from './img2.jpg'
import Img3 from './img3.jpg'

import Section1 from './components/section1/Section1'
import Section2 from './components/section2/Section2'

const App = () => {

const users = [

   {
      img: Img1,
      intro:'',
      tag:'Satisfied'
   },

   {
      img: Img2,
      intro:'',
      tag:'Underserved'
   },

   {
      img: Img3,
      intro:'',
      tag:'Underbanked'
   }
]

return (

<div>

   <Section1 users={users} /> 
   <Section2 />

</div>

)

}

export default App