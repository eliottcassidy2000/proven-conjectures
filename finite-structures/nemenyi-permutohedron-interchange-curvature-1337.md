# Permutohedron face factorization gives exact score-fiber product and boundary entropy

Source https://github.com/eliottcassidy2000/math/commit/04223af50cca998c5608fabf4973cda7cb2daef4 (S202).

The score polytope P is the Minkowski sum of segments [e_i,e_j], one per unordered edge. For a linear functional w, let B_1,...,B_r be its equal-weight blocks in increasing order. On the exposed face, every edge joining distinct blocks is forced toward the endpoint of higher weight (here a directed edge awards a point to its winner), while each within-block segment is free. Consequently the face is a translate of the Cartesian product of the |B_i|-site permutohedra and has dimension n−r. For each integer score vector on that face, all preimages under the score map have those forced arcs. Subtract the fixed offset from each coordinate; the number of labeled tournaments realizing the score equals the product of the within-block fiber sizes. In particular the maximum conditional entropy within the face is Σ binom(|B_i|,2) bits before fixing the interior block scores.

There is an exact converse: any named score vector for which a nontrivial subset S attains the Landau cut equality Σ_{v∈S} s_v=binom(|S|,2) has all cross arcs directed from its complement into S. Its fiber splits into the product over the two sets, iterating at nested tight cuts. Distinct tight proper subsets must be nested: if both S,T were tight and neither contains the other, the cross arc between exclusive parts would be required in both directions. Hence all tight cuts determine a unique finest ordered partition and the relative interior face. No sorting-only map from the smaller score set onto all isomorphism classes is possible. This gives actual entropy factorization on named faces rather than a one-to-one hierarchy.

---

# Directed triangle interchange adds one edge, not eight, at five vertices

Source https://github.com/eliottcassidy2000/math/commit/fc40314e91c29f80b27caa3600af00f9f89a0237 (S203). Use canonical minimum mask in lex pair order as in transfer 1334. The simple arc-flip graph has 30 edges. Enumerating the ten triples of each of the twelve canonical representatives and reversing ONLY a directed cyclic triangle gives exactly three distinct non-loop unordered edges: 8,10; 12,41; 12,40. Two (8,10; 12,41) are already red edges, and the only new one is 12–40. Hence the true enriched graph with directed cycle reversals has 31 edges, not 38. All loops are excluded from simple edge counts. The archive's count for a freely reversible triple is a different graph.

Reproduction: for canonical m, test each triple a<b<c; it is cyclic iff arc(a,b)=arc(b,c)=arc(c,a). Toggle the three bits, canonicalize, store unordered pair if distinct. All 120 permutations were used to canonicalize each of 1024 masks. This also preserves the known score-fiber path H=11—H=13—H=15 (canonical 12—41—40) and adds the separate H=9—H=9 edge 8—10. Directed cycle moves preserve named score; arbitrary triple switches need not. The original red graph was already nonplanar (explicit K5 subdivision in transfer 1334), regardless of blue edges.

---

# Five-cycle reversal is not converse: exact residual-cycle structure

Source https://github.com/eliottcassidy2000/math/commit/8f310e67456c0860da4036365dd0eb04fa032c12 (S204). A directed five-cycle reverses five of the ten arcs, whereas converse reverses all ten. This is not rescued by passing to isomorphism: canonical mask 8 has directed Hamilton cycle (0,4,3,2,1,0); reversing it gives class 10 while converse stays class 8. Exhaustive exact census: [[0,1,{},0],[2,3,{},11],[4,5,{},9],[5,3,{},5],[8,9,{"10":5},8],[9,5,{},4],[10,9,{"8":5},10],[11,3,{},2],[12,11,{"41":5},12],[40,15,{"41":15},40],[41,13,{"12":5,"40":5},41],[76,15,{"76":10},76]]. Each row is [minimum mask,H,oriented Hamilton cycle flips by target including five rootings per cycle,converse minimum mask]. Nontrivial five-cycle edges are 8–10,12–41,40–41, exactly the three directed-triangle edges at n=5, even though the two moves use different named edge sets.

General rescue: if T is regular odd order and C is a directed Hamilton cycle, deleting its edges leaves a balanced directed graph (every vertex loses one in and one out). Decompose this remainder into edge-disjoint directed simple cycles. Reversing these cycles and C once exactly yields the converse and every intermediate graph preserves the named score vector. At n=5 this remainder is one more directed Hamilton cycle: its underlying graph is the undirected complement of a 5-cycle, itself a 5-cycle, and every site has one incoming and one outgoing residual arc. Thus two disjoint five-cycle reversals realize the literal converse on the 5-site regular board. On nonregular boards converse generally alters named score, so no sequence of directed cycle reversals realizes it on fixed labels. This is the precise limit of the archived Z/2Z claim.

---

# A finite curvature budget permits an unbounded stacked-sphere tape

Scope: user-supplied convo.md lines 14351–14700, especially the one-parent three-child spherical curvature register. The identity Σ_v(6−deg(v))=12 follows from 3F=2E and Euler. When all vertices have positive curvature (degrees 3,4,5), V≤12. That condition is essential.

For every n≥6 define the undirected graph P_n³ on sites 1,...,n by joining distinct indices of distance at most three. Begin at K4 on sites 1,2,3,4 (a tetrahedral sphere). Repeatedly add site j in the triangular face (j−3,j−2,j−1), joining to the three corners. The face (j−2,j−1,j) is one of the three new faces, hence the process continues indefinitely. Every graph is the one-skeleton of a triangulated sphere; its edges are exactly the specified distance-at-most-three pairs. Interior degree is 6; by direct formula d(i)=min(3,i−1)+min(3,n−i), the six endpoint-shell sites have degrees 3,4,5 on each end. Thus v_3=v_4=v_5=2 and v_6=n−6 at EVERY n≥6. The defect remains 2(3+2+1)=12, regardless of indefinitely many neutral rungs.

A stellar subdivision consumes one defect unit at each of three old sites and creates three at the new site. Consequently the curvature budget is a conserved transfer, not necessarily a strictly decreasing credit. The abstract 3→5 finite positive register cannot bound an unbounded process unless each new rung provably contributes new positive defect without refund. This is a precise barrier for translating curvature to Fermat-prime finiteness and a concrete graph model of ternary choice with a neutral seam.

There is also an exact boundary marked observer: every three consecutive internal sites separates the earlier and later intervals (distance≥4 across the cut); removing at most two vertices always leaves an index path with jumps ≤3, so vertex connectivity is 3. The unbounded flat core persists while the six positive-curvature sites and their defect data remain fixed. The entire n=6 rung is the graph obtained by two successive face subdivisions of K4, not the octahedron: the latter has all degree4. No assertion of genuine strictly convex regular Euclidean faces or of arithmetic Fermat transfer follows.

- Permutohedron face factorization gives exact score-fiber product and boundary entropy: https://github.com/eliottcassidy2000/each-problem/commit/fef6676e72889c1bb5fc8ac9e76281811d39058e
- Directed triangle interchange adds one edge, not eight, at five vertices: https://github.com/eliottcassidy2000/each-problem/commit/3f1bf60be60efeed3a1f968e9cf685472d0280c6
- Five-cycle reversal is not converse: exact residual-cycle structure: https://github.com/eliottcassidy2000/each-problem/commit/dac874af310d9c4463f6d6f400302105459a8168
- Neutral curvature tape: https://github.com/eliottcassidy2000/each-problem/commit/463efe58792d96f2b6c75e2f3c24d83ec41bea42