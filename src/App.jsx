import { useEffect, useState } from 'react'

const NOW = new Date()
const uptime = () => {
  // experience since approx start (~2.8 yrs as of mid-2026)
  return '2y 10m'
}

export default function App() {
  const [time, setTime] = useState(() =>
    new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  )

  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }))
    }, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <>
      <StatusPanel time={time} />
      <Hero />
      <Stack />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </>
  )
}

function StatusPanel({ time }) {
  return (
    <header className="status-panel">
      <div className="container status-row">
        <div className="status-id">Saichandu Dumpeta</div>
        <div className="status-meta">
          <span><span className="live-dot" />open to work</span>
          <span>Hyderabad, IN</span>
          <span>{time} IST</span>
          <span>uptime {uptime()}</span>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" style={{ borderBottom: '1px solid var(--line)' }} id="top">
      <div className="container">
        <div className="hero-eyebrow">// full stack developer — react · node · spring boot</div>
        <h1>
          Building <span className="accent">real-time</span> systems that stay online when it matters.
        </h1>
        <p className="hero-sub">
          Around 3 years shipping production web applications across React, Node.js, Java/Spring Boot
          and SQL/NoSQL data layers — currently building a live monitoring system processing
          continuous WebSocket and UDP data streams for a defence research environment.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#contact">get in touch</a>
          <a className="btn btn-secondary" href="#experience">view experience</a>
          <a
            className="btn btn-secondary"
            href="/resume/Saichandu_Dumpeta_Technosoft_Resume_13-06-26.pdf"
            download="Saichandu_Dumpeta_Technosoft_Resume_13-06-26.pdf"
            rel="noopener noreferrer"
          >
            download resume
          </a>
        </div>
      </div>
    </section>
  )
}

function Stack() {
  const groups = [
    { label: 'frontend', items: ['React.js', 'JavaScript (ES6+)', 'Redux Toolkit', 'TypeScript', 'HTML/CSS'] },
    { label: 'backend', items: ['Node.js', 'Express.js', 'Java', 'Spring Boot', 'REST APIs', 'WebSocket'] },
    { label: 'data', items: ['MySQL', 'PostgreSQL', 'MongoDB'] },
    { label: 'practices', items: ['Git', 'CI/CD pipelines', 'Agile delivery', 'System monitoring'] },
  ]
  return (
    <section id="stack">
      <div className="container">
        <div className="log-marker">stack.json — loaded</div>
        <div className="section-head">
          <h2>What I build with</h2>
          <p>A pragmatic full-stack toolkit, weighted toward production reliability over novelty.</p>
        </div>
        <div className="stack-grid">
          {groups.map((g) => (
            <div className="stack-group" key={g.label}>
              <h3>{g.label}</h3>
              <div className="stack-tags">
                {g.items.map((i) => <span key={i}>{i}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience() {
  const entries = [
    {
      time: 'Mar 2026 — present',
      status: 'active',
      title: 'Full Stack Developer',
      meta: 'Technosoft Solutions · deployed at DRDO/NSTL, Visakhapatnam',
      points: [
        'Built a real-time defence monitoring system processing continuous live data over WebSocket and UDP',
        'Designed frontend dashboards in React to visualize streaming sensor data with minimal latency',
        'Developed backend services in Java  for data ingestion and processing pipelines',
        'Implemented a custom deployment workflow using Git-based hooks to streamline release cycles',
      ],
    },

    {
      time: 'May 2025 — Mar 2026',
      status: 'completed',
      title: 'Software Developer',
      meta: 'SUSPL',
      points: [
        'Contributed to early-stage full-stack feature development across the application lifecycle',
        'Worked on a University Fees Management System covering student records and payment workflows',
        'Gained foundational experience in SQL data modeling and CRUD-driven application design',
      ],
    },
        {
      time: 'Oct 2023 — May 2025',
      status: 'completed',
      title: 'Full Stack Developer',
      meta: 'JGP Solutions',
      points: [
        'Developed and maintained full-stack web applications using React.js, Node.js and Express.js',
        'Built RESTful APIs and integrated MySQL/MongoDB data layers for production features',
        'Improved application performance by ~30% through query optimization and frontend refactors',
        'Reduced production bugs by ~40% through structured code reviews and testing practices',
      ],
    },
  ]

  return (
    <section id="experience">
      <div className="container">
        <div className="log-marker">experience.log — 3 entries</div>
        <div className="section-head">
          <h2>Experience</h2>
          <p>Progression from foundational full-stack work to mission-critical real-time systems.</p>
        </div>
        {entries.map((e) => (
          <div className="log-entry" key={e.title + e.time}>
            <div className="log-time">
              {e.time}
              <div className="status-tag">{e.status}</div>
            </div>
            <div className="log-body">
              <h3>{e.title}</h3>
              <div className="role-meta">{e.meta}</div>
              <ul>
                {e.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Projects() {
  const projects = [
    {
      tag: 'production',
      title: 'Defence Live Monitoring System',
      desc: 'Real-time monitoring dashboard ingesting continuous sensor data over WebSocket and UDP, with live visualization for operational teams.',
      stack: [ 'Java', 'WebSocket', 'UDP'],
      metric: 'Processes continuous live data streams in production at NSTL',
    },
    {
      tag: 'platform',
      title: 'Mangohomz.ai',
      desc: 'Medical tourism booking platform connecting patients with hospitals and treatment packages, with search, booking and admin flows.',
      stack: ['React', 'Node.js', 'Express', 'MongoDB'],
      metric: 'End-to-end booking flow shipped to production',
    },
    {
      tag: 'enterprise',
      title: 'University Fees Management System',
      desc: 'Web application for managing student fee records, payment tracking and administrative reporting for an academic institution.',
      stack: ['Java', 'Spring Boot', 'MySQL'],
      metric: '~40% reduction in manual processing errors',
    },
    {
      tag: 'frontend',
      title: 'PropertyFish Landing Page',
      desc: 'Multi-component real estate landing page built with a component-driven architecture and modular styling.',
      stack: ['React', 'Vite', 'CSS Modules'],
      metric: 'Modular, reusable component architecture',
    },
  ]
  return (
    <section id="projects">
      <div className="container">
        <div className="log-marker">projects.db — 4 records</div>
        <div className="section-head">
          <h2>Selected work</h2>
          <p>From production defence systems to platform and frontend builds.</p>
        </div>
        <div className="project-grid">
          {projects.map((p) => (
            <div className="project-card" key={p.title}>
              <div className="ptag">{p.tag}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="project-stack">
                {p.stack.map((s) => <span key={s}>{s}</span>)}
              </div>
              <div className="project-metric">↳ {p.metric}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const items = [
    { label: 'email', value: 'saichandu5585@gmail.com', href: 'mailto:saichandu5585@gmail.com' },
    { label: 'phone', value: '+91 8790575585', href: 'tel:+91 8790575585' },
    { label: 'linkedin', value: 'linkedin.com/in/saichandu-dumpeta', href: 'https://www.linkedin.com/in/saichandu-dumpeta' },
    { label: 'location', value: 'Hyderabad, India', href: null },
  ]
  return (
    <section id="contact">
      <div className="container">
        <div className="log-marker">connect.sh — awaiting input</div>
        <div className="section-head">
          <h2>Let's talk</h2>
          <p>Open to full-time roles and freelance work — including relocation opportunities.</p>
        </div>
        <div className="contact-grid">
          {items.map((c) => (
            <a
              className="contact-card"
              key={c.label}
              href={c.href || undefined}
              style={{ cursor: c.href ? 'pointer' : 'default' }}
            >
              <div className="clabel">{c.label}</div>
              <div className="cvalue">{c.value}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="container">
      <span>saichandu — full stack developer</span>
      <span>built with react · deployed {NOW.getFullYear()}</span>
    </footer>
  )
}
