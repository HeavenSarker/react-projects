import React from 'react'
import Rightcard from './Rightcard'

const Rightcontent = (props) => {
 
 console.log(props.users);

    return (
    <div id='right' className="h-full  p-6 w-2/3 flex flex-nowrap gap-10 overflow-auto rounded-4xl">
     
{props.users.map((users,index)=>{

    
return <Rightcard key={index} id={index} users={users}/>



})}

    </div>
  )
}

export default Rightcontent