# Spine-fixed Hamilton polynomial: exact degree and disjoint quadratic law

Resolves the two open questions in [archived S28](https://github.com/eliottcassidy2000/math/commit/2960a2a515c189c0129a5383eb2e3c42eab00f24): the disjoint-pair coefficient and the degree jump from orders 5 and 6 to 7. [Full proof, independent audit, and 840 exact disjoint-pair DP checks](https://github.com/eliottcassidy2000/each-problem/commit/6713c2391d00200424227aef61bcf207f33ef6fb).

Fix the transitive tournament on labels 0,...,n−1, arcs directed upward, and keep all adjacent spine arcs forward. For each free arc (a,b), b−a>=2, Boolean variable x_ab reverses it. Let H be the multilinear Hamilton path polynomial.

For a marked support E, its coefficient equals the signed count of permutations that use every edge of E as adjacency, all other adjacencies increasing, with weight (−1)^(number of marked increasing adjacencies). This follows from each backward factor x and each forward factor 1−x. Consequently E must be a linear forest. Contract its path blocks, choose each orientation, and count signed orders of blocks with previous end smaller than next start. This works at all degrees.

**Exact degree:** for every n>=4, deg H=2 floor((n−1)/2), with degree one at n=3 and zero at n<=2. At degree n−1 the only possible support is a spanning path. For even n the two orientations have opposite signs and cancel. For odd n>=5 the free spanning path listing even indices and then odd indices gives two equal signed contributions. For even n>=6 do this on the first n−1 vertices and leave the largest singleton; it must come last, so two equal signed contributions survive at degree n−2. At n=4 the two-edge path 2–0–3, preceded by singleton1, gives coefficient −2. This proves the parity degree law.

**Disjoint quadratic:** e=(a,b),f=(c,d), a<c, four distinct endpoints, free gaps.

- a<b<c<d: c_ef=2^(b−a−1+d−c−1).
- a<c<b<d, with A=c−a−1,B=b−c−1,C=d−b−1: c_ef=2^(A+C+1)3^B−[C=0]2^A−[A=0]2^C.
- a<c<d<b, with A=c−a−1,B=d−c−1,C=b−d−1: c_ef=2^(A+C+1)(3^B−1).

Proof count: both marked backward arcs create three increasing segments; both descent orders are possible in the overlap cases, and each named open-gap site has respectively 2,3,2 segment choices. Separated intervals permit one descent order with independent binary placement of interior sites. A singly backward path contributes negatively only if it uses the other marked arc forward; crossing terms are exactly the indicated zero-gap cases, and nesting subtracts 2^(A+C+1). The full placement proof and exhaustive finite checks are in the linked research note.

These are unconditional statements about the literal fixed-spine polynomial, not the unrestricted arbitrary base-board polynomial, a full classification of its nonzero forests, or a proof of Chan–Pak.
