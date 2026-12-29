# Triangular consecutive products for 5,040 factorial multipliers

Let D=293318625600=2^6·3^4·5²·7²·11·13·17·19. For positive d|D and n≥0, there are exactly 430 pairs (n,d) for which d n!=u(u+1) for a nonnegative integer u, of which 337 have n≥1. Equivalently d n!/2 is triangular. The counts by n=0,…,8 are 93,93,95,79,33,25,6,4,2, and all later counts vanish.

**Dependency and review status.** The finite computation was independently replayed. The all-height conclusion depends on the literal smooth-multiple consequence of the cited cyclic height theorem, as audited in the [5957 cutoff note](https://github.com/eliottcassidy2000/each-problem/commit/27dbbf38386e97703da8f85751dbcd269f7016c1). That note deduces that every u(u+1) divisible by n! for n≥5957 has a prime factor exceeding n. Since each prime dividing d is at most 19, d n! is n-smooth for n≥5957. The finite extension below has not been independently reviewed as a complete theorem or formally verified in Lean; the dependency is essential.

**Exact replay.** A necessary condition is that 1+4d n! be a square modulo every prime. For 9≤n<5957 the sieve below leaves no pair. For n≤8 exact integer square roots count solutions. Allowing n=0 and n=1 counts them as distinct indices.
```python
from math import isqrt, factorial
D=[1]
for p,e in [(2,6),(3,4),(5,2),(7,2),(11,1),(13,1),(17,1),(19,1)]:
    D=[x*p**j for x in D for j in range(e+1)]
assert len(D)==len(set(D))==5040
P=[6007,6011,6029,6037,6043,6047,6053,6067,6073,6079,6089,6091,6101,
   6113,6121,6131,6133,6143,6151,6163,6173,6197,6199,6203,6211,6217,6221]
F=[]
for p in P:
    assert all(p%i for i in range(2,isqrt(p)+1))
    f=[1]
    for n in range(1,5957): f.append(f[-1]*n%p)
    R={i*i%p for i in range(p)}
    F.append((p,f,R))
for d in D:
    rows=[(p,f,R,4*d%p) for p,f,R in F]
    for n in range(9,5957):
        assert any((1+a*f[n])%p not in R for p,f,R,a in rows), (d,n)
counts=[]
for n in range(9):
    values=[1+4*d*factorial(n) for d in D]
    counts.append(sum(isqrt(v)**2==v for v in values))
assert counts==[93,93,95,79,33,25,6,4,2]
assert sum(counts)==430 and sum(counts[1:])==337
```
This is a smooth-multiplier extension of the [triangular-factorial classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/0a8b79cacd06ff4e39c750d57edf41eb78b1c02b), not a result about arbitrary nonsmooth multipliers.
