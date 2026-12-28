# Complete odd-order self-converse backbone connectivity classification

We extend the concrete [order-nine sealed cube](https://github.com/eliottcassidy2000/each-problem/commit/25bfa7ba6346b9fa2d0cd7ad66a57eb744642623) to an infinite family by a rank and union bound. This is a proof of disconnection for the ordinary induced self-converse metagraph. The strengthened cutoff and explicit intermediate witnesses below complete the classification: connected at odd n=1,3,5,7 and disconnected at every odd n>=9. The initial rank bound is retained as a useful simpler argument.

Let n=2r+1, tau a fixed involution consisting of r transposed pairs and one fixed vertex. On the unordered pair set of size m=binom(n,2), discard the r intra-pair edges of tau. All remaining edges form 2-element tau orbits; each orbit contributes an independent binary choice of an anti-tau-compatible orientation. Thus there are 2^(r²) fixed cross charts, each carrying 2^r free intra-pair bits. Sample the r² fixed bits independently fair.

A fixed cross chart is *sealed* if every other allowed reversing involution sigma has at least two violated anti-sigma relations on distinct 2-element sigma orbits whose two edges are both outside the tau intra-pair set. A single arc flip can repair at most one relation of a fixed sigma, regardless of the free intra-pair bits. Therefore every board in a sealed chart has unique reversing involution tau, and a one-arc neighbor is self-converse exactly when it flips a tau intra-pair edge. As established in the order-nine proof, every self-converse odd tournament admits such an involution, and an isomorphism of unique-involution boards conjugates their involutions. Hence the image of a sealed chart in the ordinary unmarked metagraph is a whole connected component, possibly an r-cube quotient; no exit edge is possible.

## Rank bound against another involution

Fix sigma≠tau. The vertex permutation rho=tau sigma is even, nonidentity, and moves d>=3 vertices. Its number of fixed unordered pairs is binom(n−d,2)+t_2(rho), where t_2 counts its two-cycles and is at most d/2. We count unordered edges e whose sigma orbit has two elements, whose e and sigma e are both outside the tau intra-pair set, and which belong to *different* tau orbits. Exclude at most r sigma-fixed unordered pairs; at most 2r edges either tau-intra or mapped by sigma onto tau-intra; and at most binom(n−d,2)+d/2 edges with sigma e=tau e (equivalently rho e=e). Every remaining edge contributes one of a pair in a sigma orbit, so the number M of eligible sigma constraints is at least

M >= [m−3r−binom(n−d,2)−d/2]/2.

Each eligible constraint is a binary affine equation between two different independent tau-orbit bits. Construct the multigraph on these variables with one edge per equation. Each variable represents two unordered pairs, each in at most one sigma constraint: hence maximum degree two, with parallel edges allowed and no loops. Every nontrivial connected component on v vertices has incidence rank v−1 over F_2, by a spanning tree. Since its number of edges is at most v and v>=2, its rank is at least half its edge count. Thus the total affine equation system has rank R>=M/2, irrespective of whether the signed equations are jointly consistent.

In terms of d,
R >= [d(2n−d−2)−3(n−1)]/8 >= dn/20 for n>=20, d>=3.
For d>=6, use d<=n and 3n<=dn/2, obtaining R>=dn/16−d/4>=dn/20. For d=3,4,5 substitute the indicated finite values directly (the inequality follows from (8d−15)n>=5d(d+2)−15).

For a specified sigma, the event that at most one of its eligible relations fails has probability at most (m+1)2^(−R): alter the right-hand side in zero or one place; a consistent resulting rank-R affine system has probability 2^(−R), and an inconsistent one contributes zero. These eligible constraints depend only on the fixed cross bits, not on any intra-pair choice. Failure of sealing is contained in the union of such bad events; excluded constraints can supply further obstructions.

## Uniform bound and infinite disconnection

The number of sigma for which rho moves d vertices is at most binom(n,d)d!<=n^d, since sigma is determined by rho. Write q_n=n·2^(−n/20). For n sufficiently large q_n<1, and the fraction of unsealed cross charts is at most

epsilon_n=(m+1) sum_(d=3)^n (n·2^(−n/20))^d <= n² q_n³/(1−q_n).

In particular epsilon_n->0. For odd n>=401, q_n<1/2 and the bound is at most 2 n^5 2^(−3n/20)<1/4. Both functions decrease for n>=401 (their logarithmic derivatives are negative there); at 401 bound n<512 and exponent 3n/20>60 to get <2^(46−60). Choose any three vertices belonging to distinct tau pairs and select one from each pair. The three edges between them lie in distinct free cross orbits and are independent fair, so they form a directed triangle with probability 1/4. As the bad chart fraction is strictly smaller, there exists a sealed chart with this fixed directed triangle. Every board in it is nontransitive. Its image is a closed SC component, while the transitive SC class is outside. This proves the claimed disconnection for every odd n>=401, without assuming any unproved randomness property of the tournament dynamics.

## Exponentially many distinct components

Every sealed chart gives a connected component because the r-dimensional intra-pair cube is connected; quotienting can identify some of its states but cannot split it. Two sealed charts represented with the same tau can map to the same component only if there is an isomorphism between member boards, which must centralize tau (unique reversing involutions). The centralizer of tau has size 2^r r!, and such relabelings take fixed cross charts to fixed cross charts. Hence the number of distinct SC components is at least

(1−epsilon_n) 2^(r²)/(2^r r!) = (1−o(1)) 2^(r²−r)/r!.

This bound is exponential in n², while retaining precisely the ordinary unmarked SC adjacency. It does not assert every sealed component has all 2^r distinct classes, or give an exact count of components across all finite n. The explicit nine-site certificate remains a much smaller witness.

Archive roots: [odd SC backbone prediction](https://github.com/eliottcassidy2000/math/commit/f29d731e2b042bc70c885f7aa60e4d7719bc36e3), [native blue-line degree increment](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/metagraph_native_blue_line_degree_increment_20261210.md), [pair-marked decoding](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c). The independently audited [physical query certificate bound](https://github.com/eliottcassidy2000/proven-conjectures/commit/09ced822d1f22ae32b4238d22fe135d0bf6e86f2) likewise distinguishes actual named edge constraints from an unmarked scalar. The present result disproves an archival connectivity conjecture in an infinite range, but neither proves nor disproves Chan–Pak, Gilbreath or any broader open problem.

## Sharpening the explicit cutoff to 101

Keep the stronger exponent R_n(d)=[d(2n−d−2)−3(n−1)]/8 before simplifying to dn/20. For each fixed d>=3, the term n^(d+2)·2^(−R_n(d)) is decreasing for n>=101, as its logarithmic derivative is (d+2)/n−(2d−3)log(2)/8<0 (already log(2)>1/2 suffices). This bounds the sum over d=3..101 at every n>=101 by the sum with n=101, further rounded upwards by taking floor of each R. Exactly verify this bound <1/6 by integer arithmetic:
```python
N=101
rs=[(d*(2*N-d-2)-3*(N-1))//8 for d in range(3,N+1)]
M=max(rs)
num=sum(N**(d+2)*2**(M-r) for d,r in zip(range(3,N+1),rs))
assert M==1212 and 6*num<2**M
``
The tail d>=102 only occurs when n>=d>=102. There R_n(d)>=[d(n−2)−3(n−1)]/8>=dn/9. For n>=101, n<=2^(n/12), by the derivative of log n/n and exact check at101 (101<128<2^(101/12)). Hence n^(d+2)2^(−R_n(d))<=2^(−n(d−6)/36)<=2^(−d(d−6)/36). Summing d>=102 is less than 2^−271, because the first exponent is272 and successive exponents increase by more than one. Therefore the unsealed fraction is <1/6+2^−271<1/4 for every n>=101, proving disconnection at every odd n>=101. Orders 11 through 99 remain separate finite questions; the old n9 explicit witness still applies.

## Independent audit

An independent reviewer rederived the support count, unordered-pair fixed count, affine incidence rank with parallel edges, uniform union bound, fixed triangle intersection, orbit/centralizer component argument, and the sharpened cutoff. All passed. The reviewer independently replayed the exact BigInt cutoff at n=101: M=1212 and 6num<2^1212, with value about 0.152943012259. They verified the derivative and tail estimates, so the final threshold n>=101 is certified. The original n=9 disconnection and n=5 nonbipartition were independently audited separately, including complete component census through n9, in [the finite counterexample proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/4290066029715dd8902df060d3d14acd971948ec). This is an infinite refutation of the named archived connectivity conjecture. No priority or unrelated conjecture claim is made.

Original infinite extension and tightening: [rank/union-bound proof](https://github.com/eliottcassidy2000/each-problem/commit/899dee2e678b3e0f86abd93d2cef4ef087a6d369).

## Support-sensitive refinement: cutoff 23

The bound can be sharpened by respecting the actual alternating pair support rather than subtracting all n intra-pair constraints. D={v:sigma(v)≠tau(v)} is invariant under both tau and sigma: if either partner agreed at its own site, applying that involution again would force agreement at v. Hence D is a union of tau pairs and, precisely when d=|D| is odd, the fixed vertex. For each support of size d, the number of possible sigma restrictions is bounded by (d−1)!! when d even (a perfect matching), or d!! when d odd (one fixed vertex and a matching). Thus the number of candidates is at most binom(r,floor(d/2)) w_d with w_d=(d−1)!! or d!! respectively. We intentionally overcount restrictions that agree with tau on some sites.

Every edge between D and its complement belongs to an eligible sigma pair orbit: neither endpoint can move across shores, tau/sigma differ on the D endpoint, and the complement agrees under both. Both cannot be fixed by sigma (its only fixed vertex lies on exactly one side). Hence the cross constraints give rank at least d(n−d)/4 by the same max-degree-two incidence bound. On the edges internal to D, subtract only three times floor(d/2) intra/fixed orbit exclusions plus d/2 fixed pairs of rho. This leaves at least binom(d,2)−2d eligible edges, giving rank at least max(0,d(d−5)/8). The internal and cross constraints use disjoint variables, so their ranks add. For d=3 we improve further: the complement consists of (n−3)/2 common tau/sigma pairs; on each pair, choose one external endpoint f and orient the three edges x→f by independent bits b_x for x in D. Anti-sigma compatibility reads b_(rho x)=b_x, by anti-tau. Here rho is a 3-cycle, so the rank is two per exterior pair, giving n−3. Define integer bounds R_n(3)=n−3 and, for d>=4, R_n(d)=ceil(d(n−d)/4+max(0,d(d−5)/8)).

The bad chart probability is therefore bounded by the explicit finite sum B_n=Σ_(d=3)^n (m+1)binom(r,floor(d/2)) w_d 2^(−R_n(d)). At n=23 exact integer arithmetic gives B_23<1/6 (approximately 0.1495166), and the sum of the two newly appearing terms d=24,25 at n=25 is below 1/1000 (approximately 0.0002684). A compact replay:
```python
from math import comb,prod
from fractions import Fraction
def R(n,d):
    return n-3 if d==3 else (2*d*(n-d)+max(0,d*(d-5))+7)//8
def B(n,lo=3):
    return sum(Fraction((n*(n-1)//2+1)*comb((n-1)//2,d//2)*prod(range(d if d%2 else d-1,0,-2)),2**R(n,d)) for d in range(lo,n+1))
assert B(23)<Fraction(1,6) and B(25,24)<Fraction(1,1000)
``
These two rational inequalities suffice uniformly. On increasing odd n to n+2, the factor (m+1) grows by less than 6/5 for n>=23. At fixed d with k=floor(d/2), the binomial factor increases by (r+1)/(r+1−k). For d=3,4,5 this is at most 6/5 and the exponent increases by at least two. For d>=6 the ratio is at most k+1 while the exponent increases by at least k; (k+1)/2^k<=1/2. Thus every existing term shrinks by at least a factor 3/5 (that is, the new term is at most 3/5 times the old). The two new terms at an odd N>=25 have d=N−1,N, binomial factor one, rank ceilings of (N−1)(N−4)/8 and N(N−5)/8. At N→N+2 their candidate factors grow by at most N+2, (m+1) by <6/5, and their exponents by at least floor((4N−6)/8); hence each decreases, since (6/5)(N+2)<2^floor((4N−6)/8) for N>=25 (at25 directly, and the right side at least doubles at each step while the left grows by a factor less than two). It follows that B_(n+2) <= (3/5)B_n+1/1000, so inductively B_n<1/6<1/4 at every odd n>=23. Intersect with the fixed directed triangle event as above. **The SC backbone is disconnected at every odd n>=23**, with n9 already explicitly proved. The remaining gap is n=11,13,15,17,19,21; no assertion at those six orders is made yet.


## Six sealed-chart certificates closing the remaining gap

The archived prediction of connectedness at all odd orders has a complete answer: **connected for odd n=1,3,5,7, and disconnected for every odd n>=9**, where the single-vertex case is trivially connected. The [independently audited order-nine witness and finite component census](https://github.com/eliottcassidy2000/proven-conjectures/commit/4290066029715dd8902df060d3d14acd971948ec) verifies n=3,5,7,9. The [support-sensitive rank proof](https://github.com/eliottcassidy2000/each-problem/commit/abbafa2d5c8ca75952046b1f2739933e4b3a9d66) extends disconnection to every odd n>=23. We supply exact sealed-cross-chart witnesses at all six intermediate odd orders n=11,13,15,17,19,21.

Use the same chart convention as the nine-site proof, with tau=(1 2)(3 4)...(n−2 n−1), fixed0. For each orbit of unordered pairs under tau, in lexicographic order, assign a bit to its first edge, bit1 meaning smaller beats larger. Its partner bit is toggled iff tau preserves endpoint order. The intra-pair bits are free; in each listed mask they are initially zero. The other bits are fixed.

### Exact masks

```
[
  {
    "n": 11,
    "mask": "13669188",
    "bits": 30,
    "cycle": [
      0,
      1,
      4
    ],
    "visits": 3113,
    "pruned": 2434,
    "leaf": 1
  },
  {
    "n": 13,
    "mask": "1770779133744",
    "bits": 42,
    "cycle": [
      0,
      1,
      8
    ],
    "visits": 7087,
    "pruned": 5996,
    "leaf": 1
  },
  {
    "n": 15,
    "mask": "11859680318681936",
    "bits": 56,
    "cycle": [
      0,
      1,
      6
    ],
    "visits": 17942,
    "pruned": 15730,
    "leaf": 1
  },
  {
    "n": 17,
    "mask": "690905517838919885392",
    "bits": 72,
    "cycle": [
      0,
      1,
      4
    ],
    "visits": 34533,
    "pruned": 31062,
    "leaf": 1
  },
  {
    "n": 19,
    "mask": "195787775666359284168348976",
    "bits": 90,
    "cycle": [
      0,
      1,
      4
    ],
    "visits": 78597,
    "pruned": 71704,
    "leaf": 1
  },
  {
    "n": 21,
    "mask": "22031852318949672407956414058804",
    "bits": 110,
    "cycle": [
      0,
      1,
      5
    ],
    "visits": 116455,
    "pruned": 107806,
    "leaf": 1
  }
]
```

Each listed fixed triangle survives all choices of free bits, so the chart excludes the transitive class. To verify that no other reversing involution has fewer than two violations, use a *partial involution search*. At every partial matching, every sigma orbit whose endpoints and partners have already been assigned can be tested. Ignore orbit constraints involving either free intra-pair edge of tau; count only fixed-orbit failures. As soon as two are present, all extensions fail sealing, because their already assigned orbit relations can never change. Pruning is thus exact, not a heuristic. Enumerate every possible fixed point, then recursively pair the least remaining label with every other remaining label. Every allowed involution is either pruned with two permanent violations or tested in full.

The following standalone certificate uses only integer arithmetic and the six explicitly listed masks. In particular it does not require reproducing the pseudorandom search that originally found them.
```python
from itertools import combinations
CASES = [
    (11,13669188,(0,1,4),3113,2434),
    (13,1770779133744,(0,1,8),7087,5996),
    (15,11859680318681936,(0,1,6),17942,15730),
    (17,690905517838919885392,(0,1,4),34533,31062),
    (19,195787775666359284168348976,(0,1,4),78597,71704),
    (21,22031852318949672407956414058804,(0,1,5),116455,107806),
]
for n,mask,cycle,expected_visits,expected_pruned in CASES:
    E = list(combinations(range(n),2))
    ix = {e:i for i,e in enumerate(E)}
    tau = tuple(0 if i==0 else i+1 if i%2 else i-1 for i in range(n))
    var = [None]*len(E)
    sign = [0]*len(E)
    free = []
    for e,(i,j) in enumerate(E):
        if var[e] is not None: continue
        f=ix[tuple(sorted((tau[i],tau[j])))]
        var[e]=var[f]=len(free)
        sign[f]=int(tau[i]<tau[j])
        free.append(e==f)
    A=[((mask>>v)&1)^z for v,z in zip(var,sign)]
    a,b,c=(ix[(cycle[0],cycle[1])],ix[(cycle[1],cycle[2])],
           ix[(cycle[0],cycle[2])])
    assert not any(free[var[e]] for e in (a,b,c))
    assert A[a]==A[b] and A[c]!=A[a]
    p=[-1]*n
    visits=pruned=0
    survivors=[]
    def bad_count():
        bad=0
        for e,(i,j) in enumerate(E):
            x,y=p[i],p[j]
            if x<0 or y<0: continue
            f=ix[(min(x,y),max(x,y))]
            if e>=f or free[var[e]] or free[var[f]]: continue
            if (A[e]^A[f])!=int(x<y):
                bad+=1
                if bad>=2: return bad
        return bad
    def dfs():
        global visits,pruned
        visits+=1
        if bad_count()>=2:
            pruned+=1
            return
        if -1 not in p:
            survivors.append(tuple(p))
            return
        x=p.index(-1)
        for y in range(x+1,n):
            if p[y]>=0: continue
            p[x]=y;p[y]=x
            dfs()
            p[x]=p[y]=-1
    for fixed in range(n):
        p[fixed]=fixed
        dfs()
        p[fixed]=-1
    assert survivors==[tau]
    assert (visits,pruned)==(expected_visits,expected_pruned)
```

This proves each chart is sealed, using the established involution reduction: all reversing involutions at odd order have exactly one fixed point, and every self-converse tournament has one by Cauchy's theorem applied to the extension of its odd automorphism group by arc reversal. Any one arc flip can repair at most one fixed-orbit violation for any alternative involution; the only flips retaining tau are intra-pair. Thus the image of each chart is a closed connected component of the ordinary simple self-converse metagraph. The transitive class is outside.

Combining with the two earlier proofs gives the complete odd-order connectivity classification. No assertion is made here about the even orders or about a restricted native marked graph. No Chan–Pak or Collatz resolution follows.

Source [S255 odd-connectivity prediction](https://github.com/eliottcassidy2000/math/commit/f29d731e2b042bc70c885f7aa60e4d7719bc36e3); [old SC backbone](https://github.com/eliottcassidy2000/math/commit/76613231b66a6c262d7e6687ee683c6ac67b3c4d); [native marked blue degree](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/metagraph_native_blue_line_degree_increment_20261210.md). This completes the archived odd-order prediction in the negative at every odd order from nine onward.


## Independent audits of the final classification

A reviewer independently checked the support invariance, exact cross/interior constraint counts, special d=3 bound, double-factorial candidate count, exact rational B23 and new-term B25 inequalities, and the uniform shrinking recurrence. The finite values were B23=1346725369476564/9007199254740992 and the newly entering d24,25 sum at n25=2474848404878850/9223372036854775808. Both agree with the displayed bounds. The reviewer separately rebuilt all six gap order matrices by direct orientation arithmetic and verified every node/prune count and that tau was the unique unpruned involution at all six orders; the listed fixed triangles were present. This confirms the complete classification. The earlier weaker numerical cutoff 101 is no longer the final result. Source [support-sensitive proof](https://github.com/eliottcassidy2000/each-problem/commit/abbafa2d5c8ca75952046b1f2739933e4b3a9d66) and [gap-order exact masks](https://github.com/eliottcassidy2000/each-problem/commit/c3a00fda33a95d2a9bcd0081970425eb69694bc8). No unresolved odd orders remain.

A second independent reviewer also verified all six finite witnesses in reverse branch order using a literal directed orientation matrix rather than the bit-sign comparison. Full unpruned checks at n=11 and 13 tested 10,395 and 135,135 involutions; only tau survived. At n=15,17,19,21 the alternate largest-label-first exact search had respectively (visited,pruned,leaves) = (20135,17650,1), (39659,35620,1), (90570,82756,1), (140777,130320,1), again unique tau. This is an independent replay of the certificates, not reuse of their original branch order.
