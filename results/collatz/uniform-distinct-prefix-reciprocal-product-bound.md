# S7038–7040: growing-clock summability, curvature tariff, noisy Fourier read, split-prime circle filter

**Main Collatz result, unconditional for distinct orbit prefixes.** There is an absolute finite constant C such that every finite pairwise-distinct accelerated positive odd Collatz orbit prefix has
```
sum_j 1/x_j <= C,     product_j (1+1/(3x_j)) <= exp(C/3).
```
More generally, for the same prefix and Y>=2,
```
sum_{j: x_j>=Y} 1/x_j = O(Y^(theta-1) (log Y)^(-gamma)),
theta=0.96538444..., gamma=0.35620656... .
```
The constants are independent of seed, length, and Y. This turns the previously growing reciprocal-product correction into an absolute bound, not a proof that every orbit descends.

## 1. Transfer from the physical finite-height representative bound

Source: [Shannon's growing-clock finite-height proof](https://github.com/eliottcassidy2000/each-problem/commit/c61d1bea9d34ca5207e44ceeb45d87db3e981b49). We checked the proof: for K=floor(log2 X), r/K in a compact subinterval of (1/2,1), the minimum-representative count R_r(X) is O(binomial(K,r)+3^r). Each r-word of total exponent j<=K occupies one residue class modulo 2^(j+1); summing its occupancy gives the binomial bound. For larger total exponent, the landing is <=2·3^r+O((3/2)^r) and distinct minimum representatives land at distinct values. Optimizing via entropy gives r(X)=O(log X) and R_r(X)=O(X^theta(log X)^(-gamma)), with theta,gamma as above. In particular even the simpler r=ceil(3K/5) proves a fixed power saving, since both H_2(3/5) and (3/5)log2 3 are <1. No periodicity-limit interchange is needed.

The new step is to apply this **count at a different clock for each height band**, not at one fixed clock for the entire path. Let x_0,...,x_{L-1} be distinct, with x_{j+1}=F(x_j). For all j>=1, 3 does not divide x_j, since the numerator 3x+1 is 1 mod3 and the denominator is a unit mod3. At any X choose the clock r(X). Among indices with x_j<=X, omit j=0 and the final r indices. For every remaining index j its r-step landing x_{j+r} is in the distinct prefix and differs from the landing of every other retained index. Its least odd-unit r-preimage is <=x_j<=X. Hence

    # {j : x_j<=X} <= R_r(X)+r+1 <= C_0 X^theta(log X)^(-gamma)  (X>=2).

This remains valid if r>L: the omitted length itself is <=r+1. It is a uniform *physical occupation bound*, not a density bound for independent starts.

For each dyadic band [2^h Y,2^(h+1)Y), its reciprocal contribution is at most the occupation bound at 2^(h+1)Y divided by 2^h Y. Sum the geometric series with ratio 2^(theta−1)<1; log factors only decrease. This proves the tail estimate. The bounded number of values below 2 contributes at most one. In fact the same argument gives an absolute uniform sum of x_j^(-s) for every s>theta and a tail O(Y^(theta−s)(log Y)^(-gamma)). No claim at the critical s=theta.

### Consequences and precise limitation

Telescoping:

    log(x_L/x_0) = L log 3 − A_L log 2 + sum_{j<L} log(1+1/(3x_j)),

where A_L is the total halving exponent and the prefix x_0,...,x_{L-1} is distinct. Therefore x_L>=x_0 can hold only if A_L log2−L log3 <= C/3. If all inputs are >=Y, the right side is O(Y^(theta−1)(log Y)^(-gamma)), independent even of L. On a noncycling infinite orbit, every fixed bounded interval is visited finitely because all states are distinct, so x_j→∞ and the product converges to a finite nonzero limit. Equivalently x_L/(x_0·3^L/2^A_L) converges to that limit; its remaining log tail tends to zero uniformly with the minimum height of the remaining suffix. For a hypothetical nontrivial cycle take one period of distinct inputs; the positive correction equals A_L log2−L log3 and has the same min-height bound.

This does NOT force A_L log2−L log3 to exceed the bound. The missing step is a deterministic first crossing of this constant fence (or a contradiction to an actual orbit staying beneath it). A bounded correction does not exclude divergent words. The earlier depth-16 fixed-density computation (Ramanujan: 15,959,547,117/274,877,906,944, 86,093,442 unit residues) is compatible.

Independent physical mapping replay: for r=1,...,10 compute least forward-fiber representatives among odd units <=100000, then check actual distinct prefixes of length <=100 from all odd seeds 3..10001. 1,284,642 retained-index checks; every representative is <=its source and all target names are distinct. Finite replay is a check, not the proof.


Full archive proof and supporting checks: https://github.com/eliottcassidy2000/each-problem/commit/a6acd776ea94923c3027db78ab6a59c25dbf7826. Scoped theorem only, ordinary Collatz remains open.
