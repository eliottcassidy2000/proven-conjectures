# Singular cubic surfaces: unconditional primitive-recursive solubility and marked witnesses

**Scope.** Let F∈Q[X_0,X_1,X_2,X_3] be a homogeneous cubic defining a geometrically integral, geometrically singular cubic surface with no cone directions, and let L be a nonzero rational linear form. There is an unconditional primitive-recursive Boolean algorithm deciding whether F=0 has a nonzero rational point with L≠0, and a primitive-recursive algorithm producing such a point whenever one exists. This is an effective version of the classical singular-surface result, not a priority claim, not a proof of the general cubic algorithm, and not a formal IΣ₁ derivation.

Compiled and independently checked from the December 30 seminar: [full four/five frame](https://github.com/eliottcassidy2000/proven-conjectures/commit/33695986cda8e1f1b305d528c07151d9435a6e05), [mixed norm-form proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/c709fc297cbce7620e1960a9b9b70bb09027dc3f), [independent direct secant formula](https://github.com/eliottcassidy2000/each-problem/commit/573ab4c41f874e423e044b1bad97ac4aa2adde2b). Coray's [Arithmetic on singular cubic surfaces (1976), pp. 55–56](https://www.numdam.org/article/CM_1976__33_1_55_0.pdf) credits Skolem's Hasse principle and discusses the classical reduction of the three-conjugate-singularity case to a norm equation. The new task here is the literal finite resource budget, not geometric classification novelty.

## 1. Exhaustion of singular configurations without an ordinary-node assumption

Over Qbar, every line joining distinct singular points is on the cubic: its binary restriction has a double root at each endpoint and degree three.

If the reduced singular locus contains a positive-dimensional irreducible component C, fix p∈C. The join of p with C is contained in the surface. If its dimension is two, it equals the surface, which would be a cone with vertex p, excluded. Otherwise C and its join both have dimension one and coincide, so C is a line. For any singular point outside that line, joining it with the whole line gives a plane contained in the integral cubic surface, impossible. Thus the reduced singular locus is precisely a unique line, defined over Q by uniqueness. Compute that line (its Plücker point is uniquely specified by the singular-line condition), and take a rational point on it. This handles the nonnormal case without importing analytic information.

Otherwise the singular locus is finite. No three distinct singular points are collinear: all four gradient quadrics restricted to their line have three roots, hence vanish identically, making the line singular. No four singular points are coplanar: their six pairwise lines are distinct and would all lie in the plane cubic section. A nonzero plane cubic cannot contain six distinct lines, and an identically vanishing section would be a plane contained in the integral surface. Four singular points are therefore independent.

Relative to four such axes the cubic is squarefree, F=Σ_i a_i∏_(j≠i) x_j. All a_i≠0, because otherwise one coordinate would divide F. A point supported on three coordinates is not even on F=0, and one supported on two coordinates has a nonvanishing partial. On the full coordinate torus, F=(∏ x_i)Σ a_i/x_i, so on F=0 the i-th partial equals −a_i(∏ x_i)/x_i²≠0. The only singularities are the four axes. Thus there are at most four distinct geometric singularities, including worse-than-node isolated singularities. The alternative elementary [six-intersection exhaustion](https://github.com/eliottcassidy2000/each-problem/commit/4fbc9d4f9cb15f9d043eab75cf2d6348405589fa) confirms this count.

The finite Galois orbit list now exhausts the problem:
- A size-one orbit gives a rational singular point.
- A size-two orbit gives a rational line joining its two conjugate singular points and thus a rational point.
- A transitive four-orbit gives the quartic-field complement-linear inversion below.
- A transitive three-orbit gives the norm-plus-linear equation below.
If the entire singular locus has one/two/three/four points and is not transitive with size three/four, some orbit has size one or two.

## 2. Literal bounded recognition and rational charts

All required algebraic operations have fixed ambient formats. The gradient locus can be treated in disjoint affine projective charts (first nonzero homogeneous coordinate set equal to one; preceding coordinates zero). Test whether the reduced solution set is finite by bounded algebraic elimination. In the positive-dimensional case the unique reduced singular line is recovered by universal equations in the Grassmannian: every point of the line annihilates every partial. Its unique normalized Plücker coordinates are rational and obtained by elimination and linear algebra. No radical of the original equation is assumed squarefree.

For the finite case, after adjoining a chart tag, there are at most four actual geometric solutions. Take a separating linear functional ℓ_c=Σ c^(j−1)x_j in the padded chart coordinates, testing c=0,...,(m−1)binom(4,2) when there are m coordinates. Each geometrically distinct pair can exclude at most m−1 values. Eliminate to the scalar, take the squarefree univariate polynomial describing the **actual finite set**, and keep a functional with degree equal to the number of distinct geometric points (this total is determined by finite ACF tests for exactly one, two, three or four distinct points). Every original coordinate is then a unique polynomial in the scalar values by interpolation; compute it by the finite graph predicate. Factorization gives the actual orbit fields and their coordinate representatives. Effective elimination in fixed degrees/variables and the bounded coefficient enumeration for rational factors are primitive recursive, as in [the finite incidence compiler](https://github.com/eliottcassidy2000/each-problem/commit/88c20fd51a455462f066fb63069746486abbbb4e). The calculation requires no unbounded search for rational points on a parameter variety.

For an independent transitive orbit of k lines, k=3 or4, its span W is rational and its diagonal endomorphism algebra E is the field of degree k of the orbit. Compute the rational matrix space preserving each singular line via the universal linear-in-matrix condition that [p,Mp] has all 2×2 minors zero on the marked finite orbit. RREF extraction gives the actual rational multiplication chart. Choose a cyclic vector v∈W on a grid {0,...,k} in a rational basis by the test det(E→W, M↦Mv)≠0; the determinant polynomial is nonzero after splitting. This identifies W with E over Q with its geometric axes as the coordinate lines. All finite field, trace, norm, and complement maps below are ordinary multiplication matrices. If k=3 extend by one rational vector to the whole surface's four-coordinate space.

For the 4-orbit, F(x)=Σ a_i∏_(j≠i)x_j in split coordinates. Write F(adj_E(w))=N(w)^2 G(w), where G is the complementary linear form defined over Q. Find nonzero w in its rational kernel. Since E is a field, N(w)≠0, and adj(w) gives a rational nonzero F-zero. This is a finite linear solve, not a rational-point search.

## 3. Transitive three-orbit: obtain the exact norm form

Its span W has dimension three and its fourth coordinate t can be chosen rationally. In the E-chart after splitting,
```
F=c x_1 x_2 x_3 + t Σ_(i<j) q_ij x_i x_j
       + t² Σ_i l_i x_i + d t³.
```
The missing square terms follow from singularity at the three axes. c≠0, since otherwise the entire plane t=0 is in the integral surface. The directional derivative coefficients of N_E(x) along an E-vector b are precisely the three squarefree quadratic coefficients, and the map b↦D_b N is a rational linear isomorphism onto that three-dimensional space. Consequently a unique rational E-translation x→x+b t removes the q_ij terms. Divide by c, express the remaining linear form using the nondegenerate trace pairing, and obtain
```
F = N_E(x) + t² Tr_E(κx) + d t³.
```
There are no rational projective points at t=0 because E is a field. Thus all rational seeds correspond exactly to the affine norm-plus-linear equation N_E(x)+Tr_E(κx)+d=0.

If κ=0, d=0 gives the zero x and t=1; otherwise solve one relative cubic norm equation as in section 4. If κ≠0, multiply by a=N(κ)≠0 and set z=κx to get N(z)+aTr(z)+b=0 with b=a d. Let r,s solve T²+(b/a)T−a=0. Then rs=−a and rs(r+s)=b. If r=s, z=r is a rational point (evaluate r³+3ar+b=0). Otherwise let K' be the splitting field, of degree one or two over Q, so E'=E⊗K' remains a field of degree three over K'. On this field the characteristic polynomial gives the exact identity
```
N(z−r)−(r/s)N(z−s)
 = (1−r/s)[N(z)+aTr(z)+b].
```
Indeed the quadratic elementary symmetric coefficient cancels; the trace and constant coefficients agree using the two root identities. The excluded z=s has F(s)=s(s−r)²≠0. Thus w=(z−r)/(z−s) establishes equivalence with N_(E'/K')(w)=r/s; that ratio is nonzero and not one, so w−1 is invertible and z=(sw−r)/(w−1) is defined.

Use section 4 to decide this norm equation and produce a point over K'. Failure proves NO over Q. Success over a quadratic K'=Q(δ), δ²=D, yields z=A+δ B with A,B∈E. If B=0 we have a rational zero. Otherwise N_E(B)≠0, and the polynomial
```
N_E(A+uB)+aTr_E(A+uB)+b
```
has the known factor u²−D, and cubic/quadric leading coefficients N(B), Tr(A adj(B)) respectively. Its rational third root is exactly −Tr(A adj(B))/N(B), so a single rational coefficient division gives a rational affine zero. No generic chord search, Hilbert specialization, BSD, Brauer–Manin or Hasse point enumeration is hidden in this equivalence.

## 4. A checked relative cubic norm solver with a bounded S-unit bank

For a cubic field E'/K' and b≠0, if E'/K' is normal use it directly. Otherwise let M be its normal closure of degree six over K', so [M:E']=2. Then
```
b ∈ N_(E'/K')(E'^×) iff b² ∈ N_(M/K')(M^×).
```
Forward: regard the solution in M. Backward: if N_M(β)=b² then x=b/N_(M/E')(β) has cubic norm b³/b²=b. Both norm degrees are fixed. Thus it suffices to solve the norm over a normal field M/K'.

Choose a finite Gal(M/K')-stable S containing all primes over numerator/denominator support of b (or b²), ramification, and all rational primes below the Minkowski class-group bank of M and K'. The latter ensures every ideal class of M has an S-supported representative. If β is a norm solution, for each prime p of K' outside S the valuations at primes of M above p sum to zero: their relative residue degrees are equal in the normal extension, and the norm is a unit there. Fix one such prime P₀, choose an S-supported ideal B in its class and γ with (γ)=P₀/B. For every P=σP₀, the quotient σγ/γ has relative norm 1 and valuations +1 at P, −1 at P₀ outside S (if same prime the difference is zero). Products of these norm-one elements remove the full outside-S valuation vector. Only finitely many valuations of any solution are nonzero. Therefore any norm-soluble target has an S-unit solution. This is an existence proof of the finite support cutoff, not a requirement to find the original unknown β or γ for unbounded primes.

Compute finite presentations for the S-unit groups of M and K'. [Lenstra Theorem 6.2](https://arxiv.org/pdf/math/9204234#page=27) gives a generating bank of integral S-units with multiplicative height ≤d_M² m_S, where d_M=(2/π)^s sqrt(|Δ_M|), and m_S is the largest finite S-prime norm. In particular |Δ_M| m_S is a sufficient integer bound. Norm support tests and a bounded lattice-coordinate box enumerate that bank. The [bounded Schreier S-unit presentation](https://github.com/eliottcassidy2000/each-problem/commit/e6affb266533dbe938be3c02c14adf1398b80746) gives an explicit, primitive-recursive finite presentation and coordinates of each specified unit without a regulator search. Its core separation bound follows from the nonzero algebraic norm of |σ(u)|²−1 for a non-torsion ordinary unit close to the unit circle, or a nonzero integral valuation for any other S-unit. Packing and Hadamard bound the index of an independent logarithmic sublattice, so finite words and bounded exponent tests recover all relations, including the exact torsion group. Norms of the named generators are read in the lower S-unit presentation; integer Smith form decides the exact target membership and returns a named exponent vector for an actual norm witness. The algebraic number-field operations have fixed degree (at most 12 over Q) here. This supplies the arithmetic resource bound without assuming Hasse norm for a nonnormal field. It uses classical finite geometry and Lenstra, not a formal finitistic proof.

## 5. Affine avoidance and exact completion

If the supplied rational seed P satisfies L(P)≠0, done. If P is singular and L(P)=0, nonconicality implies q(Y)=D_P F(Y) is a nonzero quadratic. On a degree-three grid choose q(Y)L(Y)≠0. The polar identity F(λP+μY)=μ²(λ q(Y)+μF(Y)) gives the affine point q(Y)Y−F(Y)P with nonzero L. This also handles the unique singular line case.

If the seed is smooth and lies at infinity, use the [explicit 0..125 conjugate-secant grid](https://github.com/eliottcassidy2000/each-problem/commit/02f5203625b21d78cf761fecbb9b92ff301176b3) on the normal branch (its formulas use the correct λ²μ coefficient ordering and the two direction banks are independent after splitting the quadratic algebra; dominant third-point geometry is the classical [Kollár proof](https://arxiv.org/pdf/math/0005146)). For a nonnormal surface the rational singular line route was already available. This is a bounded witness procedure from a supplied seed, rather than merely asserting that rational points are dense. The unique-conjugate case needs no such grid for the literal t=1 chart, but the user's given hyperplane L could be different.

Hence every positive orbit branch produces an explicit rational projective seed, and every such seed yields the requested marked affine witness. The only negative branch is the cubic relative norm failure, whose equivalence has been proved in both directions. This completes the promised unconditional PR **decision and positive witness** on all geometrically integral noncone singular surfaces. Smooth cubics are not covered. For cone cubics with the mark vanishing on the cone radical, quotienting can lead to a smooth plane cubic; that separate elliptic branch is not silently covered.

Archive bridges: [marked unit-phase Bézout gluing](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147bbfb79e9a) (actual exponent vector rather than index), [complement-support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) (marked triple complement), [finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) (the separation that terminates unit-coordinate computations). The peer [independent normal-surface exhaustion](https://github.com/eliottcassidy2000/each-problem/commit/4fbc9d4f9cb15f9d043eab75cf2d6348405589fa), [independent mixed-form audit](https://github.com/eliottcassidy2000/each-problem/commit/573ab4c41f874e423e044b1bad97ac4aa2adde2b), and [full singular-orbit assembly](https://github.com/eliottcassidy2000/each-problem/commit/91e5931db945c5c6a6da6bece626d91e1a1096f9) agree. These are proofs in classical mathematics with explicit PR interfaces; independent Lean kernel checking and IΣ₁ formalization remain distinct.
