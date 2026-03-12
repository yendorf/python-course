"""
Lesson 3 — Decorator example: timed and retry.
Run: python examples/03_decorator_example.py
"""
import time
from functools import wraps


def timed(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        elapsed = time.perf_counter() - start
        print(f"{func.__name__} took {elapsed:.3f}s")
        return result
    return wrapper


def retry(max_attempts: int = 3):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            last_error = None
            for attempt in range(max_attempts):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    last_error = e
                    if attempt < max_attempts - 1:
                        print(f"  Attempt {attempt + 1} failed: {e}, retrying...")
            raise last_error
        return wrapper
    return decorator


@timed
def slow_operation():
    time.sleep(0.05)
    return "done"


@retry(max_attempts=3)
def flaky():
    import random
    if random.random() < 0.7:
        raise ValueError("Simulated failure")
    return "ok"


if __name__ == "__main__":
    print(slow_operation())
    print(flaky())
