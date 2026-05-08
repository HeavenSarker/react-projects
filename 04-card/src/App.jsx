
import Card from './components/Card'

const App = ()=>{

const jobOpenings = [
  {
    brandLogo: "1.jpg",
    companyName: "Meta (Facebook)",
    datePosted: "5 days ago",
    post: "React Native Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    payment: 42,
    location: "Pune, India"
  },
  {
    brandLogo: "2.jpg",
    companyName: "Apple",
    datePosted: "10 weeks ago",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Mid Level",
    payment: 55,
    location: "Delhi, India"
  },
  {
    brandLogo: "3.jpg",
    companyName: "Amazon",
    datePosted: "2 weeks ago",
    post: "Cloud Support Associate",
    tag1: "Part Time",
    tag2: "Junior Level",
    payment: 38,
    location: "Hyderabad, India"
  },
  {
    brandLogo: "4.jpg",
    companyName: "Netflix",
    datePosted: "1 month ago",
    post: "Data Analyst",
    tag1: "Full Time",
    tag2: "Senior Level",
    payment: 60,
    location: "Chennai, India"
  },
  {
    brandLogo: "5.jpg",
    companyName: "Google",
    datePosted: "3 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    payment: 48,
    location: "Mumbai, India"
  },
  {
    brandLogo: "6.jpg",
    companyName: "Microsoft",
    datePosted: "7 weeks ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    payment: 65,
    location: "Bangalore, India"
  },
  {
    brandLogo: "7.jpg",
    companyName: "Tesla",
    datePosted: "4 days ago",
    post: "Software QA Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    payment: 50,
    location: "Mumbai, India"
  },
  {
    brandLogo: "8.jpg",
    companyName: "NVIDIA",
    datePosted: "6 weeks ago",
    post: "AI Research Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    payment: 70,
    location: "Kolkata, India"
  },
  {
    brandLogo: "9.jpg",
    companyName: "Adobe",
    datePosted: "2 days ago",
    post: "Graphic Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    payment: 32,
    location: "Jaipur, India"
  },
  {
    brandLogo: "10.jpg",
    companyName: "Intel",
    datePosted: "8 weeks ago",
    post: "Embedded Systems Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    payment: 68,
    location: "Noida, India"
  }
];

console.log (jobOpenings);

return(

<div className="Parent">
  {jobOpenings.map(function(elem){



    return <div>

<Card company={elem.companyName}  post={elem.post} tag1={elem.tag1} tag2={elem.tag2} payment= {elem.payment} brandLogo={elem.brandLogo} datePosted={elem.datePosted} 
    
    
    /> 


    </div>


  })}
</div>

)


}

export default App