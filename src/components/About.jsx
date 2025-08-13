import React from "react";
import aboutData from "../data/about.json"; 
import myPhoto from "../assets/Ai.jpg"; 

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        
        
        <div className="about-image">
          <img src={myPhoto} alt={aboutData.personal_details.name} />
        </div>

        
        <div className="about-content">
          <h2>{aboutData.title}</h2>
          <p>{aboutData.description}</p>

         
          <h3>Personal Details</h3>
          <div className="about-details">
            <div><strong>Name:</strong> {aboutData.personal_details.name}</div>
            <div><strong>Age:</strong> {aboutData.personal_details.age}</div>
            <div><strong>Location:</strong> {aboutData.personal_details.location}</div>
            <div><strong>Languages:</strong> {aboutData.personal_details.languages.join(", ")}</div>
            <div><strong>Email:</strong> {aboutData.personal_details.email}</div>
            <div><strong>Phone:</strong> {aboutData.personal_details.phone}</div>
          </div>

          
          <h3>Education</h3>
          <div className="education">
            <div><strong>{aboutData.education.degree}</strong></div>
            <div>{aboutData.education.university}</div>
            <div>{aboutData.education.years}</div>
          </div>

          
          
        </div>
      </div>
    </section>
  );
};

export default About;
