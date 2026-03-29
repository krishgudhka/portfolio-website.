import React from 'react';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

const Projects = () => {
  const projects = [
    {
      title: "Travel Planner Web App",
      image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=800&h=400",
      context: "Streamlining travel itinerary planning through a comprehensive and responsive web interface.",
      architecture: "Developed a robust full-stack architecture utilizing React.js for the dynamic frontend and SQL for robust data management.",
      implementation: "Engineered responsive user interfaces to facilitate seamless travel planning. Integrated modular components to ensure clean code architecture and maintainability.",
      impact: "Delivered a highly engaging user experience by optimizing database queries and front-end state management."
    },
    {
      title: "Overspeeding Detection System",
      image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=800&h=400",
      context: "Enhancing road traffic safety by monitoring vehicle speeds using IoT technology.",
      architecture: "Designed a sophisticated hardware-software integrated system employing Arduino microcontrollers.",
      implementation: "Programmed sensor interfaces to accurately detect and transmit vehicle speed data in real-time.",
      impact: "Demonstrated proficiency in embedded systems and successfully bridged the gap between physical hardware components and software logic."
    }
  ];

  return (
    <section className="glass-card animate-on-scroll" id="projects">
      <h2>Key Projects</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
        {projects.map((proj, idx) => (
          <div key={idx} className="subsection-box" style={{ overflow: 'hidden', padding: 0 }}>
            <img src={proj.image} alt={proj.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '24px' }}>
              <h3>{proj.title}</h3>
              <p style={{ fontStyle: 'italic', fontSize: '0.95rem', marginBottom: '15px' }}>{proj.context}</p>
              <ul className="bullet-list">
                <li><strong>Architecture:</strong> {proj.architecture}</li>
                <li><strong>Implementation:</strong> {proj.implementation}</li>
                <li><strong>Impact:</strong> {proj.impact}</li>
              </ul>
              <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                  <FiExternalLink size={16} /> Live Demo
                </button>
                <button className="btn" style={{ flex: 1, justifyContent: 'center' }}>
                  <FiGithub size={16} /> GitHub
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
