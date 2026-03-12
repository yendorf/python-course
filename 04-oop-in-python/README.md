# Lesson 4: OOP in Python

## For .NET/Java Developers

Python has classes, inheritance, and polymorphism—but no access modifiers (no `private`/`protected`), and multiple inheritance is allowed. Behavior is driven by **protocols**: if an object has the right methods, it works in a given context. This lesson covers classes, **dunder** (double-underscore) methods, and Pythonic OOP patterns.

---

## 4.1 Defining a Class

```python
class Order:
    def __init__(self, order_id: str, amount: float):
        self.order_id = order_id
        self.amount = amount

    def total_with_tax(self, rate: float = 0.1) -> float:
        return self.amount * (1 + rate)
```

- **`self`** is the instance (like `this`). It's explicit and required as the first parameter of instance methods.
- **`__init__`** is the constructor; you don't declare fields separately—assigning to `self.attribute` creates them.
- No `new` keyword: `order = Order("ord-1", 100.0)`.

---

## 4.2 "Private" and Naming Conventions

Python has no enforced privacy. Convention:

- **`_single_leading`**: internal use (e.g. `_cache`). Not imported by `from module import *`.
- **`__double_leading`** (no trailing): name mangling to avoid accidental overrides in subclasses (e.g. `__value` → `_ClassName__value`). Not "secure" privacy.
- **`__dunder__`**: reserved for the language (e.g. `__init__`, `__str__`). Don't invent new ones.

```python
class Example:
    def __init__(self):
        self.public = 1
        self._internal = 2
        self.__mangled = 3
```

---

## 4.3 Dunder Methods (Special Methods)

Implement these to integrate with language features. Common ones:

| Dunder | Purpose | Example |
|--------|---------|--------|
| `__init__` | Constructor | `def __init__(self, x): self.x = x` |
| `__str__` | Human-readable string | `str(obj)` / `print(obj)` |
| `__repr__` | Unambiguous representation | `repr(obj)` / REPL |
| `__eq__` | Equality | `obj == other` |
| `__hash__` | Hash (with `__eq__` for hashable) | `hash(obj)` / use in set/dict |
| `__len__` | Length | `len(obj)` |
| `__getitem__` | Indexing | `obj[key]` |
| `__iter__` | Iteration | `for x in obj` |
| `__enter__` / `__exit__` | Context manager | `with obj: ...` |
| `__call__` | Callable | `obj()` |

**Example: value object**

```python
class Money:
    def __init__(self, amount: float, currency: str = "USD"):
        self.amount = amount
        self.currency = currency

    def __repr__(self) -> str:
        return f"Money({self.amount!r}, {self.currency!r})"

    def __eq__(self, other: object) -> bool:
        if not isinstance(other, Money):
            return NotImplemented
        return self.amount == other.amount and self.currency == other.currency
```

Use **`NotImplemented`** when you don't handle the type (so the interpreter can try `other.__eq__(self)`).

---

## 4.4 Class and Static Methods

```python
class Counter:
    _count = 0  # class-level (shared)

    def __init__(self):
        Counter._count += 1
        self.id = Counter._count

    @classmethod
    def get_total(cls) -> int:
        return cls._count  # cls is Counter (or subclass)

    @staticmethod
    def description() -> str:
        return "A counter instance"
```

- **`@classmethod`**: first argument is `cls` (the class). Use for alternate constructors or class-level state.
- **`@staticmethod`**: no `self` or `cls`. Use for helpers that belong in the class namespace but don't need the class.

---

## 4.5 Inheritance and super()

```python
class Payment:
    def __init__(self, amount: float):
        self.amount = amount

    def process(self) -> bool:
        raise NotImplementedError

class CardPayment(Payment):
    def __init__(self, amount: float, last_four: str):
        super().__init__(amount)  # call parent
        self.last_four = last_four

    def process(self) -> bool:
        # charge card
        return True
```

- **`super()`** without arguments (in a method) refers to the next class in the **method resolution order (MRO)**. Use it for cooperative inheritance.
- Override methods by redefining them; call `super().method()` when extending behavior.

---

## 4.6 Multiple Inheritance and Mixins

Python allows multiple base classes. The MRO is determined by the C3 linearization algorithm (see `ClassName.__mro__`). Use multiple inheritance sparingly; **mixins** are a common pattern: small base classes that add behavior.

```python
class JsonSerializableMixin:
    def to_json(self) -> str:
        import json
        return json.dumps(self.__dict__)

class LoggingMixin:
    def log(self, msg: str) -> None:
        print(f"[{self.__class__.__name__}] {msg}")

class Order(JsonSerializableMixin, LoggingMixin):
    def __init__(self, order_id: str):
        self.order_id = order_id

order = Order("ord-1")
order.log("Created")
order.to_json()
```

Order of base classes can matter when names collide; the first match in MRO wins.

---

## 4.7 Property: Computed and Validated Attributes

Use **`@property`** for getters and optional setters without exposing method-call syntax:

```python
class Temperature:
    def __init__(self, celsius: float):
        self._celsius = celsius

    @property
    def celsius(self) -> float:
        return self._celsius

    @celsius.setter
    def celsius(self, value: float) -> None:
        if value < -273.15:
            raise ValueError("Below absolute zero")
        self._celsius = value

    @property
    def fahrenheit(self) -> float:
        return self._celsius * 9/5 + 32
```

---

## 4.8 Protocols and Duck Typing

Formal "interfaces" in the type system: **`typing.Protocol`** (structural subtyping). At runtime, Python doesn't care—if it has the right methods, it works.

```python
from typing import Protocol

class SupportsProcess(Protocol):
    def process(self) -> bool: ...

def run_payment(p: SupportsProcess) -> bool:
    return p.process()
# run_payment(any_object_with_process()) type-checks
```

Use **ABC** (`abc.ABC`, `@abstractmethod`) when you want runtime enforcement that subclasses implement methods.

---

## 4.9 Summary

- Classes use **`self`** and **`__init__`**; "private" is by convention (`_` or `__` for mangling).
- **Dunder methods** hook into `str`, `==`, `len`, `with`, etc.
- Use **`super()`** for cooperative inheritance; **mixins** for optional behavior.
- **`@property`** and **`@classmethod`**/`@staticmethod` round out the OOP toolkit; **Protocol** and **ABC** for contracts.

**Next**: [Lesson 5 — Errors and Context Managers](../05-errors-and-context-managers/) for exceptions and `with` blocks.
