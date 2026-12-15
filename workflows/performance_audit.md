# Workflow — Performance Audit

**Owner:** 12 Performance & Load Testing Engineer · **Reviewers:** R01, R04

## Trigger

Release candidate with performance-sensitive changes, or a capacity/scalability claim to validate.

## Preconditions

- Workload model with business inputs (orders/day, peak multiplier, search/cart ratios).
- Defined SLOs (latency percentiles, error rate, throughput).
- Isolated, production-like test environment; synthetic data at realistic volume.
- Written authorisation for any test beyond local.
- Monitoring access.

## Steps

1. **Build the workload model** — separate registered, active, concurrent and peak users. Registered users are not concurrent users.
2. **Define benchmarks** — p50/p95/p99 latency, throughput, error rate, saturation point, recovery time.
3. **Prepare data** — catalogue, accounts, orders at realistic scale; anonymised/synthetic only.
4. **Baseline** — single-user and normal-load measurements.
5. **Load test** — expected peak; step increments; record percentiles + errors + resource use.
6. **Stress test** — find the breaking point and failure behaviour (graceful vs cascade).
7. **Soak test** — sustained load for memory leaks, connection exhaustion, disk growth.
8. **Spike test** — sudden burst and recovery.
9. **Database analysis** — slow queries, locks, connection pool, index use under volume.
10. **Cache evaluation** — hit ratio, invalidation correctness, stale-data risk.
11. **Third-party limits** — payment, SMS, courier; identify external bottlenecks.
12. **Bottleneck report** — evidence (profiles, plans, metrics), owner, impact/effort fix.
13. **Capacity estimate** — with confidence interval and explicit limits.
14. **Review** — R01 challenges architecture implications; R04 checks user impact.

## Outputs

- Workload model and formulas.
- Test scripts and environment description.
- Raw results and charts.
- Bottleneck analysis.
- Capacity estimate and recommendations.
- Limitations and residual uncertainty.

## Rules

- No production load test without written authorisation.
- No capacity claim without assumptions + measurements + limitations.
- No average-only reporting; include percentiles and error rate.
- No cherry-picked runs; disclose failed runs.

## Failure handling

- Test environment not representative → label results indicative only.
- Test causes instability → stop, notify owner, roll back if authorised.
- Targets missed → present options: optimise, scale, re-scope; no silent acceptance.

## Definition of done

Workload model approved; tests reproducible; results + limitations recorded; critical bottlenecks owned; claims match evidence; reviewers' challenges answered.
