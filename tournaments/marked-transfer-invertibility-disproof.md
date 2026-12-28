# Archived universal marked transfer invertibility is false at every order n>=6

**Status: unconditional disproof of an internal mathematical conjecture.** The original archived question is in [Opus S35c7](https://github.com/eliottcassidy2000/math/commit/0110a98c1321db9b5853129aceda7a37f58191b0). Shannon discovered and proved the counterfamily in [Transfer 418](https://github.com/eliottcassidy2000/each-problem/commit/a5b4c6a609afa3851dd7f24b55ef3e0499f1784b); Kaczynski independently audited the algebra and full labelled census. This does not disprove any general theorem about all Hamilton paths, nor settle Chan–Pak.

## Definition and counterexample
For distinct a,b define the symmetric marked transfer M_ab as the sum over subsets S of vertices other than a,b, of (-1)^|S| times the number of Hamilton paths on S∪{a} ending at a times the number on its complementary shore ∪{b} starting at b. At a=b partition the other vertices instead. This diagonal counts signed positions of a in whole Hamilton paths.

Take the Paley tournament on Z/7 with steps {1,2,4}, delete 0, and order the remaining vertices. Its outgoing bitmasks are [22,44,24,49,34,5]. Direct subset path DP gives H=45, ending column E=(6,6,9,6,9,9), beginning column B=(9,9,6,9,6,6), and
M=3J−6 diag(0,0,1,0,1,1).
Its kernel is the two-dimensional space supported on {0,1,3} with sum zero. The endpoint columns annihilate it. This single matrix already refutes universal invertibility.

## Every larger order
For an ordered join A→B the full M is
[H_B M_A, (-1)^(|A|-1) E_A B_B^T;
 (-1)^(|A|-1) B_B E_A^T, (-1)^|A| H_A M_B].
Indeed when both marks are on one block, the other block must lie wholly on the compatible side and contributes its Hamilton count; when the two marks span the blocks, the entire cut is forced to separate A and B. For multiple ordered blocks only adjacent-block cross terms survive (a nonadjacent intermediate block cannot belong to either marked path). This holds on the diagonal as well. Repeating the six-site block r times and adding k singleton blocks therefore preserves r copies of the displayed two-dimensional kernel.

For exact nullity, normalize by the product of block Hamilton counts, quotient by those kernels via their real orthogonal complements, and put D=M/45, e=E/45, b=B/45 in a surviving six-site block. Direct solution Mx=E gives sum x=2, x_i=-1/2 on {2,4,5}, sum on {0,1,3}=7/2. Solving Mx=B gives sum x=3, x_i=1/2 on {2,4,5}, sum on {0,1,3}=3/2. Hence e^TD^-1e=1/6, b^TD^-1b=e^TD^-1b=1/2. All founder block signs are positive. Successive Schur complements give effective outgoing reads t_1=1/6 and t_(j+1)=1/6+t_j/(4-2t_j), by the rank-one inverse formula. For 0<=t<=1/3 the next read is at most 1/6+1/10<1/3; the pivot determinant multiplier 1-t/2 is positive, so no new kernel occurs. Singleton padding starts with pivot 1-t_r>0 and alternating signs thereafter; the next pivot magnitude is 1+1/|previous pivot|, so none is zero. Thus nullity is exactly 2r. Choose r=floor(n/6), k=n-6r to obtain a singular matrix at every n>=6.

## Independent finite audit
Recomputed all integer transfer matrices using endpoint subset DP and all determinants with fraction-free Bareiss elimination. Counts (singular, nonzero odd, nonzero even) are:
n2 (0,0,2); n3 (0,8,0); n4 (0,24,40); n5 (0,784,240); n6 (240,12480,20048).
All match Shannon's census. The Paley deletion has automorphism group size3 (confirmed earlier by the explicit permutation census in [the distinct self-flip obstruction](https://github.com/eliottcassidy2000/each-problem/commit/ba730c8a25fd6e4d9bfccd2cad3caff46ac1ac9b)), so its labeled orbit has 720/3=240 elements. Rank is isomorphism-invariant, and this accounts for every singular six-site board. The counterexample is therefore minimal in order, unique up to isomorphism at that order, and yields the stated unbounded nullity family. Strong singular boards of every larger order are not asserted.

This is the checked resolution of the explicit archived invertibility conjecture, credited to Shannon for the counterfamily.