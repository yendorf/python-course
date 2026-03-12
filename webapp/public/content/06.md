# Lesson 6: Packaging and Dependencies

## For .NET/Java Developers

You're used to NuGet packages, solution files, or Maven/Gradle with a lockfile. In Python, **virtual environments** isolate project dependencies, and **pip** (with **pyproject.toml**) is the standard way to declare and install packages. This lesson sets up the workflow you'll use for every real project.

---

## 6.1 Why Virtual Environments?

- **Isolation**: Project A needs `requests==2.28`, project B needs `requests==2.31`. Global installs conflict.
- **Reproducibility**: Record exact versions so others (and CI) get the same environment.
- **No admin**: Install packages without touching system Python.

Think of a venv like a per-project `node_modules` or a dedicated SDK path.

---

## 6.2 Creating and Using a Venv

```bash
# Create (Python 3.11+)
python3 -m venv .venv

# Activate
# macOS/Linux:
source .venv/bin/activate
# Windows (cmd):
.venv\Scripts\activate.bat
# Windows (PowerShell):
.venv\Scripts\Activate.ps1

# Prompt will show (.venv); then:
pip install requests
pip list
pip freeze > requirements.txt   # snapshot (see below for modern alternative)

# Deactivate
deactivate
```

**Rule**: Always activate the venv before `pip install` or running your app. Add **`.venv/`** to `.gitignore`; do **not** commit the venv.

---

## 6.3 Dependency Declaration: pyproject.toml

The modern standard is **PEP 518/621**: use **`pyproject.toml`** at the project root to declare build system and metadata and dependencies.

**Minimal example**

```toml
[build-system]
requires = ["setuptools>=61", "wheel"]
build-backend = "setuptools.build_meta"

[project]
name = "my-service"
version = "0.1.0"
description = "My Python service"
readme = "README.md"
requires-python = ">=3.11"
dependencies = [
    "httpx>=0.24",
    "pydantic>=2.0",
]
```

Then:

```bash
pip install -e .   # editable install: your package is installed in the venv, changes apply without reinstall
```

For **applications** (not libraries), you often only need dependencies and maybe a script entry point; you may not need to "build" a package at all. You can still put dependencies in **`pyproject.toml`** and install with:

```bash
pip install .
```

---

## 6.4 requirements.txt vs pyproject.toml

- **`pyproject.toml`**: Preferred. Declares **what** the project needs (ranges like `httpx>=0.24`). Single source of truth; tooling (pip, uv, poetry) can resolve and lock.
- **`requirements.txt`**: Traditional. Often used for **exact** pins (e.g. from `pip freeze`) for reproducible installs. Can still be generated from a lockfile.

**Workflow**: Define abstract dependencies in **`pyproject.toml`**. Use a lockfile (e.g. **`uv lock`** or **`pip-tools`**) to produce a **`requirements.txt`** or **`uv.lock`** for CI and production so installs are reproducible.

---

## 6.5 Recommended Project Layout

```
my_project/
├── .venv/                 # virtual env (gitignore)
├── .gitignore
├── pyproject.toml         # dependencies, build, metadata
├── README.md
├── src/
│   └── my_project/       # package name matches directory
│       ├── __init__.py
│       ├── main.py
│       └── api/
│           ├── __init__.py
│           └── routes.py
├── tests/
│   ├── __init__.py
│   └── test_main.py
└── scripts/              # one-off scripts
```

**`src` layout**: Code lives under `src/my_project/` so that imports resolve to the installed package, not the current directory. Avoids accidental imports from the project root and is recommended by the PyPA.

---

## 6.6 Installing in Editable Mode

From the project root (with venv active):

```bash
pip install -e .
```

Your package is "installed" but points at the source. Changes to code are picked up without reinstalling. Essential for development and running tests against the real package.

---

## 6.7 Optional: uv / pip-tools for Lockfiles

- **uv**: Fast pip/setuptools replacement. Run **`uv lock`** to generate **`uv.lock`** from **`pyproject.toml`**; **`uv sync`** installs from the lockfile. Good for reproducible builds.
- **pip-tools**: **`pip-compile pyproject.toml`** (or a `requirements.in`) produces **`requirements.txt`** with pinned versions; **`pip-sync`** installs exactly that set.

Using a lockfile in CI and production ensures everyone gets the same dependency versions.

---

## 6.8 Summary

- Use a **virtual environment** per project; activate it and install dependencies there.
- Declare dependencies in **`pyproject.toml`**; use a **lockfile** (uv or pip-tools) for reproducible installs.
- Prefer a **src layout** and **`pip install -e .`** for development.

**Next**: [Lesson 7 — Testing](../07-testing/) for pytest, fixtures, and mocking.
