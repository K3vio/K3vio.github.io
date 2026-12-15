import { useCallback, useEffect, useState } from 'react'
import { profile, story, identity, education, experiences, projects, skillGroups, languages } from './data'
import Piano from './Piano'
import Terminal from './Terminal'
import { useActiveSection, useScrollMotion, useScrollReveal } from './motion'
import './App.css'

const NAV_LINKS = [
  { id: 'story', label: 'story' },
  { id: 'play', label: 'play' },
  { id: 'experience', label: 'experience', target: 'work', tab: 'experience' },
  { id: 'projects', label: 'projects', target: 'work', tab: 'projects' },
  { id: 'skills', label: 'skills' },
  { id: 'education', label: 'education' },
  { id: 'contact', label: 'contact' },
]

const SECTION_IDS = ['top', 'story', 'play', 'work', 'skills', 'education', 'contact']

const GROUP_COLORS = ['#c99a4b', '#4aa79c', '#6f8fc4', '#c47a63', '#9a7bb8']

/** Inline style carrying the stagger delay for a revealed element. */
function stagger(index, step = 0.08) {
  return { '--reveal-delay': `${(index * step).toFixed(2)}s` }
}

function Nav({ onSelectTab, activeSection, activeTab }) {
  function isActive(link) {
    if ((link.target ?? link.id) !== activeSection) return false
    return link.tab ? link.tab === activeTab : true
  }

  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#top" className="nav-brand mono">
          <span className="nav-dots" aria-hidden="true">
            <span className="dot dot-red" />
            <span className="dot dot-amber" />
            <span className="dot dot-green" />
          </span>
          kevin@sydney<span className="nav-caret">:~$</span> portfolio
        </a>
        <nav className="nav-menu" aria-label="Section navigation">
          <ul className="nav-links mono">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.target ?? link.id}`}
                  className={isActive(link) ? 'is-active' : undefined}
                  aria-current={isActive(link) ? 'true' : undefined}
                  onClick={link.tab ? () => onSelectTab(link.tab) : undefined}
                >
                  ./{link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <span className="nav-progress" aria-hidden="true" />
    </header>
  )
}

function IdentityCard() {
  return (
    <aside className="identity" aria-label="Profile summary" data-reveal="right" style={stagger(3, 0.09)}>
      <div className="identity-bar mono">
        <span className="identity-bar-dot" aria-hidden="true" />
        ~/identity.json
      </div>
      <pre className="identity-code mono">
        <code>
          <span className="tok-punc">{'{'}</span>
          {identity.map((row, index) => (
            <span key={row.key} className="identity-line" style={stagger(index + 5, 0.05)}>
              {'  '}
              <span className="tok-key">&quot;{row.key}&quot;</span>
              <span className="tok-punc">: </span>
              <span className={`tok-${row.type}`}>{row.value}</span>
              <span className="tok-punc">,</span>
            </span>
          ))}
          <span className="tok-punc">{'}'}</span>
        </code>
      </pre>
    </aside>
  )
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-inner">
        <div className="hero-main">
          <p className="mono hero-prompt" data-reveal style={stagger(0)}>
            $ whoami
          </p>
          <h1 className="hero-name">{profile.name}</h1>

          <p className="mono hero-prompt hero-prompt-secondary" data-reveal style={stagger(1)}>
            $ cat role.txt
          </p>
          <p className="hero-role" data-reveal style={stagger(1.5)}>
            {profile.tagline}
          </p>
          <p className="mono hero-location" data-reveal style={stagger(2)}>
            based in {profile.location}
          </p>

          <div className="hero-actions" data-reveal style={stagger(2.5)}>
            <a className="button button-primary" href={`mailto:${profile.email}`}>
              <IconMail />
              Get in touch
            </a>
            <a className="button button-ghost" href={profile.github} target="_blank" rel="noreferrer">
              <IconGithub />
              {profile.githubHandle} on GitHub
            </a>
            <a className="button button-ghost" href={profile.cv} download>
              <IconDownload />
              Download CV
            </a>
          </div>

          <a className="hero-cue mono" href="#story" data-reveal style={stagger(4)}>
            scroll
            <span className="hero-cue-rail" aria-hidden="true">
              <span className="hero-cue-dot" />
            </span>
          </a>
        </div>
        <IdentityCard />
      </div>
    </section>
  )
}

function Section({ id, index, title, variant, children }) {
  return (
    <section id={id} className={`section${variant ? ` section-${variant}` : ''}`}>
      <div className="section-inner">
        <div className="section-rail" data-reveal="left">
          <p className="mono section-index">sec {index}</p>
          <h2>{title}</h2>
        </div>
        <div className="section-body">{children}</div>
      </div>
    </section>
  )
}

function WaveBand() {
  const bars = [8, 16, 26, 14, 32, 20, 38, 24, 44, 28, 36, 16, 30, 12, 22, 34, 18, 26, 40, 20, 28, 12, 20, 8]
  return (
    <div className="wave-band" aria-hidden="true">
      {bars.map((height, index) => (
        <span
          key={index}
          className="wave-bar"
          style={{
            '--bar-height': `${height}px`,
            '--bar-delay': `${index * 0.05}s`,
            '--bar-pos': (index / bars.length).toFixed(4),
          }}
        />
      ))}
    </div>
  )
}

function Story() {
  return (
    <Section id="story" index="01" title="Story">
      <div className="story-grid">
        <div className="story-prose">
          {story.paragraphs.map((paragraph, index) => (
            <p key={index} className="story-paragraph" data-reveal style={stagger(index, 0.1)}>
              {paragraph}
            </p>
          ))}
        </div>

        <div className="story-aside">
          <blockquote className="pull-quote" data-reveal="scale" style={stagger(1, 0.1)}>
            <span className="pull-quote-mark" aria-hidden="true">
              “
            </span>
            {story.pullQuote}
          </blockquote>

          <div className="languages" data-reveal style={stagger(2, 0.1)}>
            <p className="mono field-label">languages</p>
            <div className="tag-row">
              {languages.map((lang, index) => (
                <span key={lang.name} className="tag" data-reveal="scale" style={stagger(index + 3, 0.06)}>
                  {lang.name}
                  <span className="tag-muted">: {lang.level}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

function Play() {
  return (
    <Section id="play" index="02" title="Play" variant="dark">
      <p className="section-lede" data-reveal>
        Music is where the obsession with getting things exactly right started. Here&apos;s a small piano,
        tuned like everything else on this page until it felt right.
      </p>
      <div data-reveal="scale" style={stagger(1, 0.12)}>
        <Piano />
      </div>
    </Section>
  )
}

const WORK_TABS = [
  { id: 'experience', label: 'experience', count: experiences.length },
  { id: 'projects', label: 'projects', count: projects.length },
]

function Work({ activeTab, onTabChange }) {
  function handleKeyDown(event) {
    const index = WORK_TABS.findIndex((tab) => tab.id === activeTab)
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      onTabChange(WORK_TABS[(index + 1) % WORK_TABS.length].id)
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      onTabChange(WORK_TABS[(index - 1 + WORK_TABS.length) % WORK_TABS.length].id)
    }
  }

  return (
    <Section id="work" index="03" title="Work">
      <div
        className="tabs"
        role="tablist"
        aria-label="Experience and projects"
        onKeyDown={handleKeyDown}
        data-reveal
      >
        {WORK_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            tabIndex={activeTab === tab.id ? 0 : -1}
            className={`tab${activeTab === tab.id ? ' is-active' : ''}`}
            onClick={() => onTabChange(tab.id)}
          >
            ./{tab.label}
            <span className="tab-count">{tab.count}</span>
          </button>
        ))}
      </div>

      {activeTab === 'experience' ? (
        <div key="experience" role="tabpanel" id="panel-experience" aria-labelledby="tab-experience" className="work-panel">
          <ol className="timeline">
            {experiences.map((exp, index) => (
              <li
                key={exp.title}
                className={`timeline-item${index === experiences.length - 1 ? ' timeline-item-last' : ''}`}
                data-reveal
                style={stagger(index, 0.12)}
              >
                <span className="timeline-node" aria-hidden="true" />
                <div className="timeline-content">
                  <div className="timeline-header">
                    <h3>{exp.title}</h3>
                    <span className="mono timeline-period">{exp.period}</span>
                  </div>
                  <ul className="timeline-points">
                    {exp.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <div key="projects" role="tabpanel" id="panel-projects" aria-labelledby="tab-projects" className="work-panel">
          <div className="project-grid">
            {projects.map((project, index) => {
              const style = {
                '--card-color': GROUP_COLORS[index % GROUP_COLORS.length],
                ...stagger(index, 0.07),
              }
              const body = (
                <>
                  <div className="project-head">
                    <h3>{project.title}</h3>
                    <span className="project-meta">
                      {project.status ? (
                        <span className="mono project-status">{project.status}</span>
                      ) : null}
                      {project.url ? <IconArrow /> : null}
                    </span>
                  </div>
                  <p className="project-description">{project.description}</p>
                </>
              )

              return project.url ? (
                <a
                  key={project.title}
                  className="project-card project-card-link"
                  style={style}
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  data-reveal="scale"
                >
                  {body}
                </a>
              ) : (
                <article key={project.title} className="project-card" style={style} data-reveal="scale">
                  {body}
                </article>
              )
            })}
          </div>
        </div>
      )}
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills" index="04" title="Skills" variant="tint">
      <div className="skill-groups">
        {skillGroups.map((group, index) => (
          <div
            key={group.title}
            className="skill-group"
            style={{ '--group-color': GROUP_COLORS[index % GROUP_COLORS.length], ...stagger(index, 0.1) }}
            data-reveal
          >
            <h3 className="mono skill-group-title">
              <span className="skill-group-dot" aria-hidden="true" />
              {group.title}
            </h3>
            <div className="tag-row">
              {group.skills.map((skill, skillIndex) => (
                <span
                  key={skill}
                  className="tag tag-colored"
                  data-reveal="scale"
                  style={stagger(index * 2 + skillIndex, 0.035)}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Education() {
  return (
    <Section id="education" index="05" title="Education">
      <div className="education-card" data-reveal="scale">
        <div>
          <h3>{education.school}</h3>
          <p className="education-degree">{education.degree}</p>
        </div>
        <span className="mono education-period">{education.period}</span>
      </div>
    </Section>
  )
}

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-inner">
        <div data-reveal>
          <p className="mono hero-prompt">$ contact --open</p>
          <h2 className="contact-heading">Get in touch</h2>
          <p className="contact-text">
            Always open to new opportunities, collaborations, and conversations about tech, security, or music.
          </p>
        </div>
        <div className="contact-actions" data-reveal style={stagger(1, 0.12)}>
          <a className="button button-primary" href={`mailto:${profile.email}`}>
            <IconMail />
            {profile.email}
          </a>
          <a className="button button-ghost" href={profile.github} target="_blank" rel="noreferrer">
            <IconGithub />
            {profile.githubHandle} on GitHub
          </a>
          <a className="button button-ghost" href={profile.cv} download>
            <IconDownload />
            Download CV
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer mono">
      <div className="footer-inner">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="footer-meta">{profile.location}</p>
      </div>
    </footer>
  )
}

function IconMail() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 6h20v12H2z" />
      <path d="M22 6l-10 7L2 6" />
    </svg>
  )
}

function IconArrow() {
  return (
    <svg
      className="project-link-icon"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  )
}

function IconDownload() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12" />
      <path d="M7 10l5 5 5-5" />
      <path d="M4 21h16" />
    </svg>
  )
}

function IconGithub() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.73.5.98 5.24.98 11.52c0 5.02 3.26 9.28 7.78 10.78.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.11-3.16.69-3.83-1.34-3.83-1.34-.52-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.52-.29-5.17-1.26-5.17-5.6 0-1.24.44-2.25 1.17-3.04-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.13 1.16a10.9 10.9 0 015.7 0c2.17-1.47 3.13-1.16 3.13-1.16.62 1.57.23 2.73.11 3.02.73.79 1.17 1.8 1.17 3.04 0 4.35-2.65 5.31-5.18 5.59.41.35.77 1.04.77 2.11 0 1.52-.01 2.75-.01 3.12 0 .3.2.66.79.55 4.51-1.5 7.77-5.76 7.77-10.78C23.02 5.24 18.27.5 12 .5z" />
    </svg>
  )
}

function TerminalLauncher({ onOpen }) {
  return (
    <button type="button" className="term-launcher mono" onClick={onOpen}>
      <span className="term-launcher-caret" aria-hidden="true">
        &gt;_
      </span>
      terminal
      <kbd className="term-launcher-key">`</kbd>
    </button>
  )
}

function App() {
  const [workTab, setWorkTab] = useState('experience')
  const [terminalOpen, setTerminalOpen] = useState(false)

  useScrollMotion()
  useScrollReveal(workTab)
  const activeSection = useActiveSection(SECTION_IDS)

  const navigate = useCallback((target, tab) => {
    if (tab) setWorkTab(tab)
    const element = document.getElementById(target)
    if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  useEffect(() => {
    function handleKey(event) {
      const typing = event.target instanceof Element && event.target.closest('input, textarea, [contenteditable="true"]')
      const shortcut = event.key === '`' || (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey))
      if (!shortcut || typing) return
      event.preventDefault()
      setTerminalOpen((v) => !v)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <>
      <Nav onSelectTab={setWorkTab} activeSection={activeSection} activeTab={workTab} />
      <main>
        <Hero />
        <Story />
        <WaveBand />
        <Play />
        <Work activeTab={workTab} onTabChange={setWorkTab} />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
      {!terminalOpen ? <TerminalLauncher onOpen={() => setTerminalOpen(true)} /> : null}
      <Terminal open={terminalOpen} onClose={() => setTerminalOpen(false)} onNavigate={navigate} />
    </>
  )
}

export default App
