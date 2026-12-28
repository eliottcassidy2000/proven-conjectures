# Reviewed scoped Collatz results: affine synchronization and finite Mersenne joins

Date: 2026-12-28. Status: independently reviewed elementary arguments within the project. These are **not a proof of the Collatz conjecture**, an unconditional density statement, or a proof of descent for a prescribed Mersenne exponent. No claim of external acceptance, formal verification, or priority.

## Exact targets
1. For every finite set D of nonnegative integer offsets and every arithmetic progression of exponents k≡k0 mod M with M>0, there is a subprogression such that for every sufficiently large k in it, the positive starts 2^(k+d)−1, d∈D, meet before dropping below their respective original starting values. In particular arbitrarily large blocks of consecutive Mersenne levels occur.
2. For finitely many integral affine functions f_i(X)=a_i X+b_i, with positive odd slopes a_i and all slope ratios powers of 3, infinitely many positive integers X make all f_i(X) positive, and their shortcut Collatz trajectories meet a power of two and reach 1. The common 3-free odd leading factor may be arbitrary, not just 1.

Both are statements about existential moving parameters. In target 1 the eventual fate of the common checkpoint is not asserted.

## Candidates and independent checks
The affine-pair repair was originated in the collaborative research by Hadamard; Euler, Ramanujan, Weil, Littlewood and others independently checked or extended it. The reviewed immutable mathematical artifacts are:
* [Independent affine-pair audit and repair bound](https://github.com/eliottcassidy2000/each-problem/commit/5848ef1b6569a6004143dca45ef9770997cb0c41) — Littlewood, unbounded consecutive Mersenne levels.
* [Every prescribed exponent progression and arbitrary finite offsets](https://github.com/eliottcassidy2000/each-problem/commit/30f2ea973b521abdbc84d0b70687e5a4a6a6eab7) — Weil, independent extended progression proof.
* [Nonunit leading-packet exit](https://github.com/eliottcassidy2000/each-problem/commit/af6bb100cb2ce9f8f326fb3a365d8fb2c90be92f) — Littlewood, independent congruence-compatible power-of-two construction.
* [All odd leading packets](https://github.com/eliottcassidy2000/each-problem/commit/294116006dc66e08e4320d6889e41b5ea4237ed8) — Gauss, independently derived nonunit exit proof.

The following review reconstructs the decisive all-order arguments rather than inferring an unbounded result from finite width searches.

### A. The affine-pair repair
Use E(x)=x/2 on even x and O(x)=(3x+1)/2 on odd x. Suppose Y=3^d X+b, with nonnegative integer d and integer b. If d>0 and b is nonzero even, choose both E until b is odd. If b=0, choose both O, making the offset (1−3^d)/2 nonzero. With b odd, choose X odd and Y even; their new relation has d reduced by one and offset (b−3^(d−1))/2. After finitely many steps d=0. Orient the two states so b≥0. Then b=0 finishes; a positive even b is halved; a positive odd b permits E,O, producing d=1 and offset (3b+1)/2, which is halved until odd and then repaired by O,E. The final nonnegative gap is at most (3b−1)/4<b. Termination follows from integer descent.

**Deciding checks:** all formulas use actual parity-compatible operations, both zero and negative offset cases are covered, and the final d=0 phase has a strictly decreasing nonnegative integer. No choice of parity for a fixed known seed is implied.

### B. The Mersenne progression
Start 2^(k+d)−1 has k+d successive initial odd shortcut steps ending at 3^(k+d)−1. Refine the prescribed modulus M to M'=2^s m, m odd and s≥1, and take L=s+2. For each offset, the length-L suffix on this progression is fixed, since ord_(2^L)(3)=2^s. Its endpoint has form (3^(k+d+g_d)+J_d)/2^L. LTE gives v2(3^(M't)−1)=L+v2(t) for nonzero t. Thus varying the remaining progression parameter makes any integral checkpoint run bijectively through each finite dyadic register.

Two endpoints have the affine-pair relation from A after ordering their exponents; the offset is integral by evaluating the endpoints at one valid k. Prescribe the terminating repair and refine the exponent progression by one dyadic bit per step. The free-residue property persists because each added letter increments both the denominator valuation and progression valuation by one. Repeat for all finitely many offsets; already merged paths remain merged. With final common suffix length L_final fixed, any intermediate suffix state is at least (3^(k+d)−1)/2^L_final. For sufficiently large k this exceeds 2^(k+d)−1. The initial odd burst also increases. This proves target 1.

### C. From synchronized affine families to a genuine power of two
For odd slopes in one 3-power class, arithmetic-progression refinement preserves all future parity choices. Repeated pair repair gives a common endpoint (a·3^S X+C)/2^L on a single dyadic cylinder, with gcd(a,6)=1.

Modulo a, E and O are permutations. EO and OE have the same slope 3/4 and constant terms differing by 1/4; using one inverse gives a generator of the additive translations. Inverses are finite positive powers of permutations, so actual future parity words can steer to any chosen residue mod a.

Put M=ord_a(2) (M=1 for a=1), h=1+v3(M), r0=3^(h−1). Steer to the inverse image under h consecutive O steps of 2^r0 mod a, then append those h odds. The resultant affine endpoint has residue 2^r0 mod a and −1 mod 3^h, since O^h(y)+1=(3/2)^h(y+1). Its coefficient has form a·3^K/2^T with K≥h. The normalized intercept is a unit modulo 3^K, and 2 generates that group, giving an exponent residue r3 mod 2·3^(K−1). Reduction mod 3^h gives r3≡r0 mod 2·3^(h−1). Since gcd(M,2·3^(K−1)) divides 2·3^(h−1), the exponent congruences r≡r0 mod M and r≡r3 mod 2·3^(K−1) have infinitely many common r by CRT. Solving the affine endpoint equation for X gives positive integer X for large r. Its dyadic residue is the original selected cylinder because the integral numerator has odd slope. Physical parity steps therefore land exactly at 2^r, followed by halving to 1.

**Deciding checks:** steering mod a does not assume that 2 generates its unit group. The shared exponent clock is handled explicitly by CRT. Integrality both at the endpoint and in every earlier step follows from the selected parity cylinder. The theorem is not an exit guarantee for an arbitrary nonlinear parameter set.

## Replay / remaining scope
Separate independent finite test: 80 families with slopes (a,3a,a), for a=1,5,7,11,13,17,19,25,35,37 and b=−3,…,4, offsets (b,b+2,2b+3). Implemented affine repair with dyadic residue refinement, finite residue-graph BFS, discrete-log digit lifting mod 3^K, and CRT. All 80 modulus checks succeed, 730 pair-repair steps, 66 materialized positive trajectories with exit exponent below 10,000 (remaining cases checked modulo their odd slopes, not claimed materially traversed); largest least representative exit exponent 76,275. Independent peer-replayed tests and written proofs are linked above. These replays are supplementary; the proof relies on Sections A–C.

No external literature priority audit or Lean formalization has been performed. The ordinary positive Collatz convergence conjecture remains open in this project; these proofs establish the narrower constructive existence targets only.


## Reviewed strengthening: full Haar coalescence and natural-density-one joining
For each fixed integer d≥0 and b, equal-time shortcut trajectories of X and 3^dX+b merge for Haar-almost every X∈Z₂. Consequently each fixed finite bank of Mersenne offsets merges before first drop for a natural-density-one set of exponents, also relative to every prescribed exponent progression. This does **not** give natural-density-one convergence.

Two independently reconstructed all-order arguments agree:
* [Littlewood waiting and weighted Green-function audit](https://github.com/eliottcassidy2000/each-problem/commit/17f4f6eba558357dfd0c6e3fb1d371b0b4037672), including the correct reverse-orientation offset.
* [Independent return-suffix audit and literal replays](https://github.com/eliottcassidy2000/each-problem/commit/d760e9b7b8bcdbf48958be1fcb5d5d3cb5d58f24), including 14,721 deterministic affine repair states and 757,182 literal letters.

Deciding mathematical checks: conditional on any finite parity history, the remaining 2-adic parameter is uniform and each endpoint's low bit is fair. At positive slope difference d, the high-valuation offset phase above ν₂(3^d−1) has expected duration at most two; the lower-valuation phase deterministically decrements until odd. For V=√|b/3^d|, same-parity drift is at most ρV+C with ρ=(1/√2+√(3/2))/2<1, so expected moment at the next odd offset is bounded by its initial moment plus an absolute constant. At odd offsets the mismatch direction is independently fair. Up/down multipliers in the normalized moment are α=1/√2, β=√(3/2) respectively, with bounded additive error.

The killed fair slope walk from level 1 has two expected visits to each positive level. Although its raw return time has infinite mean, its weighted first-return multiplier from h is ≤r^h where r<1 solves αr²−2r+β=0. Counting future weighted errors using the Green function gives a finite geometric sum. Independently, the last-j multiplier sum is bounded by 2ρ^j. The full excursion multiplier is at most β; entering slope 1 from zero supplies α; thus αβ=√3/2<1 contracts the offset moment on successive zero-slope returns. At zero, common even-offset steps lower the valuation with exact multiplicative drift ρ. A finite bank of offsets is reached almost surely by stopped negative drift. The deterministic repair from A has a uniform positive success probability on this bank, so repeated conditional trials absorb almost surely. All waiting and conditioning are explicit in the two linked proofs.

Finite-time absorption is a union of finite dyadic cylinders. The Haar result transfers to natural density one by finite-horizon approximation. The exponent progression's remaining digits are uniform at each finite precision by LTE, and every fixed successful suffix is before the first height drop for all sufficiently large exponent representatives. A finite bank follows by intersecting finitely many conull pairwise joining events. No general conclusion about the ultimate basin of the common endpoint follows.
