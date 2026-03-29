import React from 'react';

const Experience = () => {
  return (
    <section className="glass-card animate-on-scroll" id="experience">
      <h2>Professional Experience</h2>
      <div className="subsection-box">
        <div className="flex-split" style={{ marginBottom: '15px', alignItems: 'flex-start' }}>
          <div>
            <h3>Frontend Developer Intern</h3>
            <span style={{ color: 'var(--accent-2)', fontWeight: 600 }}>Roommit</span>
          </div>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>June 2025 - Present</span>
        </div>
        <p style={{ fontStyle: 'italic', marginBottom: '15px' }}>Developing user-centric web solutions for the real estate and housing sector.</p>
        <ul className="bullet-list">
          <li><strong>Dashboard Development:</strong> Engineered dynamic, interactive user-centric dashboards utilizing modern web technologies, resulting in a <strong>40% reduction</strong> in data retrieval time for clients.</li>
          <li><strong>API Integration:</strong> Implemented seamless RESTful API integrations establishing a highly robust communication pipeline with backend services, improving system stability by <strong>25%</strong>.</li>
          <li><strong>Collaboration:</strong> Collaborated effectively with cross-functional teams in an agile environment, deploying over <strong>15 functional features</strong> across 4 sprints and significantly enhancing the overall user experience.</li>
        </ul>
      </div>
    </section>
  );
};

export default Experience;
