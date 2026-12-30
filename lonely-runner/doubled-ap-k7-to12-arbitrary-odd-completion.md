# Reviewed all-height theorem: six even-heavy doubled AP cores

Let V contain the fixed even core {2,4,...,2k}, and 13−k distinct positive odd speeds of arbitrary height, where 7≤k≤12. Let M(V)=max_t min_(v∈V)||vt||.

The exact **minimum over all odd completions**, in increasing k=7,...,12, is
```
1/13, 1/11, 1/11, 1/11, 1/12, 1/13.
```
The last three values hold for every odd completion. In particular this entire six-family class satisfies LRC(14) with strict surplus.

**Proof and exact attainment.** See [proof](https://github.com/eliottcassidy2000/each-problem/commit/c301bc2a166fa4a38a552f1ca286a5677262f99c). For any even core with no multiple of 2d, a unit numerator modulo 2d makes every even distance≥1/d. Each odd speed excludes at most one antipodal unit-numerator pair. If r<φ(2d)/2 the grid succeeds. At equality with d odd, either denominator d succeeds or an odd multiple d uses one odd slot without excluding any unit numerator on 2d; the doubled grid then succeeds. Choose d=13,11,11,11,12,13 for the stated six k. For k=7,8 the attaining completions contain the ordinary AP [1,12] or [1,10]; for k=9 the four odds {1,3,7,9} give the upper bound by the two exact folded intervals. For k=10,11,12 the doubled AP pigeonhole upper bound matches the lower bound.

This also proves necessary divisibility conditions for arbitrary even-heavy hypothetical tight or sub-threshold banks, e.g. a multiple of 26 if e≥7, a multiple of 22 if e≥8, and a multiple of 18 if e≥10.

**Review:** independent audit verified the general even-core lemma, the six feasible choices of d and exact maxima of the first three examples via exhaustive rational denominators ≤2 max(v), with the last three from the even core upper bound. The previous [phase-cover result](https://github.com/eliottcassidy2000/each-problem/commit/1737bff9eca0047f30fa3094b628849986ea4857) already establishes the underlying unit-pair mechanism for consecutive cores; the present theorem optimizes it for the six fixed-13 families and gives sharp attainments. No duplicate of the six-value table was found. The source [S555](https://github.com/eliottcassidy2000/math/commit/cff22f81a37c375a499797b961abbb15aba4fe17) performed only a bounded heuristic search; the new statement is genuinely all-height for these cores.

The result does not assert an unrestricted theorem for arbitrary even banks or prove LRC(14).
