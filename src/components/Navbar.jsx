import React from 'react';

const Navbar = () => {
  const sections = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Certificates', 'Reflection', 'Contact'];
  
  const scrollTo = (id) => {
    if (id === 'Home') window.scrollTo({ top: 0, behavior: 'smooth' });
    else {
      const el = document.getElementById(id.toLowerCase());
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav style={{
      position: 'fixed', top: 0, width: '100%', padding: '15px 0', zIndex: 100, 
      background: 'rgba(13, 17, 23, 0.75)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.1)'
    }}>
      <ul style={{
        display: 'flex', justifyContent: 'center', gap: '20px', listStyle: 'none', margin: 0, padding: '0 20px', overflowX: 'auto'
      }}>
        {sections.map(sec => (
          <li key={sec}>
            <button 
              onClick={() => scrollTo(sec)}
              style={{ background: 'transparent', border: 'none', color: '#a3b3cc', cursor: 'pointer', fontWeight: 600, padding: '5px 10px', fontSize: '1rem', transition: 'color 0.2s' }}
              onMouseOver={(e) => e.target.style.color = '#fff'}
              onMouseOut={(e) => e.target.style.color = '#a3b3cc'}
            >
              {sec}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
