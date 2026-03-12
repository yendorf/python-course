export const LESSONS = [
  { id: '01', title: 'Setup & Pythonic Mindset', phase: 'Phase 1', phaseLabel: 'Fundamentals' },
  { id: '02', title: 'Types & Collections', phase: 'Phase 1', phaseLabel: 'Fundamentals' },
  { id: '03', title: 'Functions & Decorators', phase: 'Phase 1', phaseLabel: 'Fundamentals' },
  { id: '04', title: 'OOP in Python', phase: 'Phase 1', phaseLabel: 'Fundamentals' },
  { id: '05', title: 'Errors & Context Managers', phase: 'Phase 1', phaseLabel: 'Fundamentals' },
  { id: '06', title: 'Packaging & Dependencies', phase: 'Phase 2', phaseLabel: 'Ecosystem' },
  { id: '07', title: 'Testing', phase: 'Phase 2', phaseLabel: 'Ecosystem' },
  { id: '08', title: 'Async & Concurrency', phase: 'Phase 2', phaseLabel: 'Ecosystem' },
  { id: '09', title: 'Data & Type Hints', phase: 'Phase 2', phaseLabel: 'Ecosystem' },
  { id: '10', title: 'Project Structure & Config', phase: 'Phase 3', phaseLabel: 'Enterprise' },
  { id: '11', title: 'Logging & Observability', phase: 'Phase 3', phaseLabel: 'Enterprise' },
  { id: '12', title: 'Design Patterns', phase: 'Phase 3', phaseLabel: 'Enterprise' },
  { id: '13', title: 'Building a Service', phase: 'Phase 3', phaseLabel: 'Enterprise' },
  { id: '14', title: 'Deployment & Production', phase: 'Phase 3', phaseLabel: 'Enterprise' },
]

export const DEFAULT_STARTER = `# Try Python from the lesson above
# Example: run a simple expression
print("Hello from the sandbox!")
print(2 + 2)
`

export const STARTERS = {
  '01': `# Lesson 1: Python Setup
print("Python is ready!")
print(2 + 2)
print("hello".upper())
`,
  '02': `# Lesson 2: Types & Collections
nums = [1, 2, 3, 4, 5]
squares = [x * x for x in nums]
print(squares)

person = {"name": "Alice", "age": 30}
print(person.get("name"))
`,
  '03': `# Lesson 3: Functions & Decorators
def greet(name):
    return f"Hello, {name}!"

print(greet("Python"))
`,
  '04': `# Lesson 4: OOP in Python
class Greeter:
    def __init__(self, name):
        self.name = name

    def greet(self):
        return f"Hello, {self.name}!"

g = Greeter("World")
print(g.greet())
`,
  '05': `# Lesson 5: Errors & Context Managers
try:
    result = 10 / 2
    print(f"Result: {result}")
except ZeroDivisionError as e:
    print(f"Error: {e}")
`,
  '06': `# Lesson 6: Packaging
# Simulate imports
import sys
print(f"Python: {sys.version}")
`,
  '07': `# Lesson 7: Testing concepts
def add(a, b):
    return a + b

assert add(2, 3) == 5
print("Tests passed!")
`,
  '08': `# Lesson 8: Async (concepts)
# Note: asyncio requires special handling in Pyodide
import asyncio
async def main():
    print("Async ready!")

asyncio.run(main())
`,
  '09': `# Lesson 9: Data & Type Hints
from dataclasses import dataclass

@dataclass
class Point:
    x: float
    y: float

p = Point(1.0, 2.0)
print(p)
`,
  '10': `# Lesson 10: Project structure
# Simulate config loading
config = {"env": "dev", "debug": True}
print(config)
`,
  '11': `# Lesson 11: Logging
import logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)
logger.info("Logging works!")
`,
  '12': `# Lesson 12: Design Patterns
class Repository:
    def __init__(self):
        self._items = {}

    def add(self, key, value):
        self._items[key] = value

    def get(self, key):
        return self._items.get(key)

repo = Repository()
repo.add("a", 1)
print(repo.get("a"))
`,
  '13': `# Lesson 13: Building a Service
# Simulate API response
response = {"status": "ok", "data": "Hello"}
print(response)
`,
  '14': `# Lesson 14: Deployment
# Health check simulation
health = {"status": "ok", "version": "1.0"}
print(health)
`,
}
