import { useRef, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import './LessonView.css'

export function LessonView({ content, loading, title, phase }) {
  const scrollRef = useRef(null)

  useEffect(() => {
    scrollRef.current?.scrollTo(0, 0)
  }, [content])

  if (loading) {
    return (
      <div className="lesson-view loading" ref={scrollRef}>
        <div className="loader" />
        <p>Loading lesson...</p>
      </div>
    )
  }

  return (
    <div className="lesson-view" ref={scrollRef}>
      <div className="lesson-meta">
        {phase && <span className="phase-badge">{phase}</span>}
        {title && <h1 className="lesson-title">{title}</h1>}
      </div>
      <article className="lesson-content">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({ children }) => <h1 className="md-h1">{children}</h1>,
            h2: ({ children }) => <h2 className="md-h2">{children}</h2>,
            h3: ({ children }) => <h3 className="md-h3">{children}</h3>,
            p: ({ children }) => <p className="md-p">{children}</p>,
            ul: ({ children }) => <ul className="md-ul">{children}</ul>,
            ol: ({ children }) => <ol className="md-ol">{children}</ol>,
            li: ({ children }) => <li className="md-li">{children}</li>,
            blockquote: ({ children }) => <blockquote className="md-blockquote">{children}</blockquote>,
            table: ({ children }) => (
              <div className="md-table-wrap">
                <table className="md-table">{children}</table>
              </div>
            ),
            thead: ({ children }) => <thead className="md-thead">{children}</thead>,
            tbody: ({ children }) => <tbody className="md-tbody">{children}</tbody>,
            tr: ({ children }) => <tr className="md-tr">{children}</tr>,
            th: ({ children }) => <th className="md-th">{children}</th>,
            td: ({ children }) => <td className="md-td">{children}</td>,
            pre: ({ children }) => <pre className="md-pre">{children}</pre>,
            code: ({ className, children, ...props }) => {
              const isBlock = className?.includes('language-')
              return isBlock ? (
                <code className={`md-code-block ${className || ''}`} {...props}>
                  {children}
                </code>
              ) : (
                <code className="md-code-inline" {...props}>{children}</code>
              )
            },
            a: ({ href, children }) => (
              <a href={href} target="_blank" rel="noopener noreferrer" className="md-link">
                {children}
              </a>
            ),
            hr: () => <hr className="md-hr" />,
          }}
        >
          {content}
        </ReactMarkdown>
      </article>
    </div>
  )
}
