import React from 'react'

const Rightcardcontent=({tag, id})=>{

return(

<div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between">

<h2 className='bg-white rounded-full h-12 w-12 justify-center items-center text-xl font-semibold flex'>{id+1}</h2>

<div>
<p className='text-xl leading-relaxed text-white mb-14'>
   Lorem ipsum, dolor sit amet consectetur adipisicing elit. Neque consequuntur fugit doloribus, at quod recusandae nam nihil culpa harum 
</p>
<div className="flex justify-between ">
    <button className='bg-blue-600 text-white font-medium px-8 py-2 rounded-full  '>
       {tag} 
    </button>
    <button className='bg-blue-600 text-white font-medium px-3 py-2 rounded-full text-medium'>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-corner-down-right-icon lucide-corner-down-right"><path d="m15 10 5 5-5 5"/><path d="M4 4v7a4 4 0 0 0 4 4h12"/></svg>
    </button>
</div>
</div>
</div>

)
}

export default Rightcardcontent