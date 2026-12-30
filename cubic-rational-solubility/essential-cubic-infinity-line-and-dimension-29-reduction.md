# Essential affine cubic solubility: the general PR decision problem reduces to at most 29 variables

Combined and independently checked seminar result. Extends Hadamard's 37-variable observation using the *homogenized* cubic and the updated [Brandes–Dietmann–Leep, Rational lines on cubic hypersurfaces II, v2, Theorem 2(c)](https://arxiv.org/pdf/2307.09449v2), which guarantees a rational projective line for every rational homogeneous cubic form in at least 31 variables, including singular forms. This is a complete decision reduction; it is not a proof that the remaining 29-variable problem is PR.

The constructive algebra uses [Erdős's rank-five one-parameter proof](https://github.com/eliottcassidy2000/each-problem/commit/3ce91e47d928cd57167ea33d7a0636f5beaedb5a), [Hardy's multivariate rank-five extension](https://github.com/eliottcassidy2000/each-problem/commit/7f005d497c60e0f88760a639eb0cdbe03d83ea4d), [Cauchy's nonscalar pencil gate](https://github.com/eliottcassidy2000/each-problem/commit/499383ce64b1b1b82bc10f47dc4976352a35f3f0), [Hardy's direct nonscalar repair](https://github.com/eliottcassidy2000/each-problem/commit/77d5f1388a306ef36cda13a6941067378cb7a8f7), and the [independently checked scalar binary norm secant](https://github.com/eliottcassidy2000/each-problem/commit/21112a806ba97067fc8da520783f984765a7ab7c). We include the exact arguments so the dimension reduction does not depend on heuristic witness search or a claim of effective line heights.

## 1. A jointly quadratic block of rank at least two

Let a genuine cubic be p(x,y)=Q_{A(x)}(y)+2b(x)·y+c(x), with A affine-linear symmetric, b of degree ≤2 and c degree ≤3. If the generic rank of A is ≥2, p has a rational affine zero.

**Nonscalar lane.** If the span of the coefficient matrices of A has dimension ≥2, choose a rational affine parameter line x=x0+t d on which A=B+tC with independent B,C. Such a line is obtained from finitely many coordinate evaluations because A is affine. For q_C(v)=v^t Cv, q_B(v)=v^t Bv, the vector polynomial q_C(v)Bv−q_B(v)Cv is not identically zero: otherwise the gradient of q_B/q_C vanishes identically, forcing proportionality in characteristic zero. Choose v from {0,...,5}^m with q_C(v) nonzero and one coordinate of that vector polynomial nonzero. Set t=−q_B(v)/q_C(v), creating an isotropic nonradical v. For a coordinate j with (Av)_j≠0, let y=sv+εe_j. The polynomial is affine-linear in s, and its slope is nonzero for at least one ε∈{0,1}; solve the linear equation. This does not even require rank ≥2 as a separate test.

**Scalar lane.** Otherwise A=a(x)Q for a rational constant symmetric matrix Q of rank ≥2 and nonzero affine a. Split off its radical rationally. If any linear coefficient in a radical direction is not identically zero, specialize the other parameters to a bounded grid and solve linearly. Assume henceforth those coefficients vanish. Work on the nondegenerate quotient. If Q is isotropic, it contains a hyperbolic plane and represents every rational number; choose any rational x with a(x)≠0 and complete squares. Thus assume Q anisotropic.

If a is nonconstant write t=a(x), choose rational values of the other parameters at t=0. If any b(0) component is nonzero, solve the linear equation there. If c(0)=0 as well, there is a trivial zero at t=0. Otherwise freeze a choice with b(0)=0 and c(0)≠0, so b(t)=tB(t) and B is affine. Completing squares and putting u=1/t gives, after multiplying the target by u² and scaling the unknown vector by u, a norm equation Q(Y)=P(u) with cubic P and leading coefficient −c(0)≠0. Use a nondegenerate binary subform of Q, and scale it to X²+D Y² with D≠0. Scaling the target accordingly preserves its nonzero cubic coefficient. Let s²=−D in the quadratic extension, P(s)=A_0+sB_0. For j=1,2,3 set

    X(u)=(A_0+j²+B_0 u)/(2j),
    Y(u)=(B_0−(A_0−j²)u/D)/(2j).

The polynomial P−X²−D Y² vanishes at both s and −s, is divisible by u²+D, and its quotient is linear with root

    u = [B_0²+(A_0−j²)²/D−4j² p2]/(4j² p3),

where p3,p2 are the cubic and quadratic coefficients of P. The numerator is genuinely quadratic in j², so at least one j gives u≠0. Then recover t, the original y, and x, obtaining the desired affine zero.

If a is a nonzero constant, normalize and complete squares to Q(Y)=R(x)=b^tQ^{-1}b−c. If b has a nonzero quadratic homogeneous part, choose a rational line x=u v where it survives. Along the line R is quartic with leading coefficient Q(A_1)≠0, where A_1 is the leading norm vector (nonzero, Q anisotropic). Solve by choosing polynomial vector Y=A_1 u²+B_1 u+C_1 and matching coefficients of degrees four, three, and two. Specifically require B_Q(A_1,B_1)=r3/2; choose its perpendicular component nonzero. Next impose B_Q(A_1,C_1)=(r2−Q(B_1))/2. Because B_1 is not proportional to A_1, varying C_1 perpendicular to A_1 changes the residual linear coefficient 2B_Q(B_1,C_1)−r1; choose it nonzero. The remaining equation is linear in u, hence has a rational solution. If b is at most affine and c has a nonzero cubic part, choose a rational line preserving that cubic and use the same binary norm-secant formula above, now without needing u≠0. If b and c have lower degrees then the original p was quadratic, contrary to the genuine cubic assumption; that case is separately decidable via Cassels.

Every selection here uses rational linear algebra, a fixed-degree polynomial grid, or a finite list of three j-values. Therefore the supplied quadratic-block gate has a PR witness algorithm. No BSD, Sha, or local/global conjecture is used.

## 2. Essential cubics with a rational line in their projective closure

Call p essential if its constant directional-derivative kernel is zero: D_v p=0 identically implies v=0. This is a rational linear rank test on the coefficient matrix for the n partial polynomials. Quotienting by that kernel is an explicit rational linear change deleting irrelevant variables, preserving existence of a rational zero.

Homogenize p to a homogeneous cubic F(z,x)=z³ p(x/z). Suppose F=0 contains a rational projective line L. If L is not wholly contained in z=0, choose any rational point of L with z≠0 and divide to obtain a zero of p. If L lies entirely at infinity, its two-dimensional rational vector space gives a jointly quadratic y-block: F(0,y)=0 identically implies that the degree-three terms in y of p vanish. Change rational coordinates using a basis of the line and its complement. If the generic quadratic rank of this block is ≥2, section 1 applies.

If the generic rank is zero, every y-direction is linear-only. If it is one, all coefficient matrices of the affine symmetric pencil are proportional to a single rank-one symmetric matrix. Indeed two nonproportional symmetric rank-one matrices have distinct image lines and their generic combination has rank two, contrary to the vanishing of every 2×2 minor. The common radical therefore contains a nonzero rational direction v in the two-dimensional y-block. In its coordinate p is linear-only; its coefficient is a nonzero polynomial because p is essential. A bounded grid makes that coefficient nonzero, after which a linear solve gives a root. This covers even singular lines at infinity, not merely smooth leading cubics.

Thus every essential genuine cubic whose projective homogenization carries a rational line is soluble over Q, including when that line is entirely at infinity.

## 3. The numerical cutoff is 29 essential variables

Theorem 2(c) of Brandes–Dietmann–Leep v2 guarantees a rational line on F once F has ≥31 variables. F has n+1 homogeneous variables, so **every essential genuine affine cubic in n≥30 variables has a rational zero**. This applies without a smoothness assumption. For comparison the older Bernert–Hochfilzer Theorem 1.3 yields n≥32 by the same homogenized argument, and the older 37-variable theorem yields n≥36; using the leading form instead would unnecessarily lose one variable.

Given an arbitrary rational cubic input:

1. Handle degree ≤2 via a bounded Cassels quadratic decision with an affine-coordinate mark (or linear algebra).
2. Remove the constant directional-derivative kernel using rational Gaussian elimination, obtaining an essential polynomial.
3. If it still has degree three and ≥30 essential variables, answer YES by the theorem, without searching for a line.
4. Otherwise call the decision solver on ≤29 variables.

All preprocessing and branching are primitive-recursive. Therefore PR decidability in arbitrary arity is **equivalent** to PR decidability restricted to ≤29 essential variables. One direction is this reduction; the other is simple restriction. The remaining finite number of variables does not mean a finite number of coefficient inputs. In particular, the smooth plane-cubic rank problem remains a genuine obstacle.

This is a Boolean reduction, not an unconditional PR witness-height bound in the large-dimensional branch: finding a rational line of bounded height uniformly in F would be needed for the explicit repair. It does not prove the proposed inverse-Laver +5 inequality, nor a formal proof within IΣ₁.
