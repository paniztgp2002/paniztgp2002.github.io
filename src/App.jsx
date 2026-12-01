import { useState } from 'react'
import { about, awards, education, experience, profile, projects, skills } from './content.js'

function Icon({ name, size = 22 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
  switch (name) {
    case 'github':
      return <svg {...common}><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" /></svg>
    case 'linkedin':
      return <svg {...common}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 0 0-4 0" /></svg>
    case 'mail':
      return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
    case 'server':
      return <svg {...common}><rect x="3" y="4" width="18" height="7" rx="2" /><rect x="3" y="13" width="18" height="7" rx="2" /><path d="M7 7.5h.01M7 16.5h.01" /></svg>
    case 'spark':
      return <svg {...common}><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" /><path d="M19 17l.8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8z" /></svg>
    case 'eye':
      return <svg {...common}><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
    case 'flow':
      return <svg {...common}><circle cx="5" cy="6" r="2" /><circle cx="19" cy="6" r="2" /><circle cx="12" cy="18" r="2" /><path d="M7 6h10M6 8l5 8.5M18 8l-5 8.5" /></svg>
    case 'home':
      return <svg {...common}><path d="m3 11 9-7 9 7" /><path d="M5 10v10h14V10" /></svg>
    case 'folder':
      return <svg {...common}><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>
    case 'briefcase':
      return <svg {...common}><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></svg>
    case 'tools':
      return <svg {...common}><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z" /></svg>
    default:
      return null
  }
}

function Nav() {
  const links = [
    ['#about', 'About'],
    ['#projects', 'Projects'],
    ['#skills', 'Skills'],
    ['#experience', 'Experience'],
    ['#education', 'Education'],
    ['#awards', 'Awards'],
    ['#contact', 'Contact'],
  ]
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a href="#top" className="brand">{profile.name}</a>
        <nav>
          {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </nav>
      </div>
    </header>
  )
}

function PhotoCard() {
  const [failed, setFailed] = useState(false)
  const initials = profile.name.split(' ').map((n) => n[0]).join('')
  return (
    <div className="photo-wrap">
      <div className="photo-card">
        {failed ? <span className="photo-initials">{initials}</span> : <img src={profile.photo} alt={profile.name} onError={() => setFailed(true)} />}
      </div>
      <div className="photo-links">
        <a href={`mailto:${profile.email}`}><Icon name="mail" size={17} /> Contact Me</a>
        <a href={profile.github} target="_blank" rel="noreferrer"><Icon name="github" size={17} /> GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" size={17} /> LinkedIn</a>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow">{profile.eyebrow}</p>
          <h1>{profile.headline}</h1>
          <p className="intro">{profile.intro}</p>
          <div className="actions">
            <a className="btn primary" href="#projects">View Projects</a>
            <a className="btn" href={profile.demo} target="_blank" rel="noreferrer">Try the Live Demo</a>
          </div>
        </div>
        <PhotoCard />
      </div>
    </section>
  )
}

function Section({ id, title, subtitle, children }) {
  return (
    <section id={id} className="section">
      <div className="wrap">
        <h2>{title}</h2>
        {subtitle && <p className="subtitle">{subtitle}</p>}
        {children}
      </div>
    </section>
  )
}

function Project({ p }) {
  return (
    <article className={`card project ${p.featured ? 'featured' : ''}`}>
      <div className="project-main">
        <div className="project-head">
          <h3>{p.name}</h3>
          <span className={`pill ${p.tag === 'Live' ? 'pill-live' : ''}`}>{p.tag === 'Live' && <span className="live-dot" />}{p.tag}</span>
        </div>
        <p className="project-text">{p.description}</p>
        {p.results && <ul className="results">{p.results.map((r) => <li key={r}>{r}</li>)}</ul>}
        <div className="chips">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
        {p.links.length > 0 && (
          <div className="links">
            {p.links.map((l) => <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label} →</a>)}
          </div>
        )}
      </div>
      {p.images && (
        <div className="shots">
          {p.images.map((src) => (
            <a key={src} href={src} target="_blank" rel="noreferrer" className="shot"><img src={src} alt={`${p.name} screenshot`} loading="lazy" /></a>
          ))}
        </div>
      )}
    </article>
  )
}

function AwardImage({ src, alt, position }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) return null
  return (
    <a className="award-image" href={src} target="_blank" rel="noreferrer">
      <img src={src} alt={alt} loading="lazy" style={{ objectPosition: position || 'center' }} onError={() => setFailed(true)} />
    </a>
  )
}

function Entry({ title, org, period, points }) {
  return (
    <div className="card entry">
      <h3>{title}</h3>
      <p className="org">{org}</p>
      <p className="period">{period}</p>
      <ul>{points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
    </div>
  )
}

export default function App() {
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Section id="about" title="About me" subtitle="A short introduction to my background and the kind of work I enjoy building.">
          <div className="card about">{about.map((para) => <p key={para}>{para}</p>)}</div>
        </Section>
        <Section id="projects" title="Projects" subtitle="Selected work, from a deployed AI application to research and production pipelines.">
          {featured.map((p) => <Project key={p.name} p={p} />)}
          <div className="grid-3">{others.map((p) => <Project key={p.name} p={p} />)}</div>
        </Section>
        <Section id="skills" title="Skills" subtitle="Tools and technologies I use in projects and at work.">
          <div className="grid-3">
            {skills.map((g) => (
              <div key={g.group} className="card skill-group">
                <h3>{g.group}</h3>
                <div className="chips">{g.items.map((i) => <span key={i} className="chip">{i}</span>)}</div>
              </div>
            ))}
          </div>
        </Section>
        <Section id="experience" title="Experience">
          <div className="stack">{experience.map((e) => <Entry key={e.role} title={e.role} org={e.org} period={e.period} points={e.points} />)}</div>
        </Section>
        <Section id="education" title="Education">
          <div className="stack">{education.map((e) => <Entry key={e.degree} title={e.degree} org={e.school} period={e.period} points={e.details} />)}</div>
        </Section>
        <Section id="awards" title="Awards & achievements" subtitle="Recognition for research and communication.">
          <div className="grid-2">
            {awards.map((a) => (
              <div key={a.title} className="card award">
                <AwardImage src={a.image} alt={a.title} position={a.imagePosition} />
                <div className="award-body">
                  <span className="pill">{a.period}</span>
                  <h3>{a.title}</h3>
                  <p className="org">{a.org}</p>
                  <p className="award-text">{a.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>
        <Section id="contact" title="Let's build something">
          <div className="card contact">
            <p>Open to applied AI and ML engineering roles in Newfoundland and Labrador.</p>
            <div className="actions">
              <a className="btn primary" href={`mailto:${profile.email}`}><Icon name="mail" size={18} /> {profile.email}</a>
              <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" size={18} /> LinkedIn</a>
            </div>
          </div>
        </Section>
      </main>
      <footer className="footer">
        <div className="wrap">© {new Date().getFullYear()} {profile.name}</div>
      </footer>
    </>
  )
}
