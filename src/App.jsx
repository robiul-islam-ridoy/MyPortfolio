import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Terminal, 
  Code, 
  Database, 
  Globe, 
  Mail, 
  MapPin, 
  Phone, 
  ExternalLink, 
  Linkedin, 
  Github, 
  Lock,
  Cpu,
  Server,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setIsMenuOpen(false);
    }
  };

  const NavLink = ({ id, label }) => (
    <button 
      onClick={() => scrollToSection(id)}
      className={`text-sm font-mono tracking-wider transition-colors duration-300 ${
        activeSection === id ? 'text-emerald-400' : 'text-slate-400 hover:text-emerald-300'
      }`}
    >
      <span className="text-emerald-500 mr-1">0{['home','skills','projects','education','contact'].indexOf(id) + 1}.</span>
      {label}
    </button>
  );

  return (
    <div className="bg-slate-950 min-h-screen text-slate-200 selection:bg-emerald-500/30 px-4 md:px-8 selection:text-emerald-200 font-sans">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/90 backdrop-blur-md border-b border-emerald-900/30 py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => scrollToSection('home')}>
            <div className="relative">
              <Shield className="w-8 h-8 text-emerald-500 transition-transform group-hover:rotate-12" />
              <div className="absolute inset-0 bg-emerald-500 blur-lg opacity-20 group-hover:opacity-40 transition-opacity"></div>
            </div>
            <span className="font-bold text-xl tracking-tighter text-slate-100">
              ROBIUL<span className="text-emerald-500"></span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8">
            <NavLink id="home" label="Start" />
            <NavLink id="skills" label="Capabilities" />
            <NavLink id="projects" label="Projects" />
            <NavLink id="education" label="Intel" />
            <NavLink id="contact" label="Comms" />
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-emerald-500" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-slate-900 border-b border-emerald-900/30 p-6 flex flex-col gap-4 shadow-xl">
            <NavLink id="home" label="Start" />
            <NavLink id="skills" label="Capabilities" />
            <NavLink id="projects" label="Projects" />
            <NavLink id="education" label="Intel" />
            <NavLink id="contact" label="Comms" />
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
        {/* Background Grid Effect */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20"></div>
        
        <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/20 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Open to Opportunities
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-slate-100 mb-6 tracking-tight leading-tight">
              Securing the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">Digital Frontier</span>
            </h1>
            
            <p className="text-lg text-slate-400 mb-8 max-w-lg leading-relaxed">
              I am <strong className="text-emerald-400">Robiul Islam</strong>, a Cybersecurity Major and Software Engineer specializing in Penetration Testing, Vulnerability Research, and Secure Application Development.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button onClick={() => scrollToSection('contact')} className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-lg transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center gap-2">
                <Terminal size={20} />
                Initialize Contact
              </button>
              <a href="https://github.com/robiul-islam-ridoy" target="_blank" rel="noreferrer" className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-lg border border-slate-700 hover:border-emerald-500/50 transition-all flex items-center gap-2">
                <Github size={20} />
                GitHub
              </a>
            </div>
          </div>

          {/* Terminal Mockup */}
          <div className="relative group hidden md:block">
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative bg-slate-900 rounded-lg border border-slate-800 p-4 font-mono text-sm shadow-2xl">
              <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="ml-2 text-slate-500 text-xs">robiul@kali-linux:~</span>
              </div>
              <div className="space-y-2">
                <div className="flex">
                  <span className="text-emerald-500 mr-2">➜</span>
                  <span className="text-cyan-400">whoami</span>
                </div>
                <div className="text-slate-300 pl-6 mb-4">
                  "Penetration Tester & Vulnerability Researcher"
                </div>
                
                <div className="flex">
                  <span className="text-emerald-500 mr-2">➜</span>
                  <span className="text-cyan-400">cat skills.txt</span>
                </div>
                <div className="text-slate-300 pl-6 mb-4 grid grid-cols-2 gap-x-8">
                  <span>• Burp Suite Pro</span>
                  <span>• Python/Java</span>
                  <span>• OWASP Top 10</span>
                  <span>• HIPAA/GDPR</span>
                </div>

                <div className="flex">
                  <span className="text-emerald-500 mr-2">➜</span>
                  <span className="text-cyan-400">run achievements.exe</span>
                </div>
                <div className="text-yellow-400 pl-6">
                  [SUCCESS] Finalist HackerOne Bug Hunt 2026<br/>
                  [SUCCESS] Advent of Cyber 2024 Certification
                </div>
                
                <div className="flex mt-2">
                  <span className="text-emerald-500 mr-2">➜</span>
                  <span className="animate-pulse">_</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-600">
          <ChevronDown size={32} />
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-16">
            <span className="text-emerald-500 font-mono text-xl">02.</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-100">Core Capabilities</h2>
            <div className="h-px bg-slate-800 flex-grow max-w-xs"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Security Tools */}
            <div className="bg-slate-950 p-8 rounded-xl border border-slate-800 hover:border-emerald-500/50 transition-all group">
              <div className="w-12 h-12 bg-emerald-900/20 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Lock className="text-emerald-400" size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-100 mb-4">Security Arsenal</h3>
              <div className="flex flex-wrap gap-2">
                {['Burp Suite Pro', 'Nmap', 'Amass', 'Sqlmap', 'Postman', 'Ffuf', 'Nuclei', 'Naabu', 'Ghauri'].map((tool) => (
                  <span key={tool} className="px-3 py-1 bg-slate-900 border border-slate-700 rounded-md text-xs font-mono text-emerald-400">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Programming */}
            <div className="bg-slate-950 p-8 rounded-xl border border-slate-800 hover:border-cyan-500/50 transition-all group">
              <div className="w-12 h-12 bg-cyan-900/20 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Code className="text-cyan-400" size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-100 mb-4">Development</h3>
              <ul className="space-y-3 text-slate-400">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>Java (Swing, SpringBoot)</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>JavaScript / React</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>Python Scripting</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>SQL / Firebase</li>
              </ul>
            </div>

            {/* Expertise */}
            <div className="bg-slate-950 p-8 rounded-xl border border-slate-800 hover:border-purple-500/50 transition-all group">
              <div className="w-12 h-12 bg-purple-900/20 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Shield className="text-purple-400" size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-100 mb-4">Areas of Expertise</h3>
              <ul className="space-y-3 text-slate-400">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-purple-400 rounded-full"></span>Penetration Testing</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-purple-400 rounded-full"></span>Vuln Research (IDOR, XSS, CSRF)</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-purple-400 rounded-full"></span>Risk Management (NIST)</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-purple-400 rounded-full"></span>Compliance (HIPAA, GDPR)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-16">
            <span className="text-emerald-500 font-mono text-xl">03.</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-100">Featured Projects</h2>
            <div className="h-px bg-slate-800 flex-grow max-w-xs"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {[
              {
                title: 'KhaddoBondhu',
                desc: 'Leftover Food Sharing App focusing on reducing waste. Built with robust access controls.',
                tech: ['Java', 'Firebase', 'Google Maps API', 'Gradle'],
                security: ['Privilege Escalation Countermeasures', 'Robust Access Control', 'Race Condition Handling', 'Input Validation'],
                link: 'https://github.com/robiul-islam-ridoy/KhaddoBondhu'
              },
              {
                title: 'AddaBuzz',
                desc: 'Lightweight messaging app built for seamless, secure conversations.',
                tech: ['Java', 'Firebase', 'Cloudinary', 'Material Design'],
                security: ['Privilege Escalation Countermeasures', 'Robust Access Control', 'Input Validation & Sanitization'],
                link: 'https://github.com/robiul-islam-ridoy/AddaBuzz'
              },
              {
                title: 'Employee Management',
                desc: 'Desktop application for managing organizational resources efficiently.',
                tech: ['Java', 'Swing', 'MySQL'],
                security: ['Privilege Escalation Countermeasures', 'Robust Access Control', 'Input Validation'],
                link: 'https://github.com/robiul-islam-ridoy/EmployeeManagementSystem'
              },
              {
                title: 'BaliBaBa',
                desc: 'A simple E-commerce web application.',
                tech: ['JavaScript', 'Node JS', 'Express JS', 'Firebase'],
                security: ['Secure Authentication', 'Data Protection'],
                link: 'https://github.com/robiul-islam-ridoy/BaliBaBa'
              }
            ].map((project, idx) => (
              <div key={idx} className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800 hover:border-emerald-500/30 transition-all flex flex-col">
                <div className="p-8 flex-grow">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">
                      {project.title}
                    </h3>
                    <a href={project.link} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-emerald-400 transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                  <p className="text-slate-400 mb-6">{project.desc}</p>
                  
                  <div className="mb-6">
                    <h4 className="text-xs font-bold text-emerald-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <Shield size={12} /> Security Implemented
                    </h4>
                    <ul className="grid grid-cols-1 gap-1">
                      {project.security.map((sec, i) => (
                        <li key={i} className="text-xs text-slate-300 flex items-center gap-2">
                          <span className="w-1 h-1 bg-emerald-500 rounded-full"></span>
                          {sec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="px-8 py-4 bg-slate-950 border-t border-slate-800">
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-mono text-cyan-400">
                    {project.tech.map(t => <span key={t}>{t}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section id="education" className="py-24 bg-slate-900/30">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="flex items-center gap-4 mb-16">
            <span className="text-emerald-500 font-mono text-xl">04.</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-100">Intel & Education</h2>
            <div className="h-px bg-slate-800 flex-grow max-w-xs"></div>
          </div>

          <div className="relative border-l border-emerald-900 ml-3 space-y-12">
            
            {/* Education */}
            <div className="relative pl-8">
              <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-slate-950"></span>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                <h3 className="text-xl font-bold text-slate-100">Daffodil International University</h3>
                <span className="text-sm font-mono text-emerald-500">2022 – 2026 (Expected)</span>
              </div>
              <p className="text-slate-300 font-medium mb-1">B.Sc. in Software Engineering</p>
              <p className="text-sm text-slate-400 italic">Major in Cybersecurity</p>
            </div>

            {/* Achievement */}
            <div className="relative pl-8">
              <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-yellow-500 ring-4 ring-slate-950"></span>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                <h3 className="text-xl font-bold text-slate-100">HackerOne Bug Hunt 2026</h3>
                <span className="text-sm font-mono text-yellow-500">Finalist</span>
              </div>
              <p className="text-slate-400">Selected for On-site Hacking Contest & Security Conference.</p>
            </div>

            {/* Certs */}
            <div className="relative pl-8">
              <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-purple-500 ring-4 ring-slate-950"></span>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                <h3 className="text-xl font-bold text-slate-100">Advent of Cyber 2024</h3>
                <span className="text-sm font-mono text-purple-400">Certification</span>
              </div>
              <p className="text-slate-400 mb-2">TryHackMe Credential</p>
              <div className="flex flex-wrap gap-2">
                {['Threat Intel', 'Network Security', 'Web App Security', 'Cloud Security'].map(s => (
                  <span key={s} className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-300">{s}</span>
                ))}
              </div>
              <a href="https://tryhackme.com/certificate/THM-S7CYYUZ11C" className="inline-flex items-center gap-1 text-emerald-500 text-sm mt-3 hover:underline">
                View Credential <ExternalLink size={12} />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 text-center">
        <div className="container mx-auto px-6 max-w-2xl">
          <p className="text-emerald-500 font-mono mb-4">05. What's Next?</p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-6">Get In Touch</h2>
          <p className="text-lg text-slate-400 mb-12">
            I am currently looking for new opportunities in Penetration Testing and Secure Software Engineering. 
            Whether you have a question or just want to say hi, my inbox is always open.
          </p>
          
          <div className="grid md:grid-cols-2 gap-4 mb-12 text-left">
            <a href="mailto:robiulislamhr.bd@gmail.com" className="flex items-center gap-4 p-4 bg-slate-900 rounded-lg border border-slate-800 hover:border-emerald-500/50 transition-all group">
              <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                <Mail className="text-emerald-500" size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold">Email</p>
                <p className="text-slate-300">robiulislamhr.bd@gmail.com</p>
              </div>
            </a>
            
            <a href="tel:+8801753436602" className="flex items-center gap-4 p-4 bg-slate-900 rounded-lg border border-slate-800 hover:border-emerald-500/50 transition-all group">
              <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                <Phone className="text-emerald-500" size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold">Phone</p>
                <p className="text-slate-300">+8801753436602</p>
              </div>
            </a>
            
            <a href="https://www.linkedin.com/in/robiul-islam-ridoy/" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 bg-slate-900 rounded-lg border border-slate-800 hover:border-emerald-500/50 transition-all group">
              <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                <Linkedin className="text-emerald-500" size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold">LinkedIn</p>
                <p className="text-slate-300">Connect Profile</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 bg-slate-900 rounded-lg border border-slate-800">
              <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center">
                <MapPin className="text-emerald-500" size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold">Location</p>
                <p className="text-slate-300">Daudkandi, Cumilla, BD</p>
              </div>
            </div>
          </div>

          <a href="mailto:robiulislamhr.bd@gmail.com" className="inline-block px-8 py-4 bg-transparent border border-emerald-500 text-emerald-500 hover:bg-emerald-500/10 font-mono rounded transition-colors">
            Say Hello
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-slate-500 text-sm bg-slate-950">
        <div className="flex justify-center gap-6 mb-4">
          <a href="https://github.com/robiul-islam-ridoy" className="hover:text-emerald-500 transition-colors"><Github size={18} /></a>
          <a href="https://www.linkedin.com/in/robiul-islam-ridoy/" className="hover:text-emerald-500 transition-colors"><Linkedin size={18} /></a>
        </div>
        <p>Designed & Built by Robiul Islam</p>
      </footer>
    </div>
  );
};

export default App;