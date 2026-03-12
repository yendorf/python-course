# Lesson 10: Project Structure and Configuration

## For .NET/Java Developers

You're used to solution/project layout and config (appsettings, environment variables, Spring profiles). In Python, there's no single "official" structure, but a **layered, src-layout** with **environment-based configuration** is the standard for services and applications. This lesson defines a template you can reuse for enterprise projects.

---

## 10.1 Layered Project Layout

```
my_service/
├── .env.example           # Template for env vars (no secrets)
├── .gitignore
├── pyproject.toml
├── README.md
├── src/
│   └── my_service/
│       ├── __init__.py
│       ├── main.py              # Entry point (CLI or ASGI)
│       ├── config.py            # Load and validate config
│       ├── api/                 # HTTP / external interface
│       │   ├── __init__.py
│       │   ├── routes.py
│       │   └── dependencies.py  # DI / request-scoped deps
│       ├── domain/              # Business logic, entities
│       │   ├── __init__.py
│       │   ├── models.py
│       │   └── services.py
│       ├── persistence/         # DB, repositories
│       │   ├── __init__.py
│       │   ├── repository.py
│       │   └── models.py        # ORM if needed
│       └── infrastructure/      # External clients, messaging
│           ├── __init__.py
│           └── http_client.py
├── tests/
│   ├── conftest.py
│   ├── unit/
│   └── integration/
└── scripts/
```

- **api**: HTTP handlers, request/response; thin layer that calls domain or application services.
- **domain**: Core logic and entities; no framework or DB imports if possible.
- **persistence**: Repositories, ORM; implement interfaces defined by domain/application.
- **infrastructure**: HTTP clients, message queues, etc.

This keeps dependencies pointing inward: domain doesn't depend on API or DB details.

---

## 10.2 Configuration: 12-Factor Style

- **Config in environment**: No hardcoded URLs, keys, or environment names. Use **env vars** (and optionally a `.env` file in development only).
- **One codebase, many deployments**: Same code; different env (dev, staging, prod) via env vars.
- **Secrets**: Never commit secrets. Load from env or a secret manager; use `.env.example` to document keys without values.

**Loading env and validating**

```python
# src/my_service/config.py
from pydantic import BaseModel
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    app_name: str = "my_service"
    debug: bool = False
    database_url: str
    api_key: str = ""
    log_level: str = "INFO"

    model_config = {
        "env_file": ".env",
        "env_file_encoding": "utf-8",
        "extra": "ignore",  # ignore unknown env vars
    }

def get_settings() -> Settings:
    return Settings()
```

**Pydantic Settings** reads from env (and optionally `.env`). Type conversion and validation happen at startup; invalid config fails fast. Use **`get_settings()`** or a single cached instance so the app has one place for config.

---

## 10.3 .env and .env.example

**.env** (gitignored): local overrides and secrets.

```
DATABASE_URL=postgresql://user:pass@localhost:5432/mydb
API_KEY=secret
LOG_LEVEL=DEBUG
```

**.env.example** (committed): documents required and optional vars without values.

```
DATABASE_URL=postgresql://localhost:5432/mydb
API_KEY=
LOG_LEVEL=INFO
```

---

## 10.4 Entry Point and Dependency Wiring

**main.py** (or **asgi.py** for async web apps) should:

1. Load config (and fail fast if invalid).
2. Build infrastructure (DB pool, HTTP client).
3. Wire dependencies (repositories, application services).
4. Start the server or CLI.

Keep **main** as the composition root: create concrete implementations and pass them into the layers that need them. We'll formalize this with patterns in Lesson 12.

---

## 10.5 Summary

- Use a **layered layout** (api, domain, persistence, infrastructure) with a **src** package.
- **Config via environment** and **Pydantic Settings**; document with **.env.example**; never commit secrets.
- Use the **entry point** as the composition root for wiring and startup.

**Next**: [Lesson 11 — Logging and Observability](../11-logging-and-observability/) for structured logging and production practices.
