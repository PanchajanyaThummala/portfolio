"use client";

import { useState, useEffect, useRef } from "react";
import { projects, skills, certifications } from "./data";

/* ─── tiny GitHub icon ─── */
function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

export default function Home() {
  const [filter, setFilter] = useState("all");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [counts, setCounts] = useState({});

  /* ── scroll reveal ── */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    /* nav scroll effect */
    const onScroll = () => {
      document.getElementById("nav")?.classList.toggle("scrolled", window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [filter]);

  /* ── counter animation ── */
  useEffect(() => {
    const targets = { years: 5, projects: 11, certs: 7 };
    const dur = 1800;
    const start = performance.now();
    function step(now) {
      const t = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      setCounts({
        years: Math.round(targets.years * ease),
        projects: Math.round(targets.projects * ease),
        certs: Math.round(targets.certs * ease),
      });
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, []);

  const filtered = filter === "all" ? projects : projects.filter((p) => p.category.includes(filter));

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      {/* ───────── NAV ───────── */}
      <nav className="nav" id="nav">
        <div className="nav-inner">
          <a href="#" className="nav-logo">
            PT<span className="accent">.</span>
          </a>
          <div className="nav-links">
            {["about", "skills", "projects", "experience", "certifications", "contact"].map((s) => (
              <a key={s} href={`#${s}`}>{s.charAt(0).toUpperCase() + s.slice(1)}</a>
            ))}
          </div>
          <button
            className="hamburger"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span /><span /><span />
          </button>
        </div>
        <div className={`mobile-menu${mobileOpen ? " open" : ""}`}>
          {["about", "skills", "projects", "experience", "certifications", "contact"].map((s) => (
            <a key={s} href={`#${s}`} onClick={closeMobile}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </a>
          ))}
        </div>
      </nav>

      {/* ───────── HERO ───────── */}
      <section className="hero" id="hero">
        <div className="hero-bg-grid" />
        <div className="hero-content">
          <div className="hero-badge">Available for Freelance Work</div>
          <h1 className="hero-title">
            Hi, I&apos;m <span className="gradient-text">Panchajanya</span>
          </h1>
          <p className="hero-subtitle">Python Developer &amp; AI Engineer</p>
          <p className="hero-desc">
            I build intelligent systems — from multi-agent AI platforms to distributed data pipelines.
            5 years of production experience shipping solutions that scale.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-secondary">Get In Touch</a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-num">{counts.years ?? 0}</span>
              <span className="stat-suffix">+</span>
              <span className="stat-label">Years Exp</span>
            </div>
            <div className="stat">
              <span className="stat-num">{counts.projects ?? 0}</span>
              <span className="stat-suffix">+</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat">
              <span className="stat-num">{counts.certs ?? 0}</span>
              <span className="stat-suffix"></span>
              <span className="stat-label">Certifications</span>
            </div>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="mouse"><div className="wheel" /></div>
        </div>
      </section>

      {/* ───────── ABOUT ───────── */}
      <section className="section" id="about">
        <div className="container">
          <h2 className="section-title reveal">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="about-photo-section reveal">
            <div className="about-photo-wrapper">
              <div className="about-photo-glow" />
              <img src="/professional_1.jpg" alt="Panchajanya Thummala" className="about-photo" />
            </div>
          </div>
          <div className="about-grid reveal">
            <div className="about-text">
              <p>
                I&apos;m a <strong>Python Developer</strong> with 5 years of professional experience
                specializing in building production-ready <strong>AI applications</strong>,
                distributed data pipelines, and cloud-native systems.
              </p>
              <p>
                My work spans designing <strong>multi-agent AI architectures</strong> using Microsoft
                AutoGen and CrewAI, building <strong>RAG-powered chatbots</strong> with LangChain
                and FAISS, creating <strong>voice AI systems</strong>, and developing
                automated testing frameworks with Selenium.
              </p>
              <p>
                I&apos;m passionate about solving complex problems with elegant code. Whether it&apos;s an
                AI agent system, a real-time voice interface, or a web scraping automation — I
                bring the same rigor and attention to detail.
              </p>
            </div>
            <div className="about-highlights">
              {[
                { icon: "💼", h: "5+ Years Experience", p: "Python Developer\nAI/ML & Cloud Systems" },
                { icon: "🤖", h: "AI & Multi-Agent Systems", p: "AutoGen, CrewAI\nRAG, LangChain, GPT-4" },
                { icon: "🎓", h: "SRM University AP", p: "B.Tech, ECE\nCGPA: 8.86" },
                { icon: "🏆", h: "Hackathon Winner", p: "Autonomous Test Framework" },
              ].map((c, i) => (
                <div className="highlight-card" key={i}>
                  <div className="highlight-icon">{c.icon}</div>
                  <div>
                    <h4>{c.h}</h4>
                    <p>{c.p.split("\n").map((l, j) => (<span key={j}>{l}<br /></span>))}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── SKILLS ───────── */}
      <section className="section section-dark" id="skills">
        <div className="container">
          <h2 className="section-title reveal">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <div className="skills-grid reveal">
            {skills.map((s, i) => (
              <div className="skill-category" key={i}>
                <div className="skill-category-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <div className="skill-tags">
                  {s.tags.map((t) => (<span key={t}>{t}</span>))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── PROJECTS ───────── */}
      <section className="section" id="projects">
        <div className="container">
          <h2 className="section-title reveal">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-desc reveal">
            A mix of open-source projects and production systems I&apos;ve built
          </p>

          <div className="filter-bar reveal">
            {[
              ["all", "All"],
              ["ai", "AI & GenAI"],
              ["automation", "Automation"],
              ["web", "Web Apps"],
            ].map(([val, label]) => (
              <button
                key={val}
                className={`filter-btn${filter === val ? " active" : ""}`}
                onClick={() => setFilter(val)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filtered.map((p) => (
              <div
                className={`project-card reveal${p.featured ? " featured" : ""}`}
                key={p.id}
              >
                {p.badge && <div className="project-badge">{p.badge}</div>}
                <div className="project-icon">{p.icon}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="project-tech">
                  {p.tech.map((t) => (<span key={t}>{t}</span>))}
                </div>
                <div className="project-links">
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="project-link">
                      <GitHubIcon /> GitHub
                    </a>
                  )}
                  {p.enterprise && <span className="project-tag-enterprise">{p.enterprise}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── EXPERIENCE ───────── */}
      <section className="section section-dark" id="experience">
        <div className="container">
          <h2 className="section-title reveal">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="timeline reveal">
            <div className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-content">
                <div className="timeline-date">Dec 2022 — Present</div>
                <h3>Python Developer &amp; AI Engineer</h3>
                <h4>Leading FMCG Analytics Company, Chennai</h4>
                <ul>
                  <li>Architected multi-agent AI observability platform using Microsoft AutoGen with monitoring API integrations and RAG-powered search</li>
                  <li>Won hackathon with CrewAI-powered autonomous testing framework featuring 4 specialized AI agents</li>
                  <li>Built Incident Management RAG Chatbot with FAISS vector search and conversational memory</li>
                  <li>Created real-time Speech-to-Text pipeline using Azure Speech Services for mobile data capture</li>
                  <li>Developed production-grade distributed data pipelines with PySpark and cloud infrastructure</li>
                </ul>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-content">
                <div className="timeline-date">Jun 2021 — Dec 2022</div>
                <h3>Python Developer</h3>
                <h4>Tata Consultancy Services, Hyderabad</h4>
                <ul>
                  <li>Developed RESTful API endpoints using FastAPI/Django for data management microservices</li>
                  <li>Built weighted scoring algorithms for multi-factor optimization</li>
                  <li>Created time-series analytics pipelines using Snowflake for capacity planning</li>
                  <li>Implemented multi-environment PostgreSQL configurations for microservices deployment</li>
                </ul>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-content">
                <div className="timeline-date">May 2021</div>
                <h3>B.Tech — Electronics &amp; Communication</h3>
                <h4>SRM University AP, Amaravati</h4>
                <ul>
                  <li>CGPA: 8.86</li>
                  <li>1st Place — &ldquo;Robo Feast-2018&rdquo; National Workshop, IIT Roorkee</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── CERTIFICATIONS ───────── */}
      <section className="section" id="certifications">
        <div className="container">
          <h2 className="section-title reveal">
            Certifications <span className="gradient-text">&amp; Awards</span>
          </h2>
          <div className="certs-grid reveal">
            {certifications.map((c, i) => (
              <div className={`cert-card${c.award ? " award" : ""}`} key={i}>
                <div className="cert-icon">{c.icon}</div>
                <h4>{c.title}</h4>
                <p>{c.org}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── CONTACT ───────── */}
      <section className="section section-dark" id="contact">
        <div className="container">
          <h2 className="section-title reveal">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p className="section-desc reveal">Interested in working together? Let&apos;s talk.</p>
          <div className="contact-grid reveal">
            <a href="mailto:panchajanyathummala@gmail.com" className="contact-card">
              <div className="contact-icon">✉️</div>
              <h4>Email</h4>
              <p>panchajanyathummala@gmail.com</p>
            </a>
            <a href="https://www.linkedin.com/in/panchajanya-thummala-86662214b/" target="_blank" rel="noopener noreferrer" className="contact-card">
              <div className="contact-icon">🔗</div>
              <h4>LinkedIn</h4>
              <p>Panchajanya Thummala</p>
            </a>
            <a href="https://github.com/PanchajanyaThummala" target="_blank" rel="noopener noreferrer" className="contact-card">
              <div className="contact-icon">💻</div>
              <h4>GitHub</h4>
              <p>PanchajanyaThummala</p>
            </a>
            <div className="contact-card">
              <div className="contact-icon">📱</div>
              <h4>Phone</h4>
              <p>+91 7382275272</p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── FOOTER ───────── */}
      <footer className="footer">
        <p>&copy; 2026 Panchajanya Thummala. Built with ❤️</p>
      </footer>
    </>
  );
}
