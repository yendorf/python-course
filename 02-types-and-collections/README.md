# Lesson 2: Types and Collections

## For .NET/Java Developers

You know arrays, `List<T>`, `Dictionary<K,V>`, and `HashSet<T>`. Python's built-in types are more central to everyday code: **list**, **dict**, **set**, and **tuple**. This lesson maps your existing knowledge and introduces Python-specific idioms like comprehensions and slicing.

---

## 2.1 Built-in Types at a Glance

| Python | Rough C# / Java analogue | Mutable? | Ordered? |
|--------|---------------------------|----------|----------|
| `list` | `List<T>` / `ArrayList` | Yes | Yes |
| `dict` | `Dictionary<K,V>` / `HashMap` | Yes | Insertion order (3.7+) |
| `set` | `HashSet<T>` | Yes | No |
| `tuple` | Immutable list / record | No | Yes |
| `str` | `string` | No | Yes |

---

## 2.2 Lists

```python
# Literals
nums = [1, 2, 3]
mixed = [1, "two", 3.0, None]

# Indexing: 0-based; negative = from end
nums[0]    # 1
nums[-1]   # 3
nums[-2]   # 2

# Slicing [start:stop:step] — stop is exclusive
nums[1:3]   # [2, 3]
nums[:2]    # [1, 2]
nums[::2]   # [1, 3]
nums[::-1]  # [3, 2, 1] — reverse

# Mutating
nums.append(4)
nums.extend([5, 6])
nums.insert(0, 0)
x = nums.pop()      # remove and return last
nums.remove(2)      # remove first occurrence of value
```

**No fixed size**: lists grow and shrink. No "array" type in the sense of C#/Java; use `list` or, for numeric work, NumPy (outside this course).

---

## 2.3 Dictionaries

```python
# Literals
person = {"name": "Alice", "age": 30}
person = dict(name="Alice", age=30)

# Access
person["name"]           # "Alice"
person.get("name")       # "Alice"
person.get("missing")    # None (no KeyError)
person.get("missing", 0) # 0 (default)

# Mutating
person["city"] = "NYC"
del person["age"]
# Check: "key" in person
```

Keys must be **hashable** (immutable: str, int, tuple of hashables). Values are arbitrary. Insertion order is guaranteed (3.7+).

---

## 2.4 Sets (Unordered, Unique)

```python
tags = {"python", "course", "python"}  # {"python", "course"}
tags.add("coding")
tags.discard("course")   # no error if missing
tags.remove("course")   # KeyError if missing

# Set operations
a = {1, 2, 3}
b = {2, 3, 4}
a | b   # union {1, 2, 3, 4}
a & b   # intersection {2, 3}
a - b   # difference {1}
a ^ b   # symmetric difference {1, 4}
```

Use sets when you need uniqueness or fast membership tests.

---

## 2.5 Tuples

Immutable sequences. Often used for fixed-size records or multiple return values.

```python
point = (10, 20)
point = 10, 20   # parentheses optional
x, y = point     # unpacking

def get_min_max(items):
    return min(items), max(items)

lo, hi = get_min_max([3, 1, 4, 1, 5])
```

Single-element tuple needs a comma: `(1,)`.

---

## 2.6 Strings

Strings are immutable. Many methods and slicing work like in C#/Java.

```python
s = "  Hello, World!  "
s.strip()           # "Hello, World!"
s.split(",")        # ["  Hello", " World!  "]
", ".join(["a", "b"])  # "a, b"
s.replace("World", "Python")
s.startswith("  ")
"x" in s
f"Result: {1 + 2}"  # f-string: "Result: 3"
```

---

## 2.7 Comprehensions

**List comprehension** — build a list from an iterable (replaces many loops and `map`/`filter`):

```python
# [expression for item in iterable if condition]
squares = [x * x for x in range(5)]           # [0, 1, 4, 9, 16]
evens = [x for x in range(10) if x % 2 == 0]  # [0, 2, 4, 6, 8]
```

**Dict comprehension**:

```python
{k: v.upper() for k, v in [("a", "hi"), ("b", "bye")]}
# {"a": "HI", "b": "BYE"}
```

**Set comprehension**:

```python
{abs(x) for x in [-1, 1, -2, 2]}  # {1, 2}
```

Use when the result is a single expression; otherwise a normal loop is clearer.

---

## 2.8 Type Hints (Optional but Recommended)

Python doesn't enforce types at runtime, but hints help IDEs and static checkers (mypy, Pylance):

```python
from typing import Optional

def greet(name: str, title: Optional[str] = None) -> str:
    if title:
        return f"Hello, {title} {name}"
    return f"Hello, {name}"

# Python 3.9+ can use built-in generics
def first(items: list[str]) -> str | None:
    return items[0] if items else None
```

---

## 2.9 None and Truthiness

- **`None`** is the single null value. Use `is None` / `is not None` (not `==`).
- **Truthiness**: `False`, `None`, `0`, `""`, `[]`, `{}`, `set()` are falsy; everything else is truthy. So `if items:` means "if items is non-empty."

---

## 2.10 Summary

- **list** = ordered, mutable sequence; **dict** = key/value map; **set** = unique, unordered; **tuple** = immutable sequence.
- Use **slicing**, **comprehensions**, and **unpacking** as default idioms.
- Add **type hints** for function signatures and key variables as you move toward larger apps.

**Next**: [Lesson 3 — Functions and Decorators](../03-functions-and-decorators/) for first-class functions, `*args`/`**kwargs`, and decorators.
