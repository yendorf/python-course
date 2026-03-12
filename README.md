# Python for .NET/Java Developers

A structured learning course that takes you from Python essentials to enterprise-grade applications. Designed for developers with strong C# and Java backgrounds—no hand-holding on basics like variables and loops, but clear coverage of Python idioms, tooling, and production patterns.

## How to Use This Course

- **Order**: Work through lessons in order. Each phase builds on the previous.
- **Code**: Run examples in each lesson's folder. Use a virtual environment (see Lesson 6).
- **Pace**: Phase 1 is quick reference; Phase 2 and 3 add depth and hands-on structure.

## Curriculum Overview

### Phase 1 — Python fundamentals (Lessons 1–5)

Get productive quickly with Python syntax, types, and idioms, with explicit comparisons to C# and Java.

| Lesson | Topic | What You'll Learn |
|--------|--------|--------------------|
| [01](01-python-setup-and-mindset/) | Setup & Pythonic mindset | Environment, REPL, tooling, and how Python differs from C#/Java |
| [02](02-types-and-collections/) | Types & collections | `list`, `dict`, `set`, comprehensions, and the type system |
| [03](03-functions-and-decorators/) | Functions & decorators | First-class functions, `*args`/`**kwargs`, decorators |
| [04](04-oop-in-python/) | OOP in Python | Classes, dunder methods, multiple inheritance, mixins |
| [05](05-errors-and-context-managers/) | Errors & context managers | Exceptions, `with`, and resource management |

### Phase 2 — Ecosystem & intermediate (Lessons 6–9)

Packaging, testing, async, and type hints so you can build and maintain real projects.

| Lesson | Topic | What You'll Learn |
|--------|--------|--------------------|
| [06](06-packaging-and-dependencies/) | Packaging & dependencies | `venv`, `pip`, `pyproject.toml`, and project layout |
| [07](07-testing/) | Testing | `pytest`, fixtures, mocking, and test structure |
| [08](08-async-and-concurrency/) | Async & concurrency | `async`/`await`, asyncio, and when to use it |
| [09](09-data-and-type-hints/) | Data & type hints | `dataclasses`, `typing`, and optional static checking |

### Phase 3 — Enterprise & best practices (Lessons 10–14)

Project structure, patterns, APIs, and production readiness.

| Lesson | Topic | What You'll Learn |
|--------|--------|--------------------|
| [10](10-project-structure-and-config/) | Project structure & config | Layered layout, env-based config, 12-factor style |
| [11](11-logging-and-observability/) | Logging & observability | `logging`, structured logs, and production practices |
| [12](12-design-patterns/) | Design patterns | Repository, factory, DI, and Pythonic adaptations |
| [13](13-building-a-service/) | Building a service | FastAPI, persistence, and API design |
| [14](14-deployment-and-production/) | Deployment & production | Docker, health checks, and operational concerns |

## Interactive Web App

A modern web app lets you browse lessons and run Python in the browser:

```bash
cd webapp
npm install
npm run dev
```

Open http://localhost:5173 — use the sidebar to switch lessons and the sandbox to try code.

## Quick Start (Command Line)

```bash
# Create and activate a virtual environment (Python 3.11+ recommended)
python3 -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate

# Install course dependencies (when you reach Lesson 6)
pip install -r requirements.txt
```

## Requirements

- Python 3.11 or newer
- Familiarity with C# and/or Java (OOP, collections, async, testing)

---

*Work through each lesson's README and code samples in order. By the end you'll have the foundation to build and maintain enterprise-level Python applications.*
