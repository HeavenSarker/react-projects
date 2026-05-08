import React from 'react'
import Card from './components/Card'
import Navbar from './components/Navbar'
const App = () => {
  
  
  return (


    <div>
      <Navbar />
      <Navbar/>

      <div className='card'>
        <h1>Sarthak Goel</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut illo ab molestias modi asperiores, voluptas placeat aliquid vel fuga alias. Neque accusantium nihil blanditiis quas nobis, dicta debitis iusto ipsa.</p>
      </div>

      <Card />
      <Card/>
    </div>
  )
}

export default App