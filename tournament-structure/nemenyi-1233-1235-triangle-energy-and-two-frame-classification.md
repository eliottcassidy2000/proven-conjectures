# A local-degree law replaces effective-n round-robin quality

Source [S20bm](https://github.com/eliottcassidy2000/math/commit/ebcf4a319bfd6455af6001f325c793055c83aa6e). A fixed undirected comparison graph G carries independent uniform orientations. An observed arc u→v is neutral under reversal for the multiset of outdegrees iff its endpoint scores differ by one (s_u=s_v+1). This is necessary and sufficient since only the two scores change by −1,+1.

Condition on that arc. The remaining outgoing counts of u and v are independent Bin(d_u−1,1/2), Bin(d_v−1,1/2) even if they share neighbors, since the physical edge variables are distinct. The neutrality probability is therefore
binom(d_u+d_v−2,d_u−1)/2^(d_u+d_v−2)
by Vandermonde (equality of the two independent binomials). Averaging this value over all observed edges gives the exact expected neutral-edge fraction, depending on *joint endpoint degrees*, not only number of edges. For the complete graph it reduces to the archived central binomial law. For a graph with m edges on 2m sites, a matching gives neutrality 1 and a star plus isolated vertices gives 2^(1−m). They have identical effective-n and vastly different neutral fraction. This is a counterexample to the proposed universal scalar diagnostic. Degree counts measure local comparison opportunity, not real-rootedness or Hamiltonian count sufficiency. With edge-dependent independent orientation biases, the same proof gives a Poisson-binomial overlap, not the substitution of a fractional vertex count.

---

# Exponential conflict degree does not create a finite hard-core phase transition

Source [S20bn](https://github.com/eliottcassidy2000/math/commit/5a322ffef1204cd130fd6d54771cb57e87746585). Let Z_T(z) be the independence polynomial of the intersection graph of all simple directed odd cycles in a tournament. Its exact marked recurrence is
Z_T(z)=Z_{T-v}(z)+z Σ_{C∋v, |C| odd} Z_{T-V(C)}(z).
A disjoint cycle packing either does not cover v, or contains exactly one named cycle through v, giving the formula. In a transitive sequence of SCCs, no directed cycle crosses components, so Z factors over SCCs. These are physical local recursions; tree Gibbs uniqueness thresholds do not apply automatically.

A sharp example: start with transitive n and reverse only the arc between its first and last vertices. Every directed cycle uses that return edge; the odd cycles correspond to odd subsets of the n−2 intermediate vertices. Thus the entire conflict graph is K_{2^(n−3)}, and
Z_T(z)=1+2^(n−3)z.
Its maximum degree grows exponentially even though it has a single negative real root and an elementary, unique finite Gibbs measure at every positive z. This refutes the use of a degree-four tree uniqueness cutoff as an explanation of a finite tournament score-fiber phase change. At z=2 the expression is 1+2^(n−2), also the actual path count from the consecutive return construction. The expected packing size is a Bernoulli mean α/(1+α) for α=2^(n−3)z; variance α/(1+α)^2. Centering log fugacity at −(n−3)log2 produces the exact logistic profile at every n, not an inferred central charge. Independent copies joined in SCC order give Bin(k,α/(1+α)) and polynomial (1+α)^k. A genuine infinite-volume transition needs an explicitly defined limit, not merely a large local degree.

---

# Triangle design imbalance is exactly a fourth-trace energy

Source [S20bo](https://github.com/eliottcassidy2000/math/commit/d6983c16b32e0610cb08dbdbcc6d1f46f467d42d). Regularity alone does NOT give a BIBD of cyclic triples; even the archive's n=5 mean is nonintegral. Let n=2m+1, T regular, λ_uv the number of cyclic triples containing unordered pair uv, and S skew sign adjacency. For u→v let x be number of common out-neighbors. Equal outdegrees show common in-neighbors also x, and λ_uv=m−x. Hence (SSᵀ)_uv=4x−(n−2)=n−4λ_uv. The mean λ is μ=(n+1)/4, since every vertex triple is either cyclic or has a unique source and c3=binom(n,3)−n binom(m,2)=n(n²−1)/24.

Taking squares gives the exact identity
tr(S⁴)=n²(n−1)+32 Σ_{u<v}(λ_uv−μ)².
Here the diagonal of SSᵀ is n−1 and its off-diagonal mean is −1; cross terms in the squared deviations vanish. Thus uniform triangle incidence is equivalent to doubly regularity and to equality in the fourth-trace bound at n≡3 mod4, when feasible. For n≡1 mod4, the integer half-unit gap gives
tr(S⁴)≥n²(n−1)+4n(n−1),
with equality iff every λ is floor or ceiling μ. Equivalently the number o2 of unordered cyclic-triangle pairs sharing an edge is Σ binom(λ_uv,2), with the same minimizers, since Σλ is fixed. These conditions do not prove existence of a doubly regular tournament or minimize Hamilton counts.

The triangle conflict graph degree at a named cyclic triple C is 3r−Σ_{e∈C}λ_e with r=3c3/n by inclusion-exclusion; in the uniform design case it is constant, not automatically strongly regular. At n=7 each directed triple has exactly one orientation in a tournament, so 14 triples cannot be seven Fano lines counted twice. There are two distinct Fano systems, as independently found earlier; their shared conflict structure needs literal incidence. The 4D and 7-point echoes are not a proof of a Cayley-Dickson algebra identification.

---

# The temporal tetrahedron has exactly two rotation-compatible frames

Source: math/convo.md lines 2451–2800. The preferred opposition graph on eight stages is the bipartite union of paths 0–3–6, 1–4–7, and 2–5; the shores E={0,2,4,6}, O={1,3,5,7} are the two tetrahedra. A frame is a perfect matching E→O. No static frame contains more than three preferred edges. Two frames suffice, and the exact classification distinguishes a true rotation from a reflection.

**Theorem.** There are precisely 12 ordered pairs of frames whose union contains all five preferred edges. Four pairs share the edge 2–5, and their relative permutation has cycle type (3,1); eight pairs share no edge and their relative permutation is a 4-cycle. Thus exactly two unordered two-frame covers are rotation-compatible, while four are orientation-reversing. Proper tetrahedral rotations force the persistent 2–5 correspondence rather than merely permitting it.

Proof: on each of the two 3-vertex paths, its incident edges must lie in different frames, giving 2²=4 ordered assignments. If 2–5 is shared, each frame has three assigned edges, and the remaining one is forced. The other three pairs cannot coincide because each of the two path edges is different and a common extra edge would have to connect endpoints unused in both frames; apart from the isolated preferred pair no endpoints are unused in both. The relative permutation therefore fixes one point and is a 3-cycle on the other three. If 2–5 occurs in only one frame, choose that frame (2 choices); it has three assigned edges and is forced. The second has two assigned edges, with two possible completions, exactly one of which includes 2–5, so exactly one is allowed. The union now consists of even alternating cycles on eight sites; no doubled edge. It cannot be two 4-cycles: the two fixed P3 paths must be in separate cycles, and the remaining endpoints 2 and 5 would then occupy different cycles, contrary to their shared preferred edge. Hence one 8-cycle, corresponding to a relative 4-cycle. This gives the counts without assuming the corpus's particular selected matchings.

An orientation-preserving relative frame lies in A4 and has order three; its two lifts to the binary tetrahedral group have respective orders three and six. An orientation-reversing relative frame cannot be lifted to a spin rotation without changing the model (it requires a pin/reflection interpretation). This supplies a concrete conditional reason for the 3→6 lift, and a precise counterweight to identifying every 24-object chart with quaternions. The path cover argument is combinatorial and does not establish a psychological mapping.

The group-algebra return ladder at the end of this corpus packet has a separate exact algebra: over F₂, F₂[C₂³] is the truncated polynomial ring F₂[u,v,w]/(u²,v²,w²), via u=g₁+1 etc. Its augmentation ideal has graded dimensions 1,3,3,1 and fourth power zero, independently of the matching cover. Those grades do not determine the relative rotation's full permutation. A lift requires its actual endpoint assignments.


- [A local-degree law replaces effective-n round-robin quality](https://github.com/eliottcassidy2000/each-problem/commit/4e1889dfee1550fe2d52f87f6cc14cf8ab47596f)
- [Exponential conflict degree does not create a finite hard-core phase transition](https://github.com/eliottcassidy2000/each-problem/commit/ad82b12fe15fd48f3a7198312928e14ceebab417)
- [Triangle design imbalance is exactly a fourth-trace energy](https://github.com/eliottcassidy2000/each-problem/commit/7ae4ddc212434511b98d992e055b962d3b63977c)
- [Corpus proof](https://github.com/eliottcassidy2000/each-problem/commit/6ba304aed0a6991bf7ef1f89637c3f63ed42e4b8)