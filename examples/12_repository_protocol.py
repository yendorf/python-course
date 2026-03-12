"""
Lesson 12 — Repository pattern: protocol + in-memory implementation.
Run: python examples/12_repository_protocol.py
"""
from dataclasses import dataclass
from typing import Protocol


@dataclass
class Order:
    order_id: str
    amount: float
    customer_id: str | None = None


class OrderRepository(Protocol):
    def get_by_id(self, order_id: str) -> Order | None: ...
    def add(self, order: Order) -> None: ...
    def list_by_customer(self, customer_id: str) -> list[Order]: ...


class InMemoryOrderRepository:
    def __init__(self) -> None:
        self._orders: dict[str, Order] = {}

    def get_by_id(self, order_id: str) -> Order | None:
        return self._orders.get(order_id)

    def add(self, order: Order) -> None:
        self._orders[order.order_id] = order

    def list_by_customer(self, customer_id: str) -> list[Order]:
        return [o for o in self._orders.values() if o.customer_id == customer_id]


class CreateOrderService:
    def __init__(self, repo: OrderRepository) -> None:
        self._repo = repo

    def create(self, order_id: str, amount: float, customer_id: str | None = None) -> Order:
        order = Order(order_id=order_id, amount=amount, customer_id=customer_id)
        self._repo.add(order)
        return order

    def get_by_id(self, order_id: str) -> Order | None:
        return self._repo.get_by_id(order_id)


def main() -> None:
    repo: OrderRepository = InMemoryOrderRepository()
    svc = CreateOrderService(repo)
    svc.create("ord-1", 99.99, "cust-1")
    svc.create("ord-2", 50.0, "cust-1")
    assert svc.get_by_id("ord-1").amount == 99.99
    assert len(repo.list_by_customer("cust-1")) == 2
    print("Repository pattern example OK.")


if __name__ == "__main__":
    main()
