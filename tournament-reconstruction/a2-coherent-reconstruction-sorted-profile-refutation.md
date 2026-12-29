# A² tournament reconstruction: exact coherent theorem and sorted-profile refutation

**Status:** proved for the coherent matrix; disproved for the literal and double-sorted row interpretations of the archived A² completeness claim. Independently reviewed.

Original archived statement: [S30 merged paper, section 8](https://github.com/eliottcassidy2000/math/commit/4583146c349a04fc4c4eae5941801ef3a199aadb). Historical [implementation](https://github.com/eliottcassidy2000/math/blob/9ec3625aed618685ab20a2ca4fe28e79f8263277/04-computation/a2_applications_s339.py) sorts whole rows without preserving a coherent row/column relabeling. [Full proof, witnesses and infinite family](https://github.com/eliottcassidy2000/each-problem/commit/5452f3c8638e6ff38e36cbfed829dbc4aa80f77e).

For any tournament adjacency matrix A, let M=A² and d=A1. From A+Aᵀ=J−I one gets
`M−Mᵀ=d1ᵀ−1dᵀ+Aᵀ−A.`
The i-th row sum is (n−2)(d_i−(n−1)/2). For n≥3 recover d, then for i≠j recover A_ij=[1+d_i−d_j−(M_ij−M_ji)]/2. Small n≤2 have unique classes. Thus the full coherently indexed M is a complete tournament isomorphism invariant, with explicit equivariant inverse.

Sorting only row vectors while retaining the original column positions fails to be an invariant even for a transitive three-vertex tournament: its unique square entry 1 moves to another column when sink and middle labels are exchanged.

The valid invariant defined by sorting entries in each row and then sorting the rows already fails at order seven. Two matrices are:
```
A          B
0010011    0100011
1000010    0010010
0100100    1000100
1110000    1110000
1101000    1101000
0011100    0011100
0111110    0111110
```
Their named sorted square-row signatures agree except that entries 1 and 2 exchange (zero-based). All seven signatures are distinct, so an isomorphism would have to swap these vertices and fix the others; A[1,4]=0 differs from B[2,4]=1. Hence they have identical double-sorted fingerprints but are nonisomorphic. Independent exhaustive replay finds no such collision through six, accounting for all 33,867 labeled tournaments at orders 1–6.

The linked proof also gives strong regular collisions at every order 35t, t positive odd, by distinct placements of seven-site regular blocks inside a cyclic five-base. This completes the precise reconstruction/refutation question for the three representations considered; it is not a claim about other A²-derived features or unrestricted Chan–Pak.
