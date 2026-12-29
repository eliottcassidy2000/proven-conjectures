# Two-staircase boundary: universal degree cap and exact quartic sector

Resolves the all-order cap and boundary correction questions from [archived April 4 S4](https://github.com/eliottcassidy2000/math/commit/3caa3c6cf42f1386ae2d668d8b5fad95d4607255). [Full formula, independent audit and DP replay through n=9](https://github.com/eliottcassidy2000/each-problem/commit/50a45cf56192b65904e98ea4b9991cebaac347fd).

On n vertices with adjacent spine fixed, call free arcs incident to outer labels 0,n−1 boundary variables; the common arc is apex. For arbitrary inner tournament the Hamilton path polynomial has boundary-degree at most four, and any coefficient involving apex has boundary-degree at most three. Each outer vertex has at most two path edges and the apex consumes one at each. Every quartic coefficient is nonnegative for fixed inner tournament: both outer vertices must use one incoming and one outgoing marked contact, giving precisely two marked increasing factors and hence positive sign.

For the pure boundary (transitive inner), exact degree four holds at all n≥5. Its nonzero quartic supports choose two free nonapex contacts at each endpoint with at most one common inner neighbor. This gives exactly
    binom(n−3,2)^2 − binom(n−4,2)
supports. Two common inner neighbors would create a marked cycle, impossible in one Hamilton path.

For one common inner neighbor the marks form one length-four path block. With u isolated labels strictly between its ends, coefficient is 2^u+[u=0]. For four distinct inner endpoints in their sorted order, let A,B,C be the gap counts. The three possible pairings give respectively:

- separated: (2^A+[A=0])(2^C+[C=0]);
- crossing: [A=0]2^C + 2^A[C=0] + 2^(A+C+1)3^B;
- nested: 2^(A+C+1)(1+3^B).

All are positive by counting the admissible orientations and relative orders of the marked path blocks, assigning each remaining inner site to any eligible increasing segment.

For arbitrary inner T, sum over both orders u,v of the outer vertices and partitions of T's sites into three ordered directed paths P,Q,R, admitting empty chunks. Multiply the boundary contacts end(P)→u if P nonempty; u→start(Q) and end(Q)→v if Q nonempty, or u→v if Q empty; and v→start(R) if R nonempty. Each full Hamilton path has a unique such split. Thus this finite marked endpoint response computes the entire boundary correction and gives the source/sink identity H(inner,0)=H(T). It is not a claim of efficient scalar recovery or unrestricted Chan–Pak.
