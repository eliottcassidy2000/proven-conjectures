# No pointwise single-exchange translation on a twisted cyclic-six Petersen torsor

**Resolved finite question.** This is a theorem about the explicit rooted Petersen spanning-tree torsor variant, not a solution to the degree-57 Moore graph, Chan–Pak, or Collatz conjectures.

Let X be the 2000 spanning trees of the Petersen graph KG(5,2), with root vertex {0,1}. Let s=(01), r=(234) act on X. Suppose X carries an abelian torsor on which C6=<s,r> acts affinely. Call a translation exchange-compatible if every tree and its translate differ by exactly one edge replacement. Even allowing a different translation group and arbitrary equivariant coordinates, **no nonidentity translation is exchange-compatible**. In particular no connected (or nonempty) Cayley subgraph of the tree-exchange graph exists under such a torsor, with or without imposing C6 symmetry on the increment set.

This strengthens [Euler's radius-three line obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798501237071549), which proved that the connected degree-12 candidate cannot exist, to eliminate each individual generator. Credit Euler also for the original nonregular exchange-graph obstruction.

## Proof

By the [twisted torsor classification](https://github.com/eliottcassidy2000/each-problem/commit/7f1d89103461ea6310540668084a9c892c22f7bd), set the unique C6-fixed tree o as zero. The translation group is P x B, where P is C2^4 or C4^2 and B=F5^3. The action of s is identity on P and inversion on B; r has no nonzero fixed vector on P and fixes one line in B. These statements follow from the fixed counts 16 for s and 5 for r and coprime primary decomposition.

Write E for all nonzero translations that move *every* tree by a single exchange. E is inverse-closed and stable under s,r, irrespective of any initially selected graph, since s,r are graph automorphisms acting linearly in these coordinates. In particular each g in E must be one of the 24 physical neighbors of o.

Use the exact [named contact replay](https://github.com/eliottcassidy2000/each-problem/commit/d3233d41bd346f4c13f0d5749989fe6b1955ab9b). The 24 neighbors form four orbits O1,...,O4 under C6. If g has order-four P-component p, then g+s g=2p is a nonzero s-fixed common exchange neighbor of g and s g. The replay permits this only in O1,O2; the possible nonzero s-fixed common neighbors in these orbits lie in the disjoint sets {13111,26959,23719} and {13735,27415,22639}. Thus -g, which likewise belongs to E and has order-four P-component, cannot lie in the other orbit, since 2(-p)=2p. Nor can it lie in the same orbit, since -p=r^i p would imply p=-p by cubing. Consequently every g in E has P-component of order at most two; hence -g=s g.

For each g in E put f=g+r g+r²g. It is r-fixed. If f=0 then g+r g=-r²g=s r²g. This must be a physical exchange neighbor of g, but in the four orbits the exact physical distance from g to s r²g is always 2, not 1. Therefore f is nonzero. Translation by f moves every tree by distance at most three (compose the three increments).

Now f lies in the r-fixed group, a cyclic group of order 5. In particular 2f and -2f are distinct nonzero r-fixed trees, and (-2f)-(2f)=-4f=f. The preceding bound requires that the distance between 2f and -2f be at most three. But s acts as inversion on this fixed line, so they are an s-pair. The two nonzero s-pairs on the actual r-fixed trees have distance SIX:
- 2991 and 29783;
- 3447 and 29327.

Contradiction. Thus E is empty. This proves the claim.

## Replay and scope

The named masks use lexicographically ordered 2-subsets of {0,1,2,3,4} for vertices, then lexicographically ordered disjoint pairs of vertices for edges, with bit 0 first. The five r-fixed trees are (2991,3447,29327,29783,31015). Their exact symmetric-difference half-count distance matrix is

```
0 3 3 6 3
3 0 6 3 3
3 6 0 3 3
6 3 3 0 3
3 3 3 3 0
```

For a matroid basis graph this half-count is the physical graph distance, although only its elementary lower bound is needed. Directly count set bits of the xor of each pair; the generation and fixed-mask test are in the earlier replay. No matching search or assumption of connectivity is needed for this final contradiction. In fact, for every nonzero translation there is at least one tree it moves by more than one physical exchange; the result does not exclude exchange at some states, state-dependent rules, or the abstract twisted C6 torsor itself.

The conceptual link to the comparison triangles and coherence loops is that the triple sum is a *single common displacement*, so its three-edge realization must work at every starting state. A local path from the origin is not a translation action. The decisive mark is the opposite pair 2f,-2f, not only the existence of a route from zero to f.
