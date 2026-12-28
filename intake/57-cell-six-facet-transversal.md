# Intake: the 57-cell translated six-facet obstruction has transversal number 18

**Scope.** Fix the 57 left cosets and the 342 six-facet sets in the [pinned PSL(2,19) obstruction orbit](https://github.com/eliottcassidy2000/each-problem/commit/f088f6369c4db7a171a8a2f169ddd92eba559a92). The least subset meeting every one of those sets has 18 elements. This is not an existence theorem for a double cover with 18 failed facets and is unrelated to the existence of a degree-57 Moore graph except as a comparison of finite carriers.

**Proof.** A listed 18-set is literally checked against every translated set. The lower certificate fixes one selected facet by transitivity, then exhausts all available-facet choices at budget 17, using either a hit on a named pentagon or both of its sixth facets. The upper-gain and disjoint-set pruning rules are proved in the [first certificate](https://github.com/eliottcassidy2000/each-problem/commit/ea3437595f227b82c21ade82aa0cf7928319f1f3).

**Second replay.** The [ordinary single-edge branch](https://github.com/eliottcassidy2000/each-problem/commit/bfc06176a914e9ca8bfeed7601de789c0243e9e6) never forms paired pentagons and reaches the same result. At budget 17 the respective exact rejection counts are 1,238,295 and 1,701,556 nodes. Both use the same pinned coset enumeration. A valid 17-set, a mismatch of the incidence orbit, or an invalid pruning inequality would falsify the result.

**Status.** Complete exact finite argument with two replay routes. These are checks within the project, not external referee review or formal verification. Credit: the earlier spectral bound and pinned orbit construction above; AI-assisted combinatorial and computational follow-through.
