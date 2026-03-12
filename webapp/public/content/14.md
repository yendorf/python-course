# Lesson 14: Deployment and Production

## For .NET/Java Developers

You've deployed to IIS, Azure, or JVM containers. For Python services, **Docker** is the common unit of deployment; orchestrators (Kubernetes, ECS, etc.) run containers and probe health endpoints. This lesson covers containerizing a Python app, health checks, and production hygiene.

---

## 14.1 Dockerfile for a Python Service

- Use an **official Python image**; pin the minor version (e.g. `python:3.12-slim`).
- Run as **non-root** user when possible.
- Prefer **multi-stage** if you have build-time dependencies (e.g. compiling wheels); for pure Python, a single stage is fine.
- Install dependencies from a **lockfile** (e.g. `requirements.txt` from `pip freeze` or from `uv export`) so builds are reproducible.
- Set **PYTHONUNBUFFERED=1** so logs appear immediately.
- **CMD** or **ENTRYPOINT** should run the app (e.g. **uvicorn** for FastAPI).

**Minimal Dockerfile**

```dockerfile
FROM python:3.12-slim

WORKDIR /app

# Install dependencies first (better layer caching)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Application code
COPY src/ src/
COPY pyproject.toml .

# Non-root user (optional but recommended)
RUN useradd --create-home appuser && chown -R appuser /app
USER appuser

ENV PYTHONUNBUFFERED=1
ENV PYTHONPATH=/app

EXPOSE 8000
CMD ["uvicorn", "my_service.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

Build and run:

```bash
docker build -t my-service .
docker run -p 8000:8000 -e DATABASE_URL=... my-service
```

---

## 14.2 Health and Readiness Endpoints

- **Liveness**: Is the process alive? Returns 200 if the app is running. Orchestrators restart the container if this fails.
- **Readiness**: Is the app ready to receive traffic? Check DB connectivity, caches, etc. Load balancers stop sending traffic if this fails.

```python
@router.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}

@router.get("/ready")
async def ready(db: AsyncSession = Depends(get_session)) -> dict[str, str]:
    await db.execute(text("SELECT 1"))  # or a lightweight query
    return {"status": "ready"}
```

Configure the orchestrator to use **/health** for liveness and **/ready** for readiness.

---

## 14.3 Configuration in Containers

- **Environment variables**: Pass **DATABASE_URL**, **API_KEY**, **LOG_LEVEL** etc. via the orchestrator (Kubernetes env, ECS task definition, or docker **-e**).
- **Secrets**: Use a secret manager (e.g. Kubernetes secrets, AWS Secrets Manager) and inject as env or files; never bake secrets into the image.
- **.env in Docker**: You can copy a **.env** for local dev, but in production prefer env vars or a mounted secret.

---

## 14.4 Logging and Stdout

- Write logs to **stdout** (and stderr for errors). The logging setup from Lesson 11 should use **StreamHandler(sys.stdout)**. Orchestrators and log pipelines capture stdout.
- Prefer **structured (JSON) logs** in production so aggregators can index and query.

---

## 14.5 Graceful Shutdown

- **SIGTERM**: Orchestrators send SIGTERM before killing the process. Handle it so the app stops accepting new requests and finishes in-flight work (e.g. close DB pool, drain queues). **uvicorn** and **FastAPI** support lifespan events: use **@asynccontextmanager** to open resources on startup and close them on shutdown.
- **Timeout**: Set a shutdown timeout in the orchestrator (e.g. 30s) so the process can exit cleanly before SIGKILL.

---

## 14.6 Security Checklist

- **Non-root user** in the container.
- **Minimal base image** (slim/alpine) and only required packages.
- **No secrets in the image** or in logs.
- **Dependency scanning**: Run **pip-audit** or similar in CI; keep dependencies updated.
- **HTTPS** and **auth** at the edge (load balancer, API gateway); keep the app focused on business logic.

---

## 14.7 Summary

- **Dockerfile**: Pin Python version, install from lockfile, set **PYTHONUNBUFFERED** and **PYTHONPATH**, run as non-root, and start the app with **uvicorn** (or your ASGI server).
- **Health**: Expose **/health** (liveness) and **/ready** (readiness with DB check); configure the orchestrator to use them.
- **Config**: Use env and secret managers; log to stdout in JSON.
- **Shutdown**: Handle SIGTERM and use lifespan to close resources; set a shutdown timeout in the orchestrator.

---

## Course Complete

You've gone from Python setup and fundamentals through packaging, testing, async, type hints, project structure, logging, design patterns, building a service, and deployment. Use this course as a reference and extend each lesson with your own projects. For deeper dives, see the official [Python documentation](https://docs.python.org/3/) and library docs (FastAPI, Pydantic, SQLAlchemy, pytest).
