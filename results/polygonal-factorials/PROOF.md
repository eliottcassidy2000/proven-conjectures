# Polygonal factorials: effective all-family bound and complete classification through 50 sides

**Scope:** Complete mathematical deduction from the same pinned formally established cyclic height theorem used in our [triangular-factorial proof](https://github.com/eliottcassidy2000/proven-conjectures/blob/28480b7a2ad2f0819e35060c6e883a5bfd195904/results/triangular-factorials/PROOF.md). The extension and entire finite bank were independently reviewed and rerun by a second mathematical agent. This is not a new Lean formalization or a priority claim. Hotta's earlier proof of triangular factorials is cited in that linked proof; we do not claim that this larger polygonal classification is first in the literature.

For s≥3, define the positive s-gonal numbers by
`P_s(m)=((s−2)m²−(s−4)m)/2`, m≥1.

## Theorem

For every fixed s≥3, all positive integer solutions of n!=P_s(m) can be effectively determined. More precisely for s≥5,

    n < max(300000,3(s−4)).

For s=3 the previous result gives n=1,3,5. For s=4 only n=1 is possible. In particular for *every* s with 3≤s≤50, the solutions are the trivial n=m=1, and exactly these seven additional triples (s,n,m):

    (3,3,3)   -> 6
    (6,3,2)   -> 6
    (9,4,3)   -> 24
    (24,4,2)  -> 24
    (3,5,15)  -> 120
    (6,5,8)   -> 120
    (41,5,3)  -> 120.

Thus, for example, the only positive pentagonal and octagonal factorial is 1; factorials polygonal in this 3–50-side bank have values precisely 1,6,24,120.

## Proof of the uniform upper cutoff

Take s≥5, and set a=s−4≥1, b=s−2=a+2. From n!=P_s(m), put X=bm, Y=bm−a. Both are positive, X−Y=a and XY=2b·n!.

Suppose n≥max(300000,3a). Whenever p^e exactly divides a, we have

    v_p(XY)≥floor(n/p)≥3p^(e−1)≥2e+1.

The last inequality holds by induction starting at e=1, using p≥2. If the smaller of v_p(X),v_p(Y) were below e, both would equal it (since their difference has valuation e); if above e, the difference would have valuation greater than e. Hence their minimum is exactly e. Since every common prime divisor divides X−Y=a, this proves gcd(X,Y)=a, not merely a divisibility bound.

Consequently X/a,Y/a are positive consecutive integers with product

    P=2b·n!/a².

Every prime divisor of this integer is at most n, since b=a+2≤n and n≥3a. Also p=2 and p=3 divide P, and v_3(P)≥5: the lower bound floor(n/p)−2log_p(n) is positive for p=2 and exceeds 5 for p=3 at the stated cutoff, increasing thereafter. These elementary inequalities follow, for example, from ln n≤sqrt n and ln2>0.693, ln3>1. (The former is standard from monotonicity of sqrt n−ln n for n≥4; the required large n makes the comparison immediate.)

The proof of the [coarse consecutive-pair gain inequality](https://github.com/eliottcassidy2000/proven-conjectures/blob/28480b7a2ad2f0819e35060c6e883a5bfd195904/results/triangular-factorials/PROOF.md#3-a-coarse-gain-bound-without-the-preprints-weight-table) depends only on these three properties of P: its prime divisors are at most n, it is even, and v_3(P)≥5. The identical two-order height argument therefore yields

    log(P)/15 < (3/4)theta(n)+15.

No new jet estimates or prime weight table are needed. But

    log P≥ log(n!)−2log a
         ≥n(log n−1)−2log n.

Using n≥300000>2^18, log2>0.693, and log n≤sqrt n≤n/500 for this range, the last lower bound divided by 15 is >n·(11.474/15−2/7500)>0.76466n. On the right the unconditional Rosser–Schoenfeld bound gives at most .76218 n+15. This is impossible at n≥300000. Every s≥5 has the claimed finite cutoff.

For s=4 the equation is n!=m². Bertrand's postulate gives a prime in (n/2,n] for n≥2 (check n=2 directly); its valuation in n! is exactly one, ruling out a square.

The bound is not uniform over unbounded s independently of s; for instance m=2 gives P_s(2)=s, and s itself can be n!.

## Exact classification for 3≤s≤50

Here every s≠4 has n<300000 by the proved cutoff (including the earlier s=3). Rearranging the polygonal equation yields the necessary square condition

    D=(s−4)²+8(s−2)n!,
    sqrt(D)=2(s−2)m−(s−4).

Test it for each s=3,5,...,50 and 1≤n<300000 by square-residue sieving at the following 26 primes:

    300007,300017,300023,300043,300073,300089,300109,
    300119,300137,300149,300151,300163,300187,300191,
    300193,300221,300229,300233,300239,300247,300277,
    300299,300301,300317,300319,300323.

The initial bank contains 47·299999=14,099,953 pairs. After 26 filters exactly 64 survive, with largest index n=8. Of these, 47 are the n=1 cases; the 17 others are the following (s,n):

    (5,2),
    (3,3),(6,3),(9,3),(14,3),(23,3),(42,3),
    (9,4),(24,4),(27,4),
    (3,5),(6,5),(8,5),(30,5),(32,5),(41,5),
    (41,8).

Perform exact integer square-root and divisibility checks for (sqrt D+s−4)/(2(s−2)); only the seven stated nontrivial triples survive. Check them by direct substitution. The s=4 family already has a complete elementary argument.

The companion `verify.js` is a deterministic Node script with no libraries or network. All finite modular arithmetic lies below 2^53, the final square roots use BigInt, and primality is checked by trial division. Any mismatching survivor count or solution list fails the run.

## Scope and provenance

The global finite cutoff is a complete deduction from the formally established height theorem, not a heuristic based on the modular sieve. Independent review checked the exact gcd extraction, prime support, p2/p3 valuation thresholds and final log inequality, and separately computed the same 26-prime survivor bank and solution list. The underlying pinned theorem, not the current polygonal argument, has a Lean implementation with independent verification. No global result about factorial values of arbitrary polynomials or higher-dimensional figurate sequences is asserted.

Further directions: exploit the gcd normalization of fixed-discriminant quadratic values, and compare it with the prime-support constraints in aliquot reflection and Ferrers carry diagrams. These are genuine exact realizability gates, rather than analogies from numerical coincidences.
