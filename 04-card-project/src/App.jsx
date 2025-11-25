
import Card from './components/Card';


const App = () => {

  // const arr = [{user:"Dhyey",age:20} , {user:"Mahi",age:19} , {user:"Piya",age:22}];
  const jobOpenings = [ 
    {
      brandLogo: "https://logo.clearbit.com/google.com",
      companyName: "Google",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$42/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/meta.com",
      companyName: "Meta",
      datePosted: "2 weeks ago",
      post: "React Native Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$72/hr",
      location: "Menlo Park, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/amazon.com",
      companyName: "Amazon",
      datePosted: "10 days ago",
      post: "Backend Developer (Node.js)",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$48/hr",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/apple.com",
      companyName: "Apple",
      datePosted: "1 week ago",
      post: "iOS Developer",
      tag1: "Part Time",
      tag2: "Senior Level",
      pay: "$80/hr",
      location: "Cupertino, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/netflix.com",
      companyName: "Netflix",
      datePosted: "7 days ago",
      post: "Full Stack Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$92/hr",
      location: "Los Gatos, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/microsoft.com",
      companyName: "Microsoft",
      datePosted: "4 days ago",
      post: "Cloud Engineer (Azure)",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$55/hr",
      location: "Noida, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/tesla.com",
      companyName: "Tesla",
      datePosted: "1 week ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$51/hr",
      location: "Pune, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/openai.com",
      companyName: "OpenAI",
      datePosted: "6 days ago",
      post: "Machine Learning Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$110/hr",
      location: "San Francisco, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/nvidia.com",
      companyName: "NVIDIA",
      datePosted: "3 weeks ago",
      post: "AI Research Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$105/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/adobe.com",
      companyName: "Adobe",
      datePosted: "12 days ago",
      post: "UX Engineer",
      tag1: "Part Time",
      tag2: "Mid Level",
      pay: "$45/hr",
      location: "Gurgaon, India"
    }
  ];
  

  return (
   <div className='parent'>
    {jobOpenings.map(function(elem,idx){
      
      return <div key={idx}>
        <Card  company={elem.companyName} datePosted={elem.datePosted} post={elem.post} pay={elem.pay} location={elem.location} tag1={elem.tag1} tag2={elem.tag2} 
      img={elem.brandLogo}/>
         </div>
    })}
   </div>
  )
}

export default App

// {/* {arr.map(function(elem) {
//           return <>
//           <User name={elem.user} age={elem.age}/>
          
//           </>
//         })} */}
