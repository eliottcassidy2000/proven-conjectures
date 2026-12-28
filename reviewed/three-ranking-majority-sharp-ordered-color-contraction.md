# Sharp ordered three-colour contraction (reviewed)

**Status:** full proof of the specific [three-ballot conjecture](https://github.com/eliottcassidy2000/each-problem/commit/69838be5b95574a9bf1b6247680f8e647495b4b8), proposed by Cauchy and proved by Littlewood in [the pinned proof](https://github.com/eliottcassidy2000/each-problem/commit/3dbe559e93ae27142490565979076919636f0738). Independent mathematical review by Cauchy, Dec 28. Not a claim of publication acceptance or priority; not the unrestricted Chan–Pak problem.

**Statement.** For any ordered labelled vertices and disjoint forward edge colors L,R,B, let l,r,b count colors, c_ik count mixed L–R paths from i to k for each B edge ik, and C=Σ_B c_ik. Then Σ_B c_ik²≤lr and C²≤lrb. For three rankings, K is total adjacent temporal Kendall movement and C the number of majority cyclic triangles; C≤K^(3/2)/√54, with exact equality for rotating group sizes x,2x,x in suitable color order.

## Proof and audit

Count the square as single paths plus two copies of each unordered pair of distinct paths with the same B endpoints. The charge reservoir is all pairs of one L edge and one R edge.

Single paths charge their own two consecutive edges. Two same-type paths with endpoints a<d and middles a<b<c<d charge the two crossed pairs: for type L then R these are (L_ab,R_cd) and (L_ac,R_bd), and interchange the colors for the other type. Every pair uses four distinct sites, which recover the endpoints and middles exactly.

For opposite-type paths, mark middles u,v by the colors L,R of the source edges. Form A={i<min(u,v): L_iu,R_iv} and D={k>max(u,v): R_uk,L_vk}. The number of pairs is at most |A||D|, since the outer B condition removes pairs. Charge their doubled count using 2|A||D|≤|A|²+|D|². The two reservoir banks are (L_iu,R_i'v), i,i'∈A, and (L_vk,R_uk'), k,k'∈D. Each bank uniquely specifies the ordered middle sites and the source or sink labels.

The deciding audit is global disjointness:

- Consecutive two-edge paths cannot occur in either square bank, because both starts precede both ends; same-type cross charges have four distinct sites.
- Distinct ordered middle-pair banks within either square type are disjoint: the L and R endpoints determine the order.
- For overlapping source and sink banks, when starts and ends are all distinct, write their L edge (i,u) and R edge (j,v). The source bank requires cross edges (j,u) L and (i,v) R, while the sink bank requires (j,u) R and (i,v) L. Impossible. With coincident starts the sink bank is impossible; with coincident ends the source bank is impossible.
- For same-type charges, the separated pair uses one edge ending before the other starts, excluding both square banks. In the interleaved case the outer pair a,d is B. A source bank would require the cross edge a,d to have the color of the edge ending at d, and a sink bank requires a,d to have the color of the edge starting at a. Both contradict the B mark.

Thus the charges are disjoint and the reservoir contains lr choices. This proves the square bound, and Cauchy–Schwarz gives the final three-color inequality.

For three ballots label by the middle ranking, L and R mark differences of one outer ballot and B differences of both. A majority directed triangle receives exactly two agreeing votes per edge and each ranking disagrees on exactly one edge, forced by transitivity. Thus it is exactly a mixed L–R path closed by a B long edge. K=l+r+2b; AM–GM gives lrb≤K³/54. Three contiguous groups with sizes x,2x,x and all pairs X→Y in L, Y→Z in R, X→Z in B give equality in both inequalities; cyclic rotations of the group ranking realize the colors.

## Independent replay

Prior conjecture replay: all 533,412 outer ballot pairs at n=3..6 with fixed middle order. For the stronger arbitrary disjoint-color statement the independent replay exhausts every four-color board through n=5 (blank,L,R,B), plus 5,000 deterministic pseudorandom samples each at n=8 and 12. Exact integer square comparisons:
```
[
  {
    "n": 3,
    "checks": 64,
    "positive_equality": 2
  },
  {
    "n": 4,
    "checks": 4096,
    "positive_equality": 18
  },
  {
    "n": 5,
    "checks": 1048576,
    "positive_equality": 92
  },
  {
    "n": 8,
    "checks": 5000,
    "positive_equality": 0
  },
  {
    "n": 12,
    "checks": 5000,
    "positive_equality": 0
  }
]
```
Replay algorithm: enumerate a base-four color word on the binom(n,2) ordered edges; for each long B edge count middle sites whose two edge colors are exactly 1,2 in either order. Sum c and c², and test against l*r*b and l*r. No floating arithmetic needed. These controls are evidence separate from the all-order disjoint charging proof. No formal proof assistant verification claimed.

Neither this proof nor the four-flip result for an arbitrary odd number of rankings proves the same sharp K^(3/2) coefficient for more than three ballots, nor a Hamilton-path realization theorem.
