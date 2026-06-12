import { useState, useEffect } from 'react';
import { 
  Smartphone, 
  Monitor, 
  Database, 
  Layers, 
  Terminal, 
  ExternalLink, 
  Mail, 
  Phone, 
  Download, 
  Menu, 
  X, 
  ArrowRight, 
  Briefcase, 
  GraduationCap, 
  Calendar, 
  MapPin, 
  Flame, 
  CheckCircle,
  Eye
} from 'lucide-react';
import './App.css';

// Custom LinkedIn SVG Icon since brand icons are removed from Lucide-react v0.400+
const LinkedInIcon = ({ size = 20, ...props }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

function App() {
  // Navigation scrolling state
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Typist animation state
  const roles = ["React JS Developer", "Flutter Developer", "UI/UX Designer"];
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Project Filter state
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  // Form states
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Determine active section based on scroll position
      const sections = ['home', 'skills', 'projects', 'experience', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Custom typing animation hook
  useEffect(() => {
    let timer;
    const activeRole = roles[roleIndex];
    const speed = isDeleting ? 40 : 100;

    if (!isDeleting && currentText === activeRole) {
      // Pause at full word
      timer = setTimeout(() => setIsDeleting(true), 2500);
    } else if (isDeleting && currentText === "") {
      // Switch word
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timer = setTimeout(() => {
        setCurrentText(
          isDeleting 
            ? activeRole.substring(0, currentText.length - 1)
            : activeRole.substring(0, currentText.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex]);

  // Handle contact form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;

    if (!name || !email || !message) {
      setFormStatus({ type: 'error', message: 'Please fill in all fields before sending.' });
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setFormStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    // Save message locally
    const existingMessages = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
    const newMessage = {
      id: Date.now(),
      name,
      email,
      message,
      date: new Date().toISOString()
    };
    
    localStorage.setItem('portfolio_messages', JSON.stringify([...existingMessages, newMessage]));

    setFormStatus({ 
      type: 'success', 
      message: 'Thank you! Your message has been sent successfully (stored in local database).' 
    });
    
    setFormData({ name: '', email: '', message: '' });

    // Clear status after 5 seconds
    setTimeout(() => {
      setFormStatus({ type: '', message: '' });
    }, 6000);
  };

  // Projects data
  const projects = [
    {
      id: 'kickcraft',
      title: 'KickCraft Sneaker Store',
      category: 'web',
      tech: 'React JS, Vanilla CSS',
      description: 'A premium, interactive e-commerce sneaker store webpage. Features a custom cart and wishlist state, an interactive 3D checkout credit card mockup, and a seller metrics dashboard with animated SVG charts.',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
      tags: ['React JS', 'Vanilla CSS', 'State Management', 'Interactive UI', 'SVG Charts'],
      details: 'KickCraft is an interactive React-based Sneaker Store webpage designed with rich aesthetics and premium glassmorphic styles. It utilizes custom React Context APIs to manage the shopping cart and wishlist states synchronously. It also includes an animated credit card checkout flow with 3D flip effects and an administration dashboard showing seller metrics through raw SVG charts and forms.'
    },
    {
      id: 'zeliver',
      title: 'Zeliver',
      category: 'mobile',
      tech: 'Flutter, Dart',
      description: 'A Flutter-developed e-commerce delivery application for parcels, groceries, and medicines. Features integrated cart/wishlist modules, and allows users to choose vehicles like bikes or autos using an interactive map.',
      image: 'https://images.unsplash.com/photo-1526367790999-015070f13b5e?auto=format&fit=crop&w=600&q=80',
      tags: ['Flutter', 'Dart', 'E-Commerce', 'Google Maps', 'Wishlist & Cart'],
      details: 'Zeliver is a cross-platform Flutter application engineered for on-demand local commerce and deliveries. It supports parcel booking, grocery shopping, and medicine ordering. It features a complete shopping cart and wishlist system, and integrates Google Maps to let users select vehicle types (such as bikes or autos) based on distance and route options.'
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  // Smooth scroll helper
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Navigation Header */}
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          <a href="#home" className="logo" onClick={(e) => { e.preventDefault(); scrollTo('home'); }}>
            <Terminal size={20} />
            <span>SANJAY.DEV</span>
          </a>

          {/* Desktop Nav */}
          <nav>
            <ul className="nav-menu">
              <li>
                <a 
                  href="#home" 
                  className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); scrollTo('home'); }}
                >
                  Home
                </a>
              </li>
              <li>
                <a 
                  href="#skills" 
                  className={`nav-link ${activeSection === 'skills' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); scrollTo('skills'); }}
                >
                  Skills
                </a>
              </li>
              <li>
                <a 
                  href="#projects" 
                  className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); scrollTo('projects'); }}
                >
                  Projects
                </a>
              </li>
              <li>
                <a 
                  href="#experience" 
                  className={`nav-link ${activeSection === 'experience' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); scrollTo('experience'); }}
                >
                  Experience
                </a>
              </li>
              <li>
                <a 
                  href="#contact" 
                  className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}
                >
                  Contact
                </a>
              </li>
              <li>
                <button 
                  className="btn btn-cyan nav-cta" 
                  onClick={() => scrollTo('contact')}
                >
                  Hire Me
                </button>
              </li>
            </ul>
          </nav>

          {/* Mobile Menu Button */}
          <div className="nav-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </div>
        </div>
      </header>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="glass-panel" style={{
          position: 'fixed',
          top: '80px',
          left: '24px',
          right: '24px',
          zIndex: 999,
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          listStyle: 'none'
        }}>
          <li style={{ textAlign: 'center' }}>
            <a href="#home" className="nav-link" onClick={(e) => { e.preventDefault(); scrollTo('home'); }}>Home</a>
          </li>
          <li style={{ textAlign: 'center' }}>
            <a href="#skills" className="nav-link" onClick={(e) => { e.preventDefault(); scrollTo('skills'); }}>Skills</a>
          </li>
          <li style={{ textAlign: 'center' }}>
            <a href="#projects" className="nav-link" onClick={(e) => { e.preventDefault(); scrollTo('projects'); }}>Projects</a>
          </li>
          <li style={{ textAlign: 'center' }}>
            <a href="#experience" className="nav-link" onClick={(e) => { e.preventDefault(); scrollTo('experience'); }}>Experience</a>
          </li>
          <li style={{ textAlign: 'center' }}>
            <a href="#contact" className="nav-link" onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}>Contact</a>
          </li>
          <button className="btn btn-cyan" style={{ width: '100%' }} onClick={() => scrollTo('contact')}>Hire Me</button>
        </div>
      )}

      {/* Hero Section */}
      <section id="home" className="hero-wrapper">
        <div className="hero-glow-1"></div>
        <div className="hero-glow-2"></div>
        <div className="container hero-grid">
          <div className="hero-content animate-fade-in-up">
            <span className="hero-tagline">Welcome to my universe</span>
            <h1 className="hero-title">Sanjay Kumar S</h1>
            <div className="hero-subtitle">
              <span>I am a&nbsp;</span>
              <span style={{ 
                color: 'var(--color-cyan)', 
                borderRight: '2px solid var(--color-cyan)',
                paddingRight: '4px',
                animation: 'pulse 1s infinite'
              }}>
                {currentText}
              </span>
            </div>
            <p className="hero-desc">
              Software Developer with 1.8 years of experience building high-performance cross-platform mobile apps in <strong>Flutter</strong> and interactive web applications in <strong>React JS</strong>. Focused on creating sleek, modular interfaces with custom state flows and secure backend APIs.
            </p>
            
            <div className="hero-actions">
              <button className="btn btn-cyan" onClick={() => scrollTo('projects')}>
                View My Work
                <ArrowRight size={16} />
              </button>
              <button className="btn btn-outline" onClick={() => scrollTo('contact')}>
                Get in Touch
              </button>
            </div>

            {/* Resume downloads panel */}
            <div className="hero-resumes">
              <div className="resume-download-title">Download Resume PDFs (Updated 2025)</div>
              <div className="resume-btn-group">
                <a 
                  href="/Sanjay Kumar S - React Developer Resume.pdf" 
                  download="Sanjay Kumar S - React Developer Resume.pdf"
                  className="resume-btn"
                >
                  <Download size={14} />
                  React Resume
                </a>
                <a 
                  href="/Sanjay Kumar S - Flutter Developer Resume.pdf" 
                  download="Sanjay Kumar S - Flutter Developer Resume.pdf"
                  className="resume-btn"
                >
                  <Download size={14} />
                  Flutter Resume
                </a>
                <a 
                  href="/Sanjay Kumar S - Software Developer Resume.pdf" 
                  download="Sanjay Kumar S - Software Developer Resume.pdf"
                  className="resume-btn"
                >
                  <Download size={14} />
                  Combined Resume
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Metric Card */}
          <div className="hero-visual animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="visual-card">
              <div className="visual-card-inner">
                <div className="visual-card-glow"></div>
                <div className="visual-header">
                  <div className="visual-dots">
                    <span className="visual-dot cyan"></span>
                    <span className="visual-dot purple"></span>
                    <span className="visual-dot green"></span>
                  </div>
                  <span className="visual-status">Available For Work</span>
                </div>
                
                <div className="visual-body">
                  <div className="visual-metric-box">
                    <div className="visual-metric-icon">
                      <Briefcase size={20} />
                    </div>
                    <div className="visual-metric-data">
                      <span className="visual-metric-val">1.8 Years</span>
                      <span className="visual-metric-label">Frontend Experience</span>
                    </div>
                  </div>

                  <div className="visual-metric-box">
                    <div className="visual-metric-icon" style={{ background: 'rgba(157,78,221,0.1)', color: 'var(--color-purple)' }}>
                      <Smartphone size={20} />
                    </div>
                    <div className="visual-metric-data">
                      <span className="visual-metric-val">15+ Screens</span>
                      <span className="visual-metric-label">Flutter Deployed Layouts</span>
                    </div>
                  </div>

                  <div className="visual-metric-box">
                    <div className="visual-metric-icon" style={{ background: 'rgba(52,211,153,0.1)', color: 'var(--color-green)' }}>
                      <Database size={20} />
                    </div>
                    <div className="visual-metric-data">
                      <span className="visual-metric-val">20+ APIs</span>
                      <span className="visual-metric-label">REST Integrations</span>
                    </div>
                  </div>
                </div>

                <div className="visual-footer">
                  <div className="visual-user">
                    <div className="visual-avatar">SK</div>
                    <div>
                      <div className="visual-user-name">Sanjay Kumar S</div>
                      <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>B.E. Computer Science Graduate</div>
                    </div>
                  </div>
                  <Flame size={18} style={{ color: '#ff7b00', filter: 'drop-shadow(0 0 5px #ff7b00)' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Matrix Section */}
      <section id="skills" className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Competencies</span>
            <h2 className="section-title">Technical Expertise</h2>
          </div>

          <div className="skills-container">
            {/* Front-End Web Card */}
            <div className="glass-panel skill-card cyan">
              <div className="skill-header">
                <div className="skill-icon-wrap">
                  <Monitor size={22} />
                </div>
                <h3 className="skill-title">Frontend Web</h3>
              </div>
              <div className="skill-tags">
                <span className="skill-tag">React JS</span>
                <span className="skill-tag">Hooks & Redux</span>
                <span className="skill-tag">Context API</span>
                <span className="skill-tag">Vite & Webpack</span>
                <span className="skill-tag">JavaScript (ES6+)</span>
                <span className="skill-tag">HTML5 & CSS3</span>
                <span className="skill-tag">Vanilla CSS Variables</span>
              </div>
            </div>

            {/* Mobile App Development Card */}
            <div className="glass-panel skill-card">
              <div className="skill-header">
                <div className="skill-icon-wrap">
                  <Smartphone size={22} />
                </div>
                <h3 className="skill-title">Mobile Development</h3>
              </div>
              <div className="skill-tags">
                <span className="skill-tag">Flutter SDK</span>
                <span className="skill-tag">Dart Language</span>
                <span className="skill-tag">Material Design</span>
                <span className="skill-tag">Provider State</span>
                <span className="skill-tag">Riverpod State</span>
                <span className="skill-tag">Widget Architecture</span>
                <span className="skill-tag">Device Profiling</span>
              </div>
            </div>

            {/* API & Data Card */}
            <div className="glass-panel skill-card green">
              <div className="skill-header">
                <div className="skill-icon-wrap">
                  <Database size={22} />
                </div>
                <h3 className="skill-title">API & Testing</h3>
              </div>
              <div className="skill-tags">
                <span className="skill-tag">RESTful APIs</span>
                <span className="skill-tag">JSON Payload Mapping</span>
                <span className="skill-tag">Axios & Fetch</span>
                <span className="skill-tag">Postman client</span>
                <span className="skill-tag">Firebase FCM</span>
                <span className="skill-tag">Chrome DevTools</span>
                <span className="skill-tag">Performance Profiling</span>
              </div>
            </div>

            {/* Tools & Workflow Card */}
            <div className="glass-panel skill-card cyan">
              <div className="skill-header">
                <div className="skill-icon-wrap">
                  <Terminal size={22} />
                </div>
                <h3 className="skill-title">Tools & Design</h3>
              </div>
              <div className="skill-tags">
                <span className="skill-tag">Git Version Control</span>
                <span className="skill-tag">Bitbucket repository</span>
                <span className="skill-tag">Agile / Scrum</span>
                <span className="skill-tag">Material-UI</span>
                <span className="skill-tag">Figma Principles</span>
                <span className="skill-tag">NPM & Node basics</span>
                <span className="skill-tag">VS Code / Android Studio</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Gallery Section */}
      <section id="projects" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Portfolio</span>
            <h2 className="section-title">Featured Creations</h2>
          </div>

          {/* Filter Navigation */}
          <div className="portfolio-filters">
            <button 
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Projects
            </button>
            <button 
              className={`filter-btn ${filter === 'web' ? 'active' : ''}`}
              onClick={() => setFilter('web')}
            >
              Web Applications
            </button>
            <button 
              className={`filter-btn ${filter === 'mobile' ? 'active' : ''}`}
              onClick={() => setFilter('mobile')}
            >
              Mobile Applications
            </button>
          </div>

          {/* Projects Grid */}
          <div className="portfolio-grid">
            {filteredProjects.map((project) => (
              <div 
                className="glass-panel project-card" 
                key={project.id}
                onClick={() => setSelectedProject(project)}
                style={{ cursor: 'pointer' }}
              >
                <div className="project-image-wrap">
                  <img src={project.image} alt={project.title} className="project-image" />
                  <div className="project-overlay">
                    <span className="project-link">
                      <Eye size={20} />
                    </span>
                  </div>
                </div>
                <div className="project-body">
                  <div className="project-header-row">
                    <h3 className="project-title">{project.title}</h3>
                    <span className="project-tech-badge">{project.tech}</span>
                  </div>
                  <p className="project-desc">{project.description}</p>
                  <div className="project-footer">
                    {project.tags.slice(0, 3).map((tag, idx) => (
                      <span className="project-tag" key={idx}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Timeline Section */}
      <section id="experience" className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Career Path</span>
            <h2 className="section-title">Milestones & History</h2>
          </div>

          <div className="timeline">
            {/* Admirosoft */}
            <div className="timeline-item left">
              <div className="timeline-dot"></div>
              <div className="glass-panel timeline-card">
                <span className="timeline-date">
                  <Calendar size={12} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
                  April 2024 – December 2025
                </span>
                <span className="timeline-role">Frontend Developer</span>
                <span className="timeline-org">
                  <MapPin size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
                  Admirosoft Technologies, Coimbatore
                </span>
                <div className="timeline-details">
                  <p style={{ marginBottom: '8px' }}>Created responsive cross-platform designs and connected backend REST API payloads.</p>
                  <ul style={{ paddingLeft: '16px', fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <li>Deployed 15+ complex screens in Flutter.</li>
                    <li>Connected 20+ secure REST endpoints using JSON payloads.</li>
                    <li>Built real-time push notifications using Firebase FCM.</li>
                    <li>Profiled memory flows using Android Studio & Chrome DevTools.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* University Education */}
            <div className="timeline-item right">
              <div className="timeline-dot"></div>
              <div className="glass-panel timeline-card">
                <span className="timeline-date">
                  <GraduationCap size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
                  2019 – 2023
                </span>
                <span className="timeline-role">Bachelor of Engineering in CS</span>
                <span className="timeline-org">Dr. NGP Institute of Technology | CGPA: 7.61</span>
                <p className="timeline-details">
                  Acquired key computational knowledge including data structures, object-oriented concepts, database models, and web development fundamentals.
                </p>
              </div>
            </div>

            {/* HSC */}
            <div className="timeline-item left">
              <div className="timeline-dot"></div>
              <div className="glass-panel timeline-card">
                <span className="timeline-date">2017 – 2019</span>
                <span className="timeline-role">Higher Secondary Course (HSC)</span>
                <span className="timeline-org">Sri Venkateswara Vidyalaya Secondary School | 70.5%</span>
                <p className="timeline-details">
                  Focused on computer science, mathematics, physics, and chemistry.
                </p>
              </div>
            </div>

            {/* SSLC */}
            <div className="timeline-item right">
              <div className="timeline-dot"></div>
              <div className="glass-panel timeline-card">
                <span className="timeline-date">2016 – 2017</span>
                <span className="timeline-role">Secondary School (SSLC)</span>
                <span className="timeline-org">Sri Venkateswara Vidyalaya Secondary School | 91%</span>
                <p className="timeline-details">
                  Completed board examinations with high marks in science and mathematics.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Developer Philosophy Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Philosophy</span>
            <h2 className="section-title">Developer Reflections</h2>
          </div>

          <div className="testimonials-grid">
            <div className="glass-panel testimonial-card">
              <div className="testimonial-icon">“</div>
              <p className="testimonial-text">
                "Writing code is only half the battle. Creating responsive layouts, optimizing package states, and ensuring visual pixel-perfection constitutes the difference between a functional screen and an exceptional user experience."
              </p>
              <div className="testimonial-author">
                <div className="visual-avatar" style={{ background: 'var(--color-primary-grad)' }}>S</div>
                <div className="testimonial-info">
                  <span className="testimonial-name">Sanjay Kumar S</span>
                  <span className="testimonial-title">Mobile & Web Engineer</span>
                </div>
              </div>
            </div>

            <div className="glass-panel testimonial-card">
              <div className="testimonial-icon">“</div>
              <p className="testimonial-text">
                "Figma translations must never lose their soul in HTML or Dart. Standardizing variables, using flex grids, and checking borders under magnification is the only path to premium applications that users love."
              </p>
              <div className="testimonial-author">
                <div className="visual-avatar">S</div>
                <div className="testimonial-info">
                  <span className="testimonial-name">Sanjay Kumar S</span>
                  <span className="testimonial-title">UI Designer & Frontend Dev</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section" style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-glass)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Get In Touch</span>
            <h2 className="section-title">Start A Conversation</h2>
          </div>

          <div className="contact-grid">
            {/* Details panel */}
            <div className="contact-info-panel">
              <div className="glass-panel contact-card">
                <div className="contact-icon-box">
                  <Mail size={20} />
                </div>
                <div className="contact-info-details">
                  <span className="contact-label">Email</span>
                  <a href="mailto:455sanjaykumar@gmail.com" className="contact-val">455sanjaykumar@gmail.com</a>
                </div>
              </div>

              <div className="glass-panel contact-card">
                <div className="contact-icon-box" style={{ color: 'var(--color-purple)', background: 'rgba(157,78,221,0.08)' }}>
                  <Phone size={20} />
                </div>
                <div className="contact-info-details">
                  <span className="contact-label">Phone</span>
                  <a href="tel:+919080840660" className="contact-val">+91 9080840660</a>
                </div>
              </div>

              <div className="glass-panel contact-card">
                <div className="contact-icon-box" style={{ color: 'var(--color-green)', background: 'rgba(52,211,153,0.08)' }}>
                  <LinkedInIcon size={20} />
                </div>
                <div className="contact-info-details">
                  <span className="contact-label">LinkedIn</span>
                  <a 
                    href="https://www.linkedin.com/in/sanjay-kumar-641725227/" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="contact-val"
                  >
                    linkedin.com/in/sanjay-kumar-641725227
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive Form panel */}
            <div className="glass-panel contact-form-panel">
              <form onSubmit={handleSubmit}>
                {formStatus.message && (
                  <div className={`form-status ${formStatus.type}`}>
                    {formStatus.type === 'success' ? <CheckCircle size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} /> : null}
                    {formStatus.message}
                  </div>
                )}
                
                <div className="form-group">
                  <label className="form-label" htmlFor="form-name">Name</label>
                  <input 
                    type="text" 
                    id="form-name"
                    className="form-input" 
                    placeholder="Enter your name" 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="form-email">Email</label>
                  <input 
                    type="email" 
                    id="form-email"
                    className="form-input" 
                    placeholder="Enter your email" 
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="form-msg">Message</label>
                  <textarea 
                    id="form-msg"
                    className="form-input" 
                    placeholder="Describe your project requirements or question" 
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn-cyan" style={{ width: '100%' }}>
                  Send Message
                  <ArrowRight size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-logo">SANJAY KUMAR S</div>
          <div className="footer-socials">
            <a href="mailto:455sanjaykumar@gmail.com" className="footer-social-link">
              <Mail size={18} />
            </a>
            <a href="tel:+919080840660" className="footer-social-link">
              <Phone size={18} />
            </a>
            <a 
              href="https://www.linkedin.com/in/sanjay-kumar-641725227/" 
              target="_blank" 
              rel="noreferrer" 
              className="footer-social-link"
            >
              <LinkedInIcon size={18} />
            </a>
          </div>
          <div className="footer-copy">
            © {new Date().getFullYear()} Sanjay Kumar S. Built with React JS & Vanilla CSS. All Rights Reserved.
          </div>
        </div>
      </footer>

      {/* Project details modal */}
      {selectedProject && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(5, 5, 8, 0.9)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 2000,
          padding: '20px'
        }} onClick={() => setSelectedProject(null)}>
          <div className="glass-panel animate-fade-in-up" style={{
            maxWidth: '650px',
            width: '100%',
            overflowY: 'auto',
            maxHeight: '90vh',
            background: 'var(--bg-secondary)',
            borderColor: 'rgba(0, 242, 254, 0.2)',
            boxShadow: '0 0 40px rgba(0, 242, 254, 0.15)'
          }} onClick={(e) => e.stopPropagation()}>
            <div style={{ position: 'relative', width: '100%', height: '280px' }}>
              <img src={selectedProject.image} alt={selectedProject.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <button 
                onClick={() => setSelectedProject(null)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  background: 'rgba(10, 10, 15, 0.8)',
                  color: 'var(--text-primary)',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
              >
                <X size={18} />
              </button>
            </div>
            <div style={{ padding: '30px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
                <h3 style={{ fontSize: '1.6rem', fontWeight: 800 }}>{selectedProject.title}</h3>
                <span className="project-tech-badge">{selectedProject.tech}</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '20px' }}>
                {selectedProject.details}
              </p>
              
              <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)', marginBottom: '12px', fontWeight: 700 }}>Key Technologies Used</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                {selectedProject.tags.map((tag, idx) => (
                  <span className="skill-tag" key={idx} style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}>{tag}</span>
                ))}
              </div>

              {selectedProject.id === 'kickcraft' && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '16px',
                  background: 'rgba(0, 242, 254, 0.04)',
                  border: '1px solid rgba(0, 242, 254, 0.1)',
                  borderRadius: 'var(--radius-md)',
                  marginBottom: '20px'
                }}>
                  <Terminal size={20} style={{ color: 'var(--color-cyan)', flexShrink: 0 }} />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    This project was built locally. The codebase exists in the parent workspace directory.
                  </span>
                </div>
              )}

              <div style={{ display: 'flex', gap: '12px' }}>
                <button className="btn btn-cyan" onClick={() => setSelectedProject(null)} style={{ flex: 1 }}>
                  Close Showcase
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
