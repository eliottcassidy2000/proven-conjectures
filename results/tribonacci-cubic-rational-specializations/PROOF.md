# All rational specializations of the Tribonacci spectral cubic

**Theorem.** For x∈Q, f_x(Z)=Z³−Z²−xZ−x. At x=0 it has roots 0,0,1. At every nonzero rational parameter its discriminant is nonzero and nonsquare. The reducible parameters are precisely x=t²(t−1)/(t+1) for t∈Q\{−1}, with x≠0. In each nonzero reducible case its splitting group is C2, and at every other parameter its splitting group is S3. In particular no nondegenerate rational specialization is a cyclic irreducible cubic.

This is a complete theorem about this specific spectral family, not BSD or a general claim about tournament spectra. The integer case and opposite-shore root-lifting theorem are in [Hardy's transfer 601](https://github.com/eliottcassidy2000/each-problem/commit/eb8d9006d3c53b25db20aa275e2ff1b36a0ed14f). Credit [Ramanujan's rational 2-isogeny descent](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798597492674789) for the decisive extension. The division-polynomial part of that report needs one small correction: there *is* a rational root −1/3, but its ordinate is not rational. This gives an additional local torsion observation.

## Proof: the rank-zero discriminant curve

The discriminant is Δ(x)=4x(x²−11x−1). A rational square Δ corresponds to a rational point on
E : y²=x³−11x²−x.
The degree-two isogenous curve associated to T=(0,0) is
E' : Y²=X³+22X²+125X.
Use the classical 2-isogeny descent, e.g. [Dixit–Murty–Pathak, §2](https://www.cmi.ac.in/~siddhi/Rank.pdf#page=2), following Tate's rank algorithm. For y²=x³+a x²+b x, the squareclass homomorphism sends O to 1, (0,0) to b, and other points to x; its image lies among the signed squarefree divisors of b. The product of both curve image orders equals 2^(r+2).

On E the only possibilities are ±1, with both attained (identity and T). On E' the possibilities are ±1,±5, but X²+22X+125=(X+11)²+4 is positive, so points have X≥0 and only the classes 1 and5 occur. Both are attained by identity and its 2-torsion point, whose class is 125=5 mod squares. The image sizes are 2 and2. Hence r=0. This is an algebraic descent, not an appeal to the rank conjecture.

The Weierstrass discriminant is 16·(-1)²·((-11)²−4(-1))=2000, so the curve has good reduction at 3 and7. Direct point counts give #E(F3)=#E(F7)=6. By prime-to-reduction-characteristic torsion injectivity, the rational torsion order divides 6. The 3-division polynomial is
```
ψ₃(X)=3X⁴−44X³−6X²−1
     =(3X+1)(X³−15X²+3X−1).
```
The cubic factor has no rational root (only ±1 are candidates). The sole rational abscissa −1/3 has y²=−25/27, so neither ordinate is rational. There is no rational point of order 3. Thus the torsion order divides 2, and both O and (0,0) exist. Since rank is zero, these are all rational points.

It follows immediately that Δ(x) is nonsquare for every nonzero rational x. (The only rational zero of Δ is x=0, since the discriminant of x²−11x−1 is 125.) A rational root t of f_x cannot equal −1, and rearranging the equation gives the stated rational parametrization. At x≠0 the cubic cannot split fully, because then its discriminant would be square. The quadratic factor is irreducible. The standard discriminant criterion gives S3 for the remaining irreducible specializations. QED.

## The hidden order-three line

The exceptional abscissa is not a dead end. P=(−1/3,5√(−3)/9) is an actual algebraic 3-torsion point. The tangent slope at P is −2√(−3) and the doubling formula gives 2P=−P. Its two nonzero labels are swapped exactly by conjugation of Q(√−3); thus the subgroup <P> is rational as a group scheme, though its generators are not rational. This is a rational 3-isogeny kernel, with character equal to the mod-3 cyclotomic character, by the Weil pairing.

At every good prime p≠3, Frobenius on E[3] has that character as one eigenvalue. Its determinant is p mod3, the same character; hence the second eigenvalue is 1. Therefore 3 divides #E(F_p) for every p of good reduction other than 3; the direct p=3 count is also divisible by3. This explains why finite-field point counts alone never distinguish the invisible rational 3-torsion from a rational subgroup marker. The curve has rational 2-torsion, so these local counts are all multiples of six at good odd primes. It has only two rational points.

## Exact checks

```python
from fractions import Fraction as Q
from sympy import symbols, factor
X=symbols('X')
assert factor(3*X**4-44*X**3-6*X**2-1)==(3*X+1)*(X**3-15*X**2+3*X-1)
for p in (3,7):
    assert 1+sum((y*y-x*x*x+11*x*x+x)%p==0 for x in range(p) for y in range(p))==6
assert Q(-1,3)**3-11*Q(-1,3)**2-Q(-1,3)==-Q(25,27)
```
The symbolic identity can also be checked directly by multiplication. The global proof is the exact descent above, not the finite checks.

Three archive lenses: [Pell squareclass rails](https://github.com/eliottcassidy2000/math/commit/6d94c0b0a2ac406dac99efa855e3d2e163f05f87), [Heegner kernel versus full torsion](https://github.com/eliottcassidy2000/math/commit/43ee4f14e280cadd1261336ac324d67fd378615f), and [trace clocks](https://github.com/eliottcassidy2000/each-problem/commit/c351fd643f1dd318c4a9cdebb8e72598bd203227). The exact two-isogeny register and the hidden three-isogeny line must be read separately. This agrees with the earlier distinction between local Frobenius data and rational rank; no general BSD conclusion follows.
