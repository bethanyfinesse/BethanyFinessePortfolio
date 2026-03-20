import React, { useState } from 'react';
import { Github, Linkedin, Mail, Award, Code, Briefcase, GraduationCap, Users, ChevronDown, ExternalLink } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState(null);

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
      title: 'Software Engineering Intern',
      company: 'Google',
      period: 'Summer 2024',
      description: 'Developed cloud infrastructure tools and contributed to internal developer platforms.',
      skills: ['Python', 'Go', 'Kubernetes', 'Cloud Computing']
    },
    {
      title: 'Research Assistant',
      company: 'Stanford AI Lab',
      period: '2023 - Present',
      description: 'Research in machine learning and natural language processing.',
      skills: ['PyTorch', 'Research', 'ML/AI']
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
      name: 'Church Branding',
  period: 'Projects',
      description: 'Brand identity and promotional assets for a community church, including logos, posters, and social templates. Related visual explorations are available under Figma Experiments.',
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

  function DesignCard({ project }) {
    const imgs = project.images || (project.image ? [project.image] : []);
    const [i, setI] = useState(0);

    if (!imgs.length) {
      return (
        <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-all design-card">
          <h3 className="text-2xl font-bold text-black mb-3">{project.name}</h3>
        </div>
      );
    }

    const prev = (e) => { e.stopPropagation(); setI((i - 1 + imgs.length) % imgs.length); };
    const next = (e) => { e.stopPropagation(); setI((i + 1) % imgs.length); };

    return (
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all design-card">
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
        <div className="p-4">
          <h3 className="text-2xl font-bold text-black mb-1">{project.name}</h3>
          <p className="text-gray-500 mb-2">{project.period}</p>
          <p className="text-gray-700 mb-4" style={{display: 'none'}}>{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.tools.map(tool => (
              <span key={tool} className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">{tool}</span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const achievements = [
    { title: '1st Place - Stanford TreeHacks 2024', category: 'Hackathon' },
    { title: 'Best Social Impact - Cal Hacks 2023', category: 'Hackathon' },
    { title: 'Winner - UCLA Design Challenge', category: 'Design Competition' },
    { title: 'Dean\'s List', category: 'Academic', years: '2022-2024' },
    { title: 'Volunteer of the Year', category: 'Community Service', org: 'Local Youth Mentorship Program' }
  ];

  const community = [
    { role: 'President', org: 'Computer Science Society', period: '2023-2024' },
    { role: 'Lead Designer', org: 'Campus Design Collective', period: '2022-Present' },
    { role: 'Volunteer Mentor', org: 'Code for Good Initiative', hours: '200+ hours' }
  ];

  const skills = {
    'Programming': ['Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'Go'],
    'Web Development': ['React', 'Node.js', 'Next.js', 'Express', 'PostgreSQL', 'MongoDB'],
    'Design': ['Figma', 'Adobe Creative Suite', 'UI/UX Design', 'Graphic Design', 'Prototyping'],
    'Tools & Technologies': ['Git', 'Docker', 'AWS', 'Kubernetes', 'TensorFlow', 'PyTorch']
  };

  return (
    <div className="min-h-screen bg-stone-100 text-gray-800">
      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center justify-center px-6">
        <div className="relative z-10 text-left max-w-4xl mx-auto w-full">
          <p className="text-xl md:text-2xl text-gray-600 mb-6" style={{fontFamily: 'system-ui, -apple-system, sans-serif'}}>
            Hello Web,
          </p>
          
          <h1 className="text-7xl md:text-9xl font-black mb-8 text-black leading-tight" style={{fontFamily: 'system-ui, -apple-system, sans-serif'}}>
            I'm<br/>Bethany<span className="text-blue-600">*</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 mb-6 font-medium">
            Developer & UI/UX Designer
          </p>
          
          <p className="text-base text-gray-600 mb-8 max-w-lg leading-relaxed">
            Hi, I'm Bethany Finesse, a Developer & UI/UX Designer. I love building digital experiences where design meets code. Every day, I learn, create, and refine interfaces and interactions that are both beautiful and functional.
          </p>
          
          <div className="flex gap-6 mb-12">
            <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors"><Github size={24} /></a>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors"><Linkedin size={24} /></a>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors"><Mail size={24} /></a>
          </div>
          
          <a href="#work" className="text-blue-600 font-medium hover:underline inline-flex items-center gap-2">
            → see my work
          </a>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex gap-2 justify-center flex-wrap">
            {sections.map(section => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`px-6 py-2 rounded-full transition-all flex items-center gap-2 font-medium ${
                  activeSection === section.id
                    ? 'bg-black text-white shadow-lg'
                    : 'hover:bg-gray-200 text-gray-700'
                }`}
              >
                <section.icon size={18} />
                {section.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        
        {/* About Section */}
        {activeSection === 'about' && (
          <div className="space-y-12 animate-fadeIn">
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
              <h2 className="text-4xl font-black mb-6 text-black">
                About Me
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                I'm a Computer Science student at Stanford University with a passion for creating 
                technology that makes a difference. I combine technical expertise with design thinking 
                to build products that are both powerful and beautiful.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                When I'm not coding, you'll find me mentoring students, designing graphics for campus 
                organizations, or competing in hackathons. I believe in using technology as a force 
                for good in our communities.
              </p>
            </div>

            {/* Skills Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                  <h3 className="text-xl font-bold mb-4 text-gray-800">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map(skill => (
                      <span key={skill} className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700 border border-gray-200">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Community Involvement */}
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
              <h3 className="text-3xl font-black mb-6 text-black">Community Involvement</h3>
              <div className="space-y-4">
                {community.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-start border-b border-gray-200 pb-4">
                    <div>
                      <h4 className="text-lg font-bold text-black">{item.role}</h4>
                      <p className="text-gray-600">{item.org}</p>
                    </div>
                    <span className="text-gray-500 text-sm">{item.period || item.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Experience Section */}
        {activeSection === 'experience' && (
          <div className="space-y-6 animate-fadeIn">
            <h2 className="text-4xl font-black mb-8 text-black">
              Experience
            </h2>
            {experiences.map((exp, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-black">{exp.title}</h3>
                    <p className="text-lg text-gray-600">{exp.company}</p>
                  </div>
                  <span className="text-gray-500 font-medium">{exp.period}</span>
                </div>
                <p className="text-gray-700 mb-4">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map(skill => (
                    <span key={skill} className="px-3 py-1 bg-gray-100 rounded-full text-sm border border-gray-200 text-gray-700">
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
          <div className="space-y-6 animate-fadeIn">
            <h2 className="text-4xl font-black mb-8 text-black">
              Projects
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {projects.map((project, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-all">
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: 12}}>
                    <div>
                      <h3 className="text-2xl font-bold text-black mb-3">{project.name}</h3>
                      <p className="text-gray-700 mb-4">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.map(tech => (
                          <span key={tech} className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">
                            {tech}
                          </span>
                        ))}
                      </div>
                      {(project.award || project.impact) && (
                        <div className="flex items-center gap-2 text-blue-600 font-medium">
                          <Award size={18} />
                          <span className="text-sm">{project.award || project.impact}</span>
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
          <div className="space-y-6 animate-fadeIn">
            <h2 className="text-4xl font-black mb-8 text-black">Design Projects</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {designProjects.map((d, idx) => (
                <DesignCard key={idx} project={d} />
              ))}
            </div>
          </div>
        )}

        {/* Achievements Section */}
        {activeSection === 'achievements' && (
          <div className="space-y-6 animate-fadeIn">
            <h2 className="text-4xl font-black mb-8 text-black">
              Achievements & Awards
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {achievements.map((achievement, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                      <Award size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-black mb-1">{achievement.title}</h3>
                      <p className="text-gray-600 text-sm mb-1">{achievement.category}</p>
                      {achievement.years && <p className="text-gray-500 text-sm">{achievement.years}</p>}
                      {achievement.org && <p className="text-gray-500 text-sm">{achievement.org}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education Section */}
        {activeSection === 'education' && (
          <div className="animate-fadeIn">
            <h2 className="text-4xl font-black mb-8 text-black">
              Education
            </h2>
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 rounded-2xl bg-blue-600 flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={40} className="text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-black mb-2">Stanford University</h3>
                  <p className="text-xl text-gray-600 mb-4">Bachelor of Science in Computer Science</p>
                  <p className="text-gray-500 mb-4">Expected Graduation: 2025</p>
                  <p className="text-gray-700 mb-4">GPA: 3.9/4.0 • Dean's List (All Quarters)</p>
                  <div className="space-y-2">
                    <p className="text-gray-700"><span className="font-semibold">Relevant Coursework:</span> Machine Learning, AI, Algorithms, Human-Computer Interaction, Computer Graphics</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-12 text-center bg-white">
        <p className="text-gray-600 mb-4">Let's build something amazing together</p>
        <div className="flex gap-6 justify-center">
          <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">GitHub</a>
          <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">LinkedIn</a>
          <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">Email</a>
        </div>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}