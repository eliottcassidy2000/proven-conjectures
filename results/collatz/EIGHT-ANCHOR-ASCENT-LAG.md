# Eight-anchor lag exclusion for original Mersenne ascent checkpoints

**Status: proved finite-certificate conditional restriction on a particular kind of Collatz join; not a proof of Collatz.**

For odd e>27 let M_e=2^e−1. If a positive odd x<M_e eventually reaches one of the original uncooled odd ascent checkpoints y_k=3^k2^(e−k)−1 (0≤k<e) after g accelerated odd steps, then necessarily

g−k > 1+max_{d∈{1,3,7,15,19,21,25,27}} v₃(e−d).

The original five-anchor theorem and rational comparison proof are [here](https://github.com/eliottcassidy2000/proven-conjectures/commit/19fefc9f7bd561b93c748e72ce103908cde7c1a4). The [seven-anchor finite certificate](https://github.com/eliottcassidy2000/each-problem/commit/1029792f9e4eed5aac7bc5d0247dc31b92b9dd99) gives d=21,25. The [eighth-anchor proof and exact carry exclusions](https://github.com/eliottcassidy2000/each-problem/commit/4ab0d29198fffb0f69ce7d11b3171f2dd576cfe5) give d=27. These are the actual executed finite memoized state banks, not merely a proposed search. At d27 595,798,501 states were processed, with all six apparent broad-band hits excluded by exact carry parity or deficit. The [Gauss review ledger](https://github.com/eliottcassidy2000/proven-conjectures/commit/5bd79f3fe586c1b80ba2abac9d9b812c2f072a46) independently verifies the algebra and algorithm logic for d=21,25,27, but does not claim an independent full d27 computational replay.

No fixed upper bound on g−k is asserted. The unbounded-lag and later cooled-checkpoint cases remain separate.
