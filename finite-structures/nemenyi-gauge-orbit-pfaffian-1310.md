# Checked scoped theorems
# Prime-square cross-bank quotient under simultaneous shifts and binary gauge

Arithmetic notes lines 11201–11550 propose the marked overlap recursion n→2n−2, with two smaller free staircases and a square of d² cross-port bits. On the q×q cross bank, q=p^f odd, index by F_q or its additive group. Exact orbit counts can be computed without rebuilding the tournaments.

Let V=F2^(F_q×F_q), gauge K={M_ij=r_i+c_j}, dimension2q−1. Rectangular adjacent plaquettes have kernel K; quotient dimension (q−1)². For odd q this quotient has a canonical equivariant section R consisting of zero row and column sums: subtract the row sums r_i, column sums c_j and total parity s by M'_{ij}=M_ij+r_i+c_j+s (over F2). Summing any row or column gives zero because q is odd; M−M' belongs to K. K∩R=0 since uniform row sums force r_i constant and uniform column sums force c_j constant, then the total vanishes. This is valid for every row and column permutation, not just translations.

Let G=F_q(additive)×F_q(additive) translate the two indices. Each nonidentity translation on full matrix sites has q²/p cycles of length p. On K the fixed-space dimension is a+b−1 with a=q if first translation zero else q/p, b likewise: it is the sum of row and column fixed dimensions minus their shared constant. Exactness of invariants follows by averaging over the odd order subgroup (characteristic2). Thus R^g has dimension q²/p−a−b+1 for nonidentity, or (q−1)² for identity. Burnside yields the number of relational matrix classes modulo translations:
[2^((q−1)²)+2(q−1)·2^((q−1)(q/p−1))+(q−1)²·2^((q²−2q)/p+1)]/q².
For prime q=p this simplifies to
[2^((p−1)²)+2(p−1)+(p−1)²·2^(p−1)]/p².
At p=3 count4, p=5 count2632. Without row/column gauge quotient, the exact translation orbit count is [2^(q²)+(q²−1)2^(q²/p)]/q². These are marked cross-bank counts; only when the relevant block automorphisms realize those translations do they describe actual marked glued-tournament equivalence.

Even widths carry a genuine obstruction. When q is even, a row-plus-column matrix has zero row and column sums iff sum r=sum c=0, giving dim(K∩R)=2q−3. So the same normalizing formula cannot split the two registers. More strongly under translation group C_q², no equivariant linear section of V→V/K exists: the class of checkerboard M_ij=(i mod2)(j mod2) is invariant because a unit shift adds a pure row or column, but is nonzero in V/K (its 2×2 plaquette is1). A translation-invariant matrix in V itself must be constant, hence has zero quotient class. Thus no section can lift this fixed class to a fixed matrix. This explains why the binary 2×2,4×4,8×8 doubling shells need a retained asymmetric seam, whereas odd-prime cross banks admit an invariant gauge complement. In the q=p² Paley setting, each one-dimensional F_p direction is uniformly square or nonsquare because every nonzero F_p scalar is square in F_(p²). There are (p+1)/2 directions on each rail; q=9 yields the two rook and two diagonal directions, explicitly connecting the paired Smith result https://github.com/eliottcassidy2000/each-problem/commit/75c77fb503a0fd447460ace6bdf80807de90cdf3 to the square grid. These are algebraic marked geometric identities, not Collatz or a full tournament-class encoding theorem.

# Joint two-edge score-neutrality and corrected relaxation constant

Source https://github.com/eliottcassidy2000/math/commit/3e6397780eea1406409fb94a60a0810ed2c7483b . Reversing a directed arc u→v preserves the sorted score multiset iff d_u=d_v+1. In a fair labelled tournament, d_u−d_v=1+X where X=Bin(2(n−2),1/2)−(n−2), conditional on u→v. Hence f_n=binom(2(n−2),n−2)/4^(n−2) exactly, asymptotic 1/sqrt(pi n). For two specified disjoint arcs define m=n−4 and P_j=binom(2m,m+j)/4^m (zero outside range). Both individual reversals are score-neutral in the ORIGINAL board with probability J=(P0²+2P1²+P0P2)/4. Proof: the independent outside-four-vertex score differences each have this centered binomial distribution. The 2×2 cross-arc sign matrix has row and column differences (R,C); among sixteen placements the multiplicities are 4 at (0,0), 2 at each (±1,±1), and 1 at each (±2,0),(0,±2). Average P_R P_C. The marginal is (3P0+4P1+P2)/8=f_n. Using P1/P0=m/(m+1), P2/P0=m(m−1)/[(m+1)(m+2)] yields exact covariance
J−f_n²=P0²(7−8m−8m²)/[16(m+1)²(m+2)²].
It is positive at n4 but strictly negative for n≥5, asymptotic −1/(2pi n³). This is a joint local obstruction to treating disjoint flips as independent, despite the simple marginal central binomial factor.

The weighted class walk relaxation time is M/4, M=binom(n,2), for n≥4 by the exact Walsh gap 4/M. Therefore tau_relax*f_n²/n→1/(8pi), not tau*f_n²→1/(2pi). This is a normalized asymptotic constant, not a mixing-time equality or genus of a geometric two-sheeted cover.

---

# Exact Pfaffian digital register of the skew sign matrix

Source https://github.com/eliottcassidy2000/math/commit/bbf953fb21378a22384bcf2c3a706c4ddb482e36 . Finite S_n quotient does not subtract n−1 from real sphere dimension, and a fixed Hamilton spine is not a fundamental domain (many charts per class). The archival Plucker analogy can nevertheless be repaired by an exact marked Pfaffian theorem.

Let S be the skew sign matrix of an even-order tournament n=2k, upper entry s_ij=±1. Every even principal Pfaffian is odd: modulo2 it is the sum of (2r−1)!! perfect matching monomials, all equal1. Thus every such principal submatrix is nonsingular over Q and F2; even S has full rank, odd S has rank n−1 from its largest even principal minor and skew parity. A decomposable 2-form has rank at most2, so no n≥4 tournament sign form is decomposable regardless of cyclic triangles. Also tr(S³)=0 for every skew S.

In the forward transitive chart write s_ij=1−2x_ij, x∈{0,1}. Pfaffian of the all-forward skew sign array of any even order is exactly 1 by expansion along first row with alternating signs. Multilinearity along perfect matching monomials gives mod8
Pf(S) ≡ 1 − 2 Σ_{i<j} (−1)^(i+j+1)x_ij +4 Σ_{unordered disjoint edges e,f} x_e x_f (mod8).
For the linear term expansion coefficient is signed Pf of the ordered complementary transitive submatrix; for disjoint pairs it is ±1, whose sign disappears mod8 after multiplying 4; pairs sharing a vertex cannot occur; and larger selections give multiples of8. Consequently Pf(S) mod4 = (−1)^{Σ x_e}, and its next digit has the literal disjoint-edge quadratic register. This holds for every even order and includes all six tetrahedral arcs in the smallest nontrivial case. Global relabel multiplies Pf by permutation sign, converse by (−1)^k, so this is a marked-label observer, not an unlabeled orientation invariant absent a gauge.

---

# Exact denominator of generalized fractional-binomial coefficients

Source https://github.com/eliottcassidy2000/math/commit/8391737ca96e0211ef6cb74f803c3c4e3f252ce6 . Let f_b(k)=(1/b)_k/k! = prod_{i=0}^{k−1}(1+bi)/(b^k k!), with positive integer b≥2. Its reduced denominator is exactly prod_{p|b} p^{k v_p(b)+v_p(k!)} = prod_{p|b} p^{k v_p(b)+(k−s_p(k))/(p−1)}, where s_p is base-p digit sum. Proof: for p|b all numerator factors are p-units. For p∤b the progression hits the zero class mod p^a once each p^a terms, so has at least floor(k/p^a) divisible factors, cancelling every p-adic factorial denominator (and b contributes none). Thus the denominator has precisely the stated prime supports. At b=2 exponent 2k−s_2(k); increment from k−1 to k is 1+v2(k), giving the observed digital staircase 0,1,3,4,7,8,... and dyadic carry jumps. All half-integer upward prefix-sum shifts by an integer have the same reduced dyadic denominator: (a+1/2)_k/k! has numerator product odd over 2^k k!. This connects Pascal/Rule90 carry positions and half-step denominator without claiming that a tournament has fractional Hausdorff dimension. The generalized coefficient describes a binomial series, not an established b-ary tournament fiber model.

- [Joint two-edge score-neutrality and corrected relaxation constant](https://github.com/eliottcassidy2000/each-problem/commit/f27fff0142513240a7becd06334c5d9083016a89)
- [Exact Pfaffian digital register of the skew sign matrix](https://github.com/eliottcassidy2000/each-problem/commit/7c4e9d6d73bc7d24a801c162fad6726562bb1b48)
- [Exact denominator of generalized fractional-binomial coefficients](https://github.com/eliottcassidy2000/each-problem/commit/25623faa3be319d5da58a0bd8196d975f438047a)
- [Cross bank orbit and even gauge](https://github.com/eliottcassidy2000/each-problem/commit/ac47980353443932261947761f7b7f697a7af496)