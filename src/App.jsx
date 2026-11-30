import React from 'react'

const subjects = [
  { icon: '⚛️', name: 'Physics', detail: 'Class 11 & 12' },
  { icon: '🧪', name: 'Chemistry', detail: 'Class 11 & 12' },
  { icon: '📐', name: 'Mathematics', detail: 'Class 11 & 12' }
]

export default function App() {
  return (
    <div className="app">
      <header>
        <div className="brand">♛ THE STUDY HUB</div>
        <span className="tag">JEE MAIN + ADVANCED</span>
      </header>

      <main>
        <section className="hero">
          <p className="gold">YOUR JOURNEY STARTS HERE</p>
          <h1>Prepare Smart.<br />
            <span>Achieve Excellence.</span>
          </h1>
          <p className="subtitle">
            Your complete destination for JEE preparation.
          </p>
          <a className="primary-btn" href="#study">Explore Study Hub →</a>
        </section>

        <section id="study">
          <h2>📚 Study Hub</h2>
          <p className="muted">Choose your subject and start learning.</p>
          <div className="grid">
            {subjects.map(subject => (
              <article className="card" key={subject.name}>
                <div className="subject-icon">{subject.icon}</div>
                <h3>{subject.name}</h3>
                <p>{subject.detail}</p>
                <span className="gold">Explore →</span>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2>🎯 Practice Arena</h2>
          <div className="grid">
            <article className="card">
              <h3>Previous Year Questions</h3>
              <p>Practice JEE Main and Advanced questions.</p>
            </article>
            <article className="card">
              <h3>Daily Practice</h3>
              <p>Build your preparation consistency.</p>
            </article>
            <article className="card">
              <h3>Question Bank</h3>
              <p>Explore topic-wise practice questions.</p>
            </article>
          </div>
        </section>

        <section>
          <h2>🏆 Mock Tests</h2>
          <div className="grid">
            <article className="card">
              <h3>JEE Main Tests</h3>
              <p>Full-length test preparation.</p>
            </article>
            <article className="card">
              <h3>JEE Advanced Tests</h3>
              <p>Challenge yourself with advanced practice.</p>
            </article>
          </div>
        </section>
      </main>

      <footer>
        ♛ THE STUDY HUB
        <p>Prepare Smart. Practice Hard. Achieve Excellence.</p>
      </footer>
    </div>
  )
}
