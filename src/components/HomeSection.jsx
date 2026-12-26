import React from 'react';
import faceImage from '../images/face.jpg'; // Import your face image
import resumepdf from '../images/ResumeParamDesai.pdf'; // Import your resume pdf
import { FaGithub, FaLinkedin, FaAt, FaScroll } from 'react-icons/fa'; // Import icons
import { orbitSkills } from '../data/skills';

function HomeSection() {
  return (
    <section className="container mt-5">
      <div className="row align-items-center">
        <div className="col-md-6 text-center">
          
          <div className="solar-system">
            <img src={faceImage} alt="Param Desai" className="profile-image" />
            {orbitSkills.map(({ name, Icon, color }, index) => (
              <Icon key={name} color={color} className={`orbit-logo orbit-${index + 2}`} aria-hidden="true" />
            ))}
          </div>
          
        </div>
        <div className="col-md-6">
        <h1><span className="typing-animation">Hi, I'm Param Desai.</span></h1>
          <p>I build data pipelines and machine learning systems on Azure. I'm a Software Engineering Intern at the Bank of Canada and a Computer Science student at Carleton University, graduating in April 2027.</p>
          <div className="button-and-icons">
            <div className="social-links">
              <a href="https://github.com/ParamDesai111" className="social-link" data-tooltip="Github" target="_blank" rel="noopener noreferrer"><FaGithub /><span>Github</span></a>
              <a href="https://www.linkedin.com/in/paramdesai111/" className="social-link" data-tooltip="LinkedIn" target="_blank" rel="noopener noreferrer"><FaLinkedin /><span>LinkedIn</span></a>
              <a href="mailto:param.desai101@gmail.com" className="social-link" data-tooltip="param.desai101@gmail.com"><FaAt /><span>Contact</span></a>
              <a href={resumepdf} className="social-link" data-tooltip="Resume" target="_blank" rel="noopener noreferrer"><FaScroll /><span>Resume</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeSection;
