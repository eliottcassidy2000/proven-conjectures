# Higher marked-set Schur modules are exact Burnside differences with a corrected standard dimension

Source https://github.com/eliottcassidy2000/math/commit/f6ca3aea4aa96870d9f936b4916d80c702e6845e (S217). Let X_n be the tournament permutation representation and U_j the permutation representation on j-subsets of vertex labels (not j-sets of arcs). For 0≤j≤floor(n/2), the usual Young permutation module decomposition is U_j=⊕_{h=0}^j S^(n−h,h), by the two-row Pieri rule. Thus if Q_j is the number of orbits of (tournament,marked j-subset), multiplicity of S^(n−j,j) in X_n is Q_j−Q_(j−1), Q_(-1)=0. The count is exact:
Q_j = Σ_{lambda odd partition n} (2^{e(lambda)}/z_lambda) [z^j] ∏_{ell in lambda}(1+z^ell).
Indeed a stable j-set must be a union of vertex cycles; every tournament automorphism has odd cycles only. The original arc-position decomposition is j=2 and T_n=Q_2.

For a quick internal check Q_1−Q_0 is standard representation multiplicity and its leading ratio to V_n is n−1, NOT n−2 as one line of the source says. The j=2 difference dimension is n(n−3)/2. More generally the leading identity-permutation term gives principal multiplicity 2^{binom(n,2)}/n! · [binom(n,j)−binom(n,j−1)]. The exact first correction term from a single 3-cycle is 2^{binom(n,2)−2n+4}/[3(n−3)!] times [C(n−3,j)+C(n−3,j−3)−C(n−3,j−1)−C(n−3,j−4)], adopting zero for out-of-range binomials. The factor comes from the three-cycle deleting 2n−4 independent edge coordinates. This is a finite cycle-type contribution, not a claimed error estimate uniform in j. The module character vanishes on permutations with any even cycle, so X_n≅X_n⊗sign, proving the equality of multiplicities for all conjugate partitions, not only trivial/sign. The structural higher marked-vertex hierarchy is distinct from the arbitrary marked edge subset polynomial of transfer 1345.

---

# Seven-site converse quotient distance deck and rigorous chromatic bracket

Source https://github.com/eliottcassidy2000/math/commit/389167a59c92b38525a31b09de221ea64b64e0f1 (S20co). Independent exact construction of G7 by vertex augmentation and degree-cell canonicalization (transfer 1346). For each ordinary canonical representative, merge with its converse using the smaller canonical mask. The resulting labeled-in-chart vertex set C has 272 entries and 2123 edges. Run BFS from every quotient vertex. The histogram of unordered pairs by graph distance is {"1":2123,"2":11869,"3":16318,"4":5454,"5":950,"6":129,"7":13}. The diameter is exactly 7, with a maximizing pair of degree-sorted canonical mask labels 0, 22066; 13 pairs reach that diameter. Here 21 bits are indexed by lex vertex pairs (a,b), a<b, bit 1 means a→b; canonicalization sorts vertices by outdegree then minimizes mask over tie-class permutations. The quotient minimum uses canon(converse).

The complete self-converse induced subgraph is connected on 88 vertices with 174 edges, hence cycle-space rank 87 (as a graph, not clique-complex H1). It is not a tree; earlier tree computations retained only a traversal tree. The ordinary and merged graph metrics are kept separate.

For the archive's n−1 chromatic conjecture we obtain a rigorous finite bracket 4≤χ≤7 without claiming exactness. A literal 4-clique has masks 590209, 566401, 140290, 133666. A valid 7-color certificate is supplied below, as the concatenated colors 0..6 in increasing canonical-mask order C. Independently verified every edge has distinct colors. Certificate: 03541312012015313002604321021052104025012421410431322303130004021523400115440033100203435212252411530142603302125035316025152124031503043321450120402450121210243532125151230036531104411240212104101245535213103203210120430312121035300332042244400142112434050425534104136233. Generate C by augmenting n−1 representatives by every outgoing new-vertex mask, exact degree-cell canonicalization at each order, then merge by minimum with converse. A search for a 6-coloring was not completed and does not establish impossibility. The histogram and coloring certificates are exact; no conclusion about general chromatic number.

---

# Principal self-converse spine is not a tree: symmetric padding propagates cycles at every order

Source https://github.com/eliottcassidy2000/math/commit/408d817f0bfee4ba761682e2628c5adaaf58a0e7 (S20cp). In the ordinary simple metagraph use minimum bit mask under all vertex permutations, bit 1 means smaller endpoint beats larger, lex pairs. At n=5 the self-converse mask classes 8,10,12 form a triangle (each adjacency one bit flip up to relabeling). At n=6 an explicit SC square is cycle 0 → 16 → 144 → 9 → 0. Reproduction: generate all 56 six-site classes using the 12 five-site founders and all 32 apex orientations, canonicalize under all 720 permutations, then keep canon(~mask)=mask within 15 bits and add one-flip adjacencies. The listed square is verified by that exact census.

For any self-converse T on n sites let P(T)=TT_1⊕T⊕TT_1, with a new source and sink. It is self-converse and induces an injective map on isomorphism classes: the new universal source and sink are unique and removal recovers T. Every adjacency is preserved by this padding since the same named flip may be performed inside T. Therefore the 5-site triangle persists at every odd n≥5 and the 6-site square at every even n≥6, even after merging by converse because every class here is fixed. The SC induced graph is never a tree once n≥5. The archive's spanning tree is just one principal traversal.

The source's transitive neighbor count does have an all-order proof. Reverse one arc i→j in transitive order, span d=j−i≥2. Its strong core is the interval [i,j], with transitive singleton padding of sizes i−1 and n−j. The core is self-converse by reversing its natural order; full board is self-converse iff the two singleton paddings match, since isomorphisms preserve the ordered SCC decomposition and converse reverses it. Thus j=n+1−i, d≥2, and there are exactly floor((n−1)/2) distinct SC neighbors. Inside the core every Hamilton path either follows the forward total order (one) or uses the single backward arc j→i; the d−1 intermediate vertices independently belong before j or after i, each subset in increasing order, yielding 2^(d−1). So H=1+2^(d−1) and the maximal jump is 2^(n−2). This accounts for the growing number of branches without falsely equating them to a tree.

---

# The F4096 primitive-field register splits 4020 field generators from 1728 multiplicative generators

Scope: user-supplied convo.md lines 16101–16450, Monster/Baby valuation normalization and divisor-12 binary tower. This note develops the actual field geometry of the six divisors, not a claim of a Monster subgroup or orbit action.

The multiplicative group of F4096 has order 4095=3²·5·7·13, and the Frobenius map is multiplication by 2 on cyclic exponents. Decompose its cyclic group into C9×C5×C7×C13. The nonidentity periods in those slots are, respectively, 2 (order3) or 6 (order9), 4, 3, 12. A product state has period the lcm of those named individual periods. Thus exact subfield degree counts over F2 are given by Möbius inversion of 2^d at d|12:
degree 1:2, degree 2:2, degree 3:6, degree 4:12, degree 6:54, degree 12:4020. The total is 4096; zero belongs to degree1.

At degree six the F64* register C9×C7 contains exactly 42 states with a genuine new order-nine component (6 choices in C9, arbitrary 7 in C7), plus 12 states combining an old order-three component with a nontrivial order-seven component (2·6). In this sense the Zsigmondy exceptional index six leaves 54 exact field-degree-six points, despite no new prime, with two fundamentally different mechanisms: gained prime-power precision and lcm merger of old clocks.

At degree twelve, every state with nontrivial C13 component has full period12: 12·315=3780 states. Of the residual states with trivial C13, period12 requires nontrivial C5 and either nontrivial C7 or an order-nine component. Their count is 4(63−3)=240: exclude precisely C3×{1} from C9×C7 (three states). Hence the field-generating register splits exactly 4020=3780+240 into true primitive-prime-13 and purely inherited clock states. Being a generator of the full multiplicative group is stronger: precisely φ(4095)=6·4·6·12=1728 states have all four primary components primitive. The 1728 echo is therefore a genuine cyclic multiplicative address cardinality, not the subfield generator count; remaining 2292 field generators have smaller multiplicative order. This distinction mirrors the 1,3,5,15 Petersen phase geometry where an available scalar phase and graph automorphism differ.

The same six divisors of 12 permit the full 4095 product via cyclotomic factors 1,3,7,5,3,13; the six conductor labels and prime-support counts are not interchangeable observables. No proof of any global arithmetic conjecture follows.

---

# Fixed-tariff Collatz inverse height law: uniform normalized logarithm

Let T_h(x)=(3x+1)/2^h on positive odd x, requiring v_2(3x+1)=h. For positive odd terminal z≥3 coprime to3 and r≥1, constant-tariff inverse chain of depth r has a unique smallest admissible h≥2. In fact c_h=1/(2^h−3), and integrality at depth r is equivalent to (2^h−3)z≡1 mod3^r, since the affine inverse is rational with denominator 3^r. The denominator is coprime to3; the one congruence forces all intermediate inverses integral (reduce numerator modulo lower powers of3). Since each inverse is (2^h w−1)/3, odd w gives odd predecessor; h≥2, w≥3 gives a positive predecessor ≥w. Exact forward halving follows because all next endpoints are odd. This proof does not involve unrestricted Collatz convergence.

The generator 2 modulo 3^r has order P_r=2·3^(r−1) (elementary LTE); z↦3+z^−1 permutes the units. Thus h_r∈{2,...,P_r+1} is a bijective address of the terminal unit class, and any other h≥2 is h_r+jP_r. The smallest tariff also minimizes the initial height because each inverse map is strictly increasing both in h and in its positive argument. Write X_r=c_h+(2^h/3)^r(z−c_h). For z≥3 and h≥2, 0<c_h≤1 gives uniform bounds
(2/3)(2^h/3)^r ≤ X_r/z ≤ (2^h/3)^r.
Consequently
r(h_r−log₂3)+log₂(2/3) ≤ log₂(X_r/z) ≤ r(h_r−log₂3).
In every complete window of 2·3^r consecutive terminal integers above 2, conditioning on odd units, h_r is exactly uniform over its P_r values. The normalized log height log₂(X_r/z)/(rP_r) therefore has Kolmogorov distance O(1/P_r) from uniform[0,1], uniformly over the window; all quantiles are explicit up to an additive constant in the unnormalized log. Mean log₂ ratio is r[(P_r+3)/2−log₂3]+O(1), variance r²(P_r²−1)/12+O(rP_r). The height price is typically doubly exponential in depth, not just in the worst address.

For nested precision, h_{r+1}=h_r+d_r P_r with d_r∈{0,1,2}, because the ranges [2,P_r+1] and [2,3P_r+1] nest. Under Haar-uniform 3-adic unit terminals the initial h_1 is uniform on two values, and all subsequent d_r are independent and uniform on three choices: the congruence map is a compatible bijection at each level. For a fixed genuine positive z≠1 the sequence h_r cannot be eventually constant, since that would imply (2^h−3)z=1 identically, impossible. These facts describe the exact physical height cost of a fixed repeating tariff and the 3-adic refinement clock; rolling tariffs are a different policy and no forward descent theorem follows.

- Higher marked-set Schur modules are exact Burnside differences with a corrected standard dimension: https://github.com/eliottcassidy2000/each-problem/commit/54663df8480fba30b6c459a4a43f350f020485a3
- Seven-site converse quotient distance deck and rigorous chromatic bracket: https://github.com/eliottcassidy2000/each-problem/commit/e03462b6de5eb7c89ca48233c53f48bbde6d1673
- Principal self-converse spine is not a tree: symmetric padding propagates cycles at every order: https://github.com/eliottcassidy2000/each-problem/commit/e4a6860c9e2ef2a1097e07e56789dbcd21ce3433
- F4096 primitive clocks: https://github.com/eliottcassidy2000/each-problem/commit/c7b95ad17a4e44dccaae89d8ddbb541c99411781
- Fixed-tariff quantile: https://github.com/eliottcassidy2000/each-problem/commit/b58b2de34245e35af0e5356b3a750467def3c9fe