# Almost every fixed-radius metagraph ball is a literal Hamming ball

Source: [S187](https://github.com/eliottcassidy2000/math/commit/9d3b95a4f04ff384e030926877fa1314b01b5a53).

Fix radius r≥1 and n→∞. The map from the labeled Hamming ball B(T,r) to unmarked classes surjects onto the quotient ball: lift a shortest sequence of arc flips by relabeling its intermediate boards. If no nonidentity permutation π has d(T,πT)≤2r, then the map is injective. Conversely for a transposition in that range the two Hamming balls intersect, yielding X and its distinct transposed partner inside B(T,r); a transposition fixes no tournament. For a swap of u,v, d(T,πT)=1+2J, where J is the number of differing contacts to other vertices; J~Bin(n−2,1/2). Its near-twin probability is 2^{−(n−2)}Σ_{j=0}^{r−1}binom(n−2,j).

Any two distinct swaps in this range have composition moving 3 or 4 vertices and within 4r mismatches of T by the triangle inequality. General support≥3 near-permutation probability is O_r(n^{8r+4}2^{−2n}) by the signed orbit-loss argument of the previous transfer, now allowing at most 4r discrepancy bits. More precisely it bounds the sum over all such permutations, and inclusion-exclusion over pairs of swaps only costs another polynomial n^4. Burnside transfers this estimate to uniform classes since nonidentity automorphisms already belong to the support≥3 exceptional set. Thus probability the r-ball fails to inject is exactly
 m·2^{−(n−2)}Σ_{j=0}^{r−1}binom(n−2,j)+O_r(n^{8r+8}2^{−2n}).
Outside this event its number of vertices is Σ_{j=0}^r binom(m,j). For induced adjacency, exclude permutations within 2r+1 mismatches; the same reasoning gives leading near-twin sum through j=r. This refines the old edge approximation from a scalar to a marked local geometry. The metagraph is locally hypercube-like, not globally complete.

---

# Metagraph diameter and radius are both asymptotic to half the cube dimension

Source: [S188](https://github.com/eliottcassidy2000/math/commit/aa2f9c875b609183ef46be068688acd2c18b5d6a).

Graph distance between classes is min_π d_H(T,πU), by lifting paths and projecting Hamming geodesics. Averaging mismatch over uniform π gives exactly m/2 for any pair T,U: the orientation seen at any specified unordered pair is equally likely each way. Therefore all distances ≤floor(m/2). Conversely for any fixed labeled T and uniform random U, d_H(T,πU) has Bin(m,1/2) distribution for each π. Hoeffding and union bound give P(d_G([T],[U])≤m/2−t)≤n! exp(−2t²/m). Take t=sqrt(m(log n!+1)/2). The probability is <1 uniformly in T, hence EVERY class has eccentricity at least m/2−t (integer rounding only improves the bound). Consequently both radius and diameter are m/2−O(sqrt(m n log n)) up to the upper bound m/2, with ratio tending to one. For a random pair, the same tail holds, and under uniform classes the change of measure is exponentially small by ordinary Burnside fixed-board bounds. Since V grows superexponentially, graph density ~m/V→0 even though avg_deg/m→1. This corrects the archive's identification of maximally used local degree with global completeness. Distinct class distances and the cube radius are concrete, not a Cayley-Dickson algebra claim.

---

# Converse merge has a superexponentially small exceptional seam

Source: [S189](https://github.com/eliottcassidy2000/math/commit/b67453a68541666c28f95f8f9d297c67a23d3738).

An anti-automorphism π can only have vertex cycles of length 2 mod4, and at most one singleton. Indeed π² automorphism excludes lengths divisible by four, an odd cycle of length≥3 would force an edge orbit to alternate over an odd period, and two fixed sites cannot reverse their edge. Conversely those cycle types work: between cycles the orbit length is even; inside a nonsingleton cycle the antipodal pair has odd half-period and reversed endpoint orientation, exactly the required sign. For such λ, o(λ)=Σ floor(λ_i/2)+Σ_{i<j}gcd(λ_i,λ_j). Anti-fixed tournaments =2^{o(λ)}, and anti-fixed (T,e) pairs =m_2·2^{o(λ)} since a fixed unordered pair must be a transposition. Twisted Burnside gives SC=Σ 2^o/z_λ and marked anti quotient trace D_anti=Σ m_2 2^o/z_λ. Combined ordinary+anti group actions give merged dart count (D+D_anti)/2.

For the simple graph, converse always takes an edge to an edge, not approximately half the time. It is exactly an involution, with exceptional folding when a class is within distance two of its converse. Bound this exceptional set: for any π, a board within two mismatches of πT^op can have at most two π-fixed vertices (each pair of fixed vertices contributes a mandatory mismatch). Thus at most n/2+1 unordered pairs are fixed, the rest belong to orbits of length≥2, and o≤m/2+n/4+1. For each discrepancy pattern at most 2^o orientation assignments. Union over n! permutations and O(m²) patterns gives labeled probability 2^{−m/2+O(n log n)}, even after weighting by at most n! to pass to classes. If a class is not exceptional, it is not SC, has no converse edge, and no two of its neighbors are converse to each other (otherwise distance to its converse ≤2). Hence its quotient degree is unchanged. Therefore E_merged=E_orig/2+O(V m 2^{−m/2+O(n log n)}). This is a sharp scale distinction: ordinary near-twin degeneracies are exponential in n, whereas additional converse folding is superexponentially rare. No exact finite simple edge count is claimed.

---

# From the cubic six ports to a 56-symbol Latin packet and a quadratic Moore seam

User-supplied convo.md lines 12601–12950: virtual punctured affine planes, K4→K3,3→Petersen surgery, prime-state guarded toggles, the 16→11→10 Boolean carrier. The following gives a literal higher-degree replacement for the antipodal Petersen boundary.

## Exact matching cover formulation
For a degree-k diameter-two Moore graph with girth five, root at o. The k first neighbors each have a disjoint group X_i of k−1 second neighbors. No edges lie within X_i (triangle with their parent). Each second neighbor has k−1 remaining edges, and cannot have two neighbors in the same other X_j (square through that parent). Therefore exactly one per other group, giving a bijection P_ij:X_i→X_j with P_ji=P_ij^{-1}. Conversely any system of such matching permutations gives the rooted k-regular graph after adjoining the k parents and root. It has girth five iff monodromies around triangles and simple four-cycles in the base K_k have no fixed points: any short boundary cycle projects to such a base cycle (backtracking cannot return to distinct vertices because a matching is a bijection); cycles using a parent are excluded by the matching condition. The Moore vertex count k²+1 then forces diameter two. 

Equivalently for each i≠j the k−1 maps
  {P_ij} union {P_lj∘P_il : l≠i,j}
are pointwise distinct at every x∈X_i, hence sharply transitive onto X_j. Direct-vs-two-step equality is a triangle fixed point; equality of two two-step maps is a square fixed point. This is exactly a Latin packet on k−1 letters, not merely a count of available ports. For k=3 this reduces to the unique nonidentity matching after gauging two edges to identity; the boundary is the antipodal six-cycle and the full graph Petersen. At k=7 the packet has six letters, at hypothetical k=57 it has 56. Gauging P_0i=I makes each remaining P_ij a derangement, and for each j the maps {I,P_lj:l≠0,j} are sharply transitive. This is a constructive equivalent formulation of Moore existence; it does not solve the 56-letter constraints.

## Refined symplectic and quadratic form on the boundary
Let B be the adjacency matrix of the boundary alone, with size k(k−1). Its diagonal blocks vanish, off-diagonal blocks are permutation matrices. The exact packet law is
  B²+B=(k−1)I+(J_k−I_k)⊗J_(k−1).
(The diagonal of B² is k−1, within each group offdiagonal is zero, and each cross-group block is J−P.) On the integral sublattice of zero sums in each fiber, B satisfies B²+B=(k−1)I. This lattice is a free invariant direct summand as a Z-module; over Q the complementary constant fiber subspace is the adjacency of K_k. Its trace is zero, as is the total trace and hence the zero-sum restriction. For k=3,7,57 the zero-sum dimensions k(k−2) are 3,35,3135; eigenvalue multiplicity pairs for r,s of the quadratic are (2,1), (21,14), (1672,1463), found by trace and dimension.

Now work in F2 for odd k. Let U be the even-parity subspace separately in each X_i. Reduction of the integral zero-sum lattice equals U, since it is spanned by vector differences. Its dot-form radical R is generated by the k fiber-constant vectors. B is self-adjoint and idempotent on U, and B restricted to R is J_k+I_k, rank k−1. The induced ̅B on U/R is a self-adjoint idempotent on a nondegenerate symplectic space of dimension k(k−3). The image and kernel are orthogonal nondegenerate summands, with ranks as follows (reduce the integral characteristic polynomial to determine the rank, then subtract k−1 on R).

| k | dim U/R | image rank | kernel rank |
|---|---|---|---|
| 3 | 0 | 0 | 0 |
| 7 | 28 | 8 | 20 |
| 57 (conditional) | 3078 | 1616 | 1462 |

This is not just the full-graph 1728-dimensional quotient from the preceding transfer: it is a new rooted boundary register.

There is a qualitative distinction at 57. The half-weight quadratic form q(x)=wt(x)/2 mod2 on U has polar form the dot product. At k=3,7 the fiber-constant vector has q=(k−1)/2 odd, so q does NOT descend to U/R. At k=57 every fiber constant has q=28=0 mod2, and q descends canonically. For a single length-56 block its Arf invariant is zero: sum over even vectors of (-1)^{wt/2}=Re(1+i)^56=2^28; quotient by the radical divides by two, leaving +2^27, the plus-type sign. The full quotient therefore also has Arf zero. Since ̅B is an orthogonal idempotent, its two restrictions have the same Arf invariant (sum zero). They need not each be zero merely from this argument. This offers an exact quadratic refinement absent from the lower odd-degree Moore examples.

Finally, for k=57, q(Bx) is just the parity of the number of boundary edges induced by the marked x. Expand q(Bx) using the columns of B: each column has 56 ones so its q vanishes; cross terms use (B²)_uv. The packet law replaces this by B_uv plus complete cross-fiber contact; the latter contributes zero since x has even weight per group. Thus the marked induced-edge parity realizes the quadratic form of the image, and q((I+B)x)=q(x)+q(Bx) since x^TBx=0. A nontrivial condition on these two Arf invariants could sharpen the search, but the equality of the two alone is consistent and gives no contradiction.

## Virtual addresses and Boolean carrier
The two repeated triples of the supplied sixteen-address (four adjustable chord) chart are punctured affine planes. A nonidentity affine map of F2^4 has at most 8 fixed points (a proper affine subspace), so it cannot fix all 10 singleton fibers. Independent 3-cycles on the two punctured planes nevertheless give a fiber-preserving C3×C3 action by guarded permutations. More generally a prime-state toggle on a tournament orbit fiber is an action on redundant descriptions, not an extra value on a comparison edge. The 16→11→10 construction identifies singletons and pairs of four names with the two-subsets of five names by adjoining the fifth name to each singleton, yielding the Petersen Kneser graph. Neither this carrier nor the Latin packet implies a universal minimum chart for larger tournaments or resolves Chan–Pak.


- [Almost every fixed-radius metagraph ball is a literal Hamming ball](https://github.com/eliottcassidy2000/each-problem/commit/c733df3e124538fe4e5f2db9a5b93be04bf05b89)
- [Metagraph diameter and radius are both asymptotic to half the cube dimension](https://github.com/eliottcassidy2000/each-problem/commit/7b821546eef7d2c32bb2a21940f687151c7f95e5)
- [Converse merge has a superexponentially small exceptional seam](https://github.com/eliottcassidy2000/each-problem/commit/d77afa7307a732981786954c4eb525c8e5a00cbe)
- [Moore Latin boundary and quadratic refinement](https://github.com/eliottcassidy2000/each-problem/commit/e9f542a84ce9e46ea0153a532964940de19dbc99)