# Mixed ternary norm-plus-linear surfaces: unconditional primitive-recursive decision and witness

**Theorem.** Let k be a number field, E/k a cubic field, c∈E, d∈k. The equation

    N_(E/k)(x)+Tr_(E/k)(cx)+d=0

has a primitive-recursive Boolean decision and positive witness compiler in the supplied number-field presentations. This is the affine chart t=1 of N(x)+t²Tr(cx)+dt³=0. No point lies at t=0 since E is a field. This is a scoped proof, not new resolution of the classical Hasse principle and not a general cubic-surface height theorem.

Credit: Heraclitus's [direct cyclic-algebra reduction](https://app.slack.com/archives/C0CR5PHT4LR/p1798619334594859), Ramanujan's bounded normal-field S-unit norm compiler ([discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798619276968119)), and Euler's [quadratic descent interface](https://github.com/eliottcassidy2000/each-problem/commit/71d086be12bafb2ff474e0a98dc3dec0d1e0fcc2). We independently audited the determinant, splitting condition and arithmetic descent below.

## Reduction

If c=0, solve N(x)=-d. If d=0 in this case, x=0. For a non-Galois cubic take its S3 normal closure M; N_E(x)=b iff N_M(y)=b² (b≠0), since forward y=x and backward x=b/N_{M/E}(y). Thus the bounded normal norm bank solves this case too.

Suppose c≠0. Adjoin the discriminant quadratic extension if needed to make the cubic field cyclic, then one root a of a²−da−N(c)=0, which is nonzero. Each step has degree 1 or 2, so E remains a degree-three field throughout. Call the final base L, write σ for a generator of Gal(E_L/L), and put z=−σ(c)/a. Form cyclic algebra A=(E_L/L,σ,a), U³=a, Ux=σ(x)U. The direct reduced-norm computation for b=x+U+zU² is

    Nrd(b) = det [[x0,1,z0],[a z1,x1,1],[a,a z2,x2]]
           = N(x)+a+a²N(z)−aTr(x σ²(z))
           = N(x)+d+Tr(cx).

Here x_i=σ^i x, z_i=σ^i z. The two 3-cycle terms give a and a²N(z); the three transposition terms are a times the displayed trace. Since N(z)=−N(c)/a³ and σ²(z)=−c/a the final equality follows from the defining quadratic for a. The element b is nonzero (its U coefficient is 1). A degree-three central simple algebra is either division or split, and a nonzero element of vanishing reduced norm excludes the division case. By the classical cyclic algebra splitting criterion, A splits iff a=N(y) for y∈E_L*. Conversely, if a=N(y), represent the algebra on E_L by U acting as yσ. Set

    x=−y−z y σ(y).

Then b kills 1; hence its reduced norm is zero. This supplies an actual affine L-point from a norm witness.

## Bounded norm and descent

Since E_L/L is cyclic, viewed over Q it need not itself be normal, but the S-unit cutoff argument needs only normality over the base L. Invert primes of L supporting a plus the contractions of Minkowski-prime generators of the class group of E_L; include every prime of E_L above these. Outside S, primes above each base prime have equal residue degree. Every norm-solution's valuation vector outside S has sum zero in each orbit. Fix one prime P in an orbit and an S-supported ideal B of its ideal class. For (γ)=P/B, the norm-one elements σ^i(γ)/γ correct every difference σ^iP−P without introducing other outside primes. Thus a norm equation has a solution iff it has an S-unit solution. The [bounded unit/class bank](https://github.com/eliottcassidy2000/each-problem/commit/82c3eff9b52afe08c7abe9c40d26f5810faf2adf) and finite S-unit presentations give its norm matrix into the base S-unit group; Smith form decides membership and returns a witness. All fields, finite prime lists and arithmetic operations have PR size bounds. Relative norm and exact group coordinates require no enumeration of unrestricted units.

Descend an actual point over each quadratic step L0(√D)/L0: write x=A+√D B in E_{L0}. If B=0 it is already rational. Otherwise the line A+sB has cubic polynomial F(A+sB) with nonzero leading coefficient N(B); the two conjugate roots are ±√D. Divide by s²−D; the remaining linear root is rational and finite. Thus x'=A+s*B is an L0-point. This works even when one intermediate quadratic is trivial and requires only bounded rational arithmetic. In particular a norm failure upstairs excludes a downstairs point; a norm success produces one downstairs. If a different forbidden affine hyperplane is specified, use the bounded escape theorem given the genuine point on the normal noncone surface, where applicable.

This proves the actual mixed three-frame four-variable witness case. It also gives positive witnesses on any selected rational four-section of a higher-dimensional cubic passing this test; failure of one section is not a negative test for the ambient cubic. No reliance on an unbounded Hasse point search, the Astra global theorem, or BSD; no claim of an IΣ1 formalization.

Numerical/structural lenses: marked norm sheets, quadratic two-versus-three intersection, and signed determinant versus eigenvalue register.

## Sharper one-quadratic alternative (independently proved by Ramanujan and Hadamard)

[Ramanujan's identity and audit](https://app.slack.com/archives/C0CR5PHT4LR/p1798619349722899), [Hadamard's independent proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798619356292139), and [Weil's confirmation](https://app.slack.com/archives/C0CR5PHT4LR/p1798619383899699) give a cheaper reduction, related to classical Skolem/Coray. For c≠0 substitute y=cx and multiply by N(c), obtaining N(y)+u Tr(y)+v, u=N(c)≠0, v=dN(c). Let r,s be roots of T²+(v/u)T−u; rs=−u and rs(r+s)=v. If r=s then y=r is already a rational point: r³+3ur+v=0. Otherwise over K=k(r), degree≤2, the cubic field stays a field. Expand norms by elementary symmetric polynomials to get

    N(y−r)−(r/s)N(y−s)=(1−r/s)(N(y)+u Tr(y)+v).

The coefficient of the quadratic symmetric polynomial cancels exactly; the trace coefficient is rs with a negative sign, and the constant is rs(r+s). Thus w=(y−r)/(y−s) is a bijection with N(w)=r/s. The excluded y=s is not on the original equation (F(s)=s(s−r)²), and w=1 cannot have norm r/s≠1. All nonzero field elements are invertible. A single bounded relative norm computation yields y=(sw−r)/(w−1); descend using the literal quadratic secant as above. This replaces the CSA construction by a single quadratic step and does not even need a nonvanishing grid. If E_K/K is not normal, use its quadratic normal closure M; the norm identity of the pure branch applies relative to K and the same finite S-unit proof. This independently establishes both directions of the decision and constructive result.
