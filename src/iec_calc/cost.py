"""Interval-exact plan cost computation and ranking."""

from __future__ import annotations

import logging
from dataclasses import dataclass

from .i18n import t as _t
from .parser import Interval
from .tariffs import Catalog, SupplierPlan


@dataclass(frozen=True)
class Customer:
    """Eligibility facts that decide which supplier plans are on the table.

    Defaults include every plan; CLI flags narrow them down.
    """

    smart_meter: bool = True
    gas_customer: bool = False
    hot_customer: bool = False


def plan_available(plan: SupplierPlan, customer: Customer) -> bool:
    if plan.meter == "smart" and not customer.smart_meter:
        return False
    if plan.requires_gas_customer and not customer.gas_customer:
        return False
    return not plan.requires_hot_customer or customer.hot_customer


DEFAULT_CUSTOMER = Customer()

log = logging.getLogger(__name__)


def flat_label() -> str:
    return _t("plan.flat_label")


def taoz_label() -> str:
    return _t("plan.taoz_label")


# Backwards-compatible aliases (default language at import time). Prefer the
# functions in new code so CLI --lang is honored.
FLAT_LABEL = flat_label()
TAOZ_LABEL = taoz_label()


def current_plan_matches(catalog: Catalog, query: str) -> list[str]:
    """Prefer an exact label, allowing partial searches for active plans only."""
    active = [flat_label(), taoz_label()] + [p.label for p in catalog.plans if not p.current_only]
    exact = [label for label in active if query == label]
    exact.extend(p.label for p in catalog.plans if p.current_only and query == p.label)
    return exact or [label for label in active if query in label]


@dataclass(frozen=True)
class PlanCost:
    label: str
    kind: str  # "flat" | "taoz" | "supplier"
    period_cost: float
    annual_cost: float
    savings_vs_flat_annual: float
    detail: str = ""


def _annualize(period_cost: float, days: int) -> float:
    return period_cost / days * 365


def flat_cost(intervals: list[Interval], rate: float) -> float:
    return sum(i.kwh for i in intervals) * rate


def supplier_cost(intervals: list[Interval], plan: SupplierPlan, flat_rate: float) -> float:
    return sum(i.kwh * flat_rate * (1 - plan.discount if plan.applies(i.start) else 1) for i in intervals)


def taoz_cost(intervals: list[Interval], catalog: Catalog) -> float:
    return sum(i.kwh * catalog.taoz.rate(i.start) for i in intervals)


def unavailable_plans(catalog: Catalog, customer: Customer) -> list[SupplierPlan]:
    return [p for p in catalog.plans if not p.current_only and not plan_available(p, customer)]


def rank_plans(
    intervals: list[Interval],
    catalog: Catalog,
    days: int,
    phase: str = "single",
    customer: Customer = DEFAULT_CUSTOMER,
    current_label: str | None = None,
) -> list[PlanCost]:
    """Annual cost (energy + fixed fees, incl. VAT) per plan, cheapest first.

    Supplier plans use regulated fixed fees plus any specified supplier fee.
    Taoz's higher fixed fee (schedule 5.4-1) is included explicitly.
    Plans failing eligibility are excluded, as are older offers unless selected.
    """
    iec_fixed = catalog.fixed_fee_annual(phase)
    taoz_fixed = catalog.fixed_fee_annual(phase, taoz=True)
    log.debug("fixed fees annual incl VAT: iec=%.0f taoz=%.0f", iec_fixed, taoz_fixed)
    base = flat_cost(intervals, catalog.flat_rate)
    flat_annual = _annualize(base, days) + iec_fixed
    out = [
        PlanCost(
            label=flat_label(),
            kind="flat",
            period_cost=base,
            annual_cost=flat_annual,
            savings_vs_flat_annual=0.0,
            detail=f"{catalog.flat_rate:.4f} NIS/kWh, all hours, fixed fee {iec_fixed:.0f} NIS/yr",
        ),
    ]
    tc = taoz_cost(intervals, catalog)
    taoz_annual = _annualize(tc, days) + taoz_fixed
    out.append(
        PlanCost(
            label=taoz_label(),
            kind="taoz",
            period_cost=tc,
            annual_cost=taoz_annual,
            savings_vs_flat_annual=flat_annual - taoz_annual,
            detail=(f"season x peak/off-peak + higher fixed fee {taoz_fixed:.0f} NIS/yr (vs {iec_fixed:.0f})"),
        ),
    )
    for plan in catalog.plans:
        if plan.current_only and current_label != plan.label:
            continue
        if not plan_available(plan, customer):
            log.debug("plan %s excluded by eligibility flags", plan.label)
            continue
        c = supplier_cost(intervals, plan, catalog.flat_rate)
        annual = _annualize(c, days) + iec_fixed + plan.extra_fee_monthly_incl_vat * 12
        out.append(
            PlanCost(
                label=plan.label,
                kind="supplier",
                period_cost=c,
                annual_cost=annual,
                savings_vs_flat_annual=flat_annual - annual,
                detail=f"{plan.discount:.1%} off, {plan.meter} meter, verified {plan.verified}",
            )
        )
    out.sort(key=lambda pc: pc.annual_cost)
    for pc in out:
        log.debug("plan %-45s annual %.0f NIS", pc.label, pc.annual_cost)
    return out
