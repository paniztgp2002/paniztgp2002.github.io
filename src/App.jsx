import { experience, highlights, profile, projects, skills } from './content.js'

function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a href="#top" className="brand">PT</a>
        <nav>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <p className="eyebrow">{profile.location}</p>
        <h1>{profile.name}</h1>
        <p className="role">{profile.title}</p>
        <p className="tagline">{profile.tagline}</p>
        <div className="actions">
          <a className="btn primary" href="#projects">See projects</a>
          <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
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
                <div className="job-period">{e.period}</div>
                <div>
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
          <p className="contact-text">
            Open to applied AI and ML engineering roles in Newfoundland and Labrador.
          </p>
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
