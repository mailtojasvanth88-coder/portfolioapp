import React from "react";
import experienceData from "../data/experience.json"; // import JSON data

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <h2 className="experience-title">Experience</h2>
      <div className="experience-container">
        {experienceData.map((exp, index) => (
          <div key={index} className="experience-card">
            <div className="experience-dot"></div>
            <div className="experience-info">
              <h3>{exp.title}</h3>
              <h4>{exp.company}</h4>
              <span className="experience-period">{exp.period}</span>
              <p>{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
