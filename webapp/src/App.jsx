import { useState, useEffect } from 'react'
import { Sidebar } from './components/Sidebar'
import { LessonView } from './components/LessonView'
import { Sandbox } from './components/Sandbox'
import { LESSONS, DEFAULT_STARTER, STARTERS } from './content/lessons'
import './App.css'

export default function App() {
  const [selectedId, setSelectedId] = useState('01')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    fetch(`/content/${selectedId}.md`)
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error('Not found'))))
      .then((text) => {
        if (!cancelled) setContent(text)
      })
      .catch(() => {
        if (!cancelled) setContent('# Content not found\n\nRun `npm run copy-content` to copy lesson content.')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => { cancelled = true }
  }, [selectedId])

  const selectedLesson = LESSONS.find((l) => l.id === selectedId)
  const starterCode = STARTERS[selectedId] || DEFAULT_STARTER

  return (
    <div className="app">
      <header className="app-header">
        <button
          className="menu-toggle"
          onClick={() => setSidebarOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
        <div className="header-title">
          <span className="logo">Python</span>
          <span className="subtitle">Course for .NET/Java Developers</span>
        </div>
      </header>

      <div className="app-body">
        {sidebarOpen && (
          <div
            className="sidebar-backdrop"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}
        <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
          <Sidebar
            lessons={LESSONS}
            selectedId={selectedId}
            onSelect={(id) => {
              setSelectedId(id)
              if (window.innerWidth < 768) setSidebarOpen(false)
            }}
            onClose={() => setSidebarOpen(false)}
          />
        </aside>

        <main className="main-content">
          <div className="content-panel">
            <LessonView
              content={content}
              loading={loading}
              title={selectedLesson?.title}
              phase={selectedLesson?.phaseLabel}
            />
          </div>
          <div className="sandbox-panel">
            <Sandbox
              key={selectedId}
              starterCode={starterCode}
              lessonId={selectedId}
            />
          </div>
        </main>
      </div>
    </div>
  )
}
