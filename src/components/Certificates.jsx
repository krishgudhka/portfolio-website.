import React from 'react';
import { FiAward, FiEdit3, FiShield } from 'react-icons/fi';

const Certificates = () => {
  const certs = [
    { title: "React Native Mobile Dev", issuer: "Coursera", date: "Jan 2026", icon: <FiEdit3 size={24} color="var(--accent-2)" /> },
    { title: "Advanced Data Structures in C++", issuer: "Udemy", date: "Nov 2025", icon: <FiAward size={24} color="var(--accent-3)" /> },
    { title: "Frontend Web UI Frameworks", issuer: "Coursera", date: "Oct 2025", icon: <FiShield size={24} color="var(--accent-1)" /> }
  ];

  return (
    <section className="glass-card animate-on-scroll" id="certificates">
      <h2>Certifications & Achievements</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
        {certs.map((cert, idx) => (
          <div key={idx} className="subsection-box" style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: 0 }}>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '15px', borderRadius: '50%' }}>
              {cert.icon}
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '2px' }}>{cert.title}</h3>
              <p style={{ fontSize: '0.85rem', marginBottom: 0, color: 'var(--text-secondary)' }}>{cert.issuer} | {cert.date}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;
