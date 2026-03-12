# Lesson 8: Async and Concurrency

## For .NET/Java Developers

You know `async`/`await` in C# and `CompletableFuture` or virtual threads in Java. Python has **asyncio**: a single-threaded event loop with **async/await** for I/O-bound concurrency. Use it when you have many I/O waits (HTTP, DB, files); for CPU-bound work, use **multiprocessing** or offload to other services.

---

## 8.1 async and await

```python
import asyncio

async def fetch(url: str) -> str:
    # Simulate I/O (in real code: aiohttp, async DB driver, etc.)
    await asyncio.sleep(0.1)
    return f"data from {url}"

async def main():
    result = await fetch("https://api.example.com")
    print(result)

# Run the coroutine
asyncio.run(main())
```

- **`async def`** defines a **coroutine**. Calling it returns a coroutine object; it doesn't run until awaited or scheduled.
- **`await`** yields control to the event loop until the awaited coroutine/future completes. Only valid inside `async def`.
- **`asyncio.run(main())`** starts the event loop, runs the coroutine, and closes the loop. Use once per application entry point.

---

## 8.2 Running Concurrent Coroutines

Run many I/O-bound tasks concurrently (cooperatively) without threads:

```python
async def main():
    # Concurrent: all three run overlapping
    results = await asyncio.gather(
        fetch("https://a.example.com"),
        fetch("https://b.example.com"),
        fetch("https://c.example.com"),
    )
    print(results)

asyncio.run(main())
```

**`asyncio.gather`** runs coroutines concurrently and returns a list of results. If one raises, gather raises by default; use **`return_exceptions=True`** to get results and exceptions in a list.

---

## 8.3 Async Context Managers

Use **`async with`** for resources that have async setup/teardown:

```python
from contextlib import asynccontextmanager

@asynccontextmanager
async def get_connection():
    conn = await create_connection()
    try:
        yield conn
    finally:
        await conn.close()

async def main():
    async with get_connection() as conn:
        await conn.execute(...)
```

---

## 8.4 Async Libraries

- **HTTP**: **httpx** (async support), **aiohttp**
- **DB**: **asyncpg** (PostgreSQL), **databases**, **SQLAlchemy 2.0** (async engine)
- **Redis**: **aioredis**

Use async all the way: if one call in a path is async, the callers usually need to be async too. Don't mix blocking I/O (e.g. `requests.get`) inside async code without offloading to a thread pool (**`run_in_executor`**).

---

## 8.5 When to Use Async vs Threads vs Multiprocessing

| Scenario | Tool |
|----------|------|
| Many I/O-bound tasks (APIs, DB, files) | **asyncio** (async/await) |
| Some blocking I/O or CPU in an async app | **run_in_executor** or **ProcessPoolExecutor** |
| CPU-bound parallelism (number crunching) | **multiprocessing** (separate processes) |
| Legacy or simple scripts | **threading** (GIL limits CPU parallelism) |

The **GIL** (Global Interpreter Lock) means threads don't run Python bytecode in parallel; they're still useful for I/O overlap. For CPU-bound work, use processes.

---

## 8.6 Summary

- **async/await** and **asyncio** are for I/O-bound concurrency; **asyncio.run()** and **asyncio.gather()** are entry points.
- Use **async with** and async libraries (httpx, asyncpg, etc.) for consistent async stacks.
- Use **multiprocessing** for CPU-bound work; use **threading** or **run_in_executor** when you need to call blocking code from async.

**Next**: [Lesson 9 — Data and Type Hints](../09-data-and-type-hints/) for dataclasses, typing, and static checking.
