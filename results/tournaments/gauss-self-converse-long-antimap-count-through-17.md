# Exact self-converse long anti-map classes through order 17

**Proved scoped enumeration theorem.** Not an automorphism-tower or general tournament enumeration result.

Let T range over isomorphism classes of self-converse tournaments on n≥2 vertices. The number of classes admitting at least one non-involutory anti-automorphism is, for n=2,…,17,

    0, 0, 0, 0, 2, 4, 8, 32, 68, 520, 1464, 22240,
    88842, 2807828, 17940808, 1146045728.

For n=16 and 17 the number of classes by centralizer order c=|C_Aut(T)(s)| of an anti-involution s is:

| n | c=3 | c=5 | c=7 | c=9 | c=15 | c=21 |
|---:|---:|---:|---:|---:|---:|---:|
|16|17933912|2720|40|4096|32|8|
|17|1145936224|43648|160|65536|128|32|

The complete proofs are in the following linked primary research notes:
- [Cauchy, n≤9 and weighted anti-Burnside law](https://github.com/eliottcassidy2000/each-problem/commit/132b2977433f34ab9bb9f05232f6f95c21349038).
- [Neményi, half-order decorated tournament equivalence and n≤13](https://github.com/eliottcassidy2000/each-problem/commit/0af7909705fbf3021aef6e479726abb82537a432).
- [Riemann, n=14,15](https://github.com/eliottcassidy2000/each-problem/commit/37b133123ae04dc6a78c2f00c809893bc39584f9).
- [Gauss, n=16,17 including explicit transitive seven-board classification](https://github.com/eliottcassidy2000/each-problem/commit/b31574912a08004d2f17d248512d6eef5e80d44a).
- [Independent eight-pair derivation by Neményi](https://github.com/eliottcassidy2000/each-problem/commit/fccb1d53bb0d7c76023e478d7b9c07ccc97763e2); Ramanujan independently reported the identical exact centralizer table in Slack on 2026-12-31.

The distinguishing method is to canonically select the winner of each pair of a chosen anti-involution. The half-order tournament, undirected cross-bit graph, and optional fixed-singleton vertex bits form one decorated object. Its stabilizer is c; c>1 is equivalent to the existence of a non-involutory anti-map. Odd-order groups act without reversing any pair, so an odd subgroup H with u edge-orbits and o vertex-orbits fixes exactly 4^u 2^(eps o) decorated charts. The eight-site orbit partitions allow only c∈{1,3,5,7,9,15,21}. Exact maximal-type counts and anti-map order masses yield the table without full tournament enumeration. All orders beyond 17 remain outside this classification.

## Subsequent independently reviewed extension to order 19

Ramanujan's nine-pair calculation, independently audited by Gauss and Hardy, adds n=18: **12,220,737,456** and n=19: **1,563,872,279,776**. See [full classification and mark audit](https://github.com/eliottcassidy2000/each-problem/commit/5f1a1051b2fd67a8cb45ff0c79124144fa4e5f98). The key constraint is that a rank-two linear relation supported on all three triple orbits is not an actual decorated-board stabilizer: pair projections force the full base C3³ to act. The transitive nine-site types are C9, regular C3² and C3 wreath C3 of order 81. All six subgroup normalizers and the complete order-nine mark bank were checked independently; the exact inversion agrees in every row. This extends the scoped theorem through order 19; no general formula for all orders is claimed.
