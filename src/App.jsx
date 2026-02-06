import React, { useState, useEffect, useRef } from 'react';
import { 
  Github, Linkedin, Mail, Smartphone, MapPin, 
  ChevronDown, ExternalLink, Code, Database, 
  Terminal, Layers, Globe, Cpu, Moon, Sun, 
  Download, Briefcase, GraduationCap, Star, GitFork,
  Menu, X, ArrowUp
} from 'lucide-react';

// --- DATA & CONFIG ---
const PERSONAL_INFO = {
  name: "Yair Gabriel Pereda Alvarado",
  role: "Desarrollador de Software & Estudiante de Ing. de Sistemas",
  email: "yairperedaalvarado@gmail.com",
  phone: "+51 914 911 135",
  linkedin: "https://www.linkedin.com/in/yair-pereda-alvarado-831a1333b",
  github: "https://github.com/Gaaab07",
  location: "Lima, Perú",
  about: "Estudiante responsable y proactivo con experiencia en desarrollo web y programación en múltiples lenguajes (Java, C#, PHP, JavaScript, SQL). Apasionado por la metodología SCRUM, el trabajo en equipo y la creación de soluciones innovadoras que generen impacto."
};

// Descripciones personalizadas para sobreescribir las de GitHub si es necesario
const CUSTOM_PROJECT_DESCRIPTIONS = {
  "Historial-M-dico-y-Veterinaria-": "Este proyecto implementa un sistema para la gestión eficiente de historiales médicos y veterinarios, utilizando tecnologías como ETL, SQL Server y una interfaz gráfica desarrollada en C#.",
  "Alas": "Plataforma web educativa o sistema de gestión (Descripción pendiente de actualizar en GitHub).",
  "Budget-Easy-Compose": "Aplicación Android desarrollada con Jetpack Compose para la gestión de presupuestos y finanzas personales."
};
const CUSTOM_PROJECT_LINKS = {
  "Alas": "https://alas-store.vercel.app/"
};

const SKILLS = {
  languages: [
    { name: "JavaScript", level: 95, icon: <Code className="w-5 h-5" /> },
    { name: "Java", level: 80, icon: <Cpu className="w-5 h-5" /> },
    { name: "PHP", level: 80, icon: <Globe className="w-5 h-5" /> },
    { name: "C#", level: 80, icon: <Terminal className="w-5 h-5" /> },
    { name: "SQL", level: 85, icon: <Database className="w-5 h-5" /> },
  ],
  frameworks: [
    { name: "React", level: 85, icon: <Code className="w-5 h-5" /> },
    { name: "Spring Boot", level: 75, icon: <Layers className="w-5 h-5" /> },
    { name: ".NET", level: 75, icon: <Layers className="w-5 h-5" /> },
    { name: "Tailwind CSS", level: 90, icon: <Code className="w-5 h-5" /> },
  ],
  tools: [
    { name: "Git/GitHub", level: 90, icon: <Github className="w-5 h-5" /> },
    { name: "Docker", level: 60, icon: <Layers className="w-5 h-5" /> },
    { name: "AWS", level: 50, icon: <Briefcase className="w-5 h-5" /> },
  ]
};

const EXPERIENCE = [
  {
    company: "REXHA INMOBILIARIA SAC",
    role: "Practicante de Programación",
    period: "Marzo 2025 – Julio 2025",
    achievements: [
      "Desarrollé la página web empresarial optimizando funcionalidad y estructura.",
      "Implementé chatbot con IA (Tidio) cubriendo el 90% de las páginas.",
      "Mejoré la interfaz visual de la ONG ZUMATE, incrementando la calidad visual en un 40%."
    ]
  }
];

const EDUCATION = [
  {
    institution: "Universidad Privada del Norte",
    degree: "Ingeniería de Sistemas Computacionales",
    period: "Marzo 2022 – Actualidad",
    status: "8vo Ciclo"
  },
  {
    institution: "AWS Academy",
    degree: "AWS Academy Cloud Foundations",
    period: "Enero 2025 – Julio 2025",
    status: "Certificado"
  }
];

// --- COMPONENTS ---

const SectionHeading = ({ title, subtitle }) => (
  <div className="mb-12 text-center">
    <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600 dark:from-blue-400 dark:to-purple-500 mb-4 inline-block">
      {title}
    </h2>
    <div className="h-1 w-20 bg-blue-500 mx-auto rounded-full mb-4"></div>
    <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
      {subtitle}
    </p>
  </div>
);

const Card = ({ children, className = "" }) => (
  <div className={`bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-slate-700 ${className}`}>
    {children}
  </div>
);

// --- MAIN APPLICATION ---

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [repos, setRepos] = useState([]);
  const [loadingRepos, setLoadingRepos] = useState(true);

  // Handle Dark Mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Handle Scroll Navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch GitHub Repos (MODIFICADO PARA FILTRAR SOLO LOS 3 PROYECTOS)
  useEffect(() => {
    const targetProjects = [
      "Historial-M-dico-y-Veterinaria-",
      "Alas",
      "Budget-Easy-Compose"
    ];

    fetch('https://api.github.com/users/Gaaab07/repos')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          // Filtramos solo los proyectos que coincidan con los nombres deseados
          const filtered = data.filter(repo => targetProjects.includes(repo.name));
          
          // Opcional: Ordenarlos según el orden del array `targetProjects`
          const ordered = targetProjects.map(name => filtered.find(repo => repo.name === name)).filter(item => item !== undefined);
          
          setRepos(ordered);
        }
        setLoadingRepos(false);
      })
      .catch(err => {
        console.error("Error fetching repos:", err);
        setLoadingRepos(false);
      });
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { name: 'Inicio', id: 'hero' },
    { name: 'Sobre Mí', id: 'about' },
    { name: 'Experiencia', id: 'experience' },
    { name: 'Habilidades', id: 'skills' },
    { name: 'Proyectos', id: 'projects' },
    { name: 'Contacto', id: 'contact' },
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-slate-900 text-slate-50' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* 1. NAVBAR */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="font-bold text-2xl tracking-tighter flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <span className="text-blue-600 dark:text-blue-400">&lt;</span>
            YairDev
            <span className="text-blue-600 dark:text-blue-400">/&gt;</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button 
                key={link.name} 
                onClick={() => scrollToSection(link.id)}
                className="text-sm font-medium hover:text-blue-500 transition-colors"
              >
                {link.name}
              </button>
            ))}
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-slate-600" />}
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <button onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-slate-600" />}
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-slate-900 shadow-lg py-4 px-6 flex flex-col space-y-4 border-t dark:border-slate-800 animate-in slide-in-from-top-5">
            {navLinks.map((link) => (
              <button 
                key={link.name} 
                onClick={() => scrollToSection(link.id)}
                className="text-left py-2 border-b border-gray-100 dark:border-slate-800 last:border-0"
              >
                {link.name}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* 2. HERO SECTION */}
      <section id="hero" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl -z-10"></div>

        <div className="container mx-auto px-6 text-center">
          <div className="mb-6 inline-flex items-center px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400 text-sm font-medium">
            <span className="flex h-2 w-2 rounded-full bg-blue-500 mr-2 animate-ping"></span>
            Disponible para trabajar
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            Hola, soy <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">Yair Pereda</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto h-16 md:h-auto">
            {PERSONAL_INFO.role} transformando ideas en realidad mediante código limpio y eficiente.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => scrollToSection('projects')}
              className="px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all transform hover:scale-105 shadow-lg shadow-blue-500/25 flex items-center gap-2"
            >
              Ver Proyectos <Code size={18} />
            </button>
            {/* BOTÓN CV ACTUALIZADO CON TARGET_BLANK */}
            <a 
              href="/public/cv.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-3 rounded-full border border-gray-300 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-800 transition-all flex items-center gap-2"
            >
              Descargar CV <Download size={18} />
            </a>
          </div>

          <div className="mt-12 flex justify-center space-x-6">
            {[
              { icon: <Github size={24} />, url: PERSONAL_INFO.github },
              { icon: <Linkedin size={24} />, url: PERSONAL_INFO.linkedin },
              { icon: <Mail size={24} />, url: `mailto:${PERSONAL_INFO.email}` }
            ].map((social, i) => (
              <a 
                key={i} 
                href={social.url} 
                target="_blank" 
                rel="noreferrer"
                className="text-gray-500 hover:text-blue-500 dark:hover:text-blue-400 transition-colors transform hover:-translate-y-1"
              >
                {social.icon}
              </a>
            ))}
          </div>

          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ChevronDown className="text-gray-400" size={32} />
          </div>
        </div>
      </section>

      {/* 3. SOBRE MÍ */}
      <section id="about" className="py-20 bg-gray-50 dark:bg-slate-950/50">
        <div className="container mx-auto px-6">
          <SectionHeading title="Sobre Mí" subtitle="Conoce un poco más sobre mi trayectoria y pasión por la tecnología." />
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative group">
              {/* Fondo decorativo con gradiente */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl transform rotate-3 group-hover:rotate-6 transition-transform opacity-70 blur-sm"></div>
              
              {/* Container de la imagen */}
              <div className="relative bg-slate-900 rounded-2xl p-1 overflow-hidden">
                <img 
                  src="/public/foto1.png" 
                  alt="Yair Pereda" 
                  className="w-full h-auto aspect-square object-cover rounded-xl transition-all duration-500"
                />
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Ingeniero de Sistemas en formación con pasión por el desarrollo
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {PERSONAL_INFO.about}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
                    <Code size={20} />
                  </div>
                  <span className="font-medium">Clean Code</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg text-purple-600 dark:text-purple-400">
                    <Layers size={20} />
                  </div>
                  <span className="font-medium">Metodología Ágil</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg text-green-600 dark:text-green-400">
                    <Globe size={20} />
                  </div>
                  <span className="font-medium">Full Stack Dev</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg text-yellow-600 dark:text-yellow-400">
                    <Star size={20} />
                  </div>
                  <span className="font-medium">Aprendizaje Continuo</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. EXPERIENCIA */}
      <section id="experience" className="py-20">
        <div className="container mx-auto px-6">
          <SectionHeading title="Experiencia Laboral" subtitle="Mi trayectoria profesional y contribuciones en empresas." />
          
          <div className="max-w-3xl mx-auto">
            <div className="relative border-l-2 border-blue-200 dark:border-slate-700 ml-4 md:ml-0 pl-8 md:pl-0 space-y-12">
              {EXPERIENCE.map((exp, idx) => (
                <div key={idx} className="relative md:flex items-start group">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[41px] md:left-1/2 md:-translate-x-1/2 mt-1.5 w-6 h-6 rounded-full border-4 border-white dark:border-slate-900 bg-blue-500 z-10 shadow-md"></div>
                  
                  {/* Date (Desktop Left) */}
                  <div className="hidden md:block md:w-1/2 md:pr-12 text-right">
                    <span className="inline-block px-4 py-1 rounded-full text-sm font-semibold bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300">
                      {exp.period}
                    </span>
                  </div>

                  {/* Content (Desktop Right / Mobile) */}
                  <div className="md:w-1/2 md:pl-12">
                    <Card className="p-6 relative">
                      {/* Mobile Date */}
                      <span className="md:hidden inline-block px-3 py-1 mb-3 rounded-full text-xs font-semibold bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300">
                        {exp.period}
                      </span>
                      
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">{exp.role}</h3>
                      <h4 className="text-blue-600 dark:text-blue-400 font-medium mb-4">{exp.company}</h4>
                      
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                            <span className="mr-2 mt-1.5 text-green-500 flex-shrink-0">✓</span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. EDUCACIÓN */}
      <section id="education" className="py-20 bg-gray-50 dark:bg-slate-950/50">
        <div className="container mx-auto px-6">
          <SectionHeading title="Educación" subtitle="Mi formación académica y certificaciones." />
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {EDUCATION.map((edu, idx) => (
              <Card key={idx} className="p-6 flex items-start gap-4 hover:-translate-y-2 transition-transform">
                <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg text-purple-600 dark:text-purple-400">
                  <GraduationCap size={28} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">{edu.institution}</h3>
                  <p className="text-blue-600 dark:text-blue-400 font-medium">{edu.degree}</p>
                  <div className="flex items-center gap-3 mt-2 text-sm text-gray-500 dark:text-gray-400">
                    <span>{edu.period}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                    <span className="text-green-600 dark:text-green-400">{edu.status}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 6. HABILIDADES */}
      <section id="skills" className="py-20">
        <div className="container mx-auto px-6">
          <SectionHeading title="Habilidades Técnicas" subtitle="Tecnologías y herramientas que domino." />
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Languages */}
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
                <Code className="text-blue-500" /> Lenguajes
              </h3>
              <div className="space-y-4">
                {SKILLS.languages.map((skill) => (
                  <div key={skill.name} className="group">
                    <div className="flex justify-between mb-1">
                      <span className="font-medium flex items-center gap-2 text-gray-700 dark:text-gray-300">
                        {skill.icon} {skill.name}
                      </span>
                      <span className="text-sm text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-1000 ease-out group-hover:w-full"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Frameworks */}
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
                <Layers className="text-purple-500" /> Frameworks
              </h3>
              <div className="space-y-4">
                {SKILLS.frameworks.map((skill) => (
                  <div key={skill.name} className="group">
                    <div className="flex justify-between mb-1">
                      <span className="font-medium flex items-center gap-2 text-gray-700 dark:text-gray-300">
                        {skill.icon} {skill.name}
                      </span>
                      <span className="text-sm text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-400 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
                <Terminal className="text-green-500" /> Herramientas
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {SKILLS.tools.map((skill) => (
                  <Card key={skill.name} className="p-4 flex flex-col items-center justify-center gap-2 hover:border-green-500/50 transition-colors">
                    <div className="text-gray-600 dark:text-gray-300">
                      {skill.icon}
                    </div>
                    <span className="font-medium text-center text-sm">{skill.name}</span>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className={`w-1.5 h-1.5 rounded-full ${i < Math.floor(skill.level / 20) ? 'bg-green-500' : 'bg-gray-300 dark:bg-slate-600'}`}></div>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PROYECTOS */}
      <section id="projects" className="py-20 bg-gray-50 dark:bg-slate-950/50">
        <div className="container mx-auto px-6">
          <SectionHeading title="Proyectos Destacados" subtitle="Una selección de mis repositorios en GitHub." />
          
          {loadingRepos ? (
            <div className="grid md:grid-cols-3 gap-8">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-64 bg-gray-200 dark:bg-slate-800 rounded-xl animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {repos.length > 0 ? repos.map((repo) => (
                <Card key={repo.id} className="flex flex-col h-full group overflow-hidden">
                  <div className="h-2 bg-gradient-to-r from-blue-500 to-purple-500"></div>
                  <div className="p-6 flex-grow flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-2 bg-slate-100 dark:bg-slate-700 rounded-lg">
                        <Code size={24} className="text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="flex gap-3 text-gray-500 text-sm">
                        <span className="flex items-center gap-1"><Star size={14} /> {repo.stargazers_count}</span>
                        <span className="flex items-center gap-1"><GitFork size={14} /> {repo.forks_count}</span>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-2 group-hover:text-blue-500 transition-colors">
                      {repo.name}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3 flex-grow">
                      {/* Aquí usamos la descripción personalizada si existe, sino la de GitHub */}
                      {CUSTOM_PROJECT_DESCRIPTIONS[repo.name] || repo.description || "Sin descripción disponible."}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {repo.language && (
                        <span className="px-3 py-1 text-xs rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 font-medium">
                          {repo.language}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex gap-3 pt-4 border-t border-gray-100 dark:border-slate-700">
                      <a 
                        href={repo.html_url} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-gray-900 dark:bg-white text-white dark:text-slate-900 font-medium text-sm hover:opacity-90 transition-opacity"
                      >
                        <Github size={16} /> Código
                      </a>
                      {(repo.homepage || CUSTOM_PROJECT_LINKS[repo.name]) && (
  <a 
    href={CUSTOM_PROJECT_LINKS[repo.name] || repo.homepage} 
    target="_blank" 
    rel="noreferrer"
    className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border border-gray-300 dark:border-slate-600 hover:bg-gray-100 dark:hover:bg-slate-700 text-sm transition-colors"
  >
    <ExternalLink size={16} /> Demo
  </a>
)}
                    </div>
                  </div>
                </Card>
              )) : (
                <div className="col-span-3 text-center text-gray-500">
                  No se pudieron cargar los proyectos o no hay repositorios públicos.
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 8. CONTACTO */}
      <section id="contact" className="py-20 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -z-10"></div>

        <div className="container mx-auto px-6">
          <SectionHeading title="Contáctame" subtitle="¿Tienes un proyecto en mente? ¡Hablemos!" />
          
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-8">
              <h3 className="text-2xl font-bold mb-6">Información de Contacto</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-8">
                Estoy disponible para nuevas oportunidades laborales y proyectos freelance. 
                No dudes en contactarme.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Email</h4>
                    <p className="font-medium text-lg">{PERSONAL_INFO.email}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400">
                    <Smartphone size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Teléfono</h4>
                    <p className="font-medium text-lg">{PERSONAL_INFO.phone}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Ubicación</h4>
                    <p className="font-medium text-lg">{PERSONAL_INFO.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <Card className="p-8">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Nombre</label>
                    <input type="text" className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" placeholder="Tu nombre" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Email</label>
                    <input type="email" className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" placeholder="tu@email.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Mensaje</label>
                  <textarea rows="4" className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none" placeholder="¿Cómo puedo ayudarte?"></textarea>
                </div>
                <button className="w-full py-4 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg hover:opacity-90 transform active:scale-[0.98] transition-all shadow-lg shadow-blue-500/30">
                  Enviar Mensaje
                </button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800 pt-16 pb-8">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <div className="mb-4 md:mb-0 text-center md:text-left">
              <h2 className="text-2xl font-bold tracking-tighter mb-2">
                Yair Gabriel Pereda
              </h2>
              <p className="text-gray-500 text-sm">Desarrollador de Software</p>
            </div>
            
            <div className="flex space-x-6">
              {[
                { icon: <Github size={20} />, url: PERSONAL_INFO.github },
                { icon: <Linkedin size={20} />, url: PERSONAL_INFO.linkedin },
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.url} 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
          
          <div className="border-t border-gray-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} Yair Pereda. Todos los derechos reservados.</p>
            <p className="flex items-center mt-2 md:mt-0">
              
            </p>
          </div>
        </div>
      </footer>

      {/* Scroll to Top */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-8 right-8 p-3 rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 transition-all transform ${scrolled ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'} z-40`}
      >
        <ArrowUp size={24} />
      </button>

    </div>
  );
}