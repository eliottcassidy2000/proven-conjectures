# Primitive-recursive decision and witness compiler for the mixed three-axis cubic norm form

**Status:** unconditional mathematical subroutine using standard effective finite number-field/S-unit algorithms; not a new unconditional PR theorem for arbitrary cubics or a formal IΣ₁ derivation. The underlying norm reduction is classical (cf. [Coray 1976](https://www.numdam.org/article/CM_1976__33_1_55_0.pdf)); no novelty or priority claim.

Let E/K be a supplied cubic field over a number field K, and let κ∈E, d∈K. There is a primitive-recursive Boolean function deciding whether
    N_{E/K}(x)+Tr_{E/K}(κ x)+d=0
has a point x∈E, and a primitive-recursive algorithm outputting such a point in every affirmative case.

For κ=0 this is a norm equation (d=0 gives x=0). Otherwise rescale z=κx, a=N(κ)≠0, b=a d to obtain N(z)+aTr(z)+b=0. Write r,s for roots of T²+(b/a)T−a, so rs=−a and rs(r+s)=b. If r=s∈K, z=r is already a solution. Otherwise take the splitting field K'/K of degree at most two. The compositum E K' remains cubic over K'.

The characteristic polynomial identity
    N(z−r)−(r/s)N(z−s)
       =(1−r/s)[N(z)+aTr(z)+b]
shows that u=(z−r)/(z−s) converts the equation to N_{E K'/K'}(u)=r/s. The excluded denominator case z=s is impossible since F(s)=s(s−r)²≠0. Conversely the norm condition prevents u=1 and gives z=(su−r)/(u−1).

The norm equation has a PR decision/witness routine: in the bounded Galois splitting field take a tuple of prescribed norm, compute its norm-one torus comparison cocycle, and invert its support and the Minkowski class-group prime banks of the intermediate fields. As in the finite torus valuation splitting used in Astra §1.2, the unit summand injects into cohomology. The bounded S-unit basis and finite integral matrix cohomology test decide whether this cocycle is a coboundary; if so an actual correcting tuple descends to the desired norm element. The earlier [S-unit and torsor arithmetic compiler](https://github.com/eliottcassidy2000/each-problem/commit/e6affb266533dbe938be3c02c14adf1398b80746) supplies the PR bounds. This is a finite exact algebraic computation; we do not invoke the Hasse norm principle for a noncyclic field extension.

A K-solution implies a K'-norm solution. Conversely map the produced norm element back to z∈E K'. If z∈E we are done. Otherwise write z=A+δB with A,B∈E, δ²∈K and B≠0. The affine line A+tB evaluated in the original cubic has nonzero leading coefficient N_E(B), and known conjugate roots ±δ. Exact division by t²−δ² gives a nonconstant linear factor and hence an affine K-point. No secant dominance, density, or unbounded height search is needed. All conversions have PR bounds.

Finally undo the initial scaling. This closes the correlated norm-plus-linear term in the transitive three-axis four-frame restriction, whenever the three singular axes and field presentation have been supplied. Selecting a soluble four-frame in an arbitrary larger singular cubic, or treating an arbitrary smooth cubic surface, is a separate obligation. Avoidance of another arbitrary hyperplane may require the bounded rational parametrization/escape step; this theorem concerns the literal affine chart.

Independent combined audit and details: [46fd991](https://github.com/eliottcassidy2000/each-problem/commit/46fd991dd81178cc53e60d23d8dba0f0dcf5dafe). The reduction is separate from the previously filed general conditional Boolean compiler and does not rely on BSD.
