import { useEffect, useReducer, useState } from 'react'

// Small models of two projects that run in the visitor's browser. They show the idea, not the real servers.

/* ---------- PingRoom: two people on two servers ---------- */
const people = ['Asha', 'Kabir']
const chatStart = {
  nextId: 3,
  db: [{ id: 1, from: 'Asha', text: 'Is the new build ready?' }, { id: 2, from: 'Kabir', text: 'Yes, testing it now.' }],
  // "seen" is how much of the saved history this person has received.
  Asha: { online: true, seen: 2, outbox: [] },
  Kabir: { online: true, seen: 2, outbox: [] },
}
// Everyone who is online receives everything that has been saved.
const deliver = s => people.reduce((n, p) => n[p].online ? { ...n, [p]: { ...n[p], seen: n.db.length } } : n, s)

function chat(s, a) {
  const me = s[a.who]
  if (a.type === 'send') {
    const msg = { id: s.nextId, from: a.who, text: a.text }
    const next = { ...s, nextId: s.nextId + 1 }
    return me.online ? deliver({ ...next, db: [...s.db, msg] })
      : { ...next, [a.who]: { ...me, outbox: [...me.outbox, msg] } }
  }
  if (me.online) return { ...s, [a.who]: { ...me, online: false } }
  return deliver({ ...s, db: [...s.db, ...me.outbox], [a.who]: { ...me, online: true, outbox: [] } })
}

function Phone({ who, server, state, dispatch }) {
  const [text, setText] = useState('')
  const me = state[who]
  const send = e => {
    e.preventDefault()
    if (!text.trim()) return
    dispatch({ type: 'send', who, text: text.trim() })
    setText('')
  }
  const list = [...state.db.slice(0, me.seen), ...me.outbox.map(m => ({ ...m, waiting: true }))].slice(-5)
  return <div className="panel">
    <div className="bar"><strong>{who}</strong><span>{me.online ? 'Connected to server ' + server : 'Offline'}</span>
      <button onClick={() => dispatch({ type: 'toggle', who })}>{me.online ? 'Disconnect' : 'Reconnect'}</button></div>
    <ul className="chat" aria-label={who + '’s messages'} aria-live="polite">
      {list.map(m => <li key={m.id} className={(m.from === who ? 'mine' : '') + (m.waiting ? ' waiting' : '')}>
        {m.text}{m.waiting && <small>Waiting to send</small>}</li>)}
    </ul>
    <form onSubmit={send}>
      <input value={text} onChange={e => setText(e.target.value)} maxLength={80} aria-label={'Message as ' + who} placeholder={'Message as ' + who} />
      <button>Send</button>
    </form>
  </div>
}

export function ChatSim() {
  const [state, dispatch] = useReducer(chat, chatStart)
  return <div className="sim">
    <h4>Try it: disconnect someone</h4>
    <p>Disconnect Kabir, send a few messages from both sides, then reconnect him. This is a small simulation of the idea, running in your browser.</p>
    <div className="two">
      <Phone who="Asha" server="1" state={state} dispatch={dispatch} />
      <Phone who="Kabir" server="2" state={state} dispatch={dispatch} />
    </div>
  </div>
}

/* ---------- TaskForge: jobs, workers and leases ---------- */
const WORK = 8    // ticks to finish a job
const LEASE = 6   // ticks before a dead worker's job is taken back
const queueStart = { nextId: 7, done: 0, recovered: 0, up: [true, true, true],
  jobs: [1, 2, 3, 4, 5, 6].map(id => ({ id, worker: null })), log: 'Six jobs are waiting. Start the workers.' }

function queue(s, a) {
  if (a.type === 'add') {
    const jobs = Array.from({ length: 6 }, (_, i) => ({ id: s.nextId + i, worker: null }))
    return { ...s, nextId: s.nextId + 6, jobs: [...s.jobs, ...jobs].slice(0, 30), log: 'Six jobs added.' }
  }
  if (a.type === 'toggle') {
    const up = s.up.map((u, i) => i === a.worker ? !u : u)
    const job = s.jobs.find(j => j.worker === a.worker)
    return { ...s, up, log: up[a.worker] ? `Worker ${a.worker + 1} is back.`
      : `Worker ${a.worker + 1} crashed${job ? `. Job ${job.id} is stuck until its lease runs out` : ''}.` }
  }
  let { done, recovered, log } = s
  const jobs = []
  for (const j of s.jobs) {
    if (j.worker === null) jobs.push(j)
    else if (s.up[j.worker] && !j.lost) {
      if (j.p + 1 >= WORK) done++
      else jobs.push({ ...j, p: j.p + 1, lease: LEASE })
    } else if (j.lease > 1) jobs.push({ ...j, lost: true, lease: j.lease - 1 })
    else {
      recovered++
      log = `The lease on job ${j.id} ran out, so it went back to the front of the queue.`
      jobs.unshift({ id: j.id, worker: null })
    }
  }
  s.up.forEach((u, w) => {
    if (!u || jobs.some(j => j.worker === w)) return
    const i = jobs.findIndex(j => j.worker === null)
    if (i >= 0) jobs[i] = { id: jobs[i].id, worker: w, p: 0, lease: LEASE }
  })
  if (!jobs.length && s.jobs.length) log = 'Every job is done. Nothing was lost.'
  return { ...s, jobs, done, recovered, log }
}

export function QueueSim() {
  const [s, dispatch] = useReducer(queue, queueStart)
  const [running, setRunning] = useState(false)
  const busy = running && s.jobs.length > 0
  useEffect(() => {
    if (!busy) return
    const t = setInterval(() => dispatch({ type: 'tick' }), 350)
    return () => clearInterval(t)
  }, [busy])
  const waiting = s.jobs.filter(j => j.worker === null)
  return <div className="sim">
    <h4>Try it: crash a worker</h4>
    <p>Start the workers, then crash one in the middle of a job and see who finishes it. This is a small simulation of the idea, running in your browser.</p>
    <div className="panel">
      <div className="bar">
        <button className="main" onClick={() => setRunning(!running)}>{running ? 'Pause' : 'Start workers'}</button>
        <button onClick={() => dispatch({ type: 'add' })}>Add 6 jobs</button>
        <span>{s.done} done, {s.recovered} recovered</span>
      </div>
      <p className="jobs"><span>Waiting</span>{waiting.length ? waiting.map(j => <b key={j.id}>{j.id}</b>) : ' none'}</p>
      <ul className="workers">{s.up.map((up, w) => {
        const job = s.jobs.find(j => j.worker === w)
        return <li key={w} className={up ? '' : 'down'}>
          <strong>Worker {w + 1}</strong>
          <span>{job ? (up && !job.lost ? `Running job ${job.id}` : `Job ${job.id} is stuck`) : up ? 'Free' : 'Crashed'}</span>
          <i><i style={{ width: job ? (job.lost || !up ? job.lease / LEASE : (job.p + 1) / WORK) * 100 + '%' : 0 }} /></i>
          <button onClick={() => dispatch({ type: 'toggle', worker: w })} aria-label={(up ? 'Crash' : 'Restart') + ' worker ' + (w + 1)}>{up ? 'Crash' : 'Restart'}</button>
        </li>
      })}</ul>
      <p className="log" aria-live="polite">{s.log}</p>
    </div>
  </div>
}
