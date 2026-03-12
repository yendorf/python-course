# Lesson 9: Data and Type Hints

## For .NET/Java Developers

You're used to named data structures (records, DTOs, POJOs). In Python, **dataclasses** and **type hints** give you clear, declarative data shapes and better IDE/static-checker support without changing runtime behavior. This lesson covers **dataclasses**, **typing** essentials, and optional static checking.

---

## 9.1 dataclasses

**`@dataclass`** (Python 3.7+) generates **`__init__`**, **`__repr__`**, **`__eq__`** (and optionally more) from declared fields. Like C# records or Java records in spirit.

```python
from dataclasses import dataclass
from datetime import datetime

@dataclass
class Order:
    order_id: str
    amount: float
    created_at: datetime
    customer_id: str | None = None  # optional

# __init__, __repr__, __eq__ generated
order = Order("ord-1", 99.99, datetime.utcnow())
order = Order("ord-1", 99.99, datetime.utcnow(), customer_id="cust-1")
```

**Frozen (immutable)**:

```python
@dataclass(frozen=True)
class Point:
    x: float
    y: float
```

**Customization**: Override methods or use **`field()`** for defaults (e.g. mutable default):

```python
from dataclasses import dataclass, field

@dataclass
class Event:
    name: str
    tags: list[str] = field(default_factory=list)  # new list per instance
```

Use dataclasses for DTOs, config, and internal data structures. For validation and serialization, combine with **Pydantic** (common in FastAPI).

---

## 9.2 Type Hints Recap and Beyond

- **Built-in**: `str`, `int`, `float`, `bool`, `list`, `dict`, `set`, `tuple`.
- **Collections** (Python 3.9+): `list[str]`, `dict[str, int]` (no need for `typing.List` in 3.9+).
- **Optional / Union**: `str | None` or `Optional[str]` (typing).
- **Callable**: `Callable[[int, str], bool]` for a function `(int, str) -> bool`.
- **Generics**: `from typing import TypeVar; T = TypeVar("T"); def first(items: list[T]) -> T | None: ...`

**None and default**:

```python
def greet(name: str, title: str | None = None) -> str:
    ...
```

---

## 9.3 TypedDict (Structured Dicts)

When you need a dict with known keys and value types (e.g. API JSON):

```python
from typing import TypedDict

class UserResponse(TypedDict):
    id: int
    name: str
    email: str

def parse_user(data: UserResponse) -> User:
    ...
```

TypedDict doesn't enforce at runtime; it's for type checkers and documentation. For runtime validation, use Pydantic.

---

## 9.4 Static Type Checking: mypy / Pylance

- **mypy**: `pip install mypy`; run **`mypy src/`**.
- **Pylance** (VS Code): uses Pyright; enable type checking in settings.

Add to **pyproject.toml**:

```toml
[tool.mypy]
python_version = "3.11"
strict = true
```

Fix reported errors by adding hints or using **`# type: ignore`** sparingly. Strict mode catches many bugs before run time.

---

## 9.5 Pydantic (Brief)

**Pydantic** gives runtime validation and serialization from type annotations. Very common in FastAPI and config loading:

```python
from pydantic import BaseModel

class UserCreate(BaseModel):
    name: str
    email: str
    age: int | None = None

data = {"name": "Alice", "email": "alice@example.com"}
user = UserCreate(**data)  # validates and builds
user.model_dump()  # to dict
user.model_dump_json()  # to JSON
```

Use Pydantic for API request/response bodies and config; use dataclasses for internal, non-validated structures if you prefer.

---

## 9.6 Summary

- **dataclasses** provide boilerplate-free data classes with **__init__**, **__repr__**, **__eq__**; use **frozen=True** for immutability.
- **Type hints** improve tooling and documentation; use **list[str]**, **X | None**, **TypedDict**, and **TypeVar** as needed.
- Run **mypy** or Pylance in strict mode for static checking.
- Use **Pydantic** when you need runtime validation and serialization (APIs, config).

**Next**: [Lesson 10 — Project Structure and Config](../10-project-structure-and-config/) for enterprise layout and configuration.
