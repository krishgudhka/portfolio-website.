import React from 'react';

const Skills = () => {
  const customSkills = [
    {
      category: "Frontend Development",
      items: [
        { name: "React.js", level: 90 },
        { name: "JavaScript (ES6+)", level: 90 },
        { name: "HTML/CSS", level: 95 }
      ]
    },
    {
      category: "Backend Development",
      items: [
        { name: "Node.js", level: 80 },
        { name: "Python", level: 85 },
        { name: "C++", level: 85 }
      ]
    },
    {
      category: "Database",
      items: [
        { name: "SQL", level: 80 },
        { name: "NoSQL Options", level: 70 }
      ]
    },
    {
      category: "Tools & DevOps",
      items: [
        { name: "Git & Version Control", level: 85 },
        { name: "VS Code", level: 95 }
      ]
    },
    {
      category: "Soft Skills",
      items: [
        { name: "Problem Solving", level: 95 },
        { name: "Teamwork & Collab", level: 90 },
        { name: "Critical Thinking", level: 85 }
      ]
    }
  ];

  return (
    <section className="glass-card animate-on-scroll" id="skills">
      <h2>Skills & Expertise</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
        {customSkills.map((cat, idx) => (
          <div key={idx} className="subsection-box" style={{ marginBottom: 0 }}>
            <h3>{cat.category}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '15px' }}>
              {cat.items.map((skill, i) => (
                <div key={i}>
                  <div className="flex-split">
                    <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{skill.name}</span>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{skill.level}%</span>
                  </div>
                  <div className="progress-bg">
                    <div className="progress-fill" style={{ width: `${skill.level}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
