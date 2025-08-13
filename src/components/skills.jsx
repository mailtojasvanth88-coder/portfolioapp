import React from "react";
import skillsData from "../data/skills.json";


const Skills = () => {
  return (
    <section className="skills-section" id="skills">
      <h2 className="skills-title">My Skills</h2>
      <div className="skills-grid">
        {skillsData.skills.map((skill, index) => {
          const iconPath = new URL(`../assets/skills/${skill.icon}`, import.meta.url).href;
          return (
            <div key={index} className="skill-card">
              <div
                className="skill-icon"
                style={{ background: `linear-gradient(135deg, ${skill.color}, #ffffff)` }}
              >
                <img src={iconPath} alt={skill.name} />
              </div>
              <p className="skill-name">{skill.name}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
