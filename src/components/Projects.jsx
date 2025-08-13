import React from 'react';
import Card from './Card';
import projectsData from '../data/projects.json';
import webbimg from '../assets/webb.png';
import portimg from '../assets/portimg.png';
import calimg from '../assets/ca.png';
import todoimg from '../assets/todo.png';

const imageMap = {
  "../assets/webb.png": webbimg,
  "../assets/portimg.png": portimg,
  "../assets/ca.png": calimg,
  "../assets/todo.png": todoimg
};

const Projects = () => {
  return (
    <section className="projects-section" id="projects">
      <h2 className="projects-title">Projects</h2>
      <div className="projects-container">
        {projectsData.map((project, index) => (
          <Card key={index} title={project.title} image={imageMap[project.image]} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
// https://github.com/mailtojasvanth88-coder/Ecommerce-site