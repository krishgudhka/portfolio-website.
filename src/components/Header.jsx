import React from 'react';
import { FiFileText, FiGithub, FiLinkedin } from 'react-icons/fi';

const Header = () => {
  return (
    <header className="glass-card animate-on-scroll" style={{ textAlign: 'center', marginTop: '40px' }} id="home">
      <div style={{
        width: '150px', height: '150px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.05)',
        margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
        border: '3px solid var(--accent-2)'
      }}>
        <img src="https://ui-avatars.com/api/?name=Krrish+Gudhka&background=2563eb&color=fff&size=150" alt="Profile Avatar" style={{ width: '100%', height: '100%' }} />
      </div>
      
      <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '10px', background: 'linear-gradient(90deg, #fff, var(--text-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        Krrish Gudhka
      </h1>
      <p style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '5px' }}>
        Full Stack Developer | 1st Year B.Tech Student
      </p>
      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '25px' }}>
        ID: 25BIT0048 | Course: BAENG101 | VIT
      </p>

      <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <a href="#" className="btn btn-primary">
          <FiFileText size={18} /> Download Resume
        </a>
        <a href="https://github.com/placeholder" target="_blank" rel="noreferrer" className="btn">
          <FiGithub size={18} /> GitHub
        </a>
        <a href="https://linkedin.com/in/placeholder" target="_blank" rel="noreferrer" className="btn">
          <FiLinkedin size={18} /> LinkedIn
        </a>
      </div>
    </header>
  );
};

export default Header;
