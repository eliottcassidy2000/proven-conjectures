# Verified elementary structural results
# Paley seven: two Fano systems, not a numerical analogy
Source: [Opus S135](https://github.com/eliottcassidy2000/math/commit/b32257d02ba66ecdb2ea7edce5906e8a687d0cee). Extension of the Fano/octonion lens. The Coxeter prime coincidences themselves do not imply a structure theorem.

Let P7 have arcs x→x+d for d=1,2,4 modulo 7. Its fourteen directed triangles are precisely the translates A_i={i,i+1,i+3}, B_i={i,i+1,i+5}. Indeed the three positive steps summing to 0 mod7 must be 1,2,4 in one of two cyclic orders: no repeated-step triple sums to 7 or 14. Each family is a Steiner triple system: the six ordered differences of each base triple give every nonzero residue once.

**Theorem.** There are exactly two partitions of the 21 directed edges into directed triangles, namely all A or all B. The bipartite overlap graph of the two designs is the Heawood graph. For A_0, the B-neighbors are 0,2,3, by direct intersection in two sites. Accordingly A_i meets B_j along an edge iff j−i∈{0,2,3}. The six differences of this latter set are 1,…,6 in some order. Thus the 7 A vertices are points and the 7 B vertices are the lines of a second Fano incidence structure (each pair of points has exactly one common line). In particular the graph is connected (indeed alternating walks realize every difference). An edge-partition chooses exactly one endpoint of each of its 21 edges. Connectivity of the bipartite graph implies just the two whole-shore choices.

Every two distinct triangles in one system meet at one vertex, never in an edge. Across systems 21 pairs share an edge; the other 28 cross pairs either share a vertex or are disjoint. Counting point incidences gives 7·3·3=63, so 63−42=21 share one vertex and 7 are disjoint. Thus the disjointness graph of all fourteen triangles is a perfect matching, not the Heawood chart (different overlap predicate). The odd-cycle packing polynomial is 1+(14+c5+c7)x+7x² (no second pack involving length5 at n7). The exact edge partition count is independent of the Hamilton count.

This realizes the Fano analogy by literal named incidence, rather than identifying an exceptional Lie algebra with a tournament. The proof uses both Fano systems; keeping only one loses the 21 edge overlaps.

# An actual tournament associator and its rank
Source [Opus S136](https://github.com/eliottcassidy2000/math/commit/48eecff9281c07b88912011780ba96e7a91960de). The Cayley–Dickson analogy needs a specified product. Define x*y to be the winner of x,y in T, with x*x=x. This conservative commutative idempotent magma is associative exactly on transitive tournaments.

Let D have columns e_{(x*y)*z}−e_{x*(y*z)} for all ordered triples. If any two inputs repeat, both sides agree. On a transitive triple both equal the unique winner. On a cyclic triple the left output is z and right output x for either cyclic orientation. Hence each unordered cyclic triangle contributes both orientations of each of its three pair difference vectors. Writing λ_uv for the number of cyclic triples containing u,v,
DD^T = 2 Σ_{u<v} λ_uv (e_u−e_v)(e_u−e_v)^T.
The number of nonzero columns is 6c3, and squared Frobenius norm is 12c3.

**Rank theorem over every field (for D, not necessarily DD^T):** rank D=n−c, where c is the number of strongly connected components of T. Indeed D is a signed incidence bank on the undirected graph with edge uv iff λ_uv>0. Its components are exactly the strongly connected components. Cyclic triangles lie inside the SCCs. Conversely for any vertex outside one connected triangle component, its arcs to a directed triangle in that component must be uniform, otherwise one mixed cyclic triangle would join the vertex to it. Uniformity propagates through triangle-edge paths, so arcs between components are uniform. The quotient is a tournament with no cyclic triangle, hence transitive. Each component is strongly connected (union of intersecting directed cycles, or singleton). The incidence bank spans the zero-sum lattice on each component, with unit pivots using an arbitrary spanning forest. Thus its nonzero Smith factors are all 1. DD^T has the stated real Laplacian rank, but it becomes zero mod2; the original named columns retain rank.

For iid uniform vertices, failure probability =6c3/n³. On distinct ordered inputs it is c3/binom(n,3). A random tournament has expected failure probability 1/4 conditioned on distinctness. The count is a score statistic: c3=binom(n,3)−Σ binom(d_v,2). This gives the exact score dependence of the associator norm, while its named column register gives the SCC partition. In particular a strong tournament has an integral rank n−1 associator, even if its lambda bank is highly compressed.

Neither sedenion zero divisors nor tournament forbidden H values follow from this magma: winner product is always a vertex. Converse reverses Hamilton paths directly, without any axiom of alternativity.

Sources and companion results:
- [Paley seven has exactly two Fano decompositions and a Heawood conflict chart](https://github.com/eliottcassidy2000/each-problem/commit/9684384acf2e1e35b09414ca45d11f8cf898a537)
- [Tournament winner associator has exact triangle-weight Laplacian](https://github.com/eliottcassidy2000/each-problem/commit/c195f63c8d0e363f55b13c66d15ed984e15ac252)
- [Regular lambda fibers are skew square-root fibers with a simple-mode bound](https://github.com/eliottcassidy2000/each-problem/commit/fdb447b51d896ad5e3e861aab05bdd63f31cfb81)
- [Exact parabolic cylinder law](https://github.com/eliottcassidy2000/each-problem/commit/ee5df1363cee13395e0b6989ad377719e2fa879b)
No major open conjecture claimed.