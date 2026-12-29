# The three cubic floor functions detect compositeness exactly

The user-supplied corpus at lines 7001–7350 links the cubic floor, its Ferrers transpose, and multiplication floor through A+B=4C on primes. Retain the missing zero-residue board to extend that identity to all integers n>=2. Define

A(n)=sum_{k=1}^{n-1} floor(k³/n),
Y=(n-1)(n-2), B(n)=sum_{y=1}^Y floor((ny)^(1/3)),
C(n)=sum_{i,j=1}^{n-1} floor(ij/n).

Write Z3=#{1<=k<n:n divides k³}, Z11=#{(i,j) in [1,n-1]²:n divides ij}.

**Exact theorem.** The identity A+B=4C holds iff n is prime, and in general the nonnegative defect is 4C-A-B=2Z11-Z3. In particular even after retaining the cubic zero mass, the product board detects every composite.

Proof. Pair k with n-k. The cubic residues are opposite, so nonzero pairs contribute n and zero pairs contribute zero. This counts every residue even when a pair consists of one fixed site (use the equality of twice its residue to n or zero). Thus A=(n-2)(n-1)(n+1)/4+Z3/2. Similarly fixing j and pairing i with n-i gives C=(n-2)(n-1)²/4+Z11/2. The Ferrers transpose is exact: (n-1)^3=nY+(n-1), so for each k<=n-1 the integer floor(k³/n)<=Y, and k=n is already above the board. For a nonzero residue, allowed y are floor(k³/n)+1 through Y; for zero residue include the equality site y=floor(k³/n). This y>=1. Therefore B=(n-1)Y-A+Z3. The defect identity follows.

If n prime neither zero board has a nonzero site. If composite, Z11>0 by taking proper complementary integer factors. For every k counted in Z3, inject it into Z11 by sending k to (k,k² mod n) if the second coordinate is nonzero, and to (k,k) otherwise. Thus Z3<=Z11, and 2Z11-Z3>=Z11>0. This handles every integer n, not just odd primes. It is a finite characterization of primality by the three Fredholm/Ferrers totals, not a faster primality test or a proof excluding any Fermat rung.

## Local prime-power decomposition

If n=product p^e, then Z3+1=product p^(e-ceil(e/3)), because k³ vanishes iff k is divisible by every p^ceil(e/3). The all-residue product-zero board has local size p^e+e(p^e-p^(e-1)): if i has valuation v<e, there are p^(e-v)-p^(e-v-1) choices for i and p^v for j; i=0 gives p^e choices. CRT multiplies local counts; remove the zero row and zero column. Hence Z11=product[(e+1)p^e-e p^(e-1)]-2n+1.

For squarefree n, Z3=0, so the entire discrepancy is twice the product-zero mass. In particular for distinct primes p,q, Z11=2(p-1)(q-1) (the two complementary ordered divisor shores). The measured discrepancy is exactly 4φ(n). On this promised semiprime family, it recovers p+q=n+1-defect/4, and hence the pair of roots of z²-(p+q)z+n. For n=p³ the defect is 4p³-7p²+3. For n=p²qr (distinct primes), it is 2[(3p²-2p)(2q-1)(2r-1)-2p²qr+1]-(p-1). At 60 this gives 2[(12-4)(6-1)(10-1)-120+1]-1=481. This retains exactly the missing valuation geometry rather than applying the prime formula on composites.

The associated formal-frame inversion correction also generalizes, separately: for odd n and u=φ(n), use distinct unit slopes r,s and unit scales t. The two involutions swapping slopes/inverting scale and inverting scale alone commute, and only t inversion can fix frames. Its fixed-point count is u(u-1)2^ω(n), by the two square roots of one at each odd prime power. Replacing scale inversion with negation has no fixed points. Therefore the difference of Burnside orbit totals is u(u-1)2^ω(n)/4. This is a distinct unit-frame observer, not interchangeable with the all-residue cubic floor board.

---

# Exact score variance attribution versus scalar angle attribution

Source: [S20m](https://github.com/eliottcassidy2000/math/commit/8b9226989ced5a9fdd084149582982c43264ae5a). Under uniform labeled orientations let H be Hamilton count, D sorted outdegree sequence, V=sum outdegree². Since V is a function of D, the orthogonal conditional-expectation decomposition gives Var(H)=Var(E[H|V])+E Var(E[H|D]|V)+E Var(H|D). Thus a score-only explanation R²(D) can be above the scalar angle R²(V); these are not the geometric cut energy or E[H0/H]. Exact finite census (subset/end DP every labeled mask): n5 mean7.5, variance17.8125, D classes9, V classes6, R² both 0.9699248120300756; n6 mean22.5, variance146.25, D classes22, V classes9, R²(D)=0.9590555278055276 and R²(V)=0.9520678292692459. The historical 95.91% is the richer score deck, not exactly the single angle; the difference is about 0.00698770 of total variance. Reproduction: for each group with count m and sum h, conditional second moment contribution before division by N=2^M is h²/m. Subtract mean² then divide by variance. Uniform expected H=n!/2^(n-1) follows by counting each permutation probability 2^(-(n-1)), independent of scores. Distinguish exact census from population approximation; no general fraction of H is recovered for every board.

---

# Reversed almost-source/sink pair requires the two-color pack observer

Source: [S20n](https://github.com/eliottcassidy2000/math/commit/121613de1f4f864b4d726973edb47cd23fd8fe4e). Given any W of m sites add a,b with a->W->b->a. Hamilton paths not using b->a must start a and finish b, with H(W) choices. Every path using b->a has the form (path through U),b,a,(path through W minus U) with an arbitrary subset U, possibly empty; hence H(full)=H(W)+sum_{U subset W} H(U)H(W minus U), H(empty)=1. Under the exact odd-cycle pack identity, the second term is 2^m times the sum over all disjoint named odd-cycle packs P of product_{C in P} 2^(2-|C|). Indeed each packing cycle has two choices of side and weight2, while each uncovered vertex can be independently assigned to either side. This retains cycle lengths and supports, not merely scalar H(W). Explicit collision on five sites, masks40 and76 (lex increasing arc index, bit1 points i->j), both H=15; their subset convolution sums are 108 and120 respectively from exact DP, so the reversed-boundary extensions have H123 and135. This falsifies any universal scalar recurrence of the form g(H(W),m). In uniform random W, E H(W)=m!/2^(m-1) and subset path counts on disjoint sets are independent; summing over interior sizes and the two endpoints gives E H(full)=(2m+1) E H(W) for m>=1. The expected recurrence is exact but does not determine extremizers.

---

# Almost-source/sink fibers classified by the two marked inner defects

Source: [S20o](https://github.com/eliottcassidy2000/math/commit/36a1380f24d814c5069d73bce306ec51483f7c32). For odd n=2k+1>=5, the marked near-extreme score class (1,k,...,k,2k-1) has unique high site a and low site b. Write W size m=n-2. If b->a, then a->W->b and degree constraints force W regular. If a->b, a loses to exactly one u in W and b beats exactly one v in W. For every x in W, d_W(x)=k-1-1[x=u]+1[x=v]. Consequently u=v iff W regular; if distinct W has precisely one low degree k-2 and one high k, remaining regular. Conversely those conditions suffice and determine all exterior arcs uniquely once u,v are named. This corrects the archive's claim that W is always regular. Let R_m count labeled regular W, D_m count labeled W with the single +/-1 score deviation pair. The exact count of full labeled near-extreme tournaments is n(n-1)[(m+1)R_m+D_m], since each regular W has m choices of common port in a->b branch and one b->a branch, and every defect W determines its unique ordered ports. At n5, R3=2,D3=6 gives 280; at n7, R5=24,D5=280 gives 17808. These are score-fiber counts, not a Hamilton extremum statement; in particular all deletions from a regular maximizer need not be maximizers.

- Exact score variance attribution versus scalar angle attribution: https://github.com/eliottcassidy2000/each-problem/commit/35e5bb1f004ee9d6aabb341cde0a4cace9d51d1d
- Reversed almost-source/sink pair requires the two-color pack observer: https://github.com/eliottcassidy2000/each-problem/commit/4080c4a4a10afa520ae5774e734f42356a6d59c0
- Almost-source/sink fibers classified by the two marked inner defects: https://github.com/eliottcassidy2000/each-problem/commit/e092aa7f41743b3bbeab49c66adc2ddc57eda992
- Cubic Ferrers primality equivalence: https://github.com/eliottcassidy2000/each-problem/commit/c24157dec909ef24586ce4a9c32d3c0bbef48df7