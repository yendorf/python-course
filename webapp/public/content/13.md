# Lesson 13: Building a Service

## For .NET/Java Developers

You've built REST APIs with ASP.NET Core or Spring. In Python, **FastAPI** is a common choice: async support, automatic OpenAPI docs, and Pydantic-based request/response validation. This lesson ties together project structure, config, repositories, and patterns into a small but realistic service.

---

## 13.1 FastAPI Basics

```python
# src/my_service/api/routes.py
from fastapi import APIRouter, Depends, HTTPException

router = APIRouter(prefix="/api/v1", tags=["orders"])

@router.get("/orders/{order_id}")
async def get_order(order_id: str, svc: CreateOrderService = Depends(get_create_order_service)) -> OrderResponse:
    order = svc.get_by_id(order_id)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return OrderResponse.model_validate(order)
```

- **APIRouter**: Group routes by prefix and tag; mount in the main app.
- **Depends(get_create_order_service)**: FastAPI calls **get_create_order_service** and injects the result. Use it to build your application services and repositories (composition root can live behind Depends).
- **Pydantic response**: Return Pydantic models for automatic JSON serialization and OpenAPI schema.

---

## 13.2 Request and Response Models

Define Pydantic models for body and response so validation and docs are automatic:

```python
from pydantic import BaseModel

class CreateOrderRequest(BaseModel):
    order_id: str
    amount: float
    customer_id: str | None = None

class OrderResponse(BaseModel):
    order_id: str
    amount: float
    customer_id: str | None = None
    created_at: datetime

    model_config = {"from_attributes": True}  # build from ORM/dataclass
```

Use **CreateOrderRequest** as a body type and **OrderResponse** as return type; FastAPI validates and documents them.

---

## 13.3 Dependency Injection with FastAPI

**Option A: Manual wiring in main**

```python
# main.py
def create_app() -> FastAPI:
    settings = get_settings()
    order_repo = PostgresOrderRepository(settings.database_url)
    create_order_svc = CreateOrderService(order_repo)

    app = FastAPI()
    app.state.create_order_svc = create_order_svc
    app.include_router(routes.router)

    return app

# In routes: access request.app.state.create_order_svc or pass via Depends
```

**Option B: Depends as composition root**

```python
# api/dependencies.py
def get_settings() -> Settings:
    return get_settings_cached()  # or a single global

def get_order_repository(settings: Settings = Depends(get_settings)) -> OrderRepository:
    return PostgresOrderRepository(settings.database_url)

def get_create_order_service(repo: OrderRepository = Depends(get_order_repository)) -> CreateOrderService:
    return CreateOrderService(repo)
```

Then in routes: **`svc: CreateOrderService = Depends(get_create_order_service)`**. FastAPI builds the graph; use **lru_cache** or a single instance if you need singletons (e.g. one DB pool).

---

## 13.4 Persistence: SQLAlchemy or asyncpg

- **SQLAlchemy 2.0**: ORM or Core; sync and async engines. Use **async_engine** and **AsyncSession** for async FastAPI. Repositories receive the session (or session factory) and run queries.
- **asyncpg**: Lightweight async PostgreSQL driver. Repositories run raw SQL or a thin wrapper. Good when you want minimal abstraction.

Keep repositories behind the **OrderRepository** protocol; domain and API stay independent of the choice of DB or ORM.

---

## 13.5 API Design Conventions

- **REST**: Use HTTP verbs and status codes (200, 201, 400, 404, 500). Return JSON bodies; use Pydantic for schema.
- **Versioning**: Prefix routes (e.g. **/api/v1/**) or use headers. Document in OpenAPI.
- **Errors**: Return consistent error bodies (e.g. **{"detail": "...", "code": "ORDER_NOT_FOUND"}**). Use exception handlers to map domain exceptions to HTTP status codes.
- **Health**: Expose **/health** (and optionally **/ready**) for load balancers and orchestrators; we'll use them in Lesson 14.

---

## 13.6 Project Layout Recap

- **api/routes.py**: Route handlers; thin layer that calls services and returns Pydantic models.
- **api/dependencies.py**: FastAPI Depends functions that build repositories and services.
- **domain/**: Entities and application services (CreateOrderService).
- **persistence/**: OrderRepository implementation(s) and DB session handling.
- **config.py**: Settings loaded from env.

---

## 13.7 Summary

- Use **FastAPI** with **APIRouter**, **Depends**, and **Pydantic** for request/response and validation.
- Wire **repositories** and **application services** via **Depends** or **app.state** so routes stay thin.
- Keep **persistence** behind repository interfaces; use **SQLAlchemy** (async) or **asyncpg** as appropriate.
- Follow **REST** and **versioning** conventions; expose **health** endpoints for operations.

**Next**: [Lesson 14 — Deployment and Production](../14-deployment-and-production/) for Docker, health checks, and production concerns.
