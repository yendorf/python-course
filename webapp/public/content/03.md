# Lesson 3: Functions and Decorators

## For .NET/Java Developers

In Python, functions are **first-class**: they can be assigned, passed as arguments, and returned. There are no separate "method" vs "function" types at the type level—methods are just functions bound to a class. This lesson covers function semantics, variadic arguments, and decorators (a common pattern you'll see everywhere).

---

## 3.1 Defining Functions

```python
def greet(name: str) -> str:
    return f"Hello, {name}"

# Default arguments (evaluated once at definition time — be careful with mutables!)
def add(a: int, b: int = 0) -> int:
    return a + b
add(1)      # 1
add(1, 2)   # 3
```

**Rule**: Don't use mutable default arguments. Use `None` and assign inside:

```python
def append_to(value, container=None):
    if container is None:
        container = []
    container.append(value)
    return container
```

---

## 3.2 Keyword and Positional Arguments

```python
def connect(host: str, port: int = 5432, ssl: bool = True) -> None:
    print(f"{host}:{port} ssl={ssl}")

connect("localhost")                      # positional
connect("localhost", 5433)               # port override
connect(host="db.example.com", ssl=False)  # keyword
connect(port=5433, host="localhost")     # order doesn't matter when keyword
```

**Positional-only** and **keyword-only** (Python 3.8+):

```python
def f(a, b, /, c, *, d):
    # a, b: positional only
    # c: positional or keyword
    # d: keyword only
    pass
f(1, 2, 3, d=4)
f(1, 2, c=3, d=4)
```

---

## 3.3 *args and **kwargs

- **`*args`**: extra positional arguments as a **tuple**.
- **`**kwargs`**: extra keyword arguments as a **dict**.

```python
def log(message: str, *values, **metadata):
    print(message, values, metadata)

log("Done", 1, 2, 3, user="alice", level="info")
# Done (1, 2, 3) {'user': 'alice', 'level': 'info'}
```

Forwarding:

```python
def wrapper(*args, **kwargs):
    return target(*args, **kwargs)
```

Unpacking into a call:

```python
options = {"host": "localhost", "port": 5432}
connect(**options)
```

---

## 3.4 Functions Are Objects

```python
def add(a: int, b: int) -> int:
    return a + b

f = add
f(1, 2)  # 3

def apply(op, x, y):
    return op(x, y)
apply(add, 1, 2)  # 3
```

Lambdas are single-expression functions:

```python
apply(lambda a, b: a * b, 3, 4)  # 12
```

Use lambdas for short callbacks; otherwise named functions are clearer.

---

## 3.5 Decorators

A **decorator** is a function that takes a function and returns a new function (or callable). Syntax:

```python
@decorator
def my_func():
    pass
# equivalent to: my_func = decorator(my_func)
```

**Example: timing**

```python
import time
from functools import wraps

def timed(func):
    @wraps(func)  # preserves __name__, __doc__
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        elapsed = time.perf_counter() - start
        print(f"{func.__name__} took {elapsed:.3f}s")
        return result
    return wrapper

@timed
def slow():
    time.sleep(0.1)
slow()  # slow took 0.100s
```

**Example: with arguments**

```python
def retry(max_attempts: int):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(max_attempts):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    if attempt == max_attempts - 1:
                        raise
            return None
        return wrapper
    return decorator

@retry(max_attempts=3)
def flaky_request():
    ...
```

You'll see `@staticmethod`, `@classmethod`, `@property`, and library decorators like `@app.route` (Flask) or `@lru_cache` (functools). Same idea: wrap or transform a function.

---

## 3.6 Scope and Closures

- **LEGB**: Local → Enclosing (closures) → Global → Built-in.
- **`global`** and **`nonlocal`** rebind names in outer scopes (use sparingly).

```python
def make_counter():
    count = 0
    def counter():
        nonlocal count
        count += 1
        return count
    return counter
c = make_counter()
c()  # 1
c()  # 2
```

---

## 3.7 Summary

- Functions are first-class: pass them, return them, store them.
- Use **defaults** carefully (avoid mutable defaults); use **`*args`/`**kwargs`** for forwarding and flexible APIs.
- **Decorators** wrap functions; use `@wraps` and understand that `@deco(args)` is a two-step (deco returns a decorator).

**Next**: [Lesson 4 — OOP in Python](../04-oop-in-python/) for classes, dunder methods, and multiple inheritance.
