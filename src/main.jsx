import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { links, projects, skills } from './data.js'
import './style.css'

const start = () => {
  try { const t = localStorage.getItem('theme'); if (t) return t } catch {}
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}
const Ext = ({ href, children, ...p }) => <a href={href} target="_blank" rel="noreferrer" {...p}>{children}</a>
const profiles = Object.entries(links).filter(([k]) => k !== 'email')

function App() {
  const [theme, setTheme] = useState(start)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch {}
  }, [theme])

  return <>
    <nav>
      <a href="#work">Projects</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
      <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
        {theme === 'dark' ? 'Light mode' : 'Dark mode'}
      </button>
    </nav>
    <main>
      <header>
        <h1>Ghulame Mustufa</h1>
        <p className="lead">Software developer building web apps and AI tools that answer questions from real data.</p>
        <p>I’m a computer science student at DSEU in Delhi, graduating in May 2027. I enjoy turning everyday problems, like revising for exams or preparing for interviews, into working applications. I’m looking for software development roles.</p>
        <p className="row"><a className="btn" href={'mailto:' + links.email}>Email me</a>
          {profiles.map(([k, v]) => <Ext key={k} href={v}>{k}</Ext>)}</p>
      </header>

      <section id="work"><h2>Projects</h2>
        {projects.map(p => <article key={p.name}>
          <h3>{p.name}{p.status && <small>{p.status}</small>}</h3>
          <div><p>{p.text}</p><p className="muted">{p.stack}</p>
            <p className="row"><Ext href={p.code}>{p.code.endsWith('gmrscw') ? 'GitHub profile' : 'Source code'}</Ext>
              {p.demo && <Ext href={p.demo}>Live demo</Ext>}</p></div>
        </article>)}
      </section>

      <section><h2>Problem solving</h2>
        <p className="count">250+</p>
        <p>data structures and algorithms problems solved on <Ext href={links.LeetCode}>LeetCode</Ext> and <Ext href={links.GeeksforGeeks}>GeeksforGeeks</Ext>, with more practice on SPOJ.</p>
      </section>

      <section id="experience"><h2>Experience</h2>
        <article><h3>ITJOBXS</h3><div><p>Software development intern</p>
          <p className="muted">Worked on MERN stack features, REST APIs, JWT authentication and responsive interfaces.</p></div></article>
      </section>

      <section><h2>Skills</h2>
        <dl>{Object.entries(skills).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>

      <section><h2>Education</h2>
        <article><h3>DSEU</h3><div><p>B.Tech in Computer Science and Engineering, expected May 2027</p>
          <p className="muted">CGPA 7.66 up to 6th semester. Class XII: 83.2%. Class X: 94.4%.</p></div></article>
      </section>

      <footer id="contact"><h2>Contact</h2>
        <p>Hiring or want to build something together? Write to <a href={'mailto:' + links.email}>{links.email}</a>.</p>
      </footer>
    </main>
  </>
}
createRoot(document.getElementById('root')).render(<App />)
