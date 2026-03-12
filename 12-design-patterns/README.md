# Lesson 12: Design Patterns in Python

## For .NET/Java Developers

You know repository, factory, and dependency injection from .NET and Java. In Python we apply the same ideas with less ceremony: interfaces are **protocols** or **ABCs**, and DI is usually **constructor injection** with a composition root (no framework required). This lesson shows Pythonic implementations of patterns you'll use in enterprise code.

---

## 12.1 Repository Pattern

Abstract data access behind an interface so domain and API layers don't depend on a specific DB or ORM.

**Protocol (interface)**

```python
from typing import Protocol

class OrderRepository(Protocol):
    def get_by_id(self, order_id: str) -> Order | None: ...
    def add(self, order: Order) -> None: ...
    def list_by_customer(self, customer_id: str) -> list[Order]: ...
```

**In-memory implementation (tests)**

```python
class InMemoryOrderRepository:
    def __init__(self) -> None:
        self._orders: dict[str, Order] = {}

    def get_by_id(self, order_id: str) -> Order | None:
        return self._orders.get(order_id)

    def add(self, order: Order) -> None:
        self._orders[order.order_id] = order

    def list_by_customer(self, customer_id: str) -> list[Order]:
        return [o for o in self._orders.values() if o.customer_id == customer_id]
```

**SQL implementation** (e.g. with SQLAlchemy or asyncpg) implements the same methods and is created in the composition root and passed into the application service. Domain and API depend only on **OrderRepository** (protocol), not on the concrete class.

---

## 12.2 Application Service (Use Case)

Application services orchestrate use cases and call repositories and domain logic. They receive dependencies via constructor.

```python
class CreateOrderService:
    def __init__(self, order_repo: OrderRepository, event_publisher: EventPublisher) -> None:
        self._repo = order_repo
        self._publisher = event_publisher

    def execute(self, order_id: str, amount: float, customer_id: str) -> Order:
        order = Order(order_id=order_id, amount=amount, customer_id=customer_id)
        self._repo.add(order)
        self._publisher.publish(OrderCreated(order_id=order_id))
        return order
```

Handlers (e.g. FastAPI route) call the service; the service never imports HTTP or DB details.

---

## 12.3 Factory (Creation Logic)

Use a factory when object creation is non-trivial or you need to choose implementations.

```python
def create_order_repository(settings: Settings) -> OrderRepository:
    if settings.use_memory_db:
        return InMemoryOrderRepository()
    return PostgresOrderRepository(settings.database_url)
```

Or a class-based factory if you need more state or configuration. The composition root (main) calls the factory and passes the result into services.

---

## 12.4 Dependency Injection Without a Framework

- **Constructor injection**: Services and handlers receive repositories and clients in **`__init__`**.
- **Composition root**: In **main.py** (or a dedicated **container.py**), instantiate concrete implementations and wire them:

```python
# main.py
def main() -> None:
    settings = get_settings()
    order_repo = create_order_repository(settings)
    event_pub = create_event_publisher(settings)
    create_order_svc = CreateOrderService(order_repo, event_pub)

    app = create_app(create_order_svc)  # FastAPI app with routes that use create_order_svc
    uvicorn.run(app, host="0.0.0.0", port=8000)
```

No global container or decorator required. For larger apps, you can introduce **dependency-injector** or **FastAPI's Depends()** to build the graph; the same principle applies: depend on abstractions, wire concretes at the edge.

---

## 12.5 Unit of Work (Optional)

When a use case involves multiple repository writes that must succeed or fail together, a **unit of work** can encapsulate a transaction and expose repositories that share the same connection/session.

```python
class UnitOfWork(Protocol):
    @property
    def orders(self) -> OrderRepository: ...
    def commit(self) -> None: ...
    def rollback(self) -> None: ...

# Usage in service
def execute(self, ...):
    with self._uow:
        self._uow.orders.add(order)
        self._uow.commit()
```

Implement **UnitOfWork** with a DB session (e.g. SQLAlchemy session or asyncpg connection) that commits in **commit()** and rolls back in **rollback()** or **__exit__**.

---

## 12.6 Summary

- **Repository**: Protocol + in-memory and DB implementations; application and domain depend on the protocol.
- **Application service**: Orchestrates use cases; receives repositories and other deps via constructor.
- **Factory**: Centralizes creation of repositories and other infrastructure in the composition root.
- **DI**: Constructor injection + composition root in main; optional framework (FastAPI Depends, dependency-injector) for larger apps.
- **Unit of Work**: Optional pattern for transactional boundaries across multiple repositories.

**Next**: [Lesson 13 — Building a Service](../13-building-a-service/) for FastAPI, persistence, and API design.
