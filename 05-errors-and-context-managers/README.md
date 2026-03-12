# Lesson 5: Errors and Context Managers

## For .NET/Java Developers

Python uses **exceptions** for error handling (no checked exceptions like Java). The **`with`** statement and **context managers** are the standard way to acquire and release resources (files, locks, connections)—similar in spirit to `using` in C# or try-with-resources in Java.

---

## 5.1 Exception Hierarchy

Base class is **`BaseException`**. The one you normally inherit from is **`Exception`**. Common built-ins:

- `ValueError` — invalid value
- `TypeError` — wrong type
- `KeyError` — missing dict key
- `IndexError` — out-of-range index
- `AttributeError` — missing attribute
- `RuntimeError` — generic runtime failure

Don't catch **`BaseException`** in application code (it includes `KeyboardInterrupt` and `SystemExit`). Prefer catching **`Exception`** or specific types.

---

## 5.2 Raising and Catching

```python
def set_age(age: int) -> None:
    if not 0 <= age <= 150:
        raise ValueError(f"Age must be 0–150, got {age}")
    ...

# Catching
try:
    set_age(200)
except ValueError as e:
    print(e)  # handle
except (TypeError, KeyError) as e:
    print("Wrong type or key")
except Exception as e:
    print("Unexpected", e)
    raise  # re-raise to preserve traceback
else:
    # runs if no exception
    print("OK")
finally:
    # always runs (cleanup)
    cleanup()
```

- **`raise`** with no argument in an `except` block re-raises the current exception.
- **`else`** on `try` runs only when no exception occurred; **`finally`** always runs.

---

## 5.3 Defining Custom Exceptions

Keep a small hierarchy for your domain:

```python
class OrderError(Exception):
    """Base for order-related errors."""

class OrderNotFoundError(OrderError):
    pass

class OrderValidationError(OrderError):
    def __init__(self, message: str, order_id: str):
        super().__init__(message)
        self.order_id = order_id
```

Raise and catch **`OrderError`** when you want to handle any order failure; use **`OrderNotFoundError`** or **`OrderValidationError`** when you need to branch.

---

## 5.4 Context Managers and `with`

A **context manager** has **`__enter__`** and **`__exit__`**. The `with` statement calls `__enter__`, runs the block, then calls `__exit__` (even on exception).

**Using one (built-in: files)**

```python
with open("file.txt") as f:
    content = f.read()
# f closed automatically
```

**Implementing one (class-based)**

```python
class ManagedResource:
    def __enter__(self):
        self.resource = acquire()
        return self.resource

    def __exit__(self, exc_type, exc_val, exc_tb):
        release(self.resource)
        return False  # False = don't suppress exception; True = suppress
```

**Implementing with @contextmanager (generator)**

```python
from contextlib import contextmanager

@contextmanager
def managed_resource():
    resource = acquire()
    try:
        yield resource
    finally:
        release(resource)

with managed_resource() as r:
    use(r)
```

Use **`yield`** exactly once; the code after runs in `__exit__`/cleanup.

---

## 5.5 Useful Standard Context Managers

- **`open(path)`** — files (auto-close).
- **`contextlib.suppress(Exception1, Exception2)`** — suppress specific exceptions.
- **`contextlib.redirect_stdout(io.StringIO())`** — redirect stdout in a block.
- **`threading.Lock()`** — `with lock:` for mutual exclusion.

---

## 5.6 Summary

- Use **specific exception types** and **custom exceptions** for domain errors; avoid bare `except:` and prefer `except Exception` if you need a broad catch.
- **`with`** + context managers is the standard pattern for resources; implement via **`__enter__`/`__exit__`** or **`@contextmanager`** and **`yield`**.

**Next**: [Lesson 6 — Packaging and Dependencies](../06-packaging-and-dependencies/) for venv, pip, and project layout.
