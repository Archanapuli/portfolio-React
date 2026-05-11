import React from 'react';
import './Portfolio.css';

function Portfolio() {
  const projects = [
    {
      title: 'SmartCart E-Commerce Website',
      tech: 'Flask ,HTML , CSS',
      description: 'An e-commerce cart application with add to cart, remove, items, and total price calculation features.'
    },
    {
      title: 'Product Cards UI',
      tech: 'React, JavaScript',
      description: 'Responsive product card design with Indian prices and modern UI.'
    },
    {
      title: 'Student Management System',
      tech: 'HTML, CSS, JavaScript',
      description: 'A simple student record management project with CRUD operations.'
    }
  ];

  const skills = [
    'Python',
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'MySQL',
    'Git & GitHub',
  ];

  return (
    <div className="portfolio-container">
      <nav className="navbar">
        <h1 className="logo">Portfolio</h1>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section id="home" className="hero-section">
        <h2>
          Hi, I'm <span>Archana</span>
        </h2>

        <p>
          A Computer Science student passionate about frontend development,
          React applicationsu, and creating responsive modern web interfaces.
        </p>

        <div className="hero-buttons">
          <button>View Projects</button>
          <button className="outline-btn">Download Resume</button>
        </div>
      </section>

      <section id="about" className="section">
        <h2 className="section-title">About Me</h2>

        <div className="about-box">
          Results-driven Computer Science graduate with hands-on experience in software development, web applications,
          databases, and API integration. Built and deployed real-time projects with strong understanding of end-to-end
          application development, problem-solving, and responsive design. Eager to contribute to innovative teams in entrylevel
          IT roles while continuously learning and growing in a structured professional environment.
        </div>
      </section>

      <section id="skills" className="section dark-section">
        <h2 className="section-title">Skills</h2>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-card">
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <h2 className="section-title">Projects</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-content">
                <h3>{project.title}</h3>
                <p className="tech">{project.tech}</p>
                <p>{project.description}</p>

                <button>View Project</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section dark-section">
        <h2 className="section-title">Contact Me</h2>

        <div className="contact-box">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea rows="5" placeholder="Your Message"></textarea>
          <button>Send Message</button>
        </div>
      </section>

      <footer className="footer">
        © 2026 Archana Puli. All Rights Reserved.
      </footer>
    </div>
  );
}


export default Portfolio;