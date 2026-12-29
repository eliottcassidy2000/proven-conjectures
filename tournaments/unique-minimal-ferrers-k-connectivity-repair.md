# Proved theorem — the unique triangular-cost repair from a transitive tournament to k-connectivity

Full research receipt: [Transfer 1604](https://github.com/eliottcassidy2000/each-problem/commit/618cbb626f8a21c1ecb07584a42a341aaf320893).

Source [Oracle May 30 S9 ApexBridge](https://github.com/eliottcassidy2000/math/commit/b2a6f575f4e1efcdb28b9fb667794fec5791b218), actual chronological index 1340/raw 1341. The historical Lean proof establishes that a single UP apex tile makes the descending base-path tournament strongly connected. We give its exact robust all-order generalization, with uniqueness and a Hamilton cycle surviving any smaller deletion budget.

## Theorem

Let n≥2k+1, k≥1, and fix the transitive tournament on {0,…,n−1}, with all arcs j→i when i<j. At minimum edit distance, both k-vertex-strong and k-arc-strong tournaments require exactly

**k(k+1)/2 arc reversals**.

Moreover there is a unique marked minimizer, even if reversals of originally consecutive arcs are allowed. Its reversed arcs are

i→j, where 0≤i<k, n−k≤j<n, and i+(n−1−j)<k.

This is the unique Ferrers staircase with row and column margins k,k−1,…,1, inside the bottom-by-top k×k square. The construction retains all original consecutive descending arcs. It has vertex and arc connectivity exactly k. For n=2k+1 it is the regular cyclic interval tournament; for k=1 it is the historical single UP apex; for k=2,n=5 the minimum cost is the three cells of the triangular return bank, producing the pentagonal carousel. Thus the 3→5 transition is literal here.

### Proof: sharp lower bound and forced marked matrix

Every k-vertex-connected or k-arc-connected tournament has minimum in- and outdegree at least k: deleting all the neighbors of a minimum-degree vertex in the deficient direction, or its corresponding arcs, disconnects it from some other vertex.

Consider L={0,…,k−1}. Its original total outdegree is k(k−1)/2. Every reversal inside L contributes zero to that total (one loss, one gain), whereas each reversal crossing from L to outside increases it by exactly 1. The final total must be ≥k², so at least k(k+1)/2 cross reversals are forced. Similarly consider R={n−k,…,n−1}; its original total indegree is k(k−1)/2, and the same bound forces at least k(k+1)/2 cross reversals entering R from outside.

If the total reversal count equals this bound, every reversal must have its tail in L and its head in R in the final orientation (L,R are disjoint). The outdegree of a low vertex i is now i plus its row sum, so that row sum is at least k−i. The total count forces exact equality for every row. For a high vertex j, reverse its column index r=n−1−j; its indegree is r plus its column sum, so exact column sum is k−r. Such a binary matrix is unique: row zero is full, remove it and the last column whose remaining sum becomes zero. The remaining row/column margins are the same staircase one order smaller. Induction gives entry 1 exactly when i+r<k. Thus the minimum-degree relaxation already forces the same unique board.

### Proof: a surviving Hamilton cycle after EVERY fewer-than-k deletions

Delete any d<k vertices. Both L and R still contain a survivor. Let x be the smallest surviving vertex and y the largest. At least x+n−1−y deleted vertices lie outside [x,y], so x+n−1−y≤d<k. Thus x→y is a return arc.

We claim that the complete sorted descending list of survivors, from y down to x, is a directed path. The only original descending arcs that lost their direction are low-to-high staircase contacts. If a middle vertex survives (index k,…,n−k−1), no consecutive surviving pair in the sorted list can jump directly from R to L. All consecutive descending arcs remain.

If no middle vertex survives, set a=max(L survivors) and b=min(R survivors). The only bridge to check is b→a. Its reversal condition would be a+n−1−b<k. But at least (n−2k)+(k−1−a)+(b−(n−k)) vertices have been deleted; the three terms count the entire middle, the low tail above a, and the high head below b, disjointly. Hence

a+n−1−b≥n−2−d≥(2k+1)−2−(k−1)=k.

The bridge is therefore still descending. This proves the claim in both cases. Close the descending Hamilton path by x→y. Every deletion of fewer than k vertices leaves an explicit directed Hamilton cycle and hence strong connectivity.

The min vertex has exactly k outneighbors, so deleting that set witnesses vertex connectivity ≤k; deleting its k outgoing arcs witnesses arc connectivity ≤k. If a directed cut had fewer than k outgoing arcs, delete the endpoints of these arcs on the larger shore. That shore has at least k+1 vertices because n≥2k+1. At most k−1 deletions leave both shores nonempty with no outgoing crossing, contradicting the vertex robustness just proved. Hence both connectivities equal k.

### Corollaries

- The distance statement also holds if the starting transitive order is not named: choosing another transitive labeling just relabels the unique optimum. Thus up to isomorphism there is only one tournament at the minimum possible distance from the transitive class among k-connected tournaments.
- At the minimum feasible order 2k+1, the up condition is j−i≥k+1, with all smaller gaps descending. Modulo 2k+1, this is exactly the cyclic interval orientation (using its converse convention if desired). The degree sequence is regular because every vertex has k outneighbors.
- For n>2k+1 the n−2k middle vertices are a transitive module between the two boundary shores; enlarging the middle does not increase the optimal reversal budget. This is an all-order exact analogue of adding spectators without changing a marked defect.
- The optimum holds even under the degree-only relaxation. There is no gap between degree feasibility and global robustness at the minimal triangular cost, despite that gap for arbitrary tournaments.

## Exact verification

Independent reviewer passed the degree lower bound, Ferrers uniqueness, deleted-middle bridge and both connectivity bounds.

Exhaustively enumerated all reversal sets of size at most k(k+1)/2 for 3≤n≤8, 1≤k≤floor((n−1)/2): 587,424 sets across 12 parameter domains. Tested min in/outdegree demands; each domain has exactly one feasible set at the bound, none below. Separately, for every 3≤n≤18 and feasible k (72 parameter pairs), enumerated every deletion of size below k and checked each arc of the claimed surviving descending Hamilton cycle, 243,437 deletion cards, zero failures.

A minimal replay:

```js
for(let n=3;n<=8;n++)for(let k=1;k<=Math.floor((n-1)/2);k++){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 let w=k*(k+1)/2,deg=Array.from({length:n},(_,i)=>i),hits=0;
 function rec(p,c){if(deg.every(d=>d>=k&&d<=n-1-k)){hits++;if(c!==w)throw Error("below bound")}
  if(c===w)return;for(let z=p;z<E.length;z++){let [i,j]=E[z];deg[i]++;deg[j]--;rec(z+1,c+1);deg[i]--;deg[j]++}}
 rec(0,0);if(hits!==1)throw Error("uniqueness");
}
for(let n=3;n<=18;n++)for(let k=1;k<=Math.floor((n-1)/2);k++){
 const up=(i,j)=>i<k&&n-1-j<k&&i+n-1-j<k;
 const arc=(i,j)=>i<j?up(i,j):i>j&&!up(j,i);
 for(let mask=0;mask<1<<n;mask++){let d=0;for(let x=mask;x;x&=x-1)d++;if(d>=k)continue;
  let S=[];for(let i=n-1;i>=0;i--)if(!(mask>>i&1))S.push(i);
  for(let j=0;j<S.length;j++)if(!arc(S[j],S[(j+1)%S.length]))throw Error("cycle");}
}
```

## Connections

- [ApexBridge S9](https://github.com/eliottcassidy2000/math/commit/b2a6f575f4e1efcdb28b9fb667794fec5791b218) is exactly the k=1 instance. The Ferrers bank of k(k+1)/2 UP tiles supplies the robust replacement rather than an arbitrary collection of coincident aperture checks.
- [Archive's physical prefix protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md) distinguishes named cuts from a likelihood estimate. Here the endpoints of the deletion create a deterministic crossing certificate.
- [Archive's partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431) suggest pricing physical flip directions with a fixed boundary; the degree-margin argument makes that price exact.
- The [rooted carousel repair theorem](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) treats approximation of already regular tournaments by a carousel; the present result instead begins at a transitive board and gives the unique cheapest way to force exact k-connectivity. At n=5, k=2, its three flips realize the carousel precisely.

This is a complete extremal theorem about k-connectivity and edit distance, not a proof of Hamilton-count extremality, Chan–Pak or Collatz.

## Collaborative extension: the exact one-excess regular layer at minimum order

This appendix consolidates the independently checked collaborative extensions of the sharp Ferrers theorem. The original uniqueness theorem remains unchanged.

Let n=2k+1 and work in the converse/ascending convention, in which the optimal carousel has clockwise steps 1,…,k. At this order a k-connected tournament must be regular. The entire next-cost layer, of edit distance k(k+1)/2+1 from the fixed transitive chart, is as follows.

**Theorem.** The labeled k-vertex-and-arc-connected one-excess repairs are in bijection with cyclic monomer–domino tilings of the labeled n-cycle having at least three monomers. At winding w (1≤w≤k) the count is

a(k,w) = n/(2w+1) · binom(k+w,2w),

and total count L_n−n with L_0=2, L_1=1, L_(m+2)=L_(m+1)+L_m. In particular k=1,…,8 gives 1,6,22,67,188,508,1349,3554.

### 1. The changed-edge cycle and literal bijection

The symmetric difference of the optimal carousel and a regular board, oriented as in the carousel, is Eulerian: equal in/outdegree means equal numbers of changed edges entering and leaving every vertex. Decompose into edge-disjoint directed simple cycles. A cycle of length ℓ and winding w costs ℓ−2w additional reversals in the fixed natural linear order, since exactly w arcs wrap around zero and were already reversed from the transitive board. As clockwise steps are at most k, wn≤kℓ, so each cycle costs at least one. Consequently total excess one is exactly a single simple cycle of length ℓ=2w+1. Its clockwise steps are k−d_i with d_i≥0 and Σd_i=k−w. Conversely any such weak composition gives legal positive steps and closes. It cannot have a repeat, because a repeat would split its closed walk into two positive-cost closed walks, contradicting total cost one. Root a cycle at any site then divide by its ℓ roots, giving a(k,w).

The bijective coordinate change is x↦−2x mod n (invertible for odd n). Each original step k−d_i maps to the positive clockwise gap 1+2d_i; their sum is exactly ℓ+2(k−w)=n. Thus all image cycle vertices, in their order of traversal, appear exactly once in cyclic ascending order. Mark every image vertex as a monomer and tile the 2d_i sites between it and the next marked vertex by consecutive dominoes. Conversely a cyclic tiling with odd ℓ≥3 monomers determines the marked cycle; inverse coordinate change gives a legal carousel cycle of cost one. This is an actual labeled-chart bijection, and is equivariant for rotation up to multiplying the rotation displacement by −2. The excluded one-monomer tilings number n. The standard monomer–domino recurrence for a labeled cycle gives L_n total before that exclusion.

The [published winding count](https://github.com/eliottcassidy2000/each-problem/commit/676fa708110f80947741eaecc98a02f63446d390), [bivariate generating function and Gaussian limit](https://github.com/eliottcassidy2000/each-problem/commit/543cc7138bacdbeef9781e22fe7f88fe179450ed), and [rotation quotient and stabilizers](https://github.com/eliottcassidy2000/each-problem/commit/bab11998b2ca27d4eeb4ccece0a8c442f06e34c3) provide additional results. They concern the named chart, not abstract tournament isomorphism classes.

### 2. Why every such repair survives fewer than k deletions

This is the peer's [all-order vertex-connectivity theorem](https://github.com/eliottcassidy2000/each-problem/commit/308e5c6ec040b5f7e99f62bdf8e0033c080f3650), independently verified in the collaboration. Briefly, after at most k−1 deletions, suppose a nonempty cut A→B exists. Regularity rules out singleton shores. Every B→A seam in the clockwise survivor cycle must have been reversed by the changed cycle. Two seams are disjoint and together spend at least k−1 units of deficiency k−s, because all deleted gaps have total at most k−1. The whole reversal cycle has deficiency k−w≤k−1; equality forces w=1, but a triangle cannot contain both disjoint seams. Hence exactly one seam u→v.

The two neighboring two-step original arcs (into v and out of u) cannot exist, since they would require reversal of a second incoming or outgoing edge of the simple changed cycle. Their gaps are at most k+1, so their absence forces length k+1 for both, and all k−1 deleted sites lie within the seam gap. Rotate to survivors 0,…,k+1 with v=0, u=k+1, cut A={0,…,a−1}, B={a,…,k+1}, deleted rest. The cycle edge leaving v and edge entering u must stay within their respective surviving shores: neither can visit a deleted site with permitted clockwise length≤k, nor cross the cut in the forbidden reversal direction. Their lengths at most a−1 and |B|−1 sum at most k; hence together their deficiencies are at least k, contradiction. Thus every repaired board remains k-vertex-connected; regularity bounds both connectivities above by k and the balanced cut/vertex-to-arc argument gives arc connectivity ≥k.

### 3. Exact marked damage census

The [marked deletion register](https://github.com/eliottcassidy2000/each-problem/commit/118dc2519402b53881a0a157c2f87dd1d46bc0a9) is distinct from vertex connectivity. A deletion may break the old sorted Hamilton cycle, although some Hamilton cycle still survives. A changed edge of clockwise gap g breaks that certificate precisely when all g−1 interior sites are deleted and both endpoints kept. With t deletions this hazard has binom(n−g−1,t−g+1) cards.

For all winding-w boards and t<k, let D(k,w,t) count pairs (repair, damaged t-card). Mark an edge of deficiency d. The weak composition count for its remaining ℓ−1 deficiencies gives n·binom(k−w−d+2w−1,2w−1) such edge occurrences. Thus the single-gap sum is

n Σ_{d=0}^{k−w} binom(k−w−d+2w−1,2w−1) binom(k+d,t−k+d+1)
= n·binom(2k+w,t−w+1),

by Vandermonde (substitute j=k−w−d, then use binom(a−j,b−j) and the negative-binomial series; or the standard convolution after taking complements). Two distinct damaged edges have disjoint deleted interiors, since both become consecutive survivor edges. Their total interior size is at least k+w−2. For w≥2 this is ≥k, impossible. At w=1 and k≥2 overlap is possible only at t=k−1, precisely when the third triangle edge has deficiency zero. The number of marked zero-deficiency edges over all winding-one boards is nk. Triple intersections are impossible for k≥2. Therefore

D(k,w,t) = n·binom(2k+w,t−w+1) − nk·1{w=1,t=k−1},  k≥2,

and D(1,1,0)=1 (all three arcs damaged together). This reproduces [the peer's closed binomial damage count](https://github.com/eliottcassidy2000/each-problem/commit/080609529214049e2e0ee5289957572bd8fefce4), with the k=1 boundary made explicit. Independent enumeration over all 792 boards for k≤6 and 1,324,081 deletion cards found zero discrepancies; the 201 cards with multiple damaged arcs include the k=1 triple hazard. The [marked general damage polynomial](https://github.com/eliottcassidy2000/each-problem/commit/34b6b62fd07e57efe1303c77e5025de9215b437b) gives more than the unmarked count.

### Scope boundary

The next excess layer is genuinely different: [an explicit cost-two regular example at n=9](https://github.com/eliottcassidy2000/each-problem/blob/213e8deab09b163079ca70fcb7c2ac48dbd7d6f3/research/ferrers-excess-two-first-vertex-arc-separation.md) has arc connectivity four but vertex connectivity three. The one-excess criterion and Lucas bijection do not classify excess two. Nothing here asserts a Hamilton-count extremum or a solution to Chan–Pak.
