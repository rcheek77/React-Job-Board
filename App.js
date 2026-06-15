import React from 'react';

 const JobBoard = () => {
  const companyName = "TechCorp";
  const jobCount = 6; 
	
const getJobMessage = () => {
//return jobCount===0 ? 'No jobs to schedule today' : `Jobs running today from Bot: ${jobCount}`;

if(jobCount === 0) {
  return "No jobs scheduled for today"
} else {
  if (jobCount >=1 && jobCount <= 5) {
    return (`Jobs running today from Bot: ${jobCount}`)
  } else {
    return (`Jobs running today and into next week from Bot: ${jobCount}`)
  }
}

}

 return (
  <div>
   <h1>{companyName}</h1>
    <p>{getJobMessage()}</p>
  </div>
 );
}

export default JobBoard;