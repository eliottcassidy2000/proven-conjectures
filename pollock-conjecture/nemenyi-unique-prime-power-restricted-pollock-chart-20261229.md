# The sole prime power in the locally universal restricted Pollock chart

The passage at corpus lines 5251–5600 gives G(u)=36u³-u=F(6u), where F(x)=(x³-x)/6 is a shifted tetrahedral number. For u,v positive its factorization G(u)+G(v)=(u+v)(36(u²-uv+v²)-1) excludes every prime, despite universal congruence coverage. We sharpen the global obstruction to a complete prime-power classification.

**Theorem.** The only prime power in this positive two-term chart is 11^4=14641=G(4)+G(7), unique up to exchanging u,v.

Proof: write s=u+v>=2, d=u-v. If the product is p^a then s=p^b, b>=1, and B=36(u²-uv+v²)-1=p^c, c>=1, p odd and p !=3 because B≡-1 mod6. Since u²-uv+v²=s²-3uv, we have B=9s²+27d²-1 and  p^(2b)<B<36p^(2b). Thus c>=2b+1 and p<36. Reduction modulo p gives 27d²≡1 (mod p), so 3 is a quadratic residue modulo p. Also B≡-1 (mod3), so p≡2 (mod3) and c odd. The supplementary quadratic reciprocity law (3/p)=1 exactly for p≡±1 mod12 leaves only p=11 or 23 among primes below 36 with p≡2 mod3. For either, p²>36 forces c=2b+1. Hence

27d²=(p-9)p^(2b)+1.

At p=23 this is impossible already mod7: 6d²≡1 so d²≡6. At p=11 it becomes 27d²-2·11^(2b)=1, i.e. x²-6y²=3 with x=9|d|, y=11^b.

All positive integer solutions of x²-6y²=3 are x+y√6=(3+√6)(5+2√6)^j, j>=0. Indeed for y>=4, multiply by 5-2√6: x'=5x-12y>0, y'=5y-2x>0, and y'<y by sqrt6<x/y<5/2. The only solution with y<4 has (x,y)=(3,1), as direct squares show. Iterating proves the parametrization.

Set A=√3+√2>1, B=A²=5+2√6. With odd l=2j+1, y=y_l=(A^l-A^-l)/(2√2). In R=Z[√6], the identity

B^l-1=2(2+√6) B^((l-1)/2) y_l

shows that the 11-adic divisibility of B^l-1 equals that of y_l, because B is a unit and 2+√6 has norm -2. Mod 11 the polynomial of B is X²+X+1; B is not 1, so it has order three (6 is nonsquare mod11, so the residue field is F_121). Therefore 11|y_l iff 3|l. At l=3, y_3=11, thus B³-1 has exact valuation one. Binomial lifting at the odd unramified prime 11 gives v_11(B^(3r)-1)=1+v_11(r): for exponent coprime to 11 the linear term is a unit multiple of the old difference, and exponent 11 increases its valuation by one, all other terms having strictly greater valuation. Consequently if y_l is an 11-power, y_(3r)=11^(1+v_11(r))<=11r. Yet y_(3r)>r y_3=11r for r>1, by strict convexity of sinh on positive arguments (A^l-A^-l=2 sinh(l log A)). Therefore r=1, l=3, y=11, b=1. Then |d|=3 and the pair is (7,4) or its swap. The factors are 11 and 1331, giving 11^4.

This exactly classifies prime powers on a chart which remains locally surjective modulo every modulus by the original Dickson/Hensel argument. It is not Pollock's five-term global theorem and does not rule out any Fermat prime. It adds a concrete arithmetic obstruction strictly stronger than the original all-primes exclusion and links the Eisenstein norm factor, Pythagorean Pell scaling, and the primitive-prime return idea.

---

# Converse color census and the exact weighting distinction

Source: [S20ci](https://github.com/eliottcassidy2000/math/commit/e895e97296c2ec0b3a348ae66c09b3423f83197a). Independent exhaustive replay at n=7 gives 456 classes, 88 self-converse, 272 merged, 4086 undirected simple edges. Of these 2986 join classes of the same converse status, 1100 join opposite status. Thus the simple-edge blue fraction is exactly 1493/2043 = 0.73078806, not the estimate obtained by sampling classes uniformly and arcs uniformly. For any undirected simple graph with class blue degree b(v), total degree d(v), the true fraction is sum b/sum d, whereas uniform-class averaging gives mean(b/d); their difference is Cov(d,b/d)/mean(d), for positive degrees. For physical flip counts the corresponding weights are orbit sizes of labeled vertices and arc multiplicities, not simple degrees. This explains why comparing sample percentage with a claimed exact quotient fraction is invalid without controlling the weights. Replay: loop through masks 0 to 2^21-1, skipping assigned masks; for each unassigned mask enumerate all 7! relabelings of its 21 pairs, assign orbit ID; compare bitwise complement class; collect distinct classes reached by one bit toggle, excluding own; count each pair once. This is exact integer enumeration, not a claim about asymptotic blue rate. The archived exact width claim fails (next entries).

---

# Order-seven converse classifier loses separation

Source: [S20cj](https://github.com/eliottcassidy2000/math/commit/f2de508ae66c009843a8041705ad0f0bb456a46a). Using the orbit enumeration from S20ci transfer, the exact simple-neighbor same-status degree ratio ranges at n=7 are [1/10,1] for self-converse classes and [11/20,1] for non-self-converse classes. Thus the clean threshold at order six does not persist: both kinds attain ratio one. A classifier observing only blue fraction cannot distinguish them, even if all simple neighbors are enumerated. The number of self-converse classes is 88, so this is not a finite-density inference. Note the archived 90% spectral dimension accumulated squared adjacency eigenvalues in decreasing *signed* order, not decreasing absolute value. Hence it is not a minimum 90%-energy rank (which requires descending singular values by Eckart–Young), and it also does not measure exact rank. These statistics should be named separately. To reproduce the ratio computation for a mask orbit ID i, form S_i={class(mask xor 2^k):0<=k<21} minus i; score b_i/|S_i| where b_i counts j in S_i with converse-fix flag equal to i. Exact extrema as above. The underlying graph is connected by lifting paths from the orientation cube, so it has no isolated vertices.

---

# All outstanding order-seven scorecard entries closed by exact orbit replay

Source: [S20ck](https://github.com/eliottcassidy2000/math/commit/ada5fd264881dec61e8ca7ff1240f06cd518fa7f). The count-width prediction 10 fails already at order seven: maximum width 15 at H=91; runner-up widths 14 at H=89,109. Degree-H Pearson correlation +0.186750414431 verifies the positive sign, but the interval H in [5,9] has 13 classes and a BFS from mask 4 reaches only 10. Lexicographically indexed low-to-high pair bit masks (bit1 means i->j) in that interval are [[4,5],[9,5],[19,5],[39,5],[8,9],[10,9],[17,9],[21,9],[35,9],[43,9],[151,9],[175,9],[367,9]]. Aut orders are 1,3,5,7,9,21. The largest order 21 is realized by quadratic-residue Paley arcs on F7 (translation plus square multipliers), so the archive's suggestion that all regular classes have Aut=7 is false. Replay: assign each orbit by all 5040 permutations as described in S20ci; DP[1<<v,v]=1, DP[S union {w},w]+=DP[S,v] iff w not in S and v->w; H=sum DP[all,v]. One-bit neighbor orbit IDs define a simple graph. Group by exact H, compute all induced consecutive H-interval BFS checks, and compute degree correlation by centered dot products. This checks every one of 2^21 labeled masks via orbit assignment, with 456 representatives and 4086 simple edges. No claimed all-order H-convexity or Chan–Pak proof.

- Converse color census and the exact weighting distinction: https://github.com/eliottcassidy2000/each-problem/commit/747a493eb18b29ef27313a53654c54524099ac20
- Order-seven converse classifier loses separation: https://github.com/eliottcassidy2000/each-problem/commit/57cdf33f9bbbaea1a381991be34819e78a4fbf01
- All outstanding order-seven scorecard entries closed by exact orbit replay: https://github.com/eliottcassidy2000/each-problem/commit/7b5cd2efaf2a9f4c91c71f64a9b26f425938611e
- Prime power classification: https://github.com/eliottcassidy2000/each-problem/commit/8505bb4c99d4e547c3ae2b5e0e86a426b5aabcb5