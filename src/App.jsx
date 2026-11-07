import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  profile, about, journey, stack, projects, projectFilters, research,
} from './data'
import portrait from './assets/portrait.webp'
import portraitThumb from './assets/portrait-thumb.webp'

/* ---------- icons ---------- */
const I = {
  arrowDR: <path d="M7 7l10 10M17 9v8H9" />,
  arrowUR: <path d="M7 17L17 7M9 7h8v8" />,
  download: <path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14" />,
  copy: <><rect x="9" y="9" width="11" height="11" rx="1" /><path d="M5 15V5a1 1 0 011-1h10" /></>,
  check: <path d="M5 12l5 5L20 7" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="1" /><path d="M3 7l9 6 9-6" /></>,
  search: <><circle cx="11" cy="11" r="6" /><path d="M20 20l-4.5-4.5" /></>,
  moon: <path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  cmd: <path d="M9 6a3 3 0 10-3 3h12a3 3 0 10-3-3v12a3 3 0 103-3H6a3 3 0 103 3V6z" />,
  github: <path d="M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 015 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0012 2z" fill="currentColor" stroke="none" />,
  linkedin: <path d="M4 3h16a1 1 0 011 1v16a1 1 0 01-1 1H4a1 1 0 01-1-1V4a1 1 0 011-1zm2.5 7v8h2.6v-8H6.5zm1.3-4a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM11 10v8h2.6v-4.2c0-1.1.2-2.2 1.6-2.2 1.3 0 1.4 1.3 1.4 2.3V18H19v-4.6c0-2.3-.5-4-3.1-4-1.3 0-2.1.7-2.5 1.3V10H11z" fill="currentColor" stroke="none" />,
}
function Icon({ name, size = 16 }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
      {I[name]}
    </svg>
  )
}

/* ---------- helpers ---------- */
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const t = document.createElement('textarea')
    t.value = text
    t.setAttribute('readonly', '')
    t.style.position = 'fixed'
    t.style.opacity = '0'
    document.body.appendChild(t)
    t.select()
    let ok = false
    try { ok = document.execCommand('copy') } catch { ok = false }
    t.remove()
    return ok
  }
}

function useCopy() {
  const [copied, setCopied] = useState(false)
  const copy = useCallback(async (text) => {
    const ok = await copyText(text)
    setCopied(ok ? 'ok' : 'fail')
    setTimeout(() => setCopied(false), 1800)
  }, [])
  return [copied, copy]
}

// Renders "[word]" as red and "**word**" as bold.
function Rich({ text }) {
  const parts = text.split(/(\[[^\]]+\]|\*\*[^*]+\*\*)/g)
  return parts.map((p, i) => {
    if (p.startsWith('[')) return <span key={i} className="red">{p.slice(1, -1)}</span>
    if (p.startsWith('**')) return <strong key={i}>{p.slice(2, -2)}</strong>
    return p
  })
}

function useInView(options = { threshold: 0.3 }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect() }
    }, options)
    io.observe(el)
    return () => io.disconnect()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  return [ref, seen]
}

const SECTIONS = [
  { id: 'top', label: 'Home', color: 'var(--red)' },
  { id: 'about', label: 'About', color: 'var(--paper)' },
  { id: 'work', label: 'Work', color: 'var(--navy)' },
  { id: 'research', label: 'Research', color: 'var(--olive)' },
  { id: 'contact', label: 'Contact', color: 'var(--mustard)' },
]

/* ---------- theme ---------- */
function useTheme() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('theme') || 'light' } catch { return 'light' }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch { /* storage unavailable */ }
  }, [theme])
  const toggle = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])
  return [theme, toggle]
}

/* ---------- command menu ---------- */
function CommandMenu({ open, onClose, actions }) {
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef(null)
  const lastFocus = useRef(null)

  const list = useMemo(
    () => actions.filter((a) => a.label.toLowerCase().includes(q.trim().toLowerCase())),
    [actions, q],
  )

  useEffect(() => {
    if (open) {
      lastFocus.current = document.activeElement
      setQ('')
      setActive(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    } else if (lastFocus.current) {
      lastFocus.current.focus?.()
    }
  }, [open])

  if (!open) return null

  const run = (a) => { onClose(); setTimeout(a.run, 0) }

  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((i) => Math.min(i + 1, list.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((i) => Math.max(i - 1, 0)) }
    else if (e.key === 'Enter' && list[active]) { e.preventDefault(); run(list[active]) }
    else if (e.key === 'Escape') { e.preventDefault(); onClose() }
    else if (e.key === 'Tab') { e.preventDefault() } // keep focus in the menu
  }

  return (
    <div className="cmd-backdrop" onMouseDown={onClose}>
      <div className="cmd" role="dialog" aria-modal="true" aria-label="Command menu"
        onMouseDown={(e) => e.stopPropagation()} onKeyDown={onKey}>
        <div className="cmd-head">
          <Icon name="search" />
          <input ref={inputRef} value={q} placeholder="Jump to a section or run an action…"
            onChange={(e) => { setQ(e.target.value); setActive(0) }}
            role="combobox" aria-expanded="true" aria-controls="cmd-list"
            aria-activedescendant={list[active] ? `cmd-${list[active].id}` : undefined}
            aria-label="Search commands" spellCheck={false} autoComplete="off" />
          <kbd>Esc</kbd>
        </div>
        <ul id="cmd-list" role="listbox" className="cmd-list">
          {list.length === 0 && <li className="cmd-empty">No match. Try "work" or "email".</li>}
          {list.map((a, i) => (
            <li key={a.id} id={`cmd-${a.id}`} role="option" aria-selected={i === active}
              className={i === active ? 'is-active' : ''}
              onMouseEnter={() => setActive(i)} onClick={() => run(a)}>
              <span className="cmd-group">{a.group}</span>
              <span>{a.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ---------- sections ---------- */
function Nav({ theme, onTheme, onMenu }) {
  const [current, setCurrent] = useState('top')
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean)
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setCurrent(e.target.id) })
    }, { rootMargin: '-45% 0px -50% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <header className="nav-wrap">
      <nav className="nav" aria-label="Main">
        <a href="#top" className="nav-name">{profile.name}</a>
        <ul className="nav-links">
          {SECTIONS.slice(1).map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} aria-current={current === s.id ? 'true' : undefined}>{s.label}</a>
            </li>
          ))}
        </ul>
        <div className="nav-tools">
          <button className="nav-search" onClick={onMenu} aria-label="Open command menu">
            <Icon name="search" /> <kbd>Ctrl K</kbd>
          </button>
          {profile.cvUrl && (
            <a className="btn btn-red btn-sm" href={profile.cvUrl} download>
              <Icon name="download" size={14} /> Résumé
            </a>
          )}
          <button className="nav-theme" onClick={onTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
        </div>
      </nav>
      <div className="nav-strip" aria-hidden="true">
        {SECTIONS.map((s) => (
          <span key={s.id} style={{ '--c': s.color }} className={current === s.id ? 'on' : ''} />
        ))}
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="block hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-text">
          {profile.banner && (
            <a className="hero-banner" href={profile.banner.href}>
              <span className="label">{profile.banner.label}</span>
              {profile.banner.text}
            </a>
          )}
          <h1 id="hero-title" className="hero-title">
            {profile.headline.map((l, i) => (
              <span key={i} className="ln" style={{ '--d': `${0.15 + i * 0.09}s` }}><span>{l}</span></span>
            ))}
            <span className="ln ln-big" style={{ '--d': `${0.15 + profile.headline.length * 0.09}s` }}>
              <span>{profile.headlineLast}</span>
            </span>
          </h1>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions">
            <a className="btn btn-dark" href="#work">See the work <Icon name="arrowDR" size={14} /></a>
            {profile.cvUrl && (
              <a className="btn btn-line" href={profile.cvUrl} download>
                <Icon name="download" size={14} /> Résumé (PDF)
              </a>
            )}
            <a className="btn btn-line" href={profile.github} target="_blank" rel="noreferrer">
              <Icon name="github" size={14} /> GitHub
            </a>
          </div>
          <p className="hero-avail"><span className="sq" aria-hidden="true" />{profile.availability}</p>
        </div>
        <figure className="hero-photo">
          <div className="photo-wrap">
            <span className="photo-back" aria-hidden="true" />
            <div className="photo-card">
              <img src={portrait} alt={`Portrait of ${profile.name}`} width="646" height="828" fetchPriority="high" />
            </div>
          </div>
          <figcaption className="label">{profile.name}, {profile.role}</figcaption>
        </figure>
      </div>
    </section>
  )
}

function Marquee() {
  const items = stack.map(([, v]) => v)
  const row = (hidden) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map((t) => <li key={t}>{t}</li>)}
    </ul>
  )
  return (
    <section className="block strip" aria-label="Tools I use">
      <div className="wrap strip-grid">
        <p className="strip-title">The tools<br />I use daily.</p>
        <div className="marquee">
          <div className="marquee-track">{row(false)}{row(true)}</div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="block paper" id="about" aria-labelledby="about-title">
      <div className="wrap">
        <div className="about-grid">
          <div>
            <h2 id="about-title" className="h-xl"><Rich text={about.heading} /></h2>
            {about.paragraphs.map((p, i) => <p key={i} className="about-p"><Rich text={p} /></p>)}
            <ul className="focus" aria-label="Focus areas">
              {about.focus.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </div>
          <aside className="id-card" aria-label="Quick facts">
            <div className="id-head">
              <img src={portraitThumb} alt="" width="64" height="64" />
              <div>
                <p className="id-name">{profile.name}</p>
                <p className="id-role">{profile.role}</p>
              </div>
            </div>
            <dl className="id-facts">
              {about.facts.map(([k, v]) => (
                <div key={k}><dt className="label">{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <div className="id-actions">
              {profile.cvUrl ? (
                <a className="btn btn-red" href={profile.cvUrl} download>
                  <Icon name="download" size={14} /> Download résumé
                </a>
              ) : (
                <a className="btn btn-red" href="#contact">
                  <Icon name="mail" size={14} /> Get in touch
                </a>
              )}
              <a className="btn-icon" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Icon name="linkedin" />
              </a>
              <a className="btn-icon" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Icon name="github" />
              </a>
            </div>
          </aside>
        </div>

        <h3 className="h-md rule-head">Education &amp; activities</h3>
        <ol className="rows">
          {journey.map((j) => (
            <li key={j.name} className={j.muted ? 'muted' : ''}>
              <p className="row-name">{j.name}</p>
              <div>
                <p className="row-role">{j.role}</p>
                <p className="label">{j.when}</p>
              </div>
              <div>
                <p className="row-detail">{j.detail}</p>
                <p className="row-where">{j.where}</p>
              </div>
            </li>
          ))}
        </ol>

        <h3 className="h-md rule-head">The stack I ship with</h3>
        <dl className="stack">
          {stack.map(([k, v]) => (
            <div key={v}><dt className="label">{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Shot({ p, big }) {
  if (p.image) return <img src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" />
  return (
    <div className={`shot-ph ${big ? 'big' : ''}`} data-cat={p.category} aria-hidden="true">
      <div className="ph-bar"><i /><i /><i /><span>{p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}</span></div>
      <div className="ph-body"><span>{p.title}</span></div>
    </div>
  )
}

function Projects() {
  const [filter, setFilter] = useState('all')
  const tabs = [['all', 'All'], ...Object.entries(projectFilters)]
  const count = (k) => (k === 'all' ? projects.length : projects.filter((p) => p.category === k).length)
  const shown = projects.filter((p) => filter === 'all' || p.category === filter)
  const featured = shown.filter((p) => p.featured)
  const small = shown.filter((p) => !p.featured)

  return (
    <section className="block navy" id="work" aria-labelledby="work-title">
      <span className="braces" aria-hidden="true">{'{ }'}</span>
      <div className="wrap">
        <h2 id="work-title" className="h-xl">Projects</h2>
        <p className="lede">Hackathon builds, team apps and the hardware projects where it all started.</p>
        <div className="tabs" role="group" aria-label="Filter projects">
          {tabs.filter(([k]) => count(k) > 0).map(([k, v]) => (
            <button key={k} className="tab" aria-pressed={filter === k} onClick={() => setFilter(k)}>
              {v} <span>{count(k)}</span>
            </button>
          ))}
        </div>

        <div key={filter} className="filtered">
          {featured.length > 0 && (
            <ol className="features">
              {featured.map((p) => (
                <li key={p.title} className="feature">
                  <div className="shot"><Shot p={p} big /></div>
                  <div className="feature-body">
                    <h3 className="h-lg">{p.title}</h3>
                    <p className="feature-sum">{p.summary}</p>
                    <dl className="meta">
                      {p.label && <div><dt className="label gold">{p.label}</dt><dd>{p.labelValue}</dd></div>}
                      <div><dt className="label">Built with</dt><dd>{p.stack.join(' / ')}</dd></div>
                    </dl>
                    <div className="feature-links">
                      {p.live && <a className="btn btn-line" href={p.live} target="_blank" rel="noreferrer">Visit site <Icon name="arrowUR" size={14} /></a>}
                      {p.github && <a className="btn btn-line" href={p.github} target="_blank" rel="noreferrer">View code <Icon name="arrowUR" size={14} /></a>}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          )}

          {small.length > 0 && (
            <>
              <h3 className="h-md rule-head">Smaller builds</h3>
              <ul className="cards">
                {small.map((p) => (
                  <li key={p.title} className="card">
                    <div className="shot"><Shot p={p} /></div>
                    <h4>{p.title}</h4>
                    <p>{p.summary}</p>
                    <p className="label">{p.stack.join(' / ')}</p>
                    {p.github && (
                      <a className="btn btn-line btn-sm" href={p.github} target="_blank" rel="noreferrer">
                        View code <Icon name="arrowUR" size={12} />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <a className="btn btn-gold more" href={profile.github} target="_blank" rel="noreferrer">
          More on GitHub <Icon name="arrowUR" size={14} />
        </a>
      </div>
    </section>
  )
}

function Research() {
  return (
    <section className="block olive" id="research" aria-labelledby="research-title">
      <div className="wrap research-grid">
        <div>
          <h2 id="research-title" className="h-xl">Research</h2>
          <p className="lede">My undergraduate thesis, in plain words.</p>
          <h3 className="h-lg research-q">{research.title}</h3>
          <p className="research-p">{research.summary}</p>
          {research.link && (
            <a className="btn btn-line" href={research.link} target="_blank" rel="noreferrer">
              Read it <Icon name="arrowUR" size={14} />
            </a>
          )}
        </div>
        <aside className="paper-card" aria-label="Thesis details">
          <p className="paper-card-head">Thesis</p>
          <dl>
            {research.facts.map(([k, v]) => (
              <div key={k}><dt className="label">{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  )
}

function Contact() {
  const [copied, copy] = useCopy()
  return (
    <section className="block mustard" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div>
          <h2 id="contact-title" className="h-xl">Let&apos;s<br />talk.</h2>
          <p className="contact-p">A role, a project, or just a hello. My inbox is open.</p>
          <div className="email-box">
            <a href={`mailto:${profile.email}`}><Icon name="mail" /> {profile.email}</a>
            <button onClick={() => copy(profile.email)} className="copy-btn">
              <Icon name={copied === 'ok' ? 'check' : 'copy'} size={14} />
              {copied === 'ok' ? 'Copied' : copied === 'fail' ? 'Copy failed' : 'Copy'}
            </button>
          </div>
          <span className="sr-only" aria-live="polite">{copied === 'ok' ? 'Email address copied' : ''}</span>
          <a className="line-link" href={profile.linkedin} target="_blank" rel="noreferrer">
            <Icon name="linkedin" /> Connect on LinkedIn <Icon name="arrowUR" size={14} />
          </a>
          <a className="line-link" href={profile.github} target="_blank" rel="noreferrer">
            <Icon name="github" /> Follow on GitHub <Icon name="arrowUR" size={14} />
          </a>
        </div>
        <aside className="paper-card tilt" aria-label="Contact details">
          <p className="paper-card-head">Quick facts</p>
          <dl>
            <div><dt className="label">Based in</dt><dd>{profile.location}</dd></div>
            <div><dt className="label">Status</dt><dd>{profile.availability}</dd></div>
            <div><dt className="label">Stack</dt><dd>React, React Native, Node.js</dd></div>
            <div><dt className="label">Languages</dt><dd>Bangla (native), English (professional)</dd></div>
          </dl>
        </aside>
      </div>
    </section>
  )
}

function Footer({ onMenu }) {
  const [ref, seen] = useInView({ threshold: 0.4 })
  const name = profile.name.toUpperCase()
  return (
    <footer className="block footer">
      <div className="wrap">
        <p ref={ref} className={`giant ${seen ? 'is-in' : ''}`} aria-hidden="true">
          {name.split('').map((c, i) => (
            <span key={i} style={{ '--i': i }}>{c === ' ' ? ' ' : c}</span>
          ))}
        </p>
        <div className="footer-grid">
          <div>
            <p className="footer-tag">{profile.role} building web and mobile apps with React, React Native and Node.js.</p>
            <button className="btn btn-line btn-sm" onClick={onMenu}>
              <Icon name="cmd" size={14} /> Open command menu <kbd>Ctrl K</kbd>
            </button>
          </div>
          <nav aria-label="Footer: site" className="footer-col">
            <p className="label">Site</p>
            <a href="#top">Home</a>
            <a href="#about">About</a>
            <a href="#work">Projects</a>
            <a href="#research">Research</a>
            {profile.cvUrl && <a href={profile.cvUrl} download>Résumé</a>}
          </nav>
          <nav aria-label="Footer: connect" className="footer-col">
            <p className="label">Connect</p>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={`mailto:${profile.email}`}>Email</a>
          </nav>
        </div>
        <div className="footer-base label">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Designed and built by me</span>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [theme, toggleTheme] = useTheme()
  const [menu, setMenu] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setMenu((m) => !m)
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  const go = (id) => () => document.getElementById(id)?.scrollIntoView()
  const open = (url) => () => window.open(url, '_blank', 'noopener')
  const actions = [
    ...SECTIONS.map((s) => ({ id: `go-${s.id}`, group: 'Go to', label: s.label, run: go(s.id) })),
    {
      id: 'copy', group: 'Action', label: 'Copy email address',
      run: async () => {
        const ok = await copyText(profile.email)
        setToast(ok ? 'Email address copied' : 'Copy failed. The address is ' + profile.email)
        setTimeout(() => setToast(''), 2200)
      },
    },
    { id: 'theme', group: 'Action', label: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme', run: toggleTheme },
    { id: 'gh', group: 'Open', label: 'GitHub profile', run: open(profile.github) },
    { id: 'li', group: 'Open', label: 'LinkedIn profile', run: open(profile.linkedin) },
    ...(profile.cvUrl ? [{ id: 'cv', group: 'Open', label: 'Résumé (PDF)', run: open(profile.cvUrl) }] : []),
  ]

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav theme={theme} onTheme={toggleTheme} onMenu={() => setMenu(true)} />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Projects />
        <Research />
        <Contact />
      </main>
      <Footer onMenu={() => setMenu(true)} />
      <CommandMenu open={menu} onClose={() => setMenu(false)} actions={actions} />
      <div className={`toast ${toast ? 'show' : ''}`} role="status" aria-live="polite">{toast}</div>
    </>
  )
}
