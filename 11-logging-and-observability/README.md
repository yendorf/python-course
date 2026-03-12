# Lesson 11: Logging and Observability

## For .NET/Java Developers

You're used to ILogger, log levels, and structured logging (Serilog, Log4j). Python's **logging** module is the standard; for production you want **structured** (JSON) logs and clear conventions so log aggregators and metrics work. This lesson covers the logging API, best practices, and a path to observability.

---

## 11.1 Standard logging Module

```python
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

logger.debug("Detail for devs")
logger.info("Normal operation")
logger.warning("Something to review")
logger.error("Failure that needs attention")
logger.exception("Error with traceback")  # like error() + exc_info=True
```

- **`getLogger(__name__)`**: Use module name so log records show where they came from. Avoid root logger for application code.
- **Levels**: DEBUG < INFO < WARNING < ERROR < CRITICAL. Set level on handler or logger; only messages at or above that level are emitted.
- **basicConfig**: One-time setup (e.g. in main). Later configuration should use **handlers** and **formatters** on loggers.

---

## 11.2 Configuring Format and Handlers

```python
import logging
import sys

def setup_logging(level: str = "INFO", json_format: bool = False) -> None:
    root = logging.getLogger()
    root.setLevel(getattr(logging, level.upper()))

    handler = logging.StreamHandler(sys.stdout)
    if json_format:
        # Use a formatter that outputs JSON (see below)
        handler.setFormatter(JsonFormatter())
    else:
        handler.setFormatter(logging.Formatter(
            "%(asctime)s | %(levelname)s | %(name)s | %(message)s"
        ))
    root.addHandler(handler)
```

In production, **JSON lines** (one JSON object per line) make it easy to parse and query in tools (CloudWatch, Datadog, ELK). Use a library like **structlog** or a custom **Formatter** that outputs **`json.dumps({...})`** including level, message, logger name, and any extra fields.

---

## 11.3 Structured Logging (Extra Fields)

Pass context as key-value pairs so logs are queryable:

```python
logger.info("Order created", extra={
    "order_id": order.id,
    "customer_id": order.customer_id,
    "amount": order.amount,
})
```

To have these in the formatted output, use a formatter that includes **`%(order_id)s`** etc., or use **structlog** which is designed for structured logging and binding context.

---

## 11.4 Logging Best Practices

- **Don't log secrets**: Never log passwords, tokens, or full request bodies that might contain PII. Redact or omit.
- **Use appropriate levels**: INFO for normal operations; WARNING for recoverable issues; ERROR for failures. Reserve DEBUG for development.
- **Include correlation IDs**: In request-scoped code, add a request_id or trace_id to every log line (middleware or context var).
- **Avoid expensive formatting in debug**: Prefer `logger.debug("x=%s", big_object)` so formatting runs only if DEBUG is enabled, instead of `logger.debug(f"x={big_object}")` which builds the string always.

---

## 11.5 Observability Beyond Logs

- **Metrics**: Use **Prometheus** client or **OpenTelemetry** to expose counters, histograms; scrape from health/metrics endpoints.
- **Tracing**: OpenTelemetry or vendor APM (e.g. Datadog) to trace requests across services. Correlate with logs via trace_id.
- **Health checks**: Expose **/health** and **/ready** (liveness vs readiness) for orchestrators and load balancers. We'll tie this into deployment in Lesson 14.

Logging is the foundation; add metrics and tracing as you move toward production.

---

## 11.6 Summary

- Use **`logging`** with **`getLogger(__name__)`**; configure level and handlers in the entry point.
- Prefer **structured (JSON) logs** and **extra** fields for production; avoid logging secrets.
- Add **correlation IDs**, **metrics**, and **tracing** for full observability.

**Next**: [Lesson 12 — Design Patterns](../12-design-patterns/) for repository, factory, and dependency injection in Python.
