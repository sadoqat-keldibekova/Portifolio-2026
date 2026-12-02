import React, { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  Code2,
  Figma,
  Linkedin,
  Layers3,
  Mail,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X,
} from "lucide-react";

const contactEmail = "sadoqatshv1200@gmail.com";
const linkedinUrl = "https://www.linkedin.com/in/sadoqat-keldibekova-304234452/";

function emailHref(subject, body = "Hi Sadoqat,") {
  const params = new URLSearchParams({ subject, body });
  return `mailto:${contactEmail}?${params.toString()}`;
}

const navigation = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Education", id: "education" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

const skills = [
  { name: "React", group: "Framework" },
  { name: "JavaScript", group: "Language" },
  { name: "HTML5", group: "Structure" },
  { name: "CSS3", group: "Styling" },
  { name: "Responsive UI", group: "Design" },
  { name: "Git & GitHub", group: "Workflow" },
  { name: "Figma", group: "Design" },
  { name: "Accessibility", group: "Practice" },
];

const projects = [
  {
    number: "01",
    category: "BOT DEVELOPMENT",
    name: "Burger-bot",
    description:
      "We learned how to create useful bots that help with everyday needs.",
    className: "project-card--peach",
    visual: "burger",
    icon: <ArrowUpRight aria-hidden="true" />,
  },
  {
    number: "02",
    category: "TRAVEL WEBSITE · FRONTEND",
    name: "Easy Travel",
    description:
      "While building this website, we practiced frontend fundamentals with HTML, JavaScript, and CSS.",
    className: "project-card--mint",
    visual: "travel",
    icon: <ArrowUpRight aria-hidden="true" />,
  },
  {
    number: "03",
    category: "API INTEGRATION · WEB APP",
    name: "YouTube Clone",
    description:
      "Even with AI's help, this project taught us how to work with APIs and connect an app to external data.",
    className: "project-card--lavender",
    visual: "youtube",
    icon: <ArrowUpRight aria-hidden="true" />,
  },
];

function Navigation({ theme, onToggleTheme }) {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.1, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Sadoqat, home" onClick={closeMenu}>
        sa<span>.</span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav className={`main-nav${isMenuOpen ? " main-nav--open" : ""}`} aria-label="Main navigation">
        {navigation.map(({ label, id }) => (
          <a
            className={activeSection === id ? "nav-link nav-link--active" : "nav-link"}
            href={`#${id}`}
            key={id}
            onClick={closeMenu}
          >
            {label}
          </a>
        ))}
      </nav>
      <button
        className="theme-toggle"
        type="button"
        onClick={onToggleTheme}
        aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      >
        {theme === "light" ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
      </button>
      <a className="header-cta" href="#contact">
        Let&apos;s talk <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    </header>
  );
}

function SectionHeading({ eyebrow, title, highlight }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>
        {title} <span>{highlight}</span>
      </h2>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy">
        <div className="availability">
          <span className="availability-dot" /> OPEN TO OPPORTUNITIES
        </div>
        <p className="hero-intro">Hello, I&apos;m Sadoqat —</p>
        <h1>
          I build
          <br />
          things for
          <br />
          <span className="gradient-text">the web.</span>
        </h1>
        <p className="hero-description">
          Junior frontend developer turning curious ideas into thoughtful,
          pixel-loved digital experiences.
        </p>
        <div className="hero-actions">
          <a className="button button--primary" href="#projects">
            Explore my work <ArrowDownRight size={17} aria-hidden="true" />
          </a>
          <a className="text-link" href={emailHref("Hello Sadoqat")}>
            Get in touch <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
        <div className="hero-footnote">
          <span className="mono">BASED ON CURIOSITY</span>
          <span className="hero-footnote-line" />
          <span className="mono">BUILDING FOR EVERYONE</span>
        </div>
      </div>

      <div className="portrait-stage" aria-label="Portrait of Sadoqat">
        <div className="portrait-orbit portrait-orbit--one" />
        <div className="portrait-orbit portrait-orbit--two" />
        <span className="portrait-spark portrait-spark--one">✳</span>
        <span className="portrait-spark portrait-spark--two">✳</span>
        <div className="portrait-photo-wrap">
          <img
            className="portrait-photo"
            src="/sadoqat-portrait.png"
            alt="Sadoqat smiling in a burgundy top"
          />
        </div>
        <div className="portrait-label">
          <span className="portrait-label-icon"><Code2 size={15} /></span>
          <span>
            <strong>Curious by nature</strong>
            <small>Frontend developer</small>
          </span>
        </div>
        <div className="portrait-coordinate mono">41°18&apos;N&nbsp; 69°16&apos;E</div>
      </div>
      <a className="scroll-cue mono" href="#about">
        SCROLL TO EXPLORE <ArrowDown size={14} aria-hidden="true" />
      </a>
      <div className="hero-index mono">01 — 06</div>
    </section>
  );
}

function About() {
  return (
    <section className="about section-shell section-pad" id="about">
      <div className="about-layout">
        <div>
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Thoughtful by" highlight="design." />
          <div className="about-copy">
            <p className="about-lead">
              I&apos;m a junior frontend developer who cares about the little
              things — the rhythm of a layout, the feel of a button, the moment
              a page just makes sense.
            </p>
            <p>
              I love bringing design and code together to make the web feel
              more welcoming. I&apos;m always learning, asking better questions,
              and looking for the next idea worth building.
            </p>
            <a className="text-link" href="#contact">
              A little more about me <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="about-note">
          <span className="about-note-icon"><Sparkles size={18} /></span>
          <span className="eyebrow">MY APPROACH</span>
          <p>Make it clear.<br />Make it useful.<br /><span>Make it feel good.</span></p>
          <span className="mono">GOOD WORK, GOOD INTENTIONS.</span>
          <div className="note-decoration" aria-hidden="true">✳</div>
        </div>
      </div>
      <div className="about-values">
        {[
          ["01", "Curiosity first", "Always learning, always exploring."],
          ["02", "Details matter", "Small touches make a big difference."],
          ["03", "People come first", "Accessible, intuitive, inclusive."],
        ].map(([number, title, detail]) => (
          <div className="value-item" key={number}>
            <span className="mono value-number">{number}</span>
            <div><h3>{title}</h3><p>{detail}</p></div>
            <ArrowUpRight size={16} aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="skills section-pad" id="skills">
      <div className="section-shell">
        <SectionHeading eyebrow="TOOLS & CRAFT" title="A growing" highlight="toolkit." />
        <div className="skills-layout">
          <div className="skills-intro">
            <p>
              The tools I use to turn a blank canvas into something useful,
              playful, and ready for the real world.
            </p>
            <span className="skills-caption mono"><span /> ALWAYS LEARNING, ALWAYS BUILDING</span>
          </div>
          <div className="skill-grid">
            {skills.map(({ name, group }, index) => (
              <div className="skill-card" key={name}>
                <span className="skill-index mono">0{index + 1}</span>
                <span className="skill-name">{name}</span>
                <span className="skill-group">{group}</span>
                <Check className="skill-check" size={15} aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
        <div className="tools-strip">
          <span className="mono">CURRENTLY EXPLORING</span>
          <span><Braces size={16} aria-hidden="true" /> UI animation</span>
          <span><Layers3 size={16} aria-hidden="true" /> Component systems</span>
          <span><Figma size={16} aria-hidden="true" /> Design thinking</span>
        </div>
      </div>
    </section>
  );
}

function Education() {
  const education = [
    { school: "GSU", period: "2025 – PRESENT" },
    { school: "IT Live Academy", period: "APRIL 2026 – PRESENT" },
  ];

  return (
    <section className="education section-shell section-pad" id="education">
      <SectionHeading eyebrow="THE LEARNING NEVER STOPS" title="Growing with" highlight="intention." />
      <div className="education-card">
        {education.map(({ school, period }) => (
          <article className="education-entry" key={school}>
            <div className="education-mark"><Code2 size={23} aria-hidden="true" /></div>
            <div className="education-content">
              <span className="eyebrow">{period}</span>
              <h3>{school}</h3>
            </div>
          </article>
        ))}
        <div className="education-decoration" aria-hidden="true">S.</div>
      </div>
      <p className="education-footnote mono">
        <span>01</span> PRACTICE → FEEDBACK → PROGRESS
      </p>
    </section>
  );
}

function ProjectVisual({ type }) {
  return (
    <div className={`project-visual project-visual--${type}`} aria-hidden="true">
      <span className="project-brand-logo">sa<span>.</span></span>
      {type === "burger" && (
        <div className="burger-preview">
          <span className="burger-preview-label">YOUR BURGER ASSISTANT</span>
          <div className="burger-chat burger-chat--bot">Hi! What can I get started for you?</div>
          <div className="burger-chat burger-chat--user">A classic cheeseburger, please.</div>
          <div className="burger-chat burger-chat--bot">Coming right up! 🍔</div>
          <div className="burger-illustration">
            <span className="burger-bun burger-bun--top" />
            <span className="burger-lettuce" />
            <span className="burger-cheese" />
            <span className="burger-patty" />
            <span className="burger-bun burger-bun--bottom" />
          </div>
        </div>
      )}
      {type === "travel" && (
        <div className="travel-preview">
          <div className="travel-preview-header"><span>easy travel</span><span>FIND YOUR NEXT ADVENTURE</span></div>
          <div className="travel-map">
            <span className="travel-route" />
            <span className="travel-pin travel-pin--start">A</span>
            <span className="travel-pin travel-pin--end">B</span>
            <span className="travel-map-label travel-map-label--one">PARIS</span>
            <span className="travel-map-label travel-map-label--two">YOUR NEXT STOP</span>
            <div className="travel-search">Where would you like to go? <span>↗</span></div>
          </div>
        </div>
      )}
      {type === "youtube" && (
        <div className="youtube-preview">
          <div className="youtube-header"><span className="youtube-play">▶</span><b>YouTube</b><span className="youtube-search">Search anything…</span></div>
          <div className="youtube-content">
            <div className="youtube-feature">
              <span className="youtube-feature-play">▶</span>
              <span className="youtube-feature-label">A LITTLE INSPIRATION</span>
            </div>
            <div className="youtube-video-list">
              <div><span className="youtube-thumb youtube-thumb--one">▶</span><span>Creative ideas<br /><small>12 min · Learning</small></span></div>
              <div><span className="youtube-thumb youtube-thumb--two">▶</span><span>Explore something new<br /><small>8 min · Travel</small></span></div>
              <div><span className="youtube-thumb youtube-thumb--three">▶</span><span>Make it happen<br /><small>16 min · Design</small></span></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Projects() {
  return (
    <section className="projects section-pad" id="projects">
      <div className="section-shell">
        <div className="projects-heading-row">
          <SectionHeading eyebrow="SELECTED EXPLORATIONS" title="Ideas, made" highlight="visible." />
          <p>Little explorations in thoughtful digital experiences.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className={`project-card ${project.className}`} key={project.number}>
              <ProjectVisual type={project.visual} />
              <div className="project-info">
                <div className="project-meta"><span className="mono">{project.number}</span><span>{project.category}</span></div>
                <div className="project-title-row">
                  <h3>{project.name}</h3>
                  <a
                    className="project-link"
                    href={emailHref(`Let's talk about ${project.name}`, `Hi Sadoqat,\n\nI'd love to hear more about your ${project.name} project.`)}
                    aria-label={`Email Sadoqat about ${project.name}`}
                  >
                    {project.icon}
                  </a>
                </div>
                <p>{project.description}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="projects-footnote mono">A FEW THINGS I’VE BEEN THINKING ABOUT LATELY.</p>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact section-pad" id="contact">
      <div className="section-shell">
        <div className="contact-card">
          <div className="contact-orb contact-orb--one" />
          <div className="contact-orb contact-orb--two" />
          <span className="eyebrow">HAVE SOMETHING IN MIND?</span>
          <h2>Let&apos;s make<br /><span>good things.</span></h2>
          <p>
            Looking for a curious junior developer or just want to say hello?
            My inbox is always open.
          </p>
          <a className="button button--light" href={emailHref("Hello Sadoqat")}>
            <Mail size={16} aria-hidden="true" /> Say hello <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a className="contact-email" href={emailHref("Hello Sadoqat")}>
            {contactEmail}
          </a>
          <span className="contact-coordinate mono">GOOD THINGS START WITH A HELLO.</span>
        </div>
        <footer className="footer">
          <a className="wordmark footer-mark" href="#home">sa<span>.</span></a>
          <span className="footer-copy">Designed with care. Built with curiosity.</span>
          <div className="footer-links">
            <a href="#home" aria-label="Back to top"><ArrowUpRight size={16} /></a>
            <a href={emailHref("Hello Sadoqat")} aria-label="Email Sadoqat"><Mail size={16} /></a>
            <a href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="Sadoqat on LinkedIn"><Linkedin size={16} /></a>
          </div>
          <span className="footer-year mono">© {new Date().getFullYear()} SADOQAT</span>
        </footer>
      </div>
    </section>
  );
}

export default function App() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <>
      <div className="ambient ambient--blue" aria-hidden="true" />
      <div className="ambient ambient--violet" aria-hidden="true" />
      <Navigation
        theme={theme}
        onToggleTheme={() => setTheme((current) => current === "light" ? "dark" : "light")}
      />
      <main>
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
