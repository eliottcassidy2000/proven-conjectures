# Sharp fugacity-layer degrees of the spine-fixed odd-cycle packing polynomial

Extends the [Hamilton top-degree theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/bf3fa544e3dc0b7d1899cd2cbe7c3e1963e2013d) and resolves the layerwise cancellation question from [April 4 S2](https://github.com/eliottcassidy2000/math/commit/b67ea655ef115a66a443d8a1dfab3c786ac70797). [Full proof, independent audit and exact small-order replay](https://github.com/eliottcassidy2000/each-problem/commit/e1c35889ea77ee73f604c7bd3a1e4e1f283761f4).

In a transitive increasing tournament with adjacent spine arcs fixed and free reversal variables, let (P_r) be the Boolean polynomial counting unordered packs of (r) disjoint directed simple odd cycles of length at least three. For (nge4) and (1le rlelfloor n/3floor),

    deg P_r = 2 floor((n−r)/2).

Put s equal to the largest integer at most n congruent to r mod 2. The nonzero supports at degree s−r are precisely r disjoint free paths of odd vertex order at least three, covering s sites. Each coefficient is ±1.

**Proof.** In the coefficient of a marked support E, every mark must occur as a cycle adjacency, all unmarked adjacencies increase, and each marked increasing adjacency contributes a minus sign. Reverse the canonically first entirely marked odd cycle; this changes the sign and preserves the support, pairing all such terms. Thus each surviving cycle uses at least one unmarked connector. The total sites s' satisfy s'≡r mod2 and s'≤s, so |E|≤s'−r≤s−r. Equality forces the claimed marked paths, and for each there is a unique orientation with an increasing closing edge. Hence the coefficient is ±1.

For r≥2, the first 3r labels split into interleaved triples j,j+r,j+2r. Append the even surplus s−3r labels to one group. Every triple supports a free path; any group of odd size at least five has a free spanning path by taking even ranks then odd ranks. For r=1 the same holds if s≥5; at n=4 use path 2–0–3. Thus the top degree is attained. At n=3, P_1 is the sole free bit; P_0=1; for r>floor(n/3), P_r=0.

Under the Hamilton odd-cycle packing identity, odd n has only the r=1 top contribution; even n has r=1 and r=2 with disjoint top support families. The even-order degree cap is an intra-layer odd-cycle-reversal cancellation, not cancellation between packing orders.

The theorem concerns this literal spine-fixed polynomial, not arbitrary base-board polynomials or unrestricted Chan–Pak.
