import React from 'react';
import './App.css';

const SKILLS = [
  "HTML5 & CSS3",
  "JavaScript (ES6+)",
  "React.js",
  "Git & GitHub",
  "Responsive Design",
  "UI/UX Basics"
];

const PROJECTS = [
  {
    id: 1,
    title: "ATTENDIFY",
    description: "A QR-based system designed to replace manual attendance tracking.",
    tech: ["MySQL", "C#", "LocalStorage"],
    githubUrl: "https://github.com/yourusername/task-tracker",
    liveUrl: "https://your-task-tracker.vercel.app"
  },
  {
    id: 2,
    title: "Weather Dashboard",
    description: "A clean weather interface displaying 5-day forecasts and temperature metrics.",
    tech: ["JavaScript", "HTML/CSS", "REST API"],
    githubUrl: "https://github.com/yourusername/weather-app",
    liveUrl: "https://your-weather-app.vercel.app"
  },
  {
    id: 3,
    title: "Student Grade Calculator",
    description: "An interactive tool for computing weighted semester averages quickly.",
    tech: ["React", "JavaScript"],
    githubUrl: "https://github.com/yourusername/grade-calc",
    liveUrl: "https://your-grade-calc.vercel.app"
  }
];

function App() {
  return (
    <div className="layout">
      {/* LEFT SIDEBAR */}
      <aside className="sidebar">
        <h1>Daisog, Adrien Ferrer</h1>
        <p className="role">Aspiring Frontend Developer & IT Student</p>
        <p className="bio">
          Information Technology student building clean, responsive web
          applications with modern frontend tools.
        </p>

        <nav className="nav">
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Resume</a>
        </nav>

        <div className="contact">
          <a href="https://github.com/adrien.daisog" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/adrien.daisog" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="mailto:adrien.daisog@hcdc.edu.ph">Email</a>
        </div>
      </aside>

      {/* RIGHT CONTENT */}
      <main className="content">
        <section id="skills">
          <h2>Skills</h2>
          <p className="skills-text">{SKILLS.join(" / ")}</p>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          {PROJECTS.map((project) => (
            <article key={project.id} className="project-row">
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <span className="meta">{project.tech.join(", ")}</span>
              </div>
              <div className="project-links">
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">Code</a>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Demo</a>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;