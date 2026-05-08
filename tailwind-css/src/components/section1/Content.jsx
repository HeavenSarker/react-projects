import React from 'react'

import Leftcontent from './Leftcontent'


import Rightcontent from './Rightcontent'

const Content = (props) => {

return(

<div className='py-10 h-[90vh] px-16  flex gap-10 items-center'>

<Leftcontent />

<Rightcontent users={props.users} />

</div>

)

}

export default Content