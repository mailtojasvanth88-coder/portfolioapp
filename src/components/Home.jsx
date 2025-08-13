import React from "react";
import homeData from "../data/home.json";
import manimage from "../assets/man2.jpeg";
import { Typewriter } from "react-simple-typewriter";

const Home = () => {
  return (
    <section className="home-section" id="home">
      <div className="home-container">
        
        {/* Left: Text Content */}
        <div className="home-text">
          <h1 className="home-name">{homeData.headline}</h1>
          <p className="home-intro">{homeData.paragraph}</p>
          <h2 className="home-role">
            <Typewriter
              words={homeData.roles}
              loop={true}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </h2>

          <div className="home-buttons">
            <a href={homeData.social_links.whatsapp} target="_blank" rel="noreferrer">
               <i className="fab fa-whatsapp"></i>
            </a>
            <a href={homeData.social_links.linkedin} target="_blank" rel="noreferrer">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href={`mailto:${homeData.social_links.email}`} target="_blank" rel="noreferrer">
               <i className="fas fa-envelope"></i>
            </a>
          </div>

          <a className="resume-btn" href={homeData.resume_link} target="_blank" rel="noreferrer">
            Download Resume
          </a>
        </div>

        {/* Right: Image */}
        <div className="home-image">
          <img src={manimage} alt="Profile" />
        </div>
      </div>
    </section>
  );
};

export default Home;
