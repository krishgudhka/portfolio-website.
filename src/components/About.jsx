import React from 'react';

const About = () => {
  return (
    <section className="glass-card animate-on-scroll" id="about">
      <h2>About Me</h2>
      <ul className="bullet-list" style={{ marginBottom: '20px' }}>
        <li>Pursuing B.Tech in Information Technology at Vellore Institute of Technology (VIT) with an excellent <strong>CGPA of 8.6</strong>.</li>
        <li>Passionate about crafting highly scalable, user-centric web applications.</li>
        <li>Focused on robust Full Stack Development, bridging elegant frontends with high-performance backends.</li>
        <li>Dedicated to algorithmic problem solving through active competitive programming on platforms like CodeChef and Codeforces.</li>
      </ul>
      <p>
        My career objective is to become a competent software engineer specializing in end-to-end continuous application development and scalable system architectures. Driven by a commitment to lifelong learning, I continuously strive to integrate bleeding-edge technologies to build solutions that are not just highly efficient, but also deliver an exceptional user experience.
      </p>
    </section>
  );
};

export default About;
