import { useState, useEffect, useRef, useCallback } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { python } from '@codemirror/lang-python'
import { oneDark } from '@codemirror/theme-one-dark'
import './Sandbox.css'

export function Sandbox({ starterCode, lessonId }) {
  const [code, setCode] = useState(starterCode)
  const [output, setOutput] = useState('')
  const [running, setRunning] = useState(false)
  const [pyodideReady, setPyodideReady] = useState(false)
  const [loadProgress, setLoadProgress] = useState('')
  const pyodideRef = useRef(null)

  useEffect(() => {
    setCode(starterCode)
  }, [starterCode, lessonId])

  useEffect(() => {
    let cancelled = false
    setLoadProgress('Loading Python runtime...')
    const loadPyodide = window.loadPyodide
    if (!loadPyodide) {
      setLoadProgress('Pyodide script not loaded. Check your connection.')
      return
    }
    loadPyodide({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full/',
    })
      .then((pyodide) => {
        if (cancelled) return
        pyodideRef.current = pyodide
        setLoadProgress('')
        setPyodideReady(true)
      })
      .catch((err) => {
        if (!cancelled) {
          setLoadProgress(`Failed to load: ${err.message}`)
        }
      })
    return () => { cancelled = true }
  }, [])

  const runCode = useCallback(async () => {
    const pyodide = pyodideRef.current
    if (!pyodide) return
    setRunning(true)
    setOutput('')
    try {
      const encoded = btoa(unescape(encodeURIComponent(code)))
      const wrapped = `
import base64, io, sys
_out = io.StringIO()
sys.stdout = _out
sys.stderr = _out
_code = base64.b64decode("${encoded}").decode()
try:
    exec(_code)
except Exception as e:
    import traceback
    traceback.print_exc()
finally:
    sys.stdout = sys.__stdout__
    sys.stderr = sys.__stderr__
result = _out.getvalue()
result
`
      const result = await pyodide.runPythonAsync(wrapped)
      setOutput(result || '(no output)')
    } catch (err) {
      setOutput(`Error: ${err.message}`)
    } finally {
      setRunning(false)
    }
  }, [code])

  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault()
        runCode()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [runCode])

  return (
    <div className="sandbox">
      <div className="sandbox-header">
        <h3>Python Sandbox</h3>
        <button
          className="run-btn"
          onClick={runCode}
          disabled={!pyodideReady || running}
          title="Run code (Ctrl/Cmd + Enter)"
        >
          {running ? (
            <span className="run-spinner" />
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
          Run
        </button>
      </div>
      <div className="sandbox-editor">
        <CodeMirror
          value={code}
          height="100%"
          minHeight="180px"
          extensions={[python()]}
          theme={oneDark}
          onChange={setCode}
          basicSetup={{
            lineNumbers: true,
            foldGutter: true,
            highlightActiveLine: true,
            autocompletion: true,
          }}
        />
      </div>
      <div className="sandbox-output">
        <div className="output-header">Output</div>
        {loadProgress ? (
          <div className="output-content loading">{loadProgress}</div>
        ) : (
          <pre className="output-content">{output || 'Run your code to see output here.'}</pre>
        )}
      </div>
    </div>
  )
}
