# Simple metagraph edge count has asymptotically full degree with exact twin leading correction

Source: [S184](https://github.com/eliottcassidy2000/math/commit/81f9d14c7ee79472cddcf10466c4bc6130b5a38f).

Let V_n be the number of unmarked tournament classes, m=binom(n,2), G the simple graph of distinct classes joined by one arc reversal. For any permutation π moving s vertices, it moves at least s(n−s)+binom(s,2)−s/2 unordered pairs. If o is its pair-orbit count, m−o≥s(2n−s−2)/4. On a uniformly labeled tournament, the event that πT differs from T on at most two edges has probability ≤(1+m+binom(m,2))2^{−(m−o)}: choose the discrepancy bits, then each orbit imposes a cyclic signed consistency condition with at most one free orientation. For s=3 the actual loss is 2n−4; s=4 the bound gives 2n−6. For s≥5 to n/4 the geometric bound gives (7n/16−1/2)s, and s>n/4 has quadratic loss. Union over at most n^s permutations gives exceptional labeled probability O(n^8 2^{−2n}), for all sufficiently large n. No transposition can be an automorphism; the sum of fixed-board probabilities over all nonidentity permutations is within the same bound. Burnside on the invariant exceptional set then shows exceptional class fraction O(n^8 2^{−2n}), even after the change of measure.

Outside this exceptional set (no support≥3 permutation within two mismatches), the only self-flips arise from twins: a transposition changes exactly 1+2r arcs, where r counts differing contacts to third vertices. It makes a one-flip self-loop iff r=0, and never a two-flip coincidence. Distinct neighbors can coincide only if πT differs from T by 0 or 2 arcs, hence no such coincidences outside the exceptional set. Degree=m−#twin arcs. Under labeled uniform measure the expected twin count is m·2^{−(n−2)}. Changing to uniform classes perturbs this by O(m n^8 2^{−2n}) via Burnside and the fixed-board bound. Therefore
  |E(G_n)| = (V_n/2)[m−m·2^{−(n−2)}+O(n^{10}2^{−2n})].
In particular average degree is asymptotic to m, not m/2, and log |E|/log |V|→1, not sqrt2. The leading deficit is the literal twin edge. This theorem is asymptotic, not an exact finite simple edge formula.

---

# Exact Burnside count for marked reversal orbits, including fixed twin darts

Source: [S185](https://github.com/eliottcassidy2000/math/commit/bdb1566fa8436f4d06c814df65fd219b96a05b0c).

For an odd partition λ of n with multiplicities m_j and z_λ=∏j^{m_j}m_j!, set o(λ)=Σ_i (λ_i−1)/2+Σ_{i<j}gcd(λ_i,λ_j). A permutation fixes a tournament only if every cycle length is odd (even cycles reverse antipodal orientations); for odd cycles each unordered pair orbit permits exactly two consistent orientations. Thus V_n=Σ_{λ odd}2^{o(λ)}/z_λ. Marking an unordered edge, the number D_n of (T,e) orbits is exactly Σ_{λ odd} binom(m_1,2)2^{o(λ)}/z_λ since only two fixed vertices can give a fixed pair. This is the stable dart count, not the number of distinct class neighbors.

The edge-reversal involution on dart orbits fixes exactly the twin darts. Indeed suppose π fixes e as a set and πT=T^e. If π fixes both endpoints, the single orientation discrepancy is frustrated on that orbit, impossible. It must swap them as a 2-cycle. Any other even cycle would force an additional mismatch on its antipodal-pair orbit, impossible. All remaining cycles are odd; raising π to their odd lcm removes them and leaves the transposition, still realizing the single flip of e. This is equivalent to equal external contacts (twins). Conversely twin transposition realizes the flip. Collapse twin pair to one marked vertex, and recover it by doubling the marked vertex with an internal directed edge. This bijection on isomorphism classes gives exactly B_n=Σ_{λ odd partition n−1}m_1·2^{o(λ)}/z_λ fixed darts. Hence reversal-paired dart orbits are exactly (D_n+B_n)/2, of which (D_n−B_n)/2 are size two. Some size-two orbits may still lie over a single class or share the same unordered class pair; these are not all simple edges. This establishes the exact count for the richer two-level metagraph, with the separate simple-graph asymptotic in S184.

---

# Within-score reversal density has exact binomial leading law

Source: [S186](https://github.com/eliottcassidy2000/math/commit/340f22d8042424aa7eefbe3ad620391836cd842f).

For an arc u→v, a reversal changes the two labeled scores by −1,+1. The sorted score multiset is unchanged iff d_u=d_v+1: equality of the square-score sum gives necessity, and exchanging the two values gives sufficiency. Otherwise sorted score L1 distance is exactly two (sorting is L1 nonexpanding, totals equal). For a uniform labeled tournament, conditioning on one arc, the other two endpoint score counts are independent Bin(n−2,1/2); equality has probability P=binom(2n−4,n−2)/4^{n−2}. Thus the exact mean number of marked score-preserving arc flips is mP. The twin self-loop probability per marked arc is 2^{−(n−2)}; twins automatically have score difference one.

Outside the exceptional near-automorphism set of the S184 companion, all non-twin marked arcs have different neighbor classes. The same Burnside change of measure bound therefore gives the count of simple within-score edges
  W_n=(V_n/2)[mP−m 2^{−(n−2)}+O(n^{10}2^{−2n})].
Cross-score edges C_n=(V_n/2)[m(1−P)+O(n^{10}2^{−2n})].
In particular W_n/|E| ~ 1/sqrt(π(n−2)); the within-score fraction declines, while the raw count grows. This is a global density statement, not a conditional probability that any two adjacent score-sequence classes share an edge. The latter forgets the named reversal contact.

---

# Moore XOR register: the 5,21,1729 ranks and their genuine symplectic quotients

User-supplied convo.md lines 12251–12600 range from the Fermat rotor and the D3 lattice tower to cubic Moore XOR and the Platonic cutoff. The following is an exact conditional rank invariant for a Moore graph, not a numerical argument for existence or nonexistence.

## Full classification of the cubic XOR rule
Work over F2. For a simple connected cubic graph A, the condition A²x=Ax for every even-parity vector x is equivalent to A²+A=J. In fact the annihilator of the even subspace consists rowwise of constant vectors, and the diagonal of A²+A is 1. Consequently each nonadjacent pair has an odd number of common neighbors and adjacent pairs have an even number. At a vertex, the induced graph on its three neighbors has all degrees even. If it contains a triangle the entire connected graph is K4. Otherwise every neighborhood is edgeless, so the graph is triangle-free. If a nonadjacent pair has three common neighbors, the two are twins; any two of their three neighbors have the original pair in common and hence must have a common third neighbor. Their third neighbors therefore all coincide, giving the whole K3,3. In the absence of twins every nonadjacent pair has exactly one common neighbor, so the graph is cubic, diameter two and girth five with 1+3+6=10 vertices. Its six outer vertices have degree two within the boundary; triangles and squares exclude 3-cycles and force a single six-cycle. The three attachment pairs must be antipodal (distance one would make a triangle, distance two a square); hence this is the Petersen graph. This proves the stated 4,6,10 list, with no enumeration.

## Odd-degree diameter-two Moore graphs
Let k be odd, n=k²+1, and assume a Moore graph of diameter two and girth five. The integral adjacency obeys A²=(k−1)I−A+J, so in characteristic two A²=A+J and A³=A. The latter follows AJ=J. Put V=F2^n, E=1^perp (even parity), using the ordinary dot product. Then V=ker A ⊕ im A, an orthogonal decomposition since A is symmetric, and A restricted to im A is I+J (A² is the identity on its image). The kernel lies in E, hence has a nondegenerate alternating dot form. On W=im A∩E, A acts as identity and W has radical exactly span{1}: the image is nondegenerate and its orthogonal complement to 1 is W. Thus W/<1> is canonically symplectic, of dimension rank(A)−2. Also A(E)=W, of dimension rank(A)−1. No choice of coordinates or parity convention changes these ranks.

The integral eigenvalues are k, r=(-1+sqrt(4k−3))/2, s=(-1−sqrt(4k−3))/2, using A² on 1^perp over R and trace zero. For k=3: (3,1,−2) with multiplicities (1,5,4); for k=7: (7,2,−3) with (1,28,21); for hypothetical k=57: (57,7,−8) with (1,1729,1520). Reduce the characteristic polynomial mod2. Since A³=A, the generalized nonzero eigenspace is precisely im A, so its dimension is the sum of the multiplicities of odd eigenvalues, irrespective of any Smith divisibility.

| k | n | rank A | rank on E | symplectic quotient W/<1> | alternating kernel |
|---|---|---|---|---|---|
| 3 | 10 | 6 | 5 | 4 | 4 |
| 7 | 50 | 22 | 21 | 20 | 28 |
| 57 (conditional) | 3250 | 1730 | 1729 | 1728 | 1520 |

Thus the old 3→5, exceptional 21, taxicab 1729 and j=1728 themes have an exact shared register: for a degree-57 Moore graph the even-parity adjacency image has dimension 1729 and its nondegenerate alternating quotient has dimension 1728. This does not identify the quotient with an elliptic curve, nor establish a Fermat cutoff. It specifies what an additional obstruction would have to distinguish: these symplectic dimensions are consistent, so dimension/parity alone does not rule it out.

## Lattice tower and the missing carry
For D3={integer triples with even sum}, let h=(1/2,1/2,1/2). In D3* / D3, h has exact order four since 2h=(1,1,1) has odd sum but 4h∈D3. The middle Z³/D3 is the order-two subgroup. Coordinate permutations fix h; changing a sign of one coordinate alters h by an odd-sum integer vector, thus sends h to −h. An even number of sign changes fixes it. The full signed permutation action on the quotient therefore factors through sign-change parity. This is a cyclic four-state gluing, not two independent XOR bits. The coordinate-plane and sum-zero sections of D3 yield the square and triangular/hexagonal lattices; that is a literal common geometric carrier but not a proof that its graph is Petersen. Distinguish the C4 lift's nonzero carry from the Q8 spin lift and the elementary Klein-four quotient.

The normalized Fermat eighth turn persists at each prime factor of a composite Fermat number, by the same order-eight and square-root-of-two identities. It cannot establish that exactly five Fermat numbers are prime. All statements here are local structural classifications or conditional rank identities, not new claims on Pollock or degree-57 existence.


- [Simple metagraph edge count has asymptotically full degree with exact twin leading correction](https://github.com/eliottcassidy2000/each-problem/commit/50986474c1858b974169ea42741b692586b0d16a)
- [Exact Burnside count for marked reversal orbits, including fixed twin darts](https://github.com/eliottcassidy2000/each-problem/commit/0b544013572cdf5a8b01625d654cb2acf4cea285)
- [Within-score reversal density has exact binomial leading law](https://github.com/eliottcassidy2000/each-problem/commit/8d9b59d6d52d40ad5ed958a5a0b1904e8928f745)
- [Moore XOR symplectic register](https://github.com/eliottcassidy2000/each-problem/commit/12de64409e2e3cbfc43b85e20c67213ec5ae09db)