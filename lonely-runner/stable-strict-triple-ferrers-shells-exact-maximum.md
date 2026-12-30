# Stable strict-triple deficit shells: classification, generating series and exact lonely-runner value

**Status: proved in the following scope.** For every integer D≥1 and n≥10D+3, the statements apply to all sets of n distinct positive integer speeds with at most D missing strict additive triples from the maximal bound floor((n−1)²/4). This is not a proof of unrestricted Lonely Runner.

Sources: [all-deficit Ferrers proof](https://github.com/eliottcassidy2000/each-problem/commit/697789572dfd2f5d912cf1c86c5045b69eaec8eb), [exact peak and mass theorem](https://github.com/eliottcassidy2000/each-problem/commit/a6b303ee488907f07f5c674e3105b4f5873d7fde). Riemann independently reviewed the exact optimum and independently strengthened the physical window computation in [Transfer 973](https://github.com/eliottcassidy2000/each-problem/commit/af9fcb9779b8e924488a0ea6d39067a8eed7b557). That review directly certifies the first-missing-denominator peak argument; the structural classification proof is reproduced here for independent inspection. Earlier maximal-shell theorem: [Transfer 972](https://github.com/eliottcassidy2000/each-problem/commit/c807ec53aecda75c548221462a7737342b598c5d).

## 1. Full structural proof

For a speed list v_1<...<v_n set d_j=floor((j−1)/2)−#{i<k<j:v_i+v_k=v_j}. Each d_j≥0 by the disjoint-pair matching involution and the total deficit equals Σd_j. At each perfect odd site j, all earlier vertices are matched and thus v_i+v_(j−i)=v_j for every 1≤i≤j−1.

Let T=4D+1, L=n−T. Among the last 2D+2 odd sites at most D are defective. There are adjacent perfect odd sites j,j+2; the first is at least n−4D−3≥5 and the second at least L. Comparing their reflection equations gives v_(k+2)−v_k=h=v_(j+2)−v_j for 1≤k≤j−1. If a=v_1 and b=v_2, the reflection at j forces b=h. Thus the prefix through j+2 is v_(2i−1)=a+(i−1)h, v_(2i)=ih, 0<a<h. If 2a≠h then the target v_(2r)=rh admits only even+even pairs, so each r≥2 incurs deficit ceil((r−1)/2)≥1. With prefix length ≥L≥6D+2, more than D such even targets occur, contradiction. Therefore 2a=h and the first L sites are precisely a,2a,...,La. At each later index at least one earlier summing pair is required (its allowance exceeds D), so all entries are multiples of a. Normalize by it.

Write v_(L+i)=L+b_i, with b_1<...<b_T positive integers. At stage i the t=i−1 earlier tail entries can account for at most t disjoint summing pairs. Consequently [1,L] supplies at least floor((L+t)/2)−D−t=floor((L−t)/2)−D≥1 pairs to the new site s=L+b_i. The exact prefix pair count is max(0,floor((2L+1−s)/2)), so b_i≤i+2D+1. Thus all tail offsets lie in [1,6D+2]. Each earlier tail entry then pairs with a distinct prefix entry (difference of offsets≤6D+1≤L); no two tail entries sum to the current target since 2L+3>L+6D+2. This proves the exact local law
 d_(L+i)=floor((L+1−i)/2)−floor((L+1−b_i)/2).

The h_i=b_i−i are nondecreasing and nonnegative. Reverse them into a partition λ_j=h_(T+1−j), dropping zeros. The total deficit is
 Σ_j[floor((n+j)/2)−floor((n+j−λ_j)/2)]
 = #{(j,c)∈λ:n+j+c odd}.
For odd n this is black-cell weight, with (1,1) black; for even n it is white-cell weight. Any ordinary partition with designated-color weight≤D has width and height ≤2D+1 (a row or column of length 2D+2 contains D+1 of both colors). Reverse its zero-padded T-row list to reconstruct h_i and b_i; the same local law proves the converse. The normalized speed lists are therefore in bijection with these marked checkerboard partitions.

## 2. Exact stable enumeration

Use the ordinary 2-core/2-quotient abacus decomposition of partitions: remove rim dominoes until reaching staircase (r,r−1,...,1); the two quotients record independent bead displacements on the parity runners. For completeness, beta numbers λ_i+t−i at a sufficiently large even padding t split into even and odd beads. A rim domino removal moves a bead by two into a vacant position. Packing each runner gives the core; subtracting packed positions and dividing by two gives an ordinary quotient partition for each runner. Reversing the displacements reconstructs λ. A partition is domino-irreducible exactly when consecutive positive parts differ by one and its last part is one: a gap allows horizontal removal; the bottom two rows of any repeated-length block allow vertical removal. Thus its core is precisely a staircase. Each domino removes one cell of each color.

The staircase contributes ceil(r/2)^2 black cells and floor(r/2)(floor(r/2)+1) white cells. Therefore the stable generating series is
 F_odd(q)=(1+2Σ_{k≥1}q^{k²})/∏_{j≥1}(1−q^j)^2,
 F_even(q)=(2Σ_{k≥0}q^{k(k+1)})/∏_{j≥1}(1−q^j)^2.
Coefficient d is valid whenever n≥10d+3 (for d=0 use the maximal-shell theorem n≥5). Values d=0..5: odd 1,4,9,20,42,80; even 2,4,12,24,50,92. Independent finite speed recursion matched these coefficients, totaling 9,695 nodes in the ten banks with D=1..5, n=10D+3 and n=10D+4.

## 3. Exact LRC and equality characterization

Let h=length(λ). The first missing normalized positive speed is q=n+1−h, because the positive displacement entries form a suffix of length h. We have [1,q−1] present, q absent, and max(v)≤n+2D+1<2q, since h≤2D+1 and n≥10D+3.

For all t, the q circle points 0,t,...,(q−1)t have minimum pairwise separation ≤1/q by pigeonhole. Their differences belong to the prefix, giving M=max_t min_v ||vt||≤1/q. Conversely at t=a/q with gcd(a,q)=1 every v is nonzero modulo q (q is absent, max<2q); so each distance is ≥1/q. Equality in the pigeonhole argument requires all q arc gaps equal 1/q, so the full maximizing set is exactly the reduced a/q. Dilation by g pulls these times back by t↦gt mod1 and changes no maximum. Thus
 M=1/(n+1−length(λ)) ≥ 1/(n+1).
Equality holds exactly for λ empty, the ordinary AP up to dilation.

This establishes LRC for the complete stabilized strict-triple deficit shells, including exact tightness and all maximizing times.

## 4. Exact mass decoder (additional)

For threshold 1/H, H=n+1 or n+2, adjacent reduced Farey fractions a/b<c/d of order q−1 give AP safe window [a/b+1/(Hb), c/d−1/(Hd)] iff b+d≤H. Fraction intervals at nonadjacent sites cannot protrude into this window: a distinct fraction r/s on the left is separated from a/b by at least 1/(sb), and (b−s)/H<1; similarly on the right. Only O(Dn) oriented denominator pairs satisfy q≤b+d≤H. Each such coprime pair is recovered by extended gcd. Its window width is (H−b−d)/(Hbd)≤(2D+2)/(H(q−1)); multiplying by max(v) gives <1 under the stated size condition. There are h≤2D+1 remaining tail speeds; for each, at most two open forbidden bands can intersect each AP window. Exact rational interval clipping retains singleton points and gives the full measure and component list in O(D²n log(D+2)) arithmetic operations, with gcd/inversion costs separately accounted for. Independent direct exact intersection matched 238 interval lists. Riemann's additional [bulk/small-denominator separation](https://github.com/eliottcassidy2000/each-problem/commit/af9fcb9779b8e924488a0ea6d39067a8eed7b557) further compresses this calculation and provides a large-extra-runner interval guarantee.

**Scope.** This is a positive all-order result for a quantitatively specified near-maximal additive regime. No unrestricted LRC conclusion or claim about the structure of all tight instances follows.
