import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Award, Code, Briefcase, GraduationCap, Users } from 'lucide-react';
import './Portfolio.css';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState(null);

  // When activeSection changes, scroll to the corresponding section if it's mounted.
  useEffect(() => {
    if (!activeSection) return;
    // small timeout lets React mount the conditional section before scrolling
    const t = setTimeout(() => {
      const el = document.getElementById(activeSection);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 40);

    return () => clearTimeout(t);
  }, [activeSection]);

  const sections = [
    { id: 'about', label: 'About', icon: Users },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'projects', label: 'Projects', icon: Code },
  { id: 'design', label: 'Designs', icon: Code },
    { id: 'achievements', label: 'Achievements', icon: Award },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'education', label: 'Education', icon: GraduationCap },
  ];

  const experiences = [
    {
      title: 'Retail Associate',
      company: 'The North Face',
      period: 'April 2025 - Present',
      description: 'Assisted 50+ customers daily with personalized product recommendations (15% increase in add-on sales). Processed 100+ transactions per shift with 100% accuracy and reorganized the stockroom to reduce retrieval time by 25%.',
      skills: ['Customer Service', 'POS', 'Inventory']
    },
    {
      title: 'Retail Associate',
      company: 'Target',
      period: 'January 2022 - January 2024',
      description: 'Fulfilled and packaged 150+ online orders per shift, personally shopped 100+ customer orders per shift with 98% accuracy, and assisted customers with locating and ordering items using Target digital platforms.',
      skills: ['Order Fulfillment', 'Customer Support', 'Logistics']
    }
  ];

  const projects = [
    {
      name: 'Tip Calculator',
      description: 'Responsive web app to calculate tips and split bills with input validation and live updates.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://github.com/bethanyfinesse/Tip-Calculator'
    },
    {
      name: 'BridgeMind',
      description: 'Mobile app (React Native + Expo) connecting international students with culturally aware therapists and peers. Includes onboarding and matching features.',
      tech: ['React Native', 'CSS', 'Expo'],
      award: '1st Place Hackathon Project',
      link: 'https://github.com/bethanyfinesse/bridgemindapp'
    },
    {
      name: "Earthy's Bad Choices",
      description: 'TypeScript sustainability simulation showing real-time impact of user choices. Built during a 4-hour hackathon.',
      tech: ['TypeScript', 'JavaScript', 'CSS'],
      award: '1st Place Hackathon Project',
      link: 'https://github.com/MothCreates/earthy'
    }
  ];

  const designProjects = [
    {
      name: 'Heritage Church Branding',
  period: 'Projects',
      description: 'Branding and promotional design for a community church — delivered logo, poster templates, and social media assets. Related visual explorations are available under Figma Experiments.',
      tools: ['Photoshop'],
      images: ['youtube-mockup-1.jpg', 'youtube-mockup-2.jpg']
    },
    {
      name: 'Figma Experiments',
      period: 'Personal Projects',
      description: "Small UI/visual experiments played around with in Figma — layouts, hero treatments, and typography studies.",
      tools: ['Figma', 'Prototyping', 'Photoshop'],
      images: ['peaches-mockup.jpg', 'clothing-website-mockup.jpg']
    }
  ];

  // Small component to render a design project with an image carousel
  function DesignCard({ project }) {
    const imgs = project.images || (project.image ? [project.image] : []);
    const [i, setI] = useState(0);
    if (!imgs.length) {
      return (
        <div className="card hover-card design-card">
          <h3 className="card-title-large">{project.name}</h3>
        </div>
      );
    }

    const prev = (e) => { e.stopPropagation(); setI((i - 1 + imgs.length) % imgs.length); };
    const next = (e) => { e.stopPropagation(); setI((i + 1) % imgs.length); };

    return (
      <div className="card hover-card design-card">
        <div className="carousel">
          <img src={`/images/${imgs[i]}`} alt={`${project.name} ${i+1}`} className="design-thumb" />
          {imgs.length > 1 && (
            <>
              <button className="carousel-btn left" onClick={prev} aria-label="Previous image">‹</button>
              <button className="carousel-btn right" onClick={next} aria-label="Next image">›</button>
              <div className="carousel-dots">
                {imgs.map((_, idx) => (
                  <button key={idx} className={`carousel-dot ${idx === i ? 'active' : ''}`} onClick={(e) => { e.stopPropagation(); setI(idx); }} aria-label={`Show image ${idx+1}`}></button>
                ))}
              </div>
            </>
          )}
        </div>
        <h3 className="card-title-large">{project.name}</h3>
        <p className="card-subtitle">{project.period}</p>
        <p className="card-description">{project.description}</p>
        <div className="tags">
          {project.tools.map(tool => <span key={tool} className="tag">{tool}</span>)}
        </div>
      </div>
    );
  }

  const achievements = [
    { title: 'Dean\'s List', category: 'Academic', years: '2022-2024' },
    { title: 'Winner - Collin College Mini Hackathon', category: 'Hackathon', years: 'Spring 2024' },
    { title: 'Winner - UNT NSBE Hackathon', category: 'Hackathon', years: '2025' }
  ];

  const community = [
    { role: 'Event Coordinator', org: 'herScript (UNT)', period: 'June 2025 - Present' },
    { role: 'Volunteer Graphic Designer', org: 'Heritage Christian Church', period: 'June 2018 - Present' }
  ];

  const skills = {
    'Technical Skills': ['C++', 'Java', 'HTML/CSS/JavaScript', 'React', 'Git', 'GitHub', 'GitLab'],
    'Design & Productivity': ['Adobe Photoshop', 'Microsoft Excel', 'Graphic Design'],
    'Soft Skills': ['Communication', 'Attention to Detail', 'Problem Solving', 'Collaboration', 'Organization'],
    'Languages': ['English (fluent)', 'ASL (Proficient)']
  };

  return (
    <div className="portfolio-container">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <p className="hero-greeting">Hello Web,</p>
          
          <h1 className="hero-title">
            I'm<br/>Bethany Finesse<span className="accent">*</span>
          </h1>

          <p className="hero-subtitle">An aspiring UI/UX Designer & Frontend Developer studying Computer Science at UNT</p>

          

          <div className="social-links">
            <a href="https://github.com/bethanyfinesse" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={24} /></a>
            <a href="https://www.linkedin.com/in/bethanyfinesse" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={24} /></a>
            <a href="mailto:ibethanyfinesse@gmail.com" className="social-link" aria-label="Email"><Mail size={24} /></a>
          </div>

          <a href="#projects" className="cta-link">→ see my work</a>
        </div>
      </div>

      {/* Navigation */}
      <nav className="nav-bar">
        <div className="nav-content">
          <div className="nav-buttons">
            {sections.map(section => {
              const IconComponent = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`nav-button ${activeSection === section.id ? 'active' : ''}`}
                >
                  <IconComponent size={18} />
                  {section.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="content-container">
        
        {/* About Section */}
        {activeSection === 'about' && (
          <div id="about" className="section animate-fadeIn">
            <div className="card">
              <h2 className="section-title">About Me</h2>
              <p className="text-large">
                I’m a Computer Science student with a passion for building technology that inspires change. I blend design thinking with technical skill to create digital experiences that are both impactful and visually engaging.
              </p>
              <p className="text-large">
                When I’m not coding, I’m designing graphics for my church, mentoring others, or bringing creative ideas to life through projects. I believe technology should do more than function, it should make people feel something and make the world better.
              </p>
            </div>

            {/* Skills Grid */}
            <div className="skills-grid">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category} className="card">
                  <h3 className="card-title">{category}</h3>
                  <div className="tags">
                    {items.map(skill => (
                      <span key={skill} className="tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Community Involvement (moved to its own section) */}
          </div>
        )}

        {/* Experience Section */}
        {activeSection === 'experience' && (
          <div id="experience" className="section animate-fadeIn">
            <h2 className="section-title">Experience</h2>
            {experiences.map((exp, idx) => (
              <div key={idx} className="card hover-card">
                <div className="card-header">
                  <div>
                    <h3 className="card-title-large">{exp.title}</h3>
                    <p className="card-subtitle">{exp.company}</p>
                  </div>
                  <span className="period">{exp.period}</span>
                </div>
                <p className="card-description">{exp.description}</p>
                <div className="tags">
                  {exp.skills.map(skill => (
                    <span key={skill} className="tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Projects Section */}
        {activeSection === 'projects' && (
          <div id="projects" className="section animate-fadeIn">
            <h2 className="section-title">Projects</h2>
            <div className="projects-grid">
              {projects.map((project, idx) => (
                <div key={idx} className="card hover-card">
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: 12}}>
                    <div>
                      <h3 className="card-title-large">{project.name}</h3>
                      <p className="card-description">{project.description}</p>
                      <div className="tags">
                        {project.tech.map(tech => (
                          <span key={tech} className="tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                      {(project.award || project.impact) && (
                        <div className="award-badge">
                          <Award size={18} />
                          <span>{project.award || project.impact}</span>
                        </div>
                      )}
                    </div>

                    {project.link && (
                      <div style={{marginLeft: 'auto'}}>
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="github-btn">
                          <Github size={16} />
                          <span>View on GitHub</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Design Section */}
        {activeSection === 'design' && (
          <div id="design" className="section animate-fadeIn">
            <h2 className="section-title">Designs</h2>
            <div className="projects-grid">
                {designProjects.map((d, idx) => (
                  <DesignCard key={idx} project={d} />
                ))}
            </div>
          </div>
        )}

        {/* Achievements Section */}
        {activeSection === 'achievements' && (
          <div id="achievements" className="section animate-fadeIn">
            <h2 className="section-title">Achievements & Awards</h2>
            <div className="achievements-grid">
              {achievements.map((achievement, idx) => (
                <div key={idx} className="card hover-card">
                  <div className="achievement-content">
                    <div className="achievement-icon">
                      <Award size={24} />
                    </div>
                    <div>
                      <h3 className="achievement-title">{achievement.title}</h3>
                      <p className="achievement-category">{achievement.category}</p>
                      {achievement.years && <p className="achievement-detail">{achievement.years}</p>}
                      {achievement.org && <p className="achievement-detail">{achievement.org}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Community Section */}
        {activeSection === 'community' && (
          <div id="community" className="section animate-fadeIn">
            <h2 className="section-title">Community Involvement</h2>
            <div className="card">
              <div className="community-list">
                {community.map((item, idx) => (
                  <div key={idx} className="community-item">
                    <div>
                      <h4 className="item-title">{item.role}</h4>
                      <p className="item-subtitle">{item.org}</p>
                    </div>
                    <span className="item-period">{item.period || item.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Education Section */}
        {activeSection === 'education' && (
          <div id="education" className="section animate-fadeIn">
            <h2 className="section-title">Education</h2>
            <div className="card">
              <div className="education-content">
                <div className="education-icon">
                  <GraduationCap size={40} />
                </div>
                <div>
                  <h3 className="education-school">The University of North Texas, Denton, TX</h3>
                  <p className="education-degree">Bachelor of Science, Computer Science</p>
                  <p className="education-year">Aug 2025 - May 2027 (expected)</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="education-content">
                <div className="education-icon">
                  <GraduationCap size={40} />
                </div>
                <div>
                  <h3 className="education-school">Collin Community College, McKinney, TX</h3>
                  <p className="education-degree">Associate of Science, Major: Computer Science</p>
                  <p className="education-year">Aug 2023 - May 2025</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="footer">
        <p className="footer-text">Let's build something amazing together</p>
        <div className="footer-links">
          <a href="https://github.com/bethanyfinesse" target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a>
          <a href="https://www.linkedin.com/in/bethanyfinesse" target="_blank" rel="noopener noreferrer" className="footer-link">LinkedIn</a>
          <a href="mailto:ibethanyfinesse@gmail.com" className="footer-link" aria-label="Email"><Mail size={16} /></a>
        </div>
      </footer>
    </div>
  );
}
