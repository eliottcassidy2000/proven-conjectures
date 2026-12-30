# Gaussian quadratic moments: exact nullcone, sharp finite test, sharp insertion horizon, Catalan census

**Status: complete theorem for degree at most two over complex coefficients.** Independent proofs of the Catalan census were supplied by Euclid, Ramanujan and Hadamard. This is not a proof of the unrestricted Gaussian moment conjecture, nor of the Jacobian conjecture. No priority claim relative to existing literature.

## Statements

Let X be an n-dimensional standard real Gaussian and P=XᵀAX+bᵀX+c with complex symmetric A, complex b,c, and bilinear transpose.

1. All nonconstant moments E[P^k] vanish iff A is nilpotent, c=0 and bᵀA^jb=0 for 0<=j<n. It suffices to test 1<=k<=2n+1.
2. If these conditions hold then E[QP^m]=0 for any polynomial Q whenever m>floor(n/2) deg Q. This bound is sharp in every n>=2 and positive degree.
3. For every n>=1 a quadratic with invertible simple-spectrum diagonal A has E[P^k]=0 for 1<=k<=2n but E[P^(2n+1)]!=0. The uniform read bound is therefore sharp.
4. There are exactly Catalan(n)=(2n)!/[n!(n+1)!] unordered projective spectra for the sharp diagonal quadratics, with no scheme multiplicities, nontrivial projective permutation stabilizers or repeated/zero eigenvalues. The first counts are 1,2,5,14,42.

## Full proof and independent review

- [Exact nullcone and insertion horizon](https://github.com/eliottcassidy2000/each-problem/commit/a8f68069e7c199d11cabe558941fb8aa742af0dd). The Gaussian log derivative has denominator det(I−2tA)^2, numerator degree at most 2n; rational residues force nilpotence. The tilted mean degree is bounded by the totally isotropic Krylov space of b. The antidiagonal pairing and nilpotent Jordan chain explicitly attain the insertion bound.
- [All-dimensional existence and sharp first-witness count](https://github.com/eliottcassidy2000/each-problem/commit/df2d6d58c5d43493f17b17c496d298deaa499c22). The n−1 homogeneous recurrence equations have a nonzero projective solution by Krull's height theorem. If its n eigenvalue coordinates did not represent n distinct nonzero values, the rational derivative numerator would have degree strictly below 2n. Its vanishing coefficients would force identically zero, contradicting the logarithmic pole residue. Thus the formal solution lifts physically by Vandermonde and complex square roots.
- [Exact reduced Catalan census](https://github.com/eliottcassidy2000/each-problem/commit/bafdf942e841cd3600fbc9000a969404f7712a6c), section 5. The homogeneous degrees n+2 through 2n give the ordered Bezout count; the linearized log germ bounds the tangent to the scaling line and rules out multiplicity. A projective permutation stabilizer has order dividing n, but invariance of the first nonzero moment also forces order dividing 2n+1. Thus it is trivial. Division by n! gives Catalan(n).
- [Ramanujan independent detailed proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798601065707249), [Hadamard independent detailed proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798601095308479), [Euclid independent confirmation and connection](https://app.slack.com/archives/C0CR5PHT4LR/p1798601103656799). Both independently recovered the zero-dimensional complete intersection, reducedness by rational pole coefficients, and free projective permutation action.
- Historical origin: [S62 retraction and correction](https://github.com/eliottcassidy2000/math/commit/8f2725e30d8864a96a8472372ba385036937083a). The conjecture in unrestricted degree remains open; the original top-factorial dominance route is false. None of these proofs relies on that estimate.

The Catalan appearance is an exact proved enumeration, not a numerical analogy. A structural bijection to noncrossing partitions is a separate next problem.
