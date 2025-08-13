import React from "react";



const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        
        <div className="footer-left">
          <h2 className="footer-logo">Jasvanth</h2>
          <p>Passionate Web Developer | React Enthusiast</p>
        </div>

        
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
        </div>

        
        <div className="footer-socials">
          <a href="https://github.com/username" target="_blank" rel="noreferrer">
           
          </a>
          <a href="https://linkedin.com/in/username" target="_blank" rel="noreferrer">
            
          </a>
          <a href="https://instagram.com/username" target="_blank" rel="noreferrer">
            
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Jasvanth. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
