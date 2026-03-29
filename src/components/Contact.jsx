import React from 'react';
import { FiMail, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi';

const Contact = () => {
  return (
    <section className="glass-card animate-on-scroll" id="contact">
      <h2>Contact Me</h2>
      <p style={{ textAlign: 'center', marginBottom: '40px' }}>I'd love to connect! Whether you have a question or just want to say hi, feel free to drop a message.</p>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', justifyContent: 'center' }}>
        <div style={{ flex: '1', minWidth: '300px', maxWidth: '400px' }}>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '15px' }} onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Your Name" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', padding: '12px', borderRadius: '8px', color: '#fff', outline: 'none' }} />
            <input type="email" placeholder="Your Email" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', padding: '12px', borderRadius: '8px', color: '#fff', outline: 'none' }} />
            <textarea placeholder="Your Message" rows="4" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', padding: '12px', borderRadius: '8px', color: '#fff', outline: 'none', resize: 'vertical' }}></textarea>
            <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>
              <FiSend size={16} /> Send Message
            </button>
          </form>
        </div>
        
        <div style={{ flex: '1', minWidth: '250px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '20px' }}>
          <a href="mailto:kkrishgudhka@gmail.com" className="btn" style={{ justifyContent: 'flex-start', padding: '15px' }}>
            <FiMail size={20} color="var(--accent-2)" /> kkrishgudhka@gmail.com
          </a>
          <a href="https://github.com/placeholder" target="_blank" rel="noreferrer" className="btn" style={{ justifyContent: 'flex-start', padding: '15px' }}>
            <FiGithub size={20} /> GitHub Profile
          </a>
          <a href="https://linkedin.com/in/placeholder" target="_blank" rel="noreferrer" className="btn" style={{ justifyContent: 'flex-start', padding: '15px' }}>
            <FiLinkedin size={20} color="#0a66c2" /> LinkedIn Profile
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
