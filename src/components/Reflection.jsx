import React from 'react';
import { FiCheckCircle, FiTrendingUp, FiTarget } from 'react-icons/fi';

const Reflection = () => {
  return (
    <section className="glass-card animate-on-scroll" id="reflection">
      <h2>Reflection: Growth in Technical Communication</h2>
      <p style={{ marginBottom: '25px' }}>
        Throughout my academic journey and professional experiences, specifically my tenure at Roommit, I realized that writing efficient code is only 50% of software engineering. The other 50% is effectively communicating how and why the code is structured.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
        <div className="subsection-box" style={{ padding: '20px', marginBottom: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
            <FiCheckCircle size={24} color="var(--accent-2)" />
            <h3 style={{ margin: 0 }}>What I Learned</h3>
          </div>
          <ul className="bullet-list" style={{ paddingLeft: '15px' }}>
            <li>How to translate extremely complex front-end requirements into clear, actionable API specifications for back-end engineers.</li>
            <li>The fundamental importance of comprehensive documentation for maintaining complex codebases like the Travel Planner Web App.</li>
          </ul>
        </div>

        <div className="subsection-box" style={{ padding: '20px', marginBottom: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
            <FiTrendingUp size={24} color="var(--accent-3)" />
            <h3 style={{ margin: 0 }}>What Improved</h3>
          </div>
          <ul className="bullet-list" style={{ paddingLeft: '15px' }}>
            <li>Transitioned from isolated, solo programming to actively embracing a collaborative engineering mindset.</li>
            <li>Significantly minimized developmental friction by ensuring codebase schema clarity across cross-functional teams.</li>
          </ul>
        </div>

        <div className="subsection-box" style={{ padding: '20px', marginBottom: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
            <FiTarget size={24} color="var(--accent-1)" />
            <h3 style={{ margin: 0 }}>Areas for Improvement</h3>
          </div>
          <ul className="bullet-list" style={{ paddingLeft: '15px' }}>
            <li>Standardization of my personal technical documentation utilizing continuous integration methodologies.</li>
            <li>Employing precise, action-oriented language to consistently bridge the gap between technical execution and high-level project management.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Reflection;
