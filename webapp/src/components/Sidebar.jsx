import './Sidebar.css'

export function Sidebar({ lessons, selectedId, onSelect, onClose }) {
  const phases = [...new Set(lessons.map((l) => l.phase))]

  return (
    <nav className="sidebar-nav">
      <div className="sidebar-header">
        <h2>Lessons</h2>
        <button className="close-btn" onClick={onClose} aria-label="Close menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
      <ul className="lesson-list">
        {phases.map((phase) => {
          const phaseLessons = lessons.filter((l) => l.phase === phase)
          const label = phaseLessons[0]?.phaseLabel || phase
          return (
            <li key={phase} className="phase-group">
              <span className="phase-label">{label}</span>
              {phaseLessons.map((lesson) => (
                <button
                  key={lesson.id}
                  className={`lesson-btn ${selectedId === lesson.id ? 'active' : ''}`}
                  onClick={() => onSelect(lesson.id)}
                >
                  <span className="lesson-num">{lesson.id}</span>
                  <span className="lesson-title">{lesson.title}</span>
                </button>
              ))}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
