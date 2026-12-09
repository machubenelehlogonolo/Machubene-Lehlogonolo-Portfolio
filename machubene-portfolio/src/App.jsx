import React, { useState } from "react";
import {
  ArrowUpRight, Code2, BriefcaseBusiness, Wrench, Rocket,
  GraduationCap, Images, Mail, MapPin, ExternalLink, Award,
  House, Handshake, Database, Landmark, CalendarDays, Lightbulb,
  MessageCircle, Workflow, Globe, Cloud, TestTube, Laptop, Zap
} from "lucide-react";
import {
  SiHtml5, SiCss, SiBootstrap, SiTailwindcss, SiReact,
  SiNodedotjs, SiExpress, SiJavascript, SiPython, SiDotnet,
  SiMysql, SiMongodb, SiGit, SiGithub, SiDocker
} from "react-icons/si";
import { VscAzure, VscVscode } from "react-icons/vsc";
import Sidebar from "./components/Sidebar";

const skills = [
  { name: "JavaScript", category: "Languages", icon: SiJavascript, color: "#f7df1e" },
  { name: "Python", category: "Languages", icon: SiPython, color: "#3776ab" },
  { name: "C#", category: "Languages", icon: SiDotnet, color: "#512bd4" },
  { name: "React", category: "Web Tech", icon: SiReact, color: "#61dafb" },
  { name: "HTML5", category: "Web Tech", icon: SiHtml5, color: "#e34f26" },
  { name: "CSS", category: "Web Tech", icon: SiCss, color: "#1572b6" },
  { name: "Bootstrap", category: "Web Tech", icon: SiBootstrap, color: "#7952b3" },
  { name: "Tailwind CSS", category: "Web Tech", icon: SiTailwindcss, color: "#38bdf8" },
  { name: "Node.js", category: "Web Tech", icon: SiNodedotjs, color: "#5fa04e" },
  { name: "Express.js", category: "Web Tech", icon: SiExpress, color: "#ffffff" },
  { name: "SQL", category: "Databases", icon: Database, color: "#89c7ff" },
  { name: "MySQL", category: "Databases", icon: SiMysql, color: "#4479a1" },
  { name: "MongoDB", category: "Databases", icon: SiMongodb, color: "#47a248" },
  { name: "Azure", category: "Tools and Platforms", icon: VscAzure, color: "#0089d6" },
  { name: "Git", category: "Tools and Platforms", icon: SiGit, color: "#f05032" },
  { name: "GitHub", category: "Tools and Platforms", icon: SiGithub, color: "#ffffff" },
  { name: "Visual Studio Code", category: "Tools and Platforms", icon: VscVscode, color: "#007acc" },
  { name: "Docker", category: "Tools and Platforms", icon: SiDocker, color: "#2496ed" }
];

const skillCategories = ["All Skills", "Languages", "Web Tech", "Databases", "Tools and Platforms"];

const projects = [
  {
    title: "Developer Portfolio",
    type: "Personal Project",
    description: "A responsive portfolio built with React and Vite to present my background, technical skills, education, certificates, and contact details.",
    image: "/projects/portfolio-screenshot.png",
    imageAlt: "Screenshot of Machubene's developer portfolio About Me page",
    technologies: ["React", "JavaScript", "HTML5", "CSS3", "Vite"],
    link: "https://machubene-lehlogonolo-portfolio-rni.vercel.app/"
  }
];

const certificates = [
  {
    title: "IT Specialist - HTML and CSS",
    issuer: "Certiport, a Pearson VUE business",
    image: "/certificates/html-css.png",
    fullImage: true,
    squareImage: true,
    link: "https://www.credly.com/badges/a77bc371-3443-45f9-891e-6074b82f3942/public_url"
  },
  {
    title: "IT Specialist - Python",
    issuer: "Certiport, a Pearson VUE business",
    image: "/certificates/python.png",
    fullImage: true,
    squareImage: true,
    link: "https://www.credly.com/badges/6ae6c067-c095-42b3-b564-6785a2b5e341/public_url"
  },
  {
    title: "Microsoft Certified: Azure AI Cloud Developer Associate",
    issuer: "Microsoft",
    earnedOn: "November 11, 2026",
    credentialId: "72E85558242FD23C",
    certificationNumber: "341275-FFDEEM",
    image: "/certificates/azure-ai-associate.png",
    fullImage: true,
    link: "https://learn.microsoft.com/en-us/credentials/"
  },
  {
    title: "Microsoft Certified: Azure Data Fundamentals",
    issuer: "Microsoft",
    earnedOn: "June 8, 2026",
    credentialId: "B4F3F840D2C6F2F6",
    certificationNumber: "B04E95-86XEBB",
    image: "/certificates/azure-data-fundamentals.png",
    fullImage: true,
    link: "https://learn.microsoft.com/en-us/credentials/"
  }
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
  );
}

function Home({ setActivePage }) {
  return (
    <div className="home-page">
      <div className="welcome-icon"><Code2 size={23} /></div>
      <span className="eyebrow">GRADUATE SOFTWARE DEVELOPER</span>
      <h1>Welcome to <span>my portfolio!</span></h1>
      <p className="hero-description">
        Hello! I'm Machubene Lehlogonolo Samuel, a graduate software developer
        passionate about technology, programming and building useful software solutions.
      </p>
      <div className="hero-actions">
        <button className="primary-button" onClick={() => setActivePage("projects")}>
          Explore my projects <ArrowUpRight size={17} />
        </button>
        <button className="secondary-button" onClick={() => setActivePage("contact")}>
          Contact me
        </button>
      </div>

      <div className="quick-grid">
        <button className="quick-card" onClick={() => setActivePage("about")}>
          <GraduationCap />
          <strong>About me</strong>
          <span>Get to know me as a graduate developer</span>
        </button>
        <button className="quick-card" onClick={() => setActivePage("skills")}>
          <Wrench />
          <strong>Technical skills</strong>
          <span>Technologies and tools I use</span>
        </button>
        <button className="quick-card" onClick={() => setActivePage("projects")}>
          <Rocket />
          <strong>My projects</strong>
          <span>See what I have been building</span>
        </button>
        <button className="quick-card" onClick={() => setActivePage("education")}>
          <GraduationCap />
          <strong>My education</strong>
          <span>My academic journey</span>
        </button>
        <button className="quick-card" onClick={() => setActivePage("certificates")}>
          <Award />
          <strong>My certificates</strong>
          <span>Courses and achievements</span>
        </button>
      </div>

      <div className="feature-row">
        <span><Code2 size={17} /> Software Development</span>
        <span><Rocket size={17} /> Continuous Learning</span>
        <span><Wrench size={17} /> Problem Solving</span>
      </div>
    </div>
  );
}

function AboutMe() {
  return (
    <section className="content-page about-page">
      <div className="about-hero">
        <div className="about-intro">
          <span className="eyebrow">GET TO KNOW ME</span>
          <h1>
            Hello, I'm
            <span className="about-name">Machubene Lehlogonolo Samuel</span>
            <span className="about-role">A passionate developer</span>
          </h1>
          <p>
            A graduate software developer crafting useful digital experiences
            with code, creativity, and a commitment to continuous learning.
          </p>
          <div className="about-interests" aria-label="Areas of interest">
            <span>Graduate Software Developer</span>
            <span>Junior Software Developer</span>
            <span>Full-Stack Developer</span>
            <span>Front-End Developer</span>
            <span>Back-End Developer</span>
            <span>Web developer</span>
          </div>
        </div>

        <div className="about-visual" aria-hidden="true">
          <Laptop className="about-decoration about-laptop" size={32} />
          <Rocket className="about-decoration about-rocket" size={30} />
          <Zap className="about-decoration about-zap" size={29} />
          <div className="developer-card">
            <div className="developer-card-top">
              <span /><span /><span />
              <span className="developer-card-label">developer.js</span>
            </div>
            <pre><code>
              <span className="code-keyword">const</span> developer = {"{"}{"\n"}
              {"  "}name: <span className="code-string">"Machubene"</span>,{"\n"}
              {"  "}passion: <span className="code-string">"building"</span>,{"\n"}
              {"  "}focus: <span className="code-string">"software"</span>,{"\n"}
              {"  "}status: <span className="code-string">"learning"</span>{"\n"}
              {"};"}
            </code></pre>
          </div>
        </div>
      </div>

      <div className="note-card about-card">
        <strong>More about me</strong>
        <p>
          Passionate about software engineering, cloud technologies, and artificial intelligence, I strive to build efficient, user-centred solutions that solve real-world challenges. I am eager to contribute my skills, collaborate with talented teams, and continue growing as a technology professional.
        </p>
        <p>
          My interests include software development and web technologies. I am open to graduate and entry-level opportunities
          where I can learn, contribute, and grow as a developer.
        </p>
      </div>
    </section>
  );
}

function Skills() {
  const [activeCategory, setActiveCategory] = useState("All Skills");
  const visibleSkills = activeCategory === "All Skills"
    ? skills
    : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section className="content-page">
      <SectionHeading eyebrow="WHAT I WORK WITH" title="Technical Skills" description="Technologies and programming languages I am learning and using." />
      <div className="skill-categories" role="tablist" aria-label="Skill categories">
        {skillCategories.map((category) => (
          <button
            className={`skill-category ${activeCategory === category ? "active" : ""}`}
            key={category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="skills-grid">
        {visibleSkills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <div className="skill-symbol">
              <skill.icon size={44} color={skill.color} aria-hidden="true" />
            </div>
            <div><h3>{skill.name}</h3><p>{skill.category}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="content-page">
      <SectionHeading eyebrow="WHAT I'VE BUILT" title="My Projects" description="A selection of my academic, personal and practical development projects." />
      <div className="projects-grid projects-grid-single">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-art">
              {project.image
                ? <img src={project.image} alt={project.imageAlt} />
                : <Code2 size={34} />}
            </div>
            <div className="project-body">
              <span className="eyebrow">{project.type}</span>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <span className="project-tech-label">Core technologies</span>
              <div className="tag-list project-technologies">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
              {project.link && <a className="project-link" href={project.link} target="_blank" rel="noreferrer">View project <ExternalLink size={15} /></a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="content-page">
      <header className="education-hero">
        <GraduationCap className="education-hero-icon" size={42} aria-hidden="true" />
        <h1>EDUCATIONAL BACKGROUND</h1>
        <p>Academic foundation and qualifications</p>
      </header>
      <div className="education-frame">
        <article className="education-card">
          <h2>Occupational Certificate in Software Development</h2>
          <div className="education-details">
            <p className="education-institution"><Landmark size={19} /><strong>CTU Training Solutions</strong></p>
            <p><MapPin size={16} /><span>Boksburg</span></p>
            <p><CalendarDays size={16} /><span>Expected graduation: May 2027</span></p>
            <p><GraduationCap size={17} /><span>Undergraduate Program</span></p>
          </div>
        </article>
      </div>
      <section className="academic-foundation" aria-labelledby="academic-foundation-title">
        <h2 className="academic-foundation-heading" id="academic-foundation-title">
          <Lightbulb size={20} />
          Academic Foundation
        </h2>
        <div className="academic-foundation-content">
          <p>The program develops a foundation in:</p>
          <ul>
            <li><span className="foundation-topic-icon"><Code2 size={16} /></span>Programming Fundamentals</li>
            <li><span className="foundation-topic-icon"><Workflow size={16} /></span>Software Development Principles</li>
            <li><span className="foundation-topic-icon"><Globe size={16} /></span>Web Development</li>
            <li><span className="foundation-topic-icon"><Database size={16} /></span>Database Development</li>
            <li><span className="foundation-topic-icon"><Cloud size={16} /></span>Cloud and Emerging Technologies</li>
            <li><span className="foundation-topic-icon"><TestTube size={16} /></span>Software Testing and Quality Assurance</li>
            <li><span className="foundation-topic-icon"><BriefcaseBusiness size={16} /></span>Professional and Workplace Skills</li>
           </ul>
        </div>
      </section>
    </section>
  );
}

function Certificates() {
  return (
    <section className="content-page">
      <SectionHeading eyebrow="MY ACHIEVEMENTS" title="Certificates" description="Certificates and courses I have completed as I continue learning and growing as a developer." />
      <div className="certificates-grid">
        {certificates.map((certificate) => (
          <a 
            className="certificate-card"
            href={certificate.link}
            target="_blank"
            rel="noreferrer"
            key={certificate.title}
            aria-label={`View ${certificate.title} on Credly`}
          >
            <div className="certificate-card-heading">
              {!certificate.fullImage && <img className="certificate-badge" src={certificate.image} alt={`${certificate.title} badge`} />}
              <span className="certificate-issuer">{certificate.issuer}</span>
            </div>
            {certificate.fullImage && <img className={`certificate-full-image${certificate.squareImage ? " certificate-full-image-square" : ""}`} src={certificate.image} alt={`${certificate.title} certificate`} />}
            <h2>{certificate.title}</h2>
            {certificate.earnedOn && <p className="certificate-earned">Earned {certificate.earnedOn}</p>}
            {(certificate.credentialId || certificate.certificationNumber) && (
              <dl className="certificate-credentials">
                {certificate.credentialId && <div><dt>Credential ID</dt><dd>{certificate.credentialId}</dd></div>}
                {certificate.certificationNumber && <div><dt>Certification number</dt><dd>{certificate.certificationNumber}</dd></div>}
              </dl>
            )}
            <span className="certificate-link">View verified certificate <ExternalLink size={15} /></span>
          </a>
        ))}
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="content-page">
      <SectionHeading eyebrow="MY DEVELOPMENT STORY" title="Journey Gallery" description="A place to share milestones, events, certificates and moments from your learning journey." />
      <div className="empty-gallery"><Images size={36} /><h2>Your journey starts here</h2><p>Add photos from coding events, certificates, projects, workshops or milestones.</p></div>
    </section>
  );
}

function Contact() {
  return (
    <section className="content-page">
      <header className="contact-hero">
        <div className="contact-hero-icon"><Mail size={26} /></div>
        <h1>Get in Touch</h1>
        <p>Let's connect and discuss opportunities</p>
      </header>

      <section className="contact-details-panel" aria-label="Contact details">
        <a className="contact-info-item" href="mailto:thokilehlohonolo@gmail.com">
          <span className="contact-info-icon"><Mail size={20} /></span>
          <span className="contact-info-copy">
            <span>Email</span>
            <strong>thokilehlohonolo@gmail.com</strong>
          </span>
        </a>
        <div className="contact-info-item">
          <span className="contact-info-icon"><MapPin size={20} /></span>
          <span className="contact-info-copy">
            <span>Location</span>   
            <strong>Boksburg, GP, South Africa</strong>
          </span>
        </div>
      </section>

      <section className="availability-panel">
        <h2 className="experience-panel-heading"><BriefcaseBusiness size={22} />Professional Availability</h2>
        <ul className="availability-list">
          <li><Rocket size={19} /><span>Open to graduate programmes and entry-level opportunities</span></li>
          <li><Handshake size={19} /><span>Available for software development and web development projects</span></li>
          <li><MessageCircle size={19} /><span>Interested in cloud, AI, and Software development roles</span></li>
          <li><GraduationCap size={19} /><span>Open to collaboration, networking, and technical discussions</span></li>
        </ul>
      </section>
    </section>
  );
}


const pages = {
  home: {
    title: "Welcome to My Portfolio",
    component: Home
  },
  about: {
    title: "About Me",
    component: AboutMe
  },
  skills: {
    title: "My Technical Skills",
    component: Skills
  },
  projects: {
    title: "My Projects",
    component: Projects
  },
  education: {
    title: "My Education",
    component: Education
  },
  certificates: {
    title: "My Certificates",
    component: Certificates
  },
  contact: {
    title: "Contact Me",
    component: Contact
  }
};

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const CurrentPage = pages[activePage].component;

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} setActivePage={setActivePage} open={menuOpen} setOpen={setMenuOpen} />
      <main className="main-panel">
        <header className="topbar">
          <div>
            <h2>{pages[activePage].title}</h2>
            <p>Machubene Lehlogonolo Samuel · Graduate Software Developer</p>
          </div>
          <div className="topbar-actions">
            {activePage !== "home" && (
              <button className="home-return" aria-label="Back to welcome page" onClick={() => setActivePage("home")}>
                <House size={16} />
                <span>Welcome</span>
              </button>
            )}
            <span className="availability"><span /> Portfolio</span>
          </div>
        </header>
        <div className="page-content">
          {activePage === "home"
            ? <CurrentPage setActivePage={setActivePage} />
            : <CurrentPage />}
        </div>
        <footer className="site-footer">Designed and built by Machubene Lehlogonolo Samuel</footer>
      </main>
    </div>
  );
}