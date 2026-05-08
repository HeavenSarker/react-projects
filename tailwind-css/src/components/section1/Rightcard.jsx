import React from 'react'

import Rightcardcontent from './Rightcardcontent'


 
const Rightcard = ({ users, id }) => {
  return (
    <div className='h-full overflow-hidden rounded-4xl relative w-80 shrink-0 '>
      <img className='h-full w-full object-cover' src={users.img} alt={users.tag || 'card image'} />
      <Rightcardcontent id={id} tag={users.tag} />
    </div>
  )
}

export default Rightcard 