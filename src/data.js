// Edit this file to update the site. Nothing else needs to change.
import pingroom from './img/pingroom.webp'
import rag from './img/rag-chatbot.webp'
import taskforge from './img/taskforge.webp'
import codenest from './img/codenest.webp'
import prepRoom from './img/prep-room.webp'
import trailmark from './img/trailmark.webp'

const gh = 'https://github.com/gmrscw'

// To show a resume button: put resume.pdf in the "public" folder and write 'resume.pdf' here.
export const resume = ''

export const links = {
  email: 'gmrscw@gmail.com',
  GitHub: gh,
  LinkedIn: 'https://www.linkedin.com/in/ghulame-mustufa-353a763a8/',
  LeetCode: 'https://leetcode.com/u/GhulameMustufa/',
  GeeksforGeeks: 'https://www.geeksforgeeks.org/profile/gmrstsxw',
}

// Large projects. "bg" and "ink" are the colours of the band. Optional: demo, credit.
// "details" is the "How it's built" list: [problem, solution].
export const featured = [
  { id: 'pingroom', name: 'PingRoom', bg: '#ff8468', ink: '#0c2c29', code: gh + '/pingRoom', image: pingroom,
    alt: 'PingRoom showing a design channel with an image, reactions and a reply',
    text: 'Team chat with rooms, direct messages, file sharing, search and read receipts. It stays in sync even when people are connected to different servers.',
    how: 'Each message is saved to PostgreSQL, then sent to every server through Redis. If the connection drops, unsent messages wait and are delivered once, in order.',
    stack: 'TypeScript, React, Node.js, Fastify, WebSocket, PostgreSQL, Redis, Docker',
    details: [
      ["Redis does not resend events that were missed", "PostgreSQL holds the real history, so the app reloads from it after reconnecting."],
      ["A retried message could appear twice", "Each message carries its own ID, and the database refuses a second copy."],
      ["Edits and reactions can arrive in the wrong order", "Messages have version numbers, and older versions are ignored."],
      ["Uploads can pretend to be images", "The file type is read from the content, not the name."],
    ] },
  { id: 'rag-chatbot', name: 'RAG Chatbot', bg: '#ffdf70', ink: '#14213d', code: gh + '/rag-chatbot', image: rag,
    alt: 'RAG Chatbot answering a question with the source PDF page open beside it',
    text: 'Answers questions from your own PDF notes and question papers. Every answer links to the page it came from, and you can ask for a 2, 5 or 10 mark version.',
    how: 'It searches by meaning and by keyword, then a second model ranks the results and keeps the best 6 of 20. Scanned pages are read with OCR.',
    stack: 'Python, FastAPI, React, TypeScript, Qdrant, SQLite, Groq',
    details: [
      ["Follow-up questions make little sense alone", "A small model rewrites each one as a complete search query first."],
      ["Meaning search can miss exact terms", "Vector search and BM25 keyword search run together, and the results are merged."],
      ["A model can invent sources", "The server removes any citation that does not match a real passage."],
      ["Some notes are only photos", "Pages without text go through OCR before indexing."],
    ] },
  { id: 'taskforge', name: 'TaskForge', bg: '#1c56cf', ink: '#ffffff', code: gh + '/taskForge', image: taskforge,
    alt: 'TaskForge dashboard with job counts and a chart of completed jobs per second',
    text: 'A job queue that shares background work across many machines, with retries, schedules, multi-step workflows and a live dashboard.',
    how: 'Every change to a job runs as one Redis Lua script, so a crash cannot leave a job half updated. Jobs from crashed workers are picked up again.',
    stack: 'TypeScript, Node.js, Fastify, Redis, Lua, Vitest, Docker',
    details: [
      ["A worker can die in the middle of a job", "Workers hold a lease and keep renewing it. When it runs out, the job goes back in the queue."],
      ["A slow worker can wake up and report late", "Every claim has a token. An old token is refused."],
      ["High priority jobs can block the rest forever", "Waiting time counts towards priority, so old jobs always get a turn."],
      ["Does it hold up?", "In the chaos test, 10 workers were killed during 2,000 jobs. All 2,000 completed."],
    ] },
  { id: 'codenest', name: 'CodeNest', bg: '#a9e8d2', ink: '#14302f', code: gh + '/codenest', image: codenest,
    alt: 'CodeNest editor with a Python error and the AI assistant explaining it',
    text: 'A code editor for working together in the browser. Everyone sees live cursors, runs the code in the same room and can ask an AI assistant for help.',
    how: 'Edits made offline merge when you reconnect. Each run gets its own container with no network, limited memory and 10 seconds, then it is deleted.',
    stack: 'React, TypeScript, Monaco, Yjs, FastAPI, PostgreSQL, Docker',
    details: [
      ["Two people edit the same line", "Each project is a Yjs document, so edits merge the same way for everyone without a server picking a winner."],
      ["Running code from strangers is risky", "Each run has no network, a read-only disk, one CPU, 256 MB of memory and 10 seconds."],
      ["Permissions can change while people are connected", "The sync service checks a short-lived ticket, and role changes apply to open connections at once."],
    ] },
  { id: 'prep-room', name: 'Prep Room', bg: '#d8b46a', ink: '#161f33', code: gh + '/prep-room', demo: 'https://prep-room.onrender.com', image: prepRoom,
    alt: 'Prep Room evaluation report with a score of 8 out of 10',
    text: 'A mock interview that asks questions for your role and resume, scores each answer out of 10 and finishes with a report.',
    how: 'The relevant parts of your resume are found with a small FAISS index and added to each prompt. Behavioural answers are checked against the STAR structure.',
    stack: 'Python, Flask, Groq, FAISS, scikit-learn, SQLite',
    details: [
      ["A full resume is too much for every prompt", "It is split into chunks, and only the relevant ones are added to the question prompt."],
      ["Free hosting has little memory", "The index uses TF-IDF vectors, so there is no embedding model to download."],
      ["Scores need to be consistent to display", "The model must reply in a fixed JSON format with a score, strengths and improvements."],
    ] },
  { id: 'trailmark', name: 'Trailmark', bg: '#1f5540', ink: '#f6f1e4', code: gh + '/trailmark', image: trailmark,
    alt: 'Trailmark analytics page with sample click data',
    text: 'A URL shortener with custom links, QR codes, expiry dates and an analytics page for clicks, devices and countries.',
    how: 'Redirects come from a Redis cache and clicks are recorded in the background, so tracking does not slow anyone down. If Redis is down, links still work.',
    stack: 'Python, Flask, PostgreSQL, Redis, Docker',
    details: [
      ["Counting clicks could slow down redirects", "Clicks go into a queue and a background thread saves them in batches."],
      ["Browsers remember permanent redirects", "It sends a 302, so repeat clicks are still counted."],
      ["Short links can be guessed in order", "Codes are random, with 7 characters."],
      ["Analytics can invade privacy", "IP addresses are never stored, only a keyed hash."],
    ] },
]

// Smaller projects, shown as a list.
export const more = [
  { name: 'Expense Insights', code: gh + '/expense-insights', demo: 'https://expense-insights-7mn8.onrender.com', stack: 'Flask, SQLite, Groq, Chart.js',
    text: 'An expense tracker with charts, AI-written saving tips and plain-English questions answered through read-only SQL.' },
  { name: 'CodeWitness', code: gh + '/codewitness', status: 'In progress', stack: 'Flask, Groq, SQLite, FAISS',
    text: 'Reviews pasted code, files or GitHub links for bugs, security, performance and best practices.' },
  { name: 'Book Library', code: gh + '/book-library', demo: 'https://book-library-ba2p.onrender.com', stack: 'Flask, SQLite',
    text: 'A PDF library to search and read in the browser, with an admin login for uploads.' },
  { name: 'TaskFlow', code: gh + '/task-flow', demo: 'https://task-flow-5g8p.onrender.com', stack: 'HTML, CSS, JavaScript',
    text: 'A to-do app with priorities, due dates, search and filters, saved in the browser.' },
]

export const skills = {
  Languages: 'C++, Python, JavaScript, TypeScript, SQL',
  Frontend: 'React, HTML, CSS',
  Backend: 'Node.js, Express, Fastify, Flask, FastAPI, REST APIs, WebSocket, JWT',
  Databases: 'PostgreSQL, MongoDB, Redis, SQLite',
  'AI and ML': 'LangChain, RAG, FAISS, Qdrant, HuggingFace embeddings, LLM integration',
  Tools: 'Git, GitHub, Docker, Render, VS Code, Linux, Windows',
  Fundamentals: 'Data structures and algorithms, OOP, DBMS, Operating systems, Computer networks',
}
