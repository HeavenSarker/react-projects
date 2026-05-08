import React from 'react'

import Nav from './Nav'
import Content from './Content'


const Section1 = (props) =>{



return (

<div className='h-screen w-full'>


<Nav/>
<Content users={props.users}/>

</div>

)


}

export default Section1