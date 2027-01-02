import { useEffect, useRef, useState } from 'react'
import { featured, links, more, resume } from './data.js'

const pages = [['Projects', '#work'], ['More projects', '#more'], ['Experience', '#about'], ['Education', '#education'], ['Skills', '#skills'], ['Contact', '#contact']]

// Search box for the whole site. Opens with Ctrl+K, Cmd+K or the Search button.
export default function Palette({ open, setOpen, theme, toggle }) {
  const box = useRef(null)
  const [q, setQ] = useState('')
  const [at, setAt] = useState(0)

  useEffect(() => {
    const key = e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen(o => !o) } }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [setOpen])
  useEffect(() => {
    if (open) { setQ(''); setAt(0); box.current.showModal() } else box.current.close()
  }, [open])

  const go = href => () => { location.hash = ''; location.hash = href }
  const web = href => () => window.open(href, '_blank', 'noopener')
  const items = [
    ...featured.map(p => ({ name: p.name, note: 'Project', find: p.stack + p.text, run: go('#' + p.id) })),
    ...more.map(p => ({ name: p.name, note: 'Source code', find: p.stack + p.text, run: web(p.code) })),
    ...pages.map(([name, href]) => ({ name, note: 'Section', find: '', run: go(href) })),
    { name: 'Email me', note: links.email, find: 'contact hire', run: () => { location.href = 'mailto:' + links.email } },
    ...(resume ? [{ name: 'Resume', note: 'PDF', find: 'cv', run: web(resume) }] : []),
    ...Object.entries(links).filter(([k]) => k !== 'email').map(([name, href]) => ({ name, note: 'Profile', find: '', run: web(href) })),
    { name: theme === 'dark' ? 'Light mode' : 'Dark mode', note: 'Theme', find: 'theme colour', run: toggle },
  ]
  const words = q.toLowerCase().split(/\s+/).filter(Boolean)
  const score = i => words.every(w => i.name.toLowerCase().includes(w)) ? 0 : 1
  const found = items.filter(i => words.every(w => (i.name + ' ' + i.note + ' ' + i.find).toLowerCase().includes(w)))
    .sort((a, b) => score(a) - score(b))
  const choose = i => { if (!i) return; box.current.close(); i.run() }
  const keys = e => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
    if (step && found.length) { e.preventDefault(); setAt((at + step + found.length) % found.length) }
    if (e.key === 'Enter') { e.preventDefault(); choose(found[at]) }
  }
  useEffect(() => { document.getElementById('hit-' + at)?.scrollIntoView({ block: 'nearest' }) }, [at])

  return <dialog ref={box} className="palette" aria-label="Search this site" onClose={() => setOpen(false)}
    onClick={e => e.target === box.current && box.current.close()}>
    <div>
      <div className="top">
        <input autoFocus value={q} onChange={e => { setQ(e.target.value); setAt(0) }} onKeyDown={keys} placeholder="Search projects, skills and links"
          role="combobox" aria-expanded="true" aria-controls="hits" aria-activedescendant={found.length ? 'hit-' + at : undefined} aria-label="Search" />
        <button onClick={() => box.current.close()}>Close</button>
      </div>
      <ul id="hits" role="listbox" aria-label="Results">{found.map((i, n) =>
        <li key={i.name + i.note} id={'hit-' + n} role="option" aria-selected={n === at} onMouseMove={() => setAt(n)} onClick={() => choose(i)}>
          {i.name}<span>{i.note}</span></li>)}</ul>
      {!found.length && <p>Nothing matches “{q}”. Try a skill, like Redis or React.</p>}
    </div>
  </dialog>
}
