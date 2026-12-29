# Checked scoped results
No major open conjecture is claimed. The weighted reconstruction and fifth-order contact are proved; the Walsh formulas and finite quotient census are explicit.

# Walsh degree regression and the misleading lazy scale

Historical source: https://github.com/eliottcassidy2000/math/commit/b9c1443d4c7c553829b1bae49fb08264faab1dcd (S20y).

Let H count directed Hamilton paths, h=H/(n!/2^{n-1}), M=binom(n,2). Under independent fair arc signs, the coefficient of a k-edge monomial vanishes unless its edges are disjoint paths of positive even lengths. Indeed an oriented occurrence in a permutation can be contracted into blocks; the two directions of any odd block cancel. For r even-length blocks the nonzero coefficient has modulus 2^r(n-k)!/n!. The number of supports is (n)!/[2^r r!(n-k-r)!] times binom(k/2-1,r-1), by ordering lengths, naming and then forgetting path directions and block order. Thus the exact energy is
W_k = sum_{r=1}^{min(k/2,n-k)} binom(k/2-1,r-1) 2^r (n-k)!^2/[n! (n-k-r)! r!].
For odd k it is zero.

Let mu and nu be the first and second moments of k under weights W_k/sum W_k. The single arc flip operator eigenvalue at k is 1-2k/M. Hence regression of neighbor average h onto h has slope 1-2mu/M and R^2=(1-2mu/M)^2/(1-4mu/M+4nu/M^2). But regression of the actual Laplacian displacement onto h has R^2=mu^2/nu. The latter is invariant under changing the time unit, the former is not. At n=5 the weights are 3/10,1/60, giving mu=40/19 and displacement R²=400/418. At n=6 weights 4/15,1/45, giving mu=28/13 and displacement R²=49/52; neighbor R²=0.99016040588 while displacement R²=0.9423076923. At n=8 the latter drops to 0.9334838548 even as neighbor R² rises to 0.9976002813. These are exact finite formulas, not a global landscape convergence proof. Also for the one-parameter Gibbs family P_beta proportional exp(beta H), Fisher information is Var_beta H and d E_beta H/d beta=Var_beta H>0 at beta=0 for n≥3. Thus the natural gradient of expected H is 1, not zero; permutation symmetry only constrains individual arc-coordinate gradients at the uniform point.

---

# The Reeb and isomorphism partitions are incomparable

Historical source: https://github.com/eliottcassidy2000/math/commit/4497dc730d9c99fcf3108b9358274c1378a7b812 (S20z).

On the labelled n=5 flip cube, H-level components and permutation orbits are neither refinements nor coarsenings. Exact independent census: H=1: 1 component of size 120; H=3: 80 components of sizes 1 or 2; H=5: 10 components of size 24; H=9: 1 component of size 240; H=11: 30 components of size 4; H=13: 120 singleton components; H=15: 64 singleton components. Total 306. The H=9 component contains two distinct orbits, canonical masks 8 and 10 (lexicographic edge bits, bit 1 means i→j for i<j, minimize over all 120 vertex orders). H=13 is one orbit spread over 120 components. The H=3 assertion of one component is false. Replay: generate all 1024 masks and all 120 permutations, count each directed adjacent sequence; BFS along H-preserving bit flips, and canonicalize with all permutations.

There is nevertheless an exact weighted Markov quotient on the 12 orbits. If d_AB is number of one-bit neighbors in B of a representative of A, relabeling makes it independent of representative. For orbit sizes s_A=n!/|Aut(A)|, count labelled crossing edges both ways: s_A d_AB=s_B d_BA. Thus the transition matrix d_AB/M is self-adjoint in orbit-mass inner product, and every invariant Walsh eigenspace descends unchanged. In contrast the H-level connected-component quotient need not be equitable, so counting its nodes cannot justify a spectral or Morse conclusion. For n=5 the H=9 pair is one Reeb node but distinct metagraph points; the H=13 orbit reverses the relation. The meet partition consists of orbit intersections with level components; it retains both marks without claiming either quotient alone is sufficient.

---

# Score projection versus Walsh energy and the modular analogy

Historical source: https://github.com/eliottcassidy2000/math/commit/e5eab78333d1b6768ed673af1a5c1c47b5a67dc1 (Opus S1).

The archived score/cusp projection is a literal conditional expectation, not a weight-two modular form. At n=5, exhaustive enumeration of all 1024 arc masks gives variance 285/16 and residual score-projection variance 15/28. Thus score explains 129/133, whereas degree-two Walsh explains 18/19. Their difference is 3/133 (since 18/19=126/133). This is the fraction of total variance contributed by score-visible degree-four energy. Proof: degree two is proportional to the sum of squared centered scores by contracting wedges; hence lies in score subspace, while degree four is orthogonal to it. Projection splits degree four with no cross term. The only score group with nonconstant H is (1,2,2,2,3), of mass 280/1024, with values 11,13,15. Enumerate permutations to count H; the other eight score vectors are 11134,11224,11233,22222,01234,02224,02233,01333 and each is constant. In particular mod 7 does not follow from scores despite the archived genus-zero analogy: 11,13,15 are three distinct residues in the same score class. Nor can noninvertible vertex addition and complement generate an action of PSL(2,Z) on the size-graded space: the putative order-three generator ST raises size by one, so (ST)^3 raises it by three. Any repaired group action needs an invertible enlargement with an explicit forgetful mark. At fixed n=5, score and H mod 3 recover H (the ambiguous group has three distinct residues), but not the two H=9 isomorphism classes. These are precise finite observer comparisons, not new modularity or Chan–Pak proofs.

---

# Weighted reciprocity tomography and the fifth-order tree contact

## Weighted cotree theorem

The binary edge vector of the complete graph is read via all cut parities. The kernel is its cycle space (dimension binom(n-1,2)). Add a set R of literal edge-coordinate readings. The combined reading is injective iff the omitted edges form a forest: a supported kernel vector is an even-degree subgraph of the omitted graph, and a nonempty forest has a leaf; conversely any cycle is a nonzero kernel vector. For nonnegative costs c_e, an optimal R is the complement of a maximum-weight spanning tree, because an omitted forest extends to a spanning tree with no decrease in omitted weight. Its optimal cost is sum c_e minus that tree weight. If costs are arbitrary signed, the corresponding optimum is a maximum-weight forest instead, and need not have n−1 edges. The minimum-cardinality certificates are exactly complements of spanning trees, so their weighted generating function is the multivariate Kirchhoff polynomial in reciprocal weights times the product of all edge weights (interpreted polynomially). This is a true reconstruction statement, not an injective diagonal chart for all tournament sizes.

For a systematic chart of only d binary switches, at most 2^d structures can be represented. Already unlabelled tournaments require at least 2^binom(n,2)/n! classes; merging converse at most halves this. Therefore d >= binom(n,2)−log2(n!)−1, asymptotically quadratic. In particular a literal one-tile-per-new-vertex diagonal cannot continue the size-four two-switch reduction. This obstruction does not rule out a variable-length or non-binary encoded diagonal with quadratic total information.

## Five-order square-sum tree expansion

For a tree T with vertex labels modulo an odd prime p, choose uniform root x and independent uniform edge roots k; child=k²−parent. Require no edge has both labels zero. Compare its probability L_T to L_ind for independent uniform labels and the same condition. Set t=1/p. Write A_d(T) for unordered disjoint edge pairs whose nearest endpoints have graph distance d; B_d(T) for three-edge subsets having two connected components separated by distance d. Then
L_T−L_ind = A_2 t^4 + (A_4−A_2−B_2)t^5 + O_T(t^6).
In particular the coefficient beyond the four-edge path detector includes a genuine branch-sensitive marked interaction, not just a longer path count.

Proof. Include-exclude over the chosen bad edges F. A component of s selected edges forces all s+1 vertices zero. If F has c components then probability is O_T(t^{s+c}), where s=|F|: root the ambient tree at a forced vertex, expose labels toward leaves, each first forced vertex costs at most 2t conditional on its parent and each forced edge costs t. Connected F has probability exactly t^{s+1} in either model. For exactly two components, all unconstrained branches integrate to one and the unique connecting path of length d gives probability t^{s+1} Q^d(0,0), where Q(x,y)=p^{-1}# {k:k²=x+y}. In the independent model it is t^{s+2}. Since Q is symmetric stochastic and Q²=t I+(1−t)Pi with Pi the uniform projection, Q^(2j)(0,0)=t+(1−t)t^j; Q^(2j+1)(0,0)=t. Thus the difference for two components at even distance 2j is t^{s+1+j}(1−t), and zero at odd distance. Only s=2, j=1 or 2, and s=3, j=1 contribute through degree five, with inclusion-exclusion signs + and − respectively. Every set with c≥3 has s+c≥6; all other two-component sets also start at degree six or later. This proves the formula. A_2 counts unoriented four-edge paths; A_4 counts unoriented six-edge paths. B_2 counts a selected two-edge path and separate edge connected by two unselected edges; the connector can meet the middle of that path, so it can count branching configurations. For a simple path with r edges, A_d=max(r-d-1,0), B_2=2 max(r-4,0); e.g. P5 difference t^4−t^5, P6 difference 2t^4−4t^5+O(t^6). No all-prime dominance or global Hardy/Pollock result follows.

Source scope: reciprocity tomography and finite diagonal-growth problem, user-supplied arithmetic notes lines 8401–8750; historical source https://github.com/eliottcassidy2000/math/commit/4497dc730d9c99fcf3108b9358274c1378a7b812 for marked quotient comparison. The tree calculation above is independently derived from elementary finite-field counts.

- [Walsh degree regression and the misleading lazy scale](https://github.com/eliottcassidy2000/each-problem/commit/b46dcf331afa776aa32575b6fa7f7230e964e84e)
- [The Reeb and isomorphism partitions are incomparable](https://github.com/eliottcassidy2000/each-problem/commit/0c9b0dc57e54a65c2ff01ecc8725fc7ff2de79e6)
- [Score projection versus Walsh energy and the modular analogy](https://github.com/eliottcassidy2000/each-problem/commit/e09ff6a19aff297c88a92511225da30d603d916b)
- [Weighted cotree and fifth-order contact](https://github.com/eliottcassidy2000/each-problem/commit/5e3aee3dd98bd08e17d08be7792c6942ee6ce1c3)