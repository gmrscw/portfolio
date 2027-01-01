// Edit this file to update the site.
const gh = 'https://github.com/gmrscw'

export const links = {
  email: 'gmrscw@gmail.com',
  GitHub: gh,
  LinkedIn: 'https://www.linkedin.com/in/ghulame-mustufa-353a763a8/',
  LeetCode: 'https://leetcode.com/u/GhulameMustufa/',
  GeeksforGeeks: 'https://www.geeksforgeeks.org/profile/gmrstsxw',
}

// Replace "code" with each repo's own URL. Add "demo" for a live link.
export const projects = [
  { name: 'RAG-Chatbot', code: gh + '/rag-chatbot', stack: 'Flask, LangChain, FAISS, HuggingFace, Groq',
    text: 'Answers academic doubts from uploaded notes and previous year question papers, with subject-wise indexing and hybrid retrieval.' },
  { name: 'Prep Room', code: gh + '/prep-room', stack: 'Flask, Groq, SQLite, FAISS, scikit-learn',
    text: 'A mock interview platform that asks role-specific and resume-aware questions, scores each answer out of 10 and writes a final report.' },
  { name: 'Expense Insights', code: gh + '/expense-insights', stack: 'Flask, SQLite, Groq, Chart.js',
    text: 'An expense tracker with spending charts, AI-written saving tips and plain-English questions answered through read-only SQL.' },
  { name: 'CodeWitness', code: gh + '/codewitness', stack: 'Flask, Groq, SQLite, FAISS', status: 'In progress',
    text: 'An automated code reviewer for pasted code, files or GitHub links, covering bugs, security, performance and best practices.' },
]

export const skills = {
  Languages: 'C++, Python, JavaScript, SQL',
  Web: 'React, Node.js, Express, MongoDB, Flask, REST APIs, JWT, HTML, CSS, SQLite',
  'AI and ML': 'LangChain, RAG, FAISS, HuggingFace embeddings, LLM integration',
  Tools: 'Git, GitHub, Render, VS Code, Linux, Windows',
  Fundamentals: 'Data structures and algorithms, OOP, DBMS, operating systems, computer networks',
}
