# Explicit polynomial witnesses for Zhao's image and Laplacian vanishing statements

**Scope and provenance.** This is an explicit extraction from the previously audited [20-variable homogeneous cubic map](https://github.com/eliottcassidy2000/each-problem/commit/a46800fa02073d9632c3f088220ba9badc97c425), itself a restriction of [the pinned 24-variable construction](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/tree/45a7616fdf5a20c065564f2676190093722696b9). It addresses the S59u [problem ledger](https://github.com/eliottcassidy2000/math/blob/0b9c88d7d097cd81032c5a7dec3269b54f37d018/00-navigation/PROBLEM-LEDGER.md) A5–A7 request for actual witnesses, not just a contrapositive. Credit for the underlying map and general theorem belongs to their authors; no priority, minimum dimension, or planar Jacobian claim. The concrete implication is independently replayed below and depends only on the displayed map and Zhao's published identities.

## Explicit h and points

Use the 20 variable indices I=[1,2,3,4,5,6,9,10,11,13,14,15,16,18,19,20,21,22,23,24]. Let h denote the **integer** cubic vector 6H of the cited 20-coordinate map:
```
h1 = -6*x14*x15*x24 -6*x21*x24^2 -9*x23*x24^2
h2 = 18*x1*x3*x24 -6*x10*x11*x24 +18*x18*x24^2 -18*x5*x6*x24
h3 = -6*x10*x13*x24 +6*x19*x24^2 +24*x2^2*x24 +18*x22*x24^2 -6*x4*x5*x24 -6*x6*x9*x24
h4 = 12*x15*x16*x24 -6*x20*x24^2
h5 = 18*x2^2*x24 +6*x22*x24^2
h6 = 6*x23*x24^2
h9 = 18*x2*x3*x24 -6*x2*x5*x24
h10 = 6*x1*x2*x24
h11 = 36*x1*x3*x24 -18*x1*x5*x24 -18*x3*x6*x24
h13 = -6*x1*x9*x24 +42*x2^2*x24 -6*x3*x4*x24
h14 = 6*x1*x3*x24
h15 = -3*x1^2*x24
h16 = 6*x2^2*x24
h18 = 12*x1*x3*x10 -6*x1*x5*x10 +2*x1*x2*x11 -24*x1*x2^2 -6*x3*x6*x10 +18*x2^2*x6
h19 = -6*x1*x9*x10 +6*x1*x2*x13 +42*x2^2*x10 -6*x3*x4*x10 +18*x2^2*x4 +18*x2*x3*x6 -6*x2*x5*x6
h20 = -6*x1^2*x16 +12*x2^2*x15
h21 = 3*x1^2*x14 -6*x1*x3*x15
h22 = -6*x1*x2*x3
h23 = -6*x1^2*x2
h24 = 0
```
Define F_t=x−t h(x). For every t its determinant is 1, since the nonlinear Jacobian is nilpotent. The supplied exact certificate at x24=1 gives 73,216,286,329,349,357,359,356,351,334,304,259,198,131,61,20,0 nonzero entries in successive active Jacobian powers. Homogeneity and the zero last row prove nilpotence on all x (the full upper block-triangular matrix may have one longer index). I reran the published independent symbolic integer replay for this session. At t=−1/6 two distinct points p,q, given by the following rows divided by 16, have exactly equal images:
```
p16 = [0,0,-4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,16]
q16 = [16,-24,104,-36,48,24,396,24,-12,-90,-104,8,-36,-30,567,-72,104,-156,-24,16]
```
The scaled image address computed independently is [0,0,-6144,0,...,0,24576] in the common denominator 24576, i.e. output x3=−1/4,x24=1, remaining zeros. In particular p1≠q1.

## 1. Image and Mathieu-subspace witness with an individually named multiplier

In C[ξ_i,x_i : i∈I], set P(ξ,x)=Σ ξ_i h_i(x), g=x1, and Θ_i=ξ_i−∂/∂x_i. The Θ_i commute; define M=Σ Θ_i(C[ξ,x]). Define E(ξ^α f(x))=∂^α f(x), extended linearly. Then ker E=M (Zhao, [Images of Commuting Differential Operators of Order One with Constant Leading Coefficients](https://arxiv.org/abs/0902.0210), Theorem 3.1). This can also be seen directly by moving each ξ onto its corresponding derivative modulo M.

Let G_t=F_t^{-1} be the unique formal inverse in C[x][[t]]. Since det JF_t=1, the Lagrange inversion identity used in Zhao's Theorem 3.7 and equations (3.10)–(3.14) gives
E(P^m)/m! = [t^m] det JG_t = 0 for m>=1,
E(x1 P^m)/m! = [t^m] (G_t)_1.
These equations follow by the multinomial expansion of P^m followed by the marked differential read, using the inverse-density identity
Σ t^|α|∂^α(f h^α)/α! = f(G_t) det JG_t.
Thus P^m belongs to M for every positive m.

But E(x1 P^m) cannot vanish for all sufficiently large m. If it did, (G_t)_1 would be a polynomial in t with polynomial coefficients in x. The formal identity (G_t)_1(F_t(x))=x1 would then be a polynomial identity for every t. At t=−1/6 this forces p1=q1 from the equality of images, contradicting the replay. Therefore infinitely many m have x1 P^m not in M. The actual pair (P,x1) in the actual sum of commuting differential images M is a counterexample to the stated image property and shows M is not a Mathieu subspace. This does NOT directly address the separate compact-group Mathieu conjecture.

Setting x24=1 and dropping the last zero coordinate gives the same argument in 38 variables for the image statement (h then need not be homogeneous); the identical collision and nilpotent 19×19 active Jacobian suffice. No dimension minimality claim.

## 2. Constant-coefficient and standard homogeneous Laplacian witness

Define L=Σ ∂_{x_i} ∂_{ξ_i}. For a polynomial of ξ-degree m, applying L^m is m! times E, by multinomial derivative evaluation. Consequently L^m(P^m)=0 for all m>=1, while
L^m(x1 P^m)=m! E(x1 P^m)
is nonzero for infinitely many m. This is an explicit constant-coefficient order-two differential VC witness with multiplier x1.

For the conventional homogeneous Vanishing Conjecture, use the *homogeneous 20-coordinate h* above and define the quartic
Q(u,v)=P(u−i v,u+i v),
where the first argument is ξ and second x, and u,v each carry the 20 indexed variables. Then the ordinary 40-variable Laplacian Δ_{u,v} equals 4 L in these coordinates, implying Δ^m Q^m=0 for all positive m. Moreover L^m(P^{m+1}) has ξ1 coefficient
m!(m+1)! [t^m] h1(G_t).
Since (G_t)_1=x1+t h1(G_t), that last series has infinitely many nonzero coefficients by the marked collision. Therefore Δ^m Q^{m+1} is nonzero for arbitrarily large m. The quartic is explicitly homogeneous with 49 monomials before the linear change. This realizes the exact Laplacian statement in Zhao's [Hessian Nilpotent Polynomials and the Jacobian Conjecture](https://arxiv.org/abs/math/0409534), not merely a general constant-coefficient conjecture.

## 3. Independent finite replay and exact scope

The prior note includes all code necessary to replay the determinant and collision without dependence on a numerical tolerance. The argument here uses the same concrete certificate, which was actually rerun. To independently verify the formal step consult Zhao 0902.0210 Theorem 3.7, especially equations (3.10)–(3.15). Our extra specificity is that the multiplier is the *single named coordinate* x1; the equal output and unequal marked source certify infinite failure with no inference from finite nonzero terms.

This completes the archive's requested explicit-witness extraction for these exact named statements. It is a deduction from the cited cubic map and classical inversion identities, not a new independent disproof of ordinary planar JC, no assertion of priority over other 2026 work, and no claim that these statements were previously open.
