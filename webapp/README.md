# Python Course — Interactive Web App

A modern web application for viewing and interacting with the Python course. Features a clickable lesson menu and an in-browser Python sandbox powered by Pyodide.

## Features

- **Lesson menu** — Browse all 14 modules organized by phase (Fundamentals, Ecosystem, Enterprise)
- **Markdown content** — Full lesson content rendered with syntax highlighting
- **Python sandbox** — Run Python code directly in the browser (no server required)
- **Lesson-specific starters** — Each module loads example code to try
- **Responsive layout** — Sidebar collapses on smaller screens; content and sandbox stack or sit side-by-side on larger screens

## Quick Start

```bash
cd webapp
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Build for Production

```bash
npm run build
npm run preview   # serve the built app locally
```

The built files are in `dist/`. Deploy that folder to any static host.

## Tech Stack

- **Vite + React** — Fast dev server and build
- **Pyodide** — Python 3.11 running in WebAssembly in the browser
- **CodeMirror 6** — Code editor with Python syntax highlighting
- **react-markdown** — Renders lesson content with GFM support
