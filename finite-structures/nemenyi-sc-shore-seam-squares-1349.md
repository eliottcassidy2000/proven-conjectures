# Self-converse tournament classes are exactly marked paired-shore colored tournaments

Source https://github.com/eliottcassidy2000/math/commit/b8f04ac7d32fc05a447e1be59068d2e344edc670 (S214). Every self-converse tournament has a reversing involution, and all reversing involutions are conjugate by its odd-order automorphism group (Sylow and adjustment of any reversing conjugator by the original involution). Thus isomorphism classes of self-converse T are exactly isomorphism classes of (T,marked reversing involution); there is no overcount after passing to isomorphism.

Write the involution's m transposition pairs as (w_i,l_i), orienting each internally w_i→l_i, and permit one fixed root if n=2m+1. The arcs between different pairs are freely determined by two bits per unordered pair i,j: orientation between winners w_i,w_j is an ordinary m-site tournament; the cross bit w_i→l_j equals w_j→l_i by reversal, giving a simple undirected graph on m labels. Reversal forces all remaining arcs. If a fixed root exists, choose one bit per pair for its relation to w_i; its relation to l_i is then forced. Any relabeling commuting with the marked involution preserves winner/loser positions because their internal arcs are directed. Consequently isomorphism of marked T is precisely simultaneous permutation of the m labels of (ordinary tournament, graph, optional vertex coloring). This gives the exact structural chart for SC at every order, not just a dominance estimate.

The fixed labeled chart has 2^{m(m−1)+delta m}=2^{m²−m+delta m} choices after canonical orientation of the pair winners; the additional 2^m choices of winner positions give the classical 2^{m²+delta m} for a fixed involution. Burnside over S_m on the chart gives SC_n=Σ_{lambda partition m all odd} 2^{2e(lambda)+delta c(lambda)}/z_lambda, e=number of unordered pair orbits, c=number of vertex cycles. Indeed odd-only types are required by the ordinary tournament component and graph bits independently choose one value per unordered pair orbit. This is an alternative exact enumeration free of large anti-permutation types. At n=8,m=4, types 1^4 and 3,1 yield 2^12/24+2^4/3=176. The graph component carries the second independent bit of each paired interface.

---

# Marked anti-involution centralizer measures the exact self-converse symmetry deficit

Source https://github.com/eliottcassidy2000/math/commit/dfe0d79b23eb0e1da57f437d30ff8b74d5bd8282 (S215). Use the paired-shore chart from transfer 1347. For each self-converse isomorphism class T choose any reversing involution p, and put c(T)=|C_Aut(T)(p)|. It is odd and independent of the choice of p since all are conjugate. The number of reversing involutions of T is |Aut(T)|/c(T); summing over labeled tournaments yields
Σ_[T self-converse] 1/c(T) = 2^{m²+delta m}/(2^m m!) = W_n.
Proof: there are n!/(2^m m!) possible reversing involutions of cycle type 2^m1^delta, each fixes 2^{m²+delta m} labeled tournament orientations. A class contributes n!/|Aut(T)| boards times |Aut(T)|/c(T) involutions. Thus SC_n−W_n = Σ (1−1/c(T)), a nonnegative exact deficit solely from nontrivial commuting ordinary symmetries (not all nontrivial automorphisms). The centralizer is exactly the simultaneous automorphism group of the winner tournament, paired cross graph and optional root colors.

The paired-shore chart also yields directly a leading correction in m. A single 3-cycle on pair labels fixes e=binom(m,2)−(2m−4) edge orbits and c=m−2 vertex orbits. Its contribution relative to identity is 2 binom(m,3)·2^{−4m+8−2delta}. This differs from ordinary tournament class correction (only one bit per pair). For fixed m exact formula includes all other odd types, so the stated expression is the exact 3-cycle contribution, not a uniform error bound. This centralizer ledger explains why the old anti-involution estimate is not a count of independent graph symmetries.

---

# Converse-merged metagraph has an additional double-edge quotient seam of 74 at order eight

Source https://github.com/eliottcassidy2000/math/commit/5bf6e3ee847efff0c85519306b5fdf8a4fe94839 (S216). Our independent transfer 1346 augmentation reproduces all the ordinary n8 counts in this later nauty source (including 91,161 simple edges and 2,279 loop-bearing classes). Refine the exact quotient relation. For a simple graph G with involution c, let E count edges, S count edges with both endpoints fixed, B count edges joining a free complementary pair (collapsed edges). The number of undirected edge orbits is (E+S+B)/2 by Burnside. Remove B collapsed loop orbits. For a pair of distinct vertex orbits, duplication of edge orbits is possible only when both have size two and all four cross edges exist: the two possible pairings are distinct edge orbits. Let Q count these complete cross K2,2 seams between free pairs. Then
E_simple_quotient=(E+S−B)/2−Q.
Proof is case split by orbit sizes; for two free pairs each possible cross pairing is present in full or absent by involution symmetry, so two orbits are merged into one edge iff all four cross edges occur. This is an exact identity, sharper than calling every loss a twin edge.

Using the source's independently reported merged edge/collapse counts and our SC–SC counts, Q at n=5 is (30+12−0)/2−21=0; n=6 gives (290+13−5)/2−143=6; n=7 gives (4086+174−0)/2−2123=7; n=8 gives (91161+319−232)/2−45550=74. Thus order8 has 74 genuine double-edge quotient contacts; they are distinct from 232 collapsed adjacent complementary pairs and the common pairing of mirrored edges. The numbers are computed from the full exact counts; the no-loops quotient is by converse, not the ordinary isomorphism relation. This provides a small named seam bank that must be retained in any edge quotient formula.

---

# Endpoint-confined palindromic square-sum routes on odd-prime ternary ladders

Scope: user-supplied convo.md lines 15751–16100, quadratic shores and square-sum routes through 7·3^j. Set N=p·3^j, endpoints a=(N−1)/2 and b=(N+1)/2, and consider a simple three-edge square-sum path a→x→y→b of positive distinct sites no larger than b whose first and final square sums are equal (a+x=y+b). This is a palindromic-root constraint, not unrestricted square-sum reachability.

Exactly x=y+1, so x=(s²+1)/2 and y=(s²−1)/2 with odd integer s≥3; the common outside square t²=(N+s²)/2. Thus N=2t²−s², and confinement requires s²≤N. Conversely such s,t with s²<N constructs the desired simple path: if x=a then N−s²=2, giving t²=s²+1 impossible for positive integer s. The other coincidences are excluded by the ordering y<x<a<b.

For every prime p≠3 and even j≥2 the path exists if and only if p≡1 or7 mod8. For odd j it never exists. Necessity: at any odd prime ℓ with (2/ℓ)=−1, a positive valuation of 2t²−s² forces ℓ|s,t, so its valuation is even by induction. The exponent of p is 1 and (2/3)=−1, proving both claims by the supplement (2/p)=(-1)^((p²−1)/8).

Sufficiency: for split p, Z[√2] contains an element α=s+t√2 of norm −p. Here is the elementary construction. Ring is norm-Euclidean: round each rational coordinate of a quotient to nearest integer, and the remainder norm of the normalized error is |u²−2v²|≤1/2<1. A root r of r²=2 mod p gives an ideal (p,√2−r) with quotient F_p, hence a principal generator with absolute norm p (determinant of multiplication equals norm). Multiply by the norm−1 unit 1+√2 if needed to make norm negative, and choose sign to make α positive. The norm-one unit U=3+2√2 puts α/√p in [1,U) after a unit power. If this ratio exceeds 1+√2=√U, replace it by U√p/α via negative conjugation and multiplication by U (normalized ratio U/(α/√p)). We obtain 1<α/√p≤1+√2, so s=(α−p/α)/2 satisfies 0<s≤√p and t>0; equality cannot occur for nonsquare prime p. Norm parity makes s odd. Scaling s,t by 3^{j/2} for even j≥2 ensures s≥3 and preserves s²<N. This gives the required palindromic path.

For p=3 the exponent j+1 must be even. Dividing by 3^((j+1)/2) reduces the norm equation to 2t'²−s'²=1 with positive s'≤1, forcing s'=t'=1; the two middle sites merely swap the endpoints and fail simplicity. Thus p=3 has no such simple path.

The even-j p=7 construction is the special s=1,t=2 scaled by 3^{j/2}. In contrast with Fermat's Christmas theorem (split primes for -1), this palindrome reads the splitting law for +2, which distinguishes residues 1,7 from 3,5 mod8. It recovers the arithmetic eighth-wedge split on a literal family of graph paths. Odd rungs can still have non-palindromic square-sum routes; the result excludes only repeated-root palindromes and does not settle Chan–Pak or Collatz.

- Self-converse tournament classes are exactly marked paired-shore colored tournaments: https://github.com/eliottcassidy2000/each-problem/commit/54d7b22e596e95d571e0c873f1b14fb8aee36b82
- Marked anti-involution centralizer measures the exact self-converse symmetry deficit: https://github.com/eliottcassidy2000/each-problem/commit/73ab8eb8d008aa4cc259be19643cd62ec71a50e7
- Converse-merged metagraph has an additional double-edge quotient seam of 74 at order eight: https://github.com/eliottcassidy2000/each-problem/commit/9b138d15c7f28e6947328b4982038709a8b74483
- Palindromic square-sum split law: https://github.com/eliottcassidy2000/each-problem/commit/1840452e21767bee41a870eaf86c17f35f10d1eb