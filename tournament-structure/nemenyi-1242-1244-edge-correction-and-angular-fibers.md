# Endpoint-exchangeable metagraph loops have an exact Burnside formula

Source [S20bv](https://github.com/eliottcassidy2000/math/commit/5739227635e184a649b6168e5eb08ce55bb7ebd0). Let O_n be actual cube-edge orbit count and L_n the number of such edge orbits admitting an endpoint-exchanging stabilizer (a special subset of loops). The latter is exactly
L_n=(2/n!) Σ_{π exactly one 2-cycle, all remaining cycles odd} 2^(c(π)−1).
Proof: the endpoint-exchanging stabilizer of an undirected cube edge is nonempty precisely for exchangeable loops; then it is a coset of the endpoint-fixing stabilizer and has half its size. Summing counts of endpoint swaps over all permutations and all edges therefore gives n!/2 per loop orbit. By the signed edge-closure argument of transfer 1241, an endpoint-exchanging permutation has exactly one 2-cycle and all other cycles odd, and fixes 2^(c−1) such actual edges. This gives the factor two that would be lost by counting swaps as ordinary stabilizers.

Writing M=binom(n,2) and E0=M 2^(M−1)/n!, the single-transposition term gives L_n/E0=2^(−n+3)+O(poly(n)·2^(−(5/2)n)). Indeed each transposition loses n−2 pair orbits; every other compatible permutation moves ≥5 sites, with deficit ≥t(2n−t−2)/4, and summing n^t as in transfer1241 gives a tail O(n^5 2^(−(5/2)n)) relative to E0 (the fixed additive exponent is absorbed). This is exact for exchangeable loops, not every loop whose endpoints are isomorphic. A map taking T to T^e need not fix the physical edge coordinate. For example at n=4 masks 4 and 6 (lexicographic pair bits) are isomorphic and joined by a flip, but no permutation exchanges both endpoints. Exhaust the 24 permutations for this certificate. Every nonexchangeable loop requires a non-twin near-automorphism, so the labeled fraction of their incident vertices is O(M n^5 2^(−(5/2)n)) by transfer 1243. Burnside restricted to that invariant set gives a class bound after adding the usual nonidentity fixed-mask sum. In particular their orbit count relative to E0 is O(n^7 2^(−(5/2)n)+n^3 2^(−2n)); the leading all-loop term still equals the exchangeable loop term.

---

# Score-neutral and isomorphism-neutral arc flips are exponentially separated

Source [S20bw](https://github.com/eliottcassidy2000/math/commit/4240a736efb9c9d0db9b12cfd1ef3cfc4a617db3). The archive uses (1/2)_{n−2}/(n−2)! as a self-loop fraction, but that belongs to sorted-score neutrality, not isomorphic flips.
For uniform labeled tournament and fixed e={a,b}, condition on a→b. Sorted scores unchanged iff the two other win counts agree; by Vandermonde this has probability binom(2n−4,n−2)/4^(n−2) ~1/sqrt(πn). An isomorphic flip necessarily preserves sorted scores. The twin transposition (a b) realizes the isomorphism exactly iff all outside contacts of a,b agree, with probability 2^(−n+2). Any different witness must have exactly one even site cycle, and e must lie in its antipodal pair orbit (by the reversing pair-orbit closure). Its moved support is 2 (the unique twin swap), 4 (one 4-cycle), or at least5. A 4-cycle loses exactly 3n−8 pair orbits, so its contribution is O(n^4 2^(−3n)), smaller than the remaining tail. For a fixed witness π the equation πx=x XOR e has at most 2^c solutions; the moved-support deficit bound t(2n−t−2)/4 for t≥5 and union bound over n^t give O(n^5 2^(−(5/2)n)) extra probability. Consequently
Pr(isomorphic flip | sorted-score-neutral flip) ~ sqrt(πn) 2^(−n+2).
The physical isomorphism-neutral event is an exponentially thin subset of the much larger central-binomial score-neutral event. It is not captured by the Gamma continuation. This gives a quantitative repair, and agrees with the independent sharp labeled-loop result from Gauss.

---

# The first simple-metagraph edge correction comes from twins, not score neutrality

Source [S20bx](https://github.com/eliottcassidy2000/math/commit/edc2bf3b89ea8217546158e7c4d7b1e57747f4e1). With E0=M2^(M−1)/n!, the simple flip metagraph satisfies the sharper expansion
|E(G_n)|/E0 = 1 − 2^(−n+2) + O(n^8 2^(−2n)).
The proof combines the exact signed edge orbit count, endpoint-swap formula, and an estimate on nonloop parallel edges.
The identity contributes E0, single transpositions contribute E0·2^(−n+2), all odd nonidentity permutations contribute O(E0 n^3 2^(−2n)) by the ordinary Burnside deficit (3-cycle minimum, other supports≥5). One 2-cycle plus further odd cycles has moved support≥5 and negligible tail by the bound of transfer1241. Hence O_n/E0=1+2^(−n+2)+O(n^5 2^(−2n)). Subtract the exchangeable-loop term L_n/E0=2^(−n+3)+O(n^5 2^(−(5/2)n)). Nonexchangeable loops require non-twin witnesses; by transfer 1242 their additional relative size is O(n^7 2^(−(5/2)n)+n^3 2^(−2n)), within the displayed final error.

If two different flips e,f at a representative T go to isomorphic nonloop targets in distinct edge orbits, choose π taking T^e to T^f. Then πT differs from T in exactly two edges; zero displacement would mean π∈Aut(T) taking e to f, the same edge orbit. The sign product of all arc coordinates changes under label permutation by sign(π), so displacement two requires EVEN π. In particular a transposition cannot generate such a duplicate. The smallest even nonidentity supports are 3 (one 3-cycle, deficit 2n−4) and 4 (double transposition, deficit 2n−6). For each π and a chosen two-edge displacement, at most 2^c masks solve the signed orbit recursion. Sum n^t·binom(M,2)·2^(c−M) using the previous support deficit for t≥5. This bounds the labeled fraction of such exceptional sources by O(n^8 2^(−2n)).
To convert to class counts, apply Burnside to the invariant exceptional set: number of exceptional classes is at most [#exceptional labels+Σ_{π≠id}Fix(π)]/n!, and the second term is O(2^M n^3 2^(−2n))/n!. At most M distinct incident edge orbits can collapse at each such class, so the total parallel-edge deficit relative to E0 is O(n^8 2^(−2n)). This proves the expansion. The archived polynomial-sized correction is not the actual leading correction. Since A000568(n)~2^M/n! with relative error O(n^3 2^(−2n)), using the class count in the leading normalizer instead does not change the twin term.

---

# The compressed Egyptian circle has a sharp scalar non-identifiability law

Source: math/convo.md lines 3501–3850. The corpus's support-Dirichlet profile and angular occupancy W(A)=Σ_{n∈A} 1/[n(n+1)] preserve different information. Here is an exact classification of the *size of its fibers*, rather than just an example of lost information.

**Theorem.** W maps all subsets of the positive integers onto [0,1]. The endpoints 0,1 have exactly one representation each; 1/2 has exactly two representations ({1} and all n≥2). Every other x∈(0,1) has continuum many distinct support representations.

Proof. The tail beginning at n has total 1/n and its first weight w_n=1/[n(n+1)]. The remaining total is R=1/(n+1). A residual x∈[0,1/n] can always be carried forward: if x≤R omit n, if x≥w_n include n and subtract w_n; these intervals cover since w_n≤R. The residual tends to zero, so every x is represented. At n=1 the two intervals meet precisely at 1/2 because w_1=R=1/2. Positivity forces the claimed endpoint and midpoint fibers.

For n≥2 any residual strictly inside (0,1/n) admits, after finitely many choices, a strict branching point w_j<x_j<1/(j+1). To see this, skipping below w_j leaves the positive residual constant until w_j decreases below it; at the first crossing the remaining-total bound still holds. If that crossing hits the overlap boundary exactly, skip once more: w_j<1/(j+2) for j≥2, so the next index is strictly inside. The symmetric argument applies when above the remaining-total bound: include until the complementary residual reaches the lower overlap, using the same inequality. More explicitly, an inclusion-only run keeps complementary residual 1/j−x_j positive and constant, while an omission-only run keeps x_j constant. A forced switch cannot jump over the overlap: w_j<1/(j+2) for j≥2. At a boundary choose the branch leaving an interior residual, and the next index gives strict overlap. Thus each interior residual can be extended to a point with two continuations, both interior. Inductively branch again on both sides. This embeds the infinite binary path set in each fiber; the two supports at the first differing branch disagree at that named index. The upper bound is the number of all subsets, continuum.

The result holds for arbitrary supports, and does not assert that such alternative supports can be primes or a specific realizable Hamilton-count family. It proves that the scalar angular projection loses an entire continuum of possible marked histories at every nonexceptional value, even when known with infinite numerical precision. This is a strict distinction from the full support-Dirichlet atlas, whose positive moment sequence can recover the smallest differing index by domination as s→∞. Recovering a Hardy-scale cancellation bound therefore needs the signed marked tail or another explicit physical restriction; a fixed Cassidy epsilon or total occupancy alone cannot determine it.

The two exceptional first-stage fibers arise because the first Egyptian weight equals all later weights combined, just as in the binary carry identity, but every later Egyptian weight is strictly smaller than its remaining tail. This is a natural discrete/continuous cutoff point at the first partition, not an assumption about the distribution of primes.


- [Metagraph loops have an exact endpoint-exchange Burnside formula](https://github.com/eliottcassidy2000/each-problem/commit/8adde3596e5d1022030d3a21387ff6cbc891ad72)
- [Score-neutral and isomorphism-neutral arc flips are exponentially separated](https://github.com/eliottcassidy2000/each-problem/commit/3caab92aede90ab75bb8f53baffed33157c35062)
- [The first simple-metagraph edge correction comes from twins, not score neutrality](https://github.com/eliottcassidy2000/each-problem/commit/516c3fb32c8470710f945019eaadcc7c9de062d8)
- [Corpus proof](https://github.com/eliottcassidy2000/each-problem/commit/36ba7df341535f08cfc089ab5e3c26ca763bd95e)

Erratum references: [exchangeability](https://github.com/eliottcassidy2000/each-problem/commit/4fba31ec205f9e779676106777f79f3d1ef32285) and [simple-edge correction](https://github.com/eliottcassidy2000/each-problem/commit/2f97f0f61a6461013d56b90ab662c3585abf7075).
