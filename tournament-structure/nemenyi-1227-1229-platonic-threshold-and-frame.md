# The metagraph becomes nonplanar exactly at order five

Source: [S20bg](https://github.com/eliottcassidy2000/math/commit/0c3199d54e007a1673e7847a378416eb71f95400). The archived inference V−E+F=2 from V=12,E=30 assumes the very embedding that was to be proved. For the simple arc-flip metagraph G_n on isomorphism classes, the threshold for planarity is exactly n=5.

At n≤4 there are at most four classes, so the simple graph is planar. At n=5 canonical masks, with bit k on the kth lexicographic pair i<j denoting i→j, are 0, 2, 4, 5, 8, 9, 10, 11, 12, 40, 41, 76. A literal K_{3,3} subgraph has shores {0,10,12} and {4,8,9}. Every cross adjacency is in the following replayed adjacency list:
- 0: 2, 4, 5, 8, 9, 11
- 2: 0, 4, 10
- 4: 0, 2, 5, 8, 10, 12, 41
- 5: 0, 4, 9, 40
- 8: 0, 4, 9, 10, 12, 40
- 9: 0, 5, 8, 10, 11, 12, 41
- 10: 2, 4, 8, 9, 11, 12, 41
- 11: 0, 9, 10
- 12: 4, 8, 9, 10, 41, 76
- 40: 5, 8, 41
- 41: 4, 9, 10, 12, 40, 76
- 76: 12, 41
Replay: enumerate masks 0..1023; take the minimum mask after every permutation; connect the canonical masks of b and b XOR 2^k when different. This also gives degree 2 at mask76; a simple planar graph with 12 vertices and 30 edges would be maximal planar, hence minimum degree at least 3. The two tests are independent.

For all n≥5, adjoining n−5 transitive universal sources embeds G_5 as a subgraph of G_n. At each step the newly adjoined source is the unique source and its deletion recovers the old object up to isomorphism; the original flip edges persist. So no later order becomes planar. The archive's icosahedral f-vector echo is real but cannot be spherical topology. There is no need for a genus calculation to certify the transition. This is the simple graph, not the looped weighted Markov quotient.

---

# The Platonic arc dictionary has two different dualities

Source: [S20bh](https://github.com/eliottcassidy2000/math/commit/ee4522f9460790ec6aaff5e390ac8972fb7833bd). Fix n labeled sites, m=binom(n,2). The sign cube in R^m has polar m-dimensional cross-polytope (scaled if the cube is ±1); it has 2m oriented-axis vertices, not m. Unoriented arc axes are antipodal pairs. At n=4 the six unoriented edges of K4 are instead the vertices of the octahedral line graph L(K4)=K_{2,2,2}, with exactly three absent edges (perfect matchings). In root coordinates e_i−e_j in the zero-sum 3-space, the twelve *oriented* edges form the cuboctahedron A3 root system, and the six *unoriented* edges form the octahedral abstract incidence graph. The polar of the six-dimensional sign cube is the six-dimensional cross-polytope, not that octahedron.

Proof: the oriented roots are permutations of (1,−1,0,0). Two share an underlying endpoint iff absolute inner product is 1, and disjoint edges have inner product 0. Dropping orientation creates exactly the three opposite pairs. The graph among the twelve roots at Euclidean distance sqrt(2) is the cuboctahedral graph (each root has four such neighbors); coordinates embed the vertices as edge midpoints of a cube up to an orthogonal transformation. The converse of a tournament negates the entire sign vector, and commutes with relabeling; it is not the parity homomorphism of S_n. Indeed at n≥3 no single site permutation reverses every tournament: its induced edge action would have to fix every unordered pair, hence be identity. At n=5 the simple quotient cannot be spherical by the explicit K3,3 in transfer 1227. Thus object, configuration, polar, quotient and surface dual are distinct operations; only the first three are available canonically at every n. This replaces the unsupported assertion that there are exactly five universal geometric levels with a precise dictionary.

---

# Twenty-four regular tournaments form a six-dimensional tight frame

Source: [S20bi](https://github.com/eliottcassidy2000/math/commit/192db869498b63a879318d6badc877fda89991ba). The 24 regular five-tournaments do not form a metric 24-cell in their intrinsic arc-sign coordinates. In fact for every odd n≥3, the uniform regular tournament signs X ∈ {±1}^m have E[X]=0 and covariance n/(n−2) times the orthogonal projector onto the cycle space ker B (B the signed vertex-edge incidence matrix). For n=5 this space has rank 6 rather than 4.

Proof: diagonal covariances are 1. Disjoint edge covariances vanish by swapping the endpoints of one edge; same-source distinct edge covariance is −1/(n−2), since the sum of all outgoing signs at that source is zero and the incident pair distributions are exchangeable. Other incident orientations follow by signs. Since BBᵀ=nI−J, the projector is I−BᵀB/n. These entries agree, including diagonal. This proves the span and the tight-frame formula without numerical eigenvalues. Antipodal symmetry under converse and constant radius sqrt(m) imply the normalized vectors form a spherical 3-design in dimension r=(n−1)(n−2)/2. For n≥5 they are not a 4-design: along the unit direction P e_k/||P e_k||, all normalized squared projections equal 1/r, hence fourth moment 1/r², whereas the sphere gives 3/[r(r+2)]. They coincide only at r=1.

For n=5 there are 24 sign vectors, all one isomorphism class (canonical mask76); the row Hamming distance histogram is {"0":1,"3":5,"4":5,"5":2,"6":5,"7":5,"10":1}. The 24-cell is four-dimensional; the present 24-point frame is six-dimensional and has six distinct positive distances. Triangle-reversal adjacency (Hamming distance 3) gives an exact Cayley graph of S4: the unique relabeling fixing site 0 maps the founder to each regular board, since its cyclic automorphism group C5 acts regularly. In the above canonical mask convention the five generators are (12),(23),(34),(1234),(1432), as can be checked by relabeling mask76. All five are odd, so this graph is bipartite, unlike the 24-cell graph. BFS has distance shells 1,5,10,7,1; replay using the enumerated masks 76, 105, 202, 217, 284, 298, 313, 326, 341, 355, 410, 467, 556, 613, 668, 682, 697, 710, 725, 739, 806, 821, 918, 947. The order 24 coincidence becomes a genuine free rooted S4 action and a tight frame, not a D4 metric identification. The archived 4! counts transitive tournaments, not every labeled 4-tournament.

---

# The maximal boolean residue cube and squared norm tomography

Source: math/convo.md lines 1751–2100, frozen traversal source 7aa86d85a019c1b5744e217af7c38e608234b470. The primitive rotation order, double tetrahedron, and mod-24 cube discussed there have the following exact arithmetic extension.

**Maximality.** Every unit modulo M has square 1 iff M divides 24. By CRT it suffices to examine prime powers. For an odd prime p dividing M, all nonzero residues mod p solve x²−1=0, so p−1≤2 and p=3. Mod 9, 2²≠1. At the 2-primary factor, 3²−1=8 implies exponent at most 3; all odd squares are 1 mod 8. Conversely all units mod any divisor of 24 square to 1. Thus 24 is not just an arbitrary modulus with eight labels: it is the maximal cyclic modulus with an elementary abelian unit group. Its three independent sign coordinates on units are χ_{−4}, χ_8, χ_{−3}. The first two separate the four residues mod 8; the third separates the residues mod 3 by CRT. The cube vertices can be separated into two tetrahedra by the product character; changing one sign switches sheets.

**An exact norm register.** Let G=(Z/24)× and χ range over its eight real characters, extended completely multiplicatively by zero off the units. Define f_χ=1*χ. For squarefree n coprime to 24 and with h prime factors, f_χ(n) is 2^h if every prime signature is in ker χ, and zero otherwise. Thus the unsquared seven nontrivial registers determine only the linear span of the prime signatures in F₂³ (and h if the trivial register is retained). In particular two numbers with the same h and same span can have different signature multiplicities.

Squared input gives a complete histogram: f_χ(n²)=3^{h_χ}, where h_χ counts prime factors on which χ is +1, since 1+χ(p)+χ(p)² is 3 or 1. Recover h from the trivial χ and put S_χ=2h_χ−h. If c_g counts prime factors of n in residue g, then S_χ=Σ_g χ(g)c_g, so
c_g = (1/8) Σ_χ χ(g)(2 log₃ f_χ(n²)−h).
This is an integer Walsh transform with no approximation. Fourth powers give exactly the same reconstruction with base 5. Among single common positive exponents, 2 is minimal: exponent 1 loses multiplicity once a negative prime appears, while every even exponent 2k works with base 2k+1. For general n=∏p^e, f_χ(n²)=∏_{χ(p)=1}(2e+1); the identical real logarithmic transform recovers the weighted mass Σ_{p≡g}log(2e+1), not individual primes or valuations. Thus unbounded arithmetic height and the finite binary cube separate cleanly.

The χ_{−4} and χ_{−3} components are exactly normalized Gaussian and Eisenstein norm representation registers (r₂/4 and r_E/6). The trivial component is the divisor count on numbers coprime to 24. This gives a concrete way to put Euclidean square/circle, hexagonal lattice and divisor data in one finite chart. It is an exact finite factor-histogram inversion, not a discrepancy bound for Hardy's circle conjecture: the sum over norms, with their sizes and cancellations, is a distinct register. The previous angular-tail equivalence still identifies the exponent that must be proved. The cyclic roots of unity of order n and subgroup inclusion d|n are another exact, but independent, arithmetic geometry.


- [The metagraph becomes nonplanar exactly at order five](https://github.com/eliottcassidy2000/each-problem/commit/cbd44e2a44bebbd56c785688e00f4b2e23326429)
- [The Platonic arc dictionary has two different dualities](https://github.com/eliottcassidy2000/each-problem/commit/f514c42dad1ecc932c03c4b07e70dc6262862893)
- [Twenty-four regular tournaments form a six-dimensional tight frame](https://github.com/eliottcassidy2000/each-problem/commit/1fdfec81851a1497d4fec39796eda3083b9819e5)
- [Corpus proof](https://github.com/eliottcassidy2000/each-problem/commit/ff852c3fc20f842fd37b3527797e6285340028e2)