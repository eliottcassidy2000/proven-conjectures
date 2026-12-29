# Signed hinge lift obstruction and full mixed aliquot difference

User-supplied corpus lines 8051–8400 links the signed square arithmetic progression (-1,5,-7), mod9 ternary principal units, order20 affine action and the divisor mixed difference. Retain exact valuation and distinguish normalizing a clock from commuting with it.

## The signed geometric hinge stops precisely at modulus 9

A nonconstant real/integer signed hinge (x,x+d,x-d) has square readings in arithmetic progression iff d=-6x (the other solution d=0 is constant), giving (x,-5x,7x). To realize a *single* geometric multiplier on this hinge modulo m, require u x=-5x and u(-5x)=7x. For x a unit mod m, the first forces u=-5; the second forces 25=7 mod m. Thus m divides18, and u must be a unit (indeed gcd(5,18)=1). If in addition the third step returns to x, require u³=1, i.e. -125=1 mod m. This is automatic for divisors of18 because -126 is divisible by18. Exactly moduli dividing18 admit the literal order-dividing-three multiplicative return for a primitive hinge. The order is three at m=9 and18, one at m=2,3,6 (and mod1 trivial). In particular no primitive 27-adic extension exists: the discrepancy 25-7=18 has exact v3=2. Higher lift needs a different phase or a scaled nonprimitive hinge. For arbitrary integer x!=0 modulo 3^k with v3(x)=v<k, divide common 3^v; the effective modulus 3^(k-v) must have exponent <=2, so k<=v+2. If v>=k the entire triple is zero. The claimed clock is thus an exact finite return and the terminal valuation tells how far a scaling can hide the obstruction.

Equivalently the principal-unit multipliers -5 and -7/5 in Z_3 agree modulo9 and differ by -18/5, valuation2. Their ratio 25/7 differs from one by 18/7. The principal 3-adic logarithm converges and has the same v3 on 1+3Z_3, so the difference of the log clocks is exactly of depth two. Both unit multipliers have v3(u-1)=1, and ordinary binomial lifting gives order 3^(k-1) modulo 3^k; equal order is not equal phase transport. This is the ternary analog of retaining the marked golden norm strata rather than just a finite order.

## Affine normalizer is larger than centralizer

For a translation tau:x->x+1 on F5, its centralizer in S5 is precisely its five powers: a commuting permutation is determined by its value at 0 and must be translation. Its normalizer is AGL1(5), order20, because conjugation can send tau to any nonzero power tau^a and then the permutation is x->a x+b. Thus the 20-action on the marked fiber normalizes the cyclic clock, not commutes with each individual unit step. At any prime p the analogous sizes are p and p(p-1), with normalizer index (p-2)! in S_p. The binary dihedral preimage of the order-ten dihedral group in A5 under the spin double cover has central involution, unlike AGL1(5), so equal order20 does not identify them. The previous Petersen 80-quotient result likewise uses the choice of a Sylow-five axis, and the affine normalizer precisely measures its surviving symmetry.

## The full mixed aliquot difference is Euler's totient defect

Let n=product_{i=1}^r p_i^{e_i} with all e_i>=1. Denote Delta_i as the backward difference in exponent e_i (the e_i=0 slot removes that factor), and Delta=Delta_1...Delta_r. Since sigma is multiplicative and sigma(p^e)-sigma(p^(e-1))=p^e, the complete mixed difference of sigma equals n. For the identity n itself, the factor difference gives product_i (p_i^{e_i}-p_i^{e_i-1})=phi(n). Thus

Delta s(n)=n-phi(n),

exactly the nonunit census in a complete residue board. This recovers the corpus two-direction value 2^(a-1)(p+1) and extends to all prime exponents. For any nonempty subset J of the prime directions, the mixed difference is

Delta_J s(n) = (product_{i in J} p_i^{e_i}) sigma(n / product_{i in J} p_i^{e_i}) - n product_{i in J}(1-1/p_i).

In particular the full top interaction equals n-phi(n), not number of squarefree or proper divisors; on squarefree semiprimes this value is p+q-1. Together with n it reconstructs p,q exactly on that promised family, equivalent to the previous cubic Ferrers defect=4phi(n). For a prime power it gives p^(e-1). On n=p²qr the complete mixed difference is p²qr-p(p-1)(q-1)(r-1); on 60 it is 60-16=44, rather than the ten proper-divisor labels. No unrestricted Hamilton count or Collatz result follows by equating these distinct arithmetic observers.

---

# Complete seven-site cyclicity census has no fully closeable board

Source: [S20v](https://github.com/eliottcassidy2000/math/commit/5349da9117bff5586190fb981af1f5fde7c65c32). Hamilton cycles are counted up to cyclic rotation, and each contributes n distinct path openings. Thus L=H-nHC is a nonnegative count. A fully closeable board (L=0) necessarily has odd n by Redei parity; if n odd it requires HC odd, but this is not sufficient. Independent exhaustive n7 orbit replay: all 2^21 masks partitioned via 7! relabelings into 456 classes; H by subset/end DP; HC by same DP with fixed first vertex0 and summing only endpoints that beat0. Result: zero fully closeable classes; min L=1, max H=189, max HC=24. This extends the old n5 observation in the opposite direction: L=0 is not a universal property of global Hamilton maxima. At n7 even maximum HC is a different observable. The archive's assertion that HC determines H also fails on its own n5 data, since HC=0 is shared by H=1,3,5. No all-order nonexistence of L=0 at odd n>=7 is established.

---

# Exact mean Hamilton/tree covariance via a tridiagonal continuant

Source: [S20w](https://github.com/eliottcassidy2000/math/commit/fe5975daa9ff67d765f8249d640211144597dec6). Rooted arborescence count at a fixed labeled vertex is not an isomorphism invariant unless the root is marked. Let Tsum count all rooted spanning in-arborescences. Uniform labeled random orientation gives E Tsum=n^(n-1)/2^(n-1) by Cayley and the orientation probability; E H=n!/2^(n-1). Conditional on a fixed Hamilton spine, all other arcs remain independent. The expected weighted tree count is the matrix-tree count of the graph with spine arc weights1, reverse0, and remaining arcs1/2 (a tree never needs both orientations of one pair). The weighted out-Laplacian equals (nI-J+D)/2, with D tridiagonal: diagonal +1 at first, -1 at last, 0 elsewhere, superdiagonal -1, subdiagonal+1. D kills constants. On the quotient by constants nI-J+D induces nI+D, so the sum of principal cofactors is 2^(-(n-1))*det(nI+D)/n. Define K_0=1,K_1=n,K_j=nK_(j-1)+K_(j-2). Leading minors until the final endpoint are K_j+K_(j-1); the last recurrence with n-1 gives det(nI+D)=nK_(n-1). Thus E[Tsum | spine]=K_(n-1)/2^(n-1), and E[H Tsum]=E H times this conditional mean by summing over all paths. Explicitly K_(n-1)=sum_j binom(n-1-j,j)n^(n-1-2j). The covariance is strictly positive for n>=3, normalized ratio E[H Tsum]/(E H E Tsum)=1+(n-2)/n²+O(n^-2) as n grows (bound the remaining terms by sum_{j>=2}n^-j/j!). Weak sample Pearson correlation does not imply independence. The same covariance holds for total outward arborescences by converse symmetry; for fixed root divide both means of the aggregate by n using label symmetry. This gives an exact Cayley/Petersen-tree versus Hamilton-path statistical bridge without conflating deterministic invariants.

---

# Exact order-seven plateau maxima distinguish weak peaks from traps

Source: [S20x](https://github.com/eliottcassidy2000/math/commit/0686e7d848c097113f328de9222f9b36aa595650). Extend the Morse census to all n7 classes: enumerate orbit representatives as minimum bit masks via 7! relabelings, H by subset/end DP, adjacency by toggles. Weak maxima are [[123,4640,1680],[159,5680,1680],[135,8992,1008],[159,9520,5040],[159,9521,5040],[175,17976,720],[171,22066,1680],[189,85298,240]] (tuple H, mask, labeled orbit size), while flat-connected H-level components with no uphill edge are exactly [{"h":159,"classes":1,"reps":[5680],"labels":1680},{"h":135,"classes":1,"reps":[8992],"labels":1008},{"h":175,"classes":1,"reps":[17976],"labels":720},{"h":171,"classes":1,"reps":[22066],"labels":1680},{"h":189,"classes":1,"reps":[85298],"labels":240}]. Thus there are five genuinely trapped level components (H=135,159,171,175,189), each one isomorphism class. The weak masks at H123 and the two additional H159 masks can escape along same-H edges before an uphill edge, so the weak test is not the plateau trap test. This is exhaustive over all 456 classes representing every 2^21 labeled board. It does not quantify basin probability under a chosen ascent algorithm or certify barrier heights between distinct peaks. Also 'SC' in the archive sometimes denotes self-converse and sometimes strong; Hamilton cycles require strong connectivity, not self-converse.

- Complete seven-site cyclicity census has no fully closeable board: https://github.com/eliottcassidy2000/each-problem/commit/c3574604342aec800f587450c5c0dd9413ef7f4b
- Exact mean Hamilton/tree covariance via a tridiagonal continuant: https://github.com/eliottcassidy2000/each-problem/commit/9c34167e32a656a485367576813d5ff4e56c0f0c
- Exact order-seven plateau maxima distinguish weak peaks from traps: https://github.com/eliottcassidy2000/each-problem/commit/c12b34e892d206c443fca665da2b77d345332393
- Signed hinge and mixed totient: https://github.com/eliottcassidy2000/each-problem/commit/c04e3088062160f1398001293c5059c78c0146ad