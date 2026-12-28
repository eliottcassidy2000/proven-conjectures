# Third nonbinomial monic stratum: excess eight and prime 149
Status: complete scoped theorem, independent seminar review by two separate agents on 2026-12-28. Not a proof of Chan–Pak or a historical priority claim. The earlier exact six-site table is in [the reviewed first two monic strata](https://github.com/eliottcassidy2000/proven-conjectures/blob/70cb0bf0c203207901362844ae315e70ba2bd039/reviewed/chan-pak-monic-first-two-defect-strata.md).

The first two monic-gap classifiers use unique maximum pack of r triangles
and c_(r−1)−r=4 or 7. Now suppose this excess is 8.

Every nonuniform pair of packed triangles contributes at least four
extra (r−1)-packs, with disjoint contributions for distinct pairs. No
single local pair has excess eight in the 510-board table under uniqueness.
For one pair, excess 4 or 7 are the only possibilities below eight; the
majority quotient is transitive by the earlier matching proof, and
one-return with any singleton in the interval adds at least five.
Two same-endpoint returns with a singleton inside produces at least
two new mixed triangles (one for each return) rather than one.
Consequently one defective pair cannot give exactly eight.
For zero defective pairs the excess is zero or at least nine.
Thus there are exactly two distinct defective pairs, each a single return.

Form majority quotient by contracting packed triangles. A cyclic triple
with three packed blocks, at most two forbidden majority contacts across
two distinct pairs, admits three disjoint lifted cyclic triangles:
choose a perfect matching across each of two constrained sides
independently, then the third side has all edges. If only one side
is constrained, choose its matching followed by any other.
Any cyclic triple containing two packed blocks and a singleton has
at least eight lifted triangles and hence additional extra packs
beyond the two local ledgers if its pair is defective, or nine
extras if it is not. Cyclic triples with zero or one packed block
contradict maximality or uniqueness. So majority quotient transitive.
A singleton strictly inside either return interval would give
a new mixed triangle beyond the eight local extras; impossible.

If the two defective pairs share one packed block, their two actual
return endpoints there must coincide as a vertex. Otherwise for each
local single return choose the mixed triangle meeting the common block
only at its named return endpoint: such a triangle exists because
the other packed triangle has an oriented predecessor/successor.
Those two triangles are disjoint (distinct common-block vertices,
and disjoint other blocks), and together with all r−3 unchanged
triangles give a ninth extra (r−1)-pack. Therefore either the defective
pairs are vertex-disjoint at the block level, or they share exactly
one actual vertex in the common block.

Conversely two distinct single returns satisfying these restrictions
give a unique maximum pack: every cross-block cycle must use at least
one return. If the pairs are disjoint, a pack with both returns
touches ≥4 triangle blocks and has at most two mixed cycles, so loses
at least two in packing degree. If pairs share one literal endpoint,
at most one mixed cycle appears in a pack, and using both returns
touches ≥3 packed blocks, also losing at least two. Thus an extra
(r−1)-pack must arise from just one cross cycle touching just its
two endpoint triangles. Since no singleton lies inside that return
interval, these are exactly the four local odd cycles per return,
giving exact excess eight.

## Prime Hamilton path count consequence
Singleton spectators outside the return intervals are in
trivial SCCs and do not affect H. Any triangle block not incident
to either return has uniform external contact and a cyclic rotation
automorphism of order 3. The independent unmarked triangle rotations
act freely on ordered Hamilton paths, so 3^(r−u)|H where u is the
number of distinct endpoint blocks (3 or 4). Hence prime H requires
r=u, since minimum H≥3^r from the unique pack, and u≤4.
If r=3, the shared endpoint may be normalized to label 0 of the
shared triangle; rotations of other triangles normalize their endpoints
too. There are three possible distinct pairs of ordered block indices,
yielding H=111 for adjacent return intervals and H=149 for either
common-head/common-tail arrangement. Verified by exact path DP.
If r=4 and pairs disjoint there are precisely three unordered matchings
of four ordered blocks. Up to internal triangle rotations they have H
289, 1593, 2169 (exact path DP); all composite. If r=4 and shared
then an unmarked triangle rotation already divides H by3.
Thus **149 is the only prime H in the monic excess-eight stratum**
and no H=7p with prime p occurs: r>u implies 3|H and H≥3^r>21;
the finite r=u H values listed above are not divisible by 7.
This does not say no multiples of seven occur: larger r examples
include 7371,16443,19593, all composite with other factors.


## Replay of the six minimal prime candidates
The two independent reviews confirm the majority-quotient, singleton and
shared-literal-vertex necessity and sufficiency; one also independently
replayed 1,458 rank-three/rank-four two-pair boards. The following smaller
self-contained replay prices only the six cases necessary for the prime
classification.
```python
from itertools import combinations
def hp(A):
    n=len(A); dp=[[0]*n for _ in range(1<<n)]
    for i in range(n): dp[1<<i][i]=1
    for m in range(1,1<<n):
        for i,f in enumerate(dp[m]):
            if not f: continue
            dest=A[i]&~m
            while dest:
                bit=dest&-dest;dest-=bit
                j=bit.bit_length()-1
                dp[m|bit][j]+=f
    return sum(dp[-1])
for r in (3,4):
    for e,f in combinations(combinations(range(r),2),2):
        if len(set(e+f))!=r:continue
        A=[0]*(3*r)
        for a,b in combinations(range(3*r),2):
            if a//3!=b//3 or (a+1)%3==b%3:
                A[a]|=1<<b
            else:
                A[b]|=1<<a
        for a,b in (e,f):
            A[3*a]^=1<<(3*b); A[3*b]^=1<<(3*a)
        print(r,e,f,hp(A))
```
Expected: rank three 149,111,149 and rank four 289,1593,2169. Every
prime candidate has r equal to the number of endpoint blocks by the
free rotation argument. Formalization and journal review not claimed.
