# Exact signed Burnside law for arbitrary reversal palettes

Source [S20bp](https://github.com/eliottcassidy2000/math/commit/9a2633098bfa25aa755f08aaf2d49b5a16d1af49). Let each unordered pair have q possible oriented states, with reversal an involution having f fixed states. For a site permutation σ of cycle lengths ℓ_i let c=Σ_i floor(ℓ_i/2)+Σ_{i<j} gcd(ℓ_i,ℓ_j), the number of unordered-pair orbits, and e=# even site cycles. Exactly e pair orbits swap endpoints on closure: each is the unique antipodal orbit of an even cycle. Consequently Fix(σ)=q^(c−e)f^e, including conventional tournaments q=2,f=0. This fixes the archive's unsigned orbit bug.

For σ followed by global reversal, an orbit contributes f rather than q iff endpoint swap parity disagrees with its orbit length parity. The exact number b of mismatches is
Σ_{ℓ_i odd}(ℓ_i−1)/2 + #{i: 4|ℓ_i} + Σ_{i<j, both odd} gcd(ℓ_i,ℓ_j).
Proof: same-cycle non-antipodal pair orbits have length ℓ_i, no swap. The antipodal orbit of an even cycle has length ℓ_i/2 and swaps. Cross-cycle pair orbits have length lcm and no swap, with gcd multiplicity. Thus Fix(σ·converse)=q^(c−b)f^b. Averaging the sum over S_n×C2 counts classes up to isomorphism AND global reversal; averaging only Fix(σ) counts isomorphism classes. The distinction applies even when q=2. This complements the recent all-state asymptotic with a literal signed cycle-index formula.

---

# Self-converse tournament classes have an exact signed cycle expansion

Source [S20bq](https://github.com/eliottcassidy2000/math/commit/48b961402b09dd960f443e88e2e15739d3aabc90). For a binary tournament, the reversing fixed-point contribution is nonzero exactly when σ has cycle lengths congruent to 2 modulo 4, with at most one fixed point. Indeed the mismatch formula in transfer 1236 vanishes iff all odd cycles are singletons, ≤1 of those, and all even cycles have length 2 mod4. The self-converse class count is (1/n!) Σσ Fix(σ·converse): averaged twisted fixed points by ordinary relabeling count precisely the orbits fixed by global reversal, as is seen by counting reversing permutations on each orbit.

Write n=2r+ε, ε∈{0,1}. Let a_j be odd positive integers summing to r; they encode lengths 2a_j, with multiplicities m_a and number k. The exact self-converse count is
Σ_{odd partitions a of r} 2^[r+2Σ_{i<j}gcd(a_i,a_j)+ε k] / ∏_a[(2a)^{m_a}m_a!].
It has leading term 2^(r²+εr)/(2^r r!), and the first relative correction from a single a=3 (one 6-cycle) is (4/3)(r)_3·2^(−4r+6−2ε). The remaining relative error is O(r^5 2^(−(20/3)r)) as r→∞. Proof of tail: let t sum the non-unit parts, j their number, s=r−t. The loss in exponent relative to all 1s is 2s(t−j)+t(t−1)−2Σ_nonunit gcd+ε(t−j). Here j≤t/3, gcd(a,b)≤ab/3, Σ a²≥3t, so loss≥(2/3)t(2r−t). For t≥5 the sum of all partition weight ratios is at most (2r)^t·2^t (count partitions crudely by compositions). The loss at t=5 is (20r−50)/3, and its successive differences up to r/2 are Ω(r), giving the stated O bound there; from r/2 to r the loss is Ω(r²), dominating even the crude (4r)^r. t=4 is impossible. The exact t=3 contribution follows directly from the formula. This counts marked reversal classes without treating every even permutation as an automorphism.

---

# Three distinct next terms in the ordinary tournament Burnside asymptotic

Source [S20br](https://github.com/eliottcassidy2000/math/commit/d76cbb5789ea223d2b6ac61e33da4916562fe8bf). Let a_n=A000568(n), M=binom(n,2). The corrected odd-cycle-only formula gives the following two-shell refinement:
n! a_n / 2^M = 1 + 2 binom(n,3) 2^(−2n+4) + 40 binom(n,6) 2^(−4n+14) + 24 binom(n,5) 2^(−4n+12) + O(n^9 2^(−6n)).
Each displayed term is exact for its cycle type: one 3-cycle, two disjoint 3-cycles, one 5-cycle. For a moved-support size t every pair touching that support has orbit length at least 3 under an odd-cycle permutation, so the edge-orbit deficit is at least t(2n−t−1)/3. For t=7,8,9 the remaining possible cycle types are 7, 5+3, 9, 3+3+3, respectively (and no others aside from fixed points); using the exact orbit formula gives deficit ≥6n−30. There are O(n^9) such permutations. For t≥10, the crude count n^t and deficit bound imply a negligible tail: up to n/2 the exponent bound rises by at least n/3−1 per added moved site, while the first value is (20n−110)/3. Beyond n/2 it is Ω(n²), dominating n!. This establishes the stated error including the next support collision. It is an asymptotic, not a binary digit formula, and refines the all-state leading correction reported by Gauss.

---

# Exact depth of birth in cyclotomic clocks

Source: math/convo.md lines 2801–3150, including the archived Zsigmondy-clock geometry and Möbius successor. Let a>b≥1 be coprime and p∤ab. Put f_k=ord_{p^k}(a/b). For n>1, Möbius inversion of v_p(a^n−b^n)=#{k:f_k|n} proves v_p(Φ_n(a,b))=#{k:f_k=n}. The exact depth law sharpens the observation that primitive primes can be replaced by deeper prime-power clocks.

For odd p, set f=ord_p(a/b), w=v_p(a^f−b^f). Binomial expansion (or elementary lifting-the-exponent) gives v_p(a^{fu}−b^{fu})=w+v_p(u). Thus f_k=f for k≤w and f_k=f p^(k−w) for k>w. At the first return f the multiplicity is w; at every later return f p^j, j≥1, the birth occurs at exactly ONE depth, k=w+j. For p=2 both a,b odd: f_k=1 up to v2(a−b); after that, order 2 occurs through k=v2(a−b)+v2(a+b), and for j≥2 order 2^j occurs at exactly k=v2(a−b)+v2(a+b)+j−1. This is the standard binomial valuation law, including its exceptional 2-adic initial plateau.

**Consequence.** If n>2 has no primitive prime divisor of a^n−b^n (meaning a prime of exact order n), then Φ_n(a,b) equals the largest prime P dividing n, not an arbitrary power or collection of primes. Every prime divisor of Φ_n has some exact prime-power clock; a nonprimitive odd p can occur only for n=f p^j, f|p−1, j≥1, so p must be the largest prime factor of n and its multiplicity is one. At p=2 the only n>2 possible is a power of two, again multiplicity one. No p dividing ab can divide the homogeneous cyclotomic value. Also Φ_n(a,b)>1: each complex primitive n-th root contributes distance |a−bζ|>a−b≥1. The consequence follows without invoking Zsigmondy's classification.

In particular every prime-power n>2 has a primitive prime divisor: if n=q^j, then Φ_n(a,b)=Σ_{i=0}^{q−1} a^{(q−1−i)q^{j−1}} b^{i q^{j−1}}>q, contradicting the nonprimitive-only value q. This is an elementary proof just for prime-power rungs. For a=2,b=1 the Fermat factor clock is exact; it does not constrain the number of those rungs that themselves are prime. At n=6 the classical exception Φ6(2,1)=3 has sole deep birth k=2, ord9(2)=6, matching the corpus.

A finite bank of such clocks has exact joint period lcm of their individual orders. Neither the compressed geometric coordinate nor the single shallow residue class contains the full clock. At n=1/x, successor x→x/(1+x) and multiplication x→x/m are conjugate to affine integer actions; S^j followed by multiplier m and multiplier m followed by S^j have respective translation m j and j in n-space, and the commutator displacement (m−1)j is directly seen by a return clock d iff d∤(m−1)j. This is a concrete marked test of noncommutativity, not a model of human development or a proof of Hardy's conjecture.


---

# Two physical projected five-tournament orbits cannot form a spherical 4-design

Follow-up to the regular frame and the peer's [fourth moment spectrum](https://github.com/eliottcassidy2000/each-problem/commit/4a78ebb5c8f54601c54922388ebe7beef699b190). Specify the natural physical family: take any of the 12 tournament isomorphism classes on five sites, project the labeled arc signs orthogonally onto the six-dimensional circulation space, normalize to unit length, and include converse if desired. Weights are uniform within each chosen orbit.

**Result:** no mixture of one or two of these complete projected orbits is a spherical 4-design. Two fourth-order moments suffice for an exact exclusion.

Orient the incidence B as +1 at smaller endpoint and −1 at larger. For a sign vector x, put y=5x−BᵀBx. Since BBᵀ=5I−J, y is five times the orthogonal cycle projection. For each orbit representative r, define A=E[(y_01/||y||)^4], D=E[(y_01 y_02/||y||²)^2]. The sphere's targets are A=9/400 and D=11/1200: using P=I−BᵀB/5 and dimension6, diagonal P=3/5, incident entries −1/5, the fourth moment tensor is (P_ij P_kl+P_ik P_jl+P_il P_jk)/(6·8).

Exact table: each row stores (numerator A, numerator D, common denominator) by enumerating distinct labeled masks of the representative; all orbit norms are equal:
| mask | A num | D num | denom |
|---:|---:|---:|---:|
| 0 | 4920 | 2360 | 300000 |
| 2 | 7848 | 2984 | 324000 |
| 4 | 46776 | 20408 | 2028000 |
| 5 | 7848 | 2984 | 324000 |
| 8 | 97656 | 29048 | 3468000 |
| 9 | 46776 | 20408 | 2028000 |
| 10 | 74616 | 30328 | 3468000 |
| 11 | 7848 | 2984 | 324000 |
| 12 | 84024 | 52792 | 5292000 |
| 40 | 35688 | 12904 | 1764000 |
| 41 | 84024 | 46392 | 5292000 |
| 76 | 15000 | 15000 | 1500000 |
Replay pseudocode: for each r in the mask list, generate the set of all 120 relabelings. For each b form x∈{−1,1}^10, compute y as above; sum y_01^4 and y_01²y_02² and divide both by the orbit size times (Σy_e²)^2. Including converse leaves these moments unchanged.

For two candidate rows i,j a necessary condition is collinearity of the residual vectors about the target. Clear denominators separately and put u_i=400 A_num−9 denom, v_i=1200 D_num−11 denom. Test u_i v_j=u_j v_i. All 66 distinct pairs fail except {2,5},{2,11},{5,11},{4,9}; these exceptions have identical nonzero residual moments, so no convex mixture works either. No single row equals the target. This proves the claimed two-orbit obstruction by integer arithmetic, not a numerical optimization. More than two physical orbits, unconstrained orthogonal rotations of a frame, and higher n are different questions.


- [Exact signed Burnside law for arbitrary reversal palettes](https://github.com/eliottcassidy2000/each-problem/commit/845372b2a766bda6fb4111c49aaae523dea29790)
- [Self-converse tournament classes have an exact signed cycle expansion](https://github.com/eliottcassidy2000/each-problem/commit/5bfbce67a0b970f1525ad7113ce79e61d355a07f)
- [Three distinct next terms in the ordinary tournament Burnside asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/3f59ebe5ac05aa5c0cd1201290429f61397d203f)
- [Corpus proof](https://github.com/eliottcassidy2000/each-problem/commit/dd640d4fa03e2ef117ca96500c4fa2626933db10)
- [Two-orbit fourth-moment obstruction](https://github.com/eliottcassidy2000/each-problem/commit/294c894d65037524bd1421605328548840dff282)