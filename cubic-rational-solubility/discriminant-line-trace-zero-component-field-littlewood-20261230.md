# Reviewed all-line gate and actual node-field splitting

Independent audit confirms the trace-zero repeated-root repair, literal quadratic critical-pair graph meeting and residual E-line, plus Bézout component-field theorem using the residual δ budget. All earlier geometric guards retained. Neither result forces an E-defined line or an admissible pair in all charts, and no general cubic solver follows.

# Every rational discriminant line gives a transverse line, including the repeated-root case

2026-12-30. Strengthens [the regular quotient line gate](https://github.com/eliottcassidy2000/each-problem/commit/221c33e4fb06037a0e7c4340e1425f77175e3f07) and remains conditional on an actual supplied marked norm-trace chart. No claim that the discriminant has an individually rational line component.

**Theorem.** Let K/E be a cubic field extension of characteristic zero, F(x,z)=N_K(x)+Tr_K(xq(z))+c(z) the marked norm-trace cubic fourfold, D=c²+4Nq. If an E-defined base line L is contained in D, then X contains an explicitly constructible E-line projecting isomorphically onto L. This is a finite exact algebraic construction. In particular for a marked quintic field E/Q the [degree-five line and quartic residual converter](https://github.com/eliottcassidy2000/each-problem/commit/d8bbc2d32b7397940c8f181d35b71de524e8132c) produces a Q-point.

Parametrize L by an E-linear homogeneous pair z=z(s,t). Below write q and c for their restrictions to L. They satisfy c²+4N(q)=0 as binary forms.

If q=0 then c=0; if c=0 then q=0 since K[s,t] is a domain and its norm is nonzero on nonzero elements. The graph x=0 works. If q,c are nonzero and q is squarefree over the algebraic closure, every root of q is a root of c (the norm identity includes the corresponding conjugate factor), so q divides c over K. The previous graph x=−c/(2q) is linear and satisfies F=0 by N(x)=c/2 and Tr(xq)=−3c/2. This includes the point at infinity via homogeneous divisibility. More generally this graph works whenever q divides c, even if q is repeated.

## Repeated-root replacement graph

The missing case is q nonzero with zero binary discriminant. Then
    q=a l²,   a∈K*,  l∈K[s,t]_1 nonzero,
by elementary rank-one quadratic factorization over K. In homogeneous binary forms the discriminant identity gives
    c=C N(l),   C∈E*,   N(a)=−C²/4.
Indeed c² is a scalar times N(l)², so the polynomial quotient is constant over E, and its square determines N(a).

Solve the two E-linear equations
    Tr(r·coeff_s(l))=Tr(r·coeff_t(l))=0
for r∈K. There are three scalar unknowns, so choose any nonzero solution. It is automatically invertible, since K is a field. Thus Tr(r l)=0 identically. In the three embedding coordinates the elementary identity u³+v³+w³=3uvw for u+v+w=0 yields
    Tr((r l)^3)=3 N(r)N(l).
Define
    v= C r³/(N(r) a),       x=v l.
These are literal elements and linear forms over E's cubic algebra. Their norm and trace are
    N(v)=C³/N(a)=−4C,
    Tr(xq)=Tr(a v l³)=3C N(l).
Therefore
    F(vl,z)=N(v)N(l)+Tr(a v l³)+C N(l)
            =(−4C+3C+C)N(l)=0.
No assumption of distinct conjugate roots of l_i is required. The trace-zero solve also works when all those linear factors are proportional. Replacing v by −v/2 gives a second solution, since its norm is C/2 and its trace term −3C N(l)/2. The earlier pole example q=−(s−θt)², c=2N(s−θt) still correctly shows failure of the *critical* graph x=−c/(2q); the replacement graph proves that pole is not an obstruction to an E-line on the fourfold.

In every branch the base projection is the original line with two independent homogeneous coordinate directions, so the graph is a genuine projective line, not a point or a rational curve of higher degree. Factorization, division, trace linear algebra and final identity verification are bounded in fixed degree; no global arithmetic search is used.

## A pair of conjugate critical lines also suffices

Suppose instead an unordered pair of distinct base line components is defined over E, individually over a quadratic extension E'/E. Since K⊗_E E' is a cubic field, the same constructions apply there. If both admit critical linear graphs (q divides c, or both restrictions vanish and use x=0), their lifted lines meet at the common base point z₀∈P²(E). If q(z₀)≠0, every embedding coordinate is nonzero, so their values are the same unique critical formula. If q(z₀)=0, c(z₀)=0 and any of the critical graph values satisfies x_j x_k=0 in the split coordinates. Because its x belongs to the cubic field K E', nonzero x would have every embedding coordinate nonzero. Thus x=0 for both. The degenerate zero-restriction graph is also critical at its points. Their span is an E-plane, and the two conjugate linear factors in the restricted cubic give the residual E-line (or full contained plane). The same meeting argument at a common-base point works for the replacement graphs in the repeated-root case, since q=a l² and q(z₀)=0 force l(z₀)=0. Away from the common-base locus, no assertion that the two replacement graphs meet is made.

This extension is not a claim that arbitrary quadratic conjugate lines on a cubic fourfold intersect. It depends on the actual norm-trace graph geometry. Collectively it gives a small finite factor-and-pair bank, with positive answers priced by actual E-lines rather than by odd-degree point folklore.

## Conic distinction

On an E-defined conic component, if q restricts to a scalar times the square of a linear form l in O_C(1), c is proportional to N(l) as a section. The same trace-zero construction works provided the E-coefficient span of l restricted to C has rank at most two (so an invertible r exists in the cubic field). In general that rank can be three, so the two-condition argument on a line does not establish the conic case. The earlier regular quotient conic gate remains separate.

Related archive lenses: [trace reciprocal quadratic](https://github.com/eliottcassidy2000/each-problem/blob/main/cubic-rational-solubility/five-singular-axes-trace-reciprocal-quadric.md) uses field inverses to avoid coordinate-boundary escape; [three-axis norm witness](https://github.com/eliottcassidy2000/proven-conjectures/commit/c709fc297cbce7620e1960a9b9b70bb09027dc3f) distinguishes an explicit trace identity from a qualitative Hasse statement; [the physical boundary cluster theorem](https://github.com/eliottcassidy2000/each-problem/commit/2626079c4602c078f660331abf93ca00f741ee4a) supplies the geometric incentive to search for components but not individual E-descent. No unrestricted PR cubic decision follows.


---

# Discriminant low-degree components split over the actual node splitting field

2026-12-30. Uses [the full boundary-cluster delta theorem](https://github.com/eliottcassidy2000/each-problem/commit/2626079c4602c078f660331abf93ca00f741ee4a). This controls actual component fields, rather than assuming that a factor of a discriminant polynomial is defined over the field of the parent singularity configuration.

**Theorem.** In the ordinary fifteen-node marked conjugate-triple norm-trace chart over E, assume c≠0, the q_i are geometrically smooth conics, and the common base of q_i and c contains no curve. Let D=c²+4Nq be the reduced base sextic. Let M/E be the finite Galois splitting field of all fifteen parent nodes. Every geometric irreducible component of D is individually defined over M.
In particular its component permutation action really factors through the node Galois group over E. This is not individual E-descent.

**Proof.** Let r be the number of irreducible geometric components of D; the delta budget gives 3≤r≤6. Let S denote the base projections of the twelve outside parent nodes. These are all M-rational points on the parameter plane because the chart projection is E-defined. By the boundary-cluster proof, at each point of S the reduced plane germ has at most two geometric branches: the invertible critical case is ordinary, and the boundary case has nonzero rank-one quadratic, formally u²+g(v) with g nonzero. All node cluster sizes count in delta, so sum_{z∈S} δ_z≥12. Since sum over all D singularities δ_z≤10+r−1, the unprojected budget is at most r−3≤3.

Suppose an element of Gal(Ebar/M) moves a geometric irreducible component C of degree d≤2 to a different component C'. Any intersection of C with another component B at a projected point p∈S is fixed by this Galois element. Thus C' must pass through p. Since there are at most two branches of D there, B=C'. In particular every intersection of C with any component *other than C and C'* is unprojected. Bézout gives their summed intersection multiplicity
    C·(D−C−C') = d(6−2d)=4.
Here C and C' have equal degree by conjugation. At each unprojected point δ_z is at least the sum of the pairwise component intersection multiplicities involving C and those other components. This is the standard plane normalization formula (for distinct reduced germs A,B, δ(A∪B)=δ(A)+δ(B)+I(A,B)). Thus the unprojected budget is at least four, a contradiction. So all degree-one and degree-two components are fixed by Gal(Ebar/M).

Any component of degree ≥3 is unique in its degree because total degree is six and r≥3: two degree-three components would already consume all six degrees. Hence it too is E-defined. Thus every component is individually M-defined (a geometric plane divisor fixed by Galois has its defining form descend, by projective coefficient normalization). QED.

## Useful consequences and limits

A factor's coefficient field can now be obtained by bounded factorization over the actual splitting field M, rather than an unmarked independent discriminant splitting algebra. Its degree over E is exactly the size of its orbit under Gal(M/E). This allows finite component orbit and pair-orbit computations directly from the supplied marked configuration, with no unsupported assumption about component fields. In particular if Gal(M/E) is A4 or C3, component sets of cardinality two or five necessarily contain a fixed component, since available nontrivial orbit cardinalities in these groups cannot sum to two or five. For an arbitrary subgroup this orbit test must use that actual group, not its guessed quotient.

An E-defined line now suffices unconditionally for the local geometry by [the trace-zero repeated-root line converter](https://github.com/eliottcassidy2000/each-problem/commit/f4297034dbe24977b0311f6b620ebbde57a40663), while individual E-defined conics still have their independent quotient-divisibility gate. A component pair may descend without each member descending, but a general such pair is not a rational point. This theorem neither guarantees an E-defined low-degree component nor solves degree-five field descent by itself.

The proof is a physical multiplicity argument analogous to [named intersection versus aggregate trace](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5) and [the exact clique-overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117): moving a component requires at least four named missing intersection counts, exceeding the entire allowed residual. No unrestricted PR cubic decision follows.


[Trace-zero all-line proof](https://github.com/eliottcassidy2000/each-problem/commit/f4297034dbe24977b0311f6b620ebbde57a40663) · [Component field proof](https://github.com/eliottcassidy2000/each-problem/commit/87a85064ae34a8c7117ed330ed003c6e524bd0b2).
