import { useEffect, useRef, useState } from 'react'
import { experience, highlights, profile, projects, skills } from './content.js'

const PHOTO = './profile.jpg' // put your photo in public/profile.jpg

const focusAreas = [
  { label: 'ML Systems & APIs', icon: 'server' },
  { label: 'LLMs & RAG', icon: 'spark' },
  { label: 'Interpretable ML', icon: 'eye' },
  { label: 'Data Pipelines', icon: 'flow' },
]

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

function Starfield() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w, h, stars, raf
    const colors = ['124,140,255', '54,214,195', '192,132,252', '220,225,240']
    const resize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
      const count = Math.floor((w * h) / 7000)
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.4 + 0.3,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        a: Math.random() * 0.6 + 0.2,
        c: colors[Math.floor(Math.random() * colors.length)],
      }))
    }
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const s of stars) {
        s.x = (s.x + s.vx + w) % w
        s.y = (s.y + s.vy + h) % h
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${s.c},${s.a})`
        ctx.fill()
      }
      if (!reduce) raf = requestAnimationFrame(draw)
    }
    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])
  return <canvas ref={ref} className="starfield" aria-hidden="true" />
}

function Nav() {
  const links = [
    ['#top', 'Home', 'home'],
    ['#projects', 'Projects', 'folder'],
    ['#experience', 'Experience', 'briefcase'],
    ['#skills', 'Skills', 'tools'],
  ]
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a href="#top" className="brand gradient-text">{profile.name}</a>
        <nav>
          {links.map(([href, label, icon]) => (
            <a key={href} href={href}><Icon name={icon} size={18} /><span>{label}</span></a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Avatar() {
  const [failed, setFailed] = useState(false)
  const initials = profile.name.split(' ').map((n) => n[0]).join('')
  return (
    <div className="avatar-ring">
      <div className="avatar">
        {failed ? <span className="avatar-initials">{initials}</span> : <img src={PHOTO} alt={profile.name} onError={() => setFailed(true)} />}
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <p className="badge"><span className="pulse" /> Open to applied AI roles · {profile.location}</p>
          <h1>{profile.title}</h1>
          <p className="tagline">{profile.tagline}</p>
          <div className="socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" /></a>
          </div>
          <div className="focus">
            {focusAreas.map((f) => (
              <div key={f.label} className="focus-card">
                <span className="focus-icon"><Icon name={f.icon} size={26} /></span>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
        <Avatar />
      </div>
      <div className="wrap">
        <div className="stats">
          {highlights.map((h) => (
            <div key={h.label} className="stat">
              <div className="stat-value">{h.value}</div>
              <div className="stat-label">{h.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Project({ p }) {
  return (
    <article className={`project ${p.featured ? 'featured' : ''}`}>
      <div className="project-head">
        <h3>{p.name}</h3>
        <span className="tag">{p.tag}</span>
      </div>
      <div className="project-body">
        <div>
          <h4>Problem</h4>
          <p>{p.problem}</p>
        </div>
        <div>
          <h4>What I built</h4>
          <p>{p.built}</p>
        </div>
        <div>
          <h4>Results</h4>
          <ul>{p.results.map((r) => <li key={r}>{r}</li>)}</ul>
        </div>
        {p.next && (
          <div>
            <h4>Next</h4>
            <p>{p.next}</p>
          </div>
        )}
      </div>
      <div className="project-foot">
        <div className="chips">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
        {p.links.length > 0 && (
          <div className="links">
            {p.links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label} →</a>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

function Section({ id, title, kicker, children }) {
  return (
    <section id={id} className="section">
      <div className="wrap">
        <p className="eyebrow">{kicker}</p>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Starfield />
      <Nav />
      <main>
        <Hero />
        <Section id="projects" kicker="Selected work" title="Projects">
          <div className="projects">{projects.map((p) => <Project key={p.name} p={p} />)}</div>
        </Section>
        <Section id="experience" kicker="Background" title="Experience">
          <div className="timeline">
            {experience.map((e) => (
              <div key={e.role + e.org} className="job">
                <div className="job-dot" />
                <div>
                  <div className="job-period">{e.period}</div>
                  <h3>{e.role}</h3>
                  <p className="org">{e.org}</p>
                  <ul>{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                </div>
              </div>
            ))}
          </div>
        </Section>
        <Section id="skills" kicker="Toolbox" title="Skills">
          <div className="skills">
            {skills.map((g) => (
              <div key={g.group} className="skill-group">
                <h3>{g.group}</h3>
                <div className="chips">{g.items.map((i) => <span key={i} className="chip">{i}</span>)}</div>
              </div>
            ))}
          </div>
        </Section>
        <Section id="contact" kicker="Get in touch" title="Let's build something">
          <p className="contact-text">Open to applied AI and ML engineering roles in Newfoundland and Labrador.</p>
          <div className="actions">
            <a className="btn primary" href={`mailto:${profile.email}`}>{profile.email}</a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </Section>
      </main>
      <footer className="footer">
        <div className="wrap">© {new Date().getFullYear()} {profile.name}</div>
      </footer>
    </>
  )
}
