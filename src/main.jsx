import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/source-sans-3'
import { featured, links, more, resume, skills } from './data.js'
import { ChatSim, QueueSim } from './sims.jsx'
import Palette from './Palette.jsx'
import './style.css'

const Ext = ({ href, children, ...p }) => <a href={href} target="_blank" rel="noreferrer" {...p}>{children}</a>
const profiles = Object.entries(links).filter(([k]) => k !== 'email')
const mail = 'mailto:' + links.email

const sims = { pingroom: ChatSim, taskforge: QueueSim }

// Lists the skills. Any skill named in a project's stack becomes a button that shows where it was used.
const all = [...featured, ...more]
const usedIn = skill => all.filter(p => p.stack.split(', ').includes(skill))
function Skills() {
  const [open, setOpen] = useState(null)
  return <dl>{Object.entries(skills).map(([group, list]) => {
    const names = list.split(', ')
    const shown = names.includes(open) ? open : null
    return <div className="item" key={group}><dt>{group}</dt><dd>
      <ul className="tags">{names.map(n => <li key={n}>{usedIn(n).length
        ? <button aria-expanded={shown === n} onClick={() => setOpen(shown === n ? null : n)}>{n}</button>
        : <span>{n}</span>}</li>)}</ul>
      <div aria-live="polite">{shown && <p className="used">{shown} is used in {usedIn(shown).map((p, i, a) => <span key={p.name}>
        {i > 0 && (i === a.length - 1 ? ' and ' : ', ')}{p.id ? <a href={'#' + p.id}>{p.name}</a> : <Ext href={p.code}>{p.name}</Ext>}</span>)}.</p>}</div>
    </dd></div>
  })}</dl>
}

const ProjectLinks = ({ p }) => <p className="row">
  {p.demo && <Ext href={p.demo} aria-label={p.name + ' live demo'}>Live demo</Ext>}
  <Ext href={p.code} aria-label={p.name + ' source code'}>Source code</Ext>
</p>

function App() {
  // index.html sets the theme before the page is drawn, so it never flashes.
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'light')
  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try { localStorage.setItem('theme', next) } catch {}
  }

  const [searching, setSearching] = useState(false)

  return <>
    <a className="skip" href="#work">Skip to projects</a>
    <nav className="wrap" aria-label="Main">
      <a href="#work">Projects</a><a href="#about" className="wide">About</a><a href="#contact" className="wide">Contact</a>
      <button onClick={() => setSearching(true)} aria-keyshortcuts="Control+K Meta+K">Search<kbd>Ctrl K</kbd></button>
      <button onClick={toggle}>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</button>
    </nav>
    <Palette open={searching} setOpen={setSearching} theme={theme} toggle={toggle} />
    <main>
      <header className="wrap">
        <h1>Ghulame Mustufa</h1>
        <div className="intro">
          <p className="lead">Software developer building web apps and AI tools that answer questions from real data.</p>
          <div>
            <p>I’m a computer science student at DSEU in Delhi, graduating in May 2027. I enjoy turning everyday problems, like revising for exams or preparing for interviews, into working applications. I’m looking for software development roles.</p>
            <p className="row"><a className="btn" href={mail}>Email me</a>
              {resume && <Ext href={resume}>Resume</Ext>}
              {profiles.map(([k, v]) => <Ext key={k} href={v}>{k}</Ext>)}</p>
          </div>
        </div>
      </header>

      <section id="work" aria-labelledby="work-title">
        <h2 id="work-title" className="wrap">Projects</h2>
        <ul className="index">
          {featured.map(p => <li key={p.id}>
            <a href={'#' + p.id} style={{ background: p.bg, color: p.ink }}>{p.name}</a>
          </li>)}
        </ul>
        {featured.map((p, i) => {
          const Sim = sims[p.id]
          return <article key={p.id} id={p.id} className="band" style={{ '--band': p.bg, '--on': p.ink }}>
            <div className="copy">
              <h3>{p.name}</h3>
              <p className="what">{p.text}</p>
              <p>{p.how}</p>
              <p className="stack">{p.stack}</p>
              {p.credit && <p>{p.credit}</p>}
              <ProjectLinks p={p} />
            </div>
            <img src={p.image} alt={p.alt} loading={i ? 'lazy' : 'eager'} />
            {Sim && <Sim />}
            {p.details && <details>
              <summary>How {p.name} is built</summary>
              <dl>{p.details.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
            </details>}
          </article>
        })}
      </section>

      <section className="wrap" id="more" aria-labelledby="more-title">
        <h2 id="more-title">More projects</h2>
        {more.map(p => <article className="item" key={p.name}>
          <h3>{p.name}{p.status && <small>{p.status}</small>}</h3>
          <div><p>{p.text}</p><p className="muted">{p.stack}</p><ProjectLinks p={p} /></div>
        </article>)}
      </section>

      <section className="wrap" id="about" aria-labelledby="exp-title">
        <h2 id="exp-title">Experience</h2>
        <article className="item"><h3>ITJOBXS</h3><div><p>Software development intern</p>
          <p className="muted">Worked on MERN stack features, REST APIs, JWT authentication and responsive interfaces.</p></div></article>
      </section>

      <section className="wrap" id="education" aria-labelledby="edu-title">
        <h2 id="edu-title">Education</h2>
        <article className="item"><h3>DSEU</h3><div><p>B.Tech in Computer Science and Engineering, expected May 2027</p>
          <p className="muted">CGPA 7.66 up to 6th semester. Class XII: 83.2%. Class X: 94.4%.</p></div></article>
      </section>

      <section className="wrap" id="skills" aria-labelledby="skills-title">
        <h2 id="skills-title">Skills</h2>
        <p className="hint">Select a skill to see where I used it.</p>
        <Skills />
      </section>

      <section className="wrap" aria-labelledby="dsa-title">
        <h2 id="dsa-title">Problem solving</h2>
        <p className="lead">I’ve solved 250+ data structures and algorithms problems on <Ext href={links.LeetCode}>LeetCode</Ext> and <Ext href={links.GeeksforGeeks}>GeeksforGeeks</Ext>, with more practice on SPOJ.</p>
      </section>
    </main>
    <footer id="contact">
      <div className="wrap">
        <h2>Hiring, or want to build something together?</h2>
        <p><a className="mail" href={mail}>{links.email}</a></p>
        <p className="row">{profiles.map(([k, v]) => <Ext key={k} href={v}>{k}</Ext>)}</p>
      </div>
    </footer>
  </>
}
createRoot(document.getElementById('root')).render(<App />)
