import React,{useState, useEffect} from 'react'
import axios from 'axios'

const App =()=>{

  const [userData,setuserData]= useState([])

  const[index,setIndex] = useState(1)

  const getData = async()=>{
   
   const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`)

   setuserData(response.data)
   console.log(response.data)
  }

useEffect(function(){
 
  getData()

},[index])


  let printUserData = <h3 className='text-gray-400-xs absolute top-1/2 left-1/2 translate-x-1/2 translate-y-1/2 font-semibold'>Loading...</h3>
if (userData.length>0){
  printUserData= userData.map(function(elem,idx){

    return<a href={elem.url} target='_blank'>
 <div key={idx} className=''>
       <div className='h-40 overflow-hidden  w-44 bg-white rounded-xl'>
      <img className='h-full object-cover' src={elem.download_url} />
    </div>
    <h2 className='font-bold text-lg'>{elem.author}</h2>
    </div>

    </a>
    


     })

}

return(

  <div className='bg-black overflow-auto h-screen text-white '>


<div className="flex flex-wrap gap-2 p-2 h-[82%]">
  {printUserData}
</div>

<div className='flex gap-6 justify-center items-center text-sm p-4'>

<button className='bg-amber-500 text-black rounded px-4 py-2 font-semibold cursor-pointer active:scale-95' onClick={()=>{
  if(index>1)
setIndex(index-1)
  setuserData([])
}}>
prev
</button>

<button className='bg-amber-500 text-black rounded px-4 py-2 font-semibold cursor-pointer active:scale-95' onClick={()=>{
  
  setIndex(index+1)
setuserData([])
}}>
Next
</button>

</div>
  </div>
)

}

export default App