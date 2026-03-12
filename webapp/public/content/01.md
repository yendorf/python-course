# Lesson 1: Python Setup and Pythonic Mindset

## For .NET/Java Developers

You're used to compiled languages, strong typing, and IDE-driven workflows. Python is interpreted, dynamically typed, and relies heavily on conventions and the REPL. This lesson gets your environment right and frames the mental model.

---

## 1.1 Environment Setup

### Install Python

- **macOS**: `brew install python@3.12` or use [pyenv](https://github.com/pyenv/pyenv) for multiple versions.
- **Windows**: [python.org](https://www.python.org/downloads/) or `winget install Python.Python.3.12`.
- **Linux**: Use your package manager; prefer 3.11+.

Check:

```bash
python3 --version   # or: py -3 --version on Windows
```

### REPL (Interactive Interpreter)

Like C# Interactive or `jshell` in Java. Use it to try snippets:

```bash
python3
```

```python
>>> 2 + 2
4
>>> "hello".upper()
'HELLO'
>>> exit()
```

### Virtual Environments (Preview)

Unlike .NET solutions or Maven/Gradle, Python typically uses **per-project virtual environments** so dependencies don't clash. We'll formalize this in Lesson 6; for now just know: **use a venv for every project**.

```bash
python3 -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
```

---

## 1.2 Key Differences from C# and Java

| Concept | C# / Java | Python |
|--------|-----------|--------|
| **Execution** | Compile → IL/JVM bytecode | Interpreted (CPython) or compiled to bytecode (.pyc) |
| **Types** | Declared, enforced at compile time | Dynamic; optional type *hints* for tooling |
| **Blocks** | `{}` | Indentation (4 spaces by convention) |
| **No semicolons** | Required | Not used |
| **`null`** | `null` | `None` (single object) |
| **Boolean** | `true`/`false` | `True`/`False` (capitalized) |
| **Main** | `static void Main` / `public static void main` | `if __name__ == "__main__":` |

---

## 1.3 Pythonic Mindset

**"Pythonic"** means idiomatic Python: clear, concise, and using the language and standard library as intended.

- **Readability counts** — PEP 8 style guide; prefer explicit over clever.
- **There should be one obvious way** — but flexibility exists; learn the common way first.
- **Duck typing** — "If it walks like a duck and quacks like a duck..." Type is less important than behavior (methods/attributes). Optional type hints improve tooling without changing runtime.
- **Batteries included** — `list`, `dict`, `set`, `tuple`, `str`, files, JSON, regex, dates, etc. are in the standard library. Use them before reaching for packages.
- **Explicit is better than implicit** — e.g. pass dependencies in; avoid magic globals.

---

## 1.4 Basic Syntax You Already Expect

```python
# Variables (no declaration; assignment creates/binds)
name = "Python"
version = 3.12

# Conditionals (colon + indented block)
if version >= 3.11:
    print("Modern Python")
elif version >= 3.8:
    print("Still supported")
else:
    print("Consider upgrading")

# Loops
for i in range(3):
    print(i)  # 0, 1, 2

items = ["a", "b", "c"]
for item in items:
    print(item)

# while
n = 0
while n < 2:
    n += 1
```

---

## 1.5 Running Scripts

```bash
python3 script.py
```

Or make it executable and use a shebang:

```python
#!/usr/bin/env python3
# script.py
def main():
    print("Hello")

if __name__ == "__main__":
    main()
```

`if __name__ == "__main__"` ensures `main()` runs only when the file is executed, not when imported (like a script vs library).

---

## 1.6 Recommended Tooling

- **Editor/IDE**: VS Code with Pylance, or PyCharm. Both support type hints, venv, and debugging.
- **Linting/formatting**: Ruff (fast), or Black + isort. We'll align with these in later lessons.
- **Type checking**: `mypy` or Pyright (built into Pylance).

---

## 1.7 Summary

- Install Python 3.11+, use the REPL to experiment, and plan to use a virtual environment per project.
- Python is dynamically typed and indentation-based; type hints are optional but recommended for larger codebases.
- Think "Pythonic": readable, explicit, and use the standard library first.

**Next**: [Lesson 2 — Types and Collections](../02-types-and-collections/) to master `list`, `dict`, `set`, and comprehensions.
