# Lesson 7: Testing

## For .NET/Java Developers

You know unit tests, mocks, and test runners (xUnit, NUnit, JUnit). In Python, **pytest** is the de facto standard: minimal boilerplate, powerful fixtures, and clear failure output. This lesson covers writing tests, organizing them, and using mocks.

---

## 7.1 pytest Basics

No test classes required (unless you want them). Any function named **`test_*`** in a file named **`test_*.py`** is discovered and run.

```python
# tests/test_calc.py
def add(a: int, b: int) -> int:
    return a + b

def test_add_positive():
    assert add(2, 3) == 5

def test_add_zero():
    assert add(0, 0) == 0
```

Run from project root (with venv active):

```bash
pytest
pytest tests/
pytest tests/test_calc.py -v
pytest -k "add"   # match test name
pytest --tb=short # shorter tracebacks
```

**Assertions**: Use plain **`assert`**. pytest rewrites assertions to show values on failure (e.g. expected vs actual). No need for `Assert.AreEqual`-style helpers for basic checks.

---

## 7.2 Fixtures: Setup and Teardown

**Fixtures** provide dependencies and setup. You request them by name as function parameters; pytest injects them and runs scope (function/module/session) as needed.

```python
# tests/conftest.py (shared fixtures)
import pytest

@pytest.fixture
def sample_user():
    return {"id": 1, "name": "Alice"}

@pytest.fixture
def db_connection():
    conn = create_connection()
    yield conn
    conn.close()

# tests/test_user.py
def test_user_name(sample_user):
    assert sample_user["name"] == "Alice"

def test_with_db(db_connection):
    result = db_connection.query("SELECT 1")
    assert result is not None
```

- **`yield`**: code after the yield runs as teardown (like `IDisposable` or try/finally).
- **Scope**: `@pytest.fixture(scope="module")` or `scope="session"` to create once per module or session.
- **`conftest.py`**: Fixtures here are available to all tests in that directory and below.

---

## 7.3 Parametrized Tests

Run the same test with different inputs:

```python
import pytest

@pytest.mark.parametrize("a,b,expected", [
    (1, 2, 3),
    (0, 0, 0),
    (-1, 1, 0),
])
def test_add_param(a, b, expected):
    assert add(a, b) == expected
```

Reduces duplication and keeps one test function per behavior.

---

## 7.4 Mocking (unittest.mock)

**`unittest.mock`** is in the standard library. **`patch`** replaces an attribute for the duration of a test; **`MagicMock`** stands in for objects and records calls.

```python
from unittest.mock import patch, MagicMock

def test_fetch_user_patches_http():
    with patch("mymodule.httpx.get") as mock_get:
        mock_get.return_value.json.return_value = {"id": 1, "name": "Alice"}
        from mymodule import fetch_user
        user = fetch_user(1)
        assert user["name"] == "Alice"
        mock_get.assert_called_once_with("https://api.example.com/users/1")
```

**Patch where it's used**: Patch the name as seen in the **module under test** (e.g. `mymodule.httpx.get`), not where it's defined.

**Dependency injection** often makes tests easier: pass a client or repository into the function/class so you can inject a fake in tests instead of patching.

---

## 7.5 Testing Exceptions

```python
import pytest

def test_raises_value_error():
    with pytest.raises(ValueError) as exc_info:
        set_age(200)
    assert "0–150" in str(exc_info.value)
```

**`pytest.raises`** ensures the expected exception is raised and lets you assert on its message or attributes.

---

## 7.6 Test Layout and Imports

- Put tests in **`tests/`**; mirror package structure if you like: `tests/api/test_routes.py`.
- Import the package under test (after `pip install -e .`): `from my_project.service import process`. Avoid sys.path hacks.
- Use **`conftest.py`** for shared fixtures; keep test files focused.

---

## 7.7 Summary

- Use **pytest**; name tests **`test_*`** and put them in **`test_*.py`**.
- Use **fixtures** for setup/teardown and shared state; **parametrize** for multiple inputs.
- Use **`unittest.mock.patch`** and **`MagicMock`** for mocks; prefer injecting dependencies where it simplifies tests.
- Use **`pytest.raises`** for exception tests.

**Next**: [Lesson 8 — Async and Concurrency](../08-async-and-concurrency/) for async/await and asyncio.
