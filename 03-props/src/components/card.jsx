const Card = (props) => {
  
  
    return (
    
      
  <div className="card">
        <img src='images.jpg'></img>
<h1>{props.user},{props.age}</h1>
<p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Optio quam aperiam atque, vitae perferendis a. Quam, incidunt sint. Fugiat quas doloribus explicabo soluta ex quos laudantium natus officiis alias deleniti!</p>
      
      <button>View profile</button>
      
    </div>
  )
}

export default Card