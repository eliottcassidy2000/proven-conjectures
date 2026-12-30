# All arities: singular ambient codimension at most four, with the sharp affine-cone exception

2026-12-30. Extends the [universal pencil construction](https://github.com/eliottcassidy2000/each-problem/commit/ef66ffdfc169e2697e73068830dd088e2ae482ae) by the now [consolidated singular-threefold witness solver](https://github.com/eliottcassidy2000/proven-conjectures/commit/c987ffd45f4405c6f76f356cdc1907df009f63d5), including the [35-probe Segre branch](https://github.com/eliottcassidy2000/each-problem/commit/2b92d390039aa336e3bc81a08d028fd86b31e4fe). This is an unconditional primitive-recursive projective decision and positive-witness theorem. The affine statement has one exact caveat below.

## Theorem

Let F be a geometrically integral homogeneous cubic over Q in n=m+1 variables, X in P^m, m>=3, and assume geometric Sing(X) is nonempty with dim Sing(X)>=m-4. Equivalently its codimension in the *ambient projective space* is at most four, or codimension inside X is at most three. Then projective rational solubility is primitive recursively decidable and an affirmative instance produces a rational point. If X is nonconical, the point can additionally avoid any supplied polynomial not identically zero on X, using the existing bounded ambient escape. No smooth global existence theorem is required.

Compute the coefficient matrix of the partial quadrics. A nonzero rational kernel supplies a cone vertex and solves the PROJECTIVE problem immediately. Otherwise the exact local polar-minor test rejects precisely when a real/finite local obstruction occurs. If it passes, and m>4, use the local-section selector of the universal pencil: the selected H cuts a geometrically integral noncone cubic in P^(m-1), everywhere locally soluble, and projective dimension theorem gives

    dim(Sing(X) intersect H) >= dim(Sing(X)) - 1 >= (m-1)-4.

When m>4 the original singular locus has dimension at least one, so that intersection is nonempty. All its points are singular for the restriction. If needed, a generic rational member of the pencil also cuts every top-dimensional component properly; this finite algebraic open condition can be enforced by the existing CRT grid (choose the pencil not contained in the forbidden set of hyperplanes containing a component). However properness is NOT needed for the lower-bound induction: sections with even more singularities qualify just as well.

Iterate until m=4. The terminal singular cubic threefold satisfies the fully reviewed finite/positive-dimensional case table. If m=3 at the start, use the singular-surface compiler instead. Lift the produced point along the rational linear inclusions. Each selector has a uniform PR bound on output height and certificate length in the input arity and height. Iterate that bound by primitive recursion at most m-4 times; no unknown height search is introduced. On the original noncone, invoke the bounded ambient escape for a specified open chart. For the negative branch, failure of the original local test is conclusive; the subsequent selectors preserve local solubility, and the terminal solver supplies an actual positive witness. This proves the local-global and resource statement for this entire geometric class.

The terminal ambient dimension is four, NOT the singular codimension inside X being four. The latter means the first unsettled case may be an isolated singular cubic fourfold in P^5. This result does not cover that case by the pencil argument.

## Exact cone interface: the affine caveat must not be lost

An arbitrary affine claim for singular cones does not follow from this theorem. Let R be the linear polar kernel in the n-dimensional coefficient space, a=dim R>0, r=n-a. Choose a rational complement and write F(x,z)=G(x), x in Q^r, z in R. For a nonzero linear chart L, write L(x,z)=L0(x)+L_R(z).

* If L_R is nonzero, a linear solve on R supplies a point satisfying F=0 and L!=0.
* If L_R=0, the marked problem is **exactly** G(x)=0 with L0(x)!=0. No vertex lies in this chart, and projecting any marked point gives a nonzero marked solution of G. Conversely a marked G-solution lifts with z=0.

The singular locus of the projective cone is the vertex P(R) when the base G is smooth. If the base is singular of dimension s, the cone singular locus is the join of P(R) and that singular locus and has dimension a+s. Hence the ambient singular codimension is respectively r, or r-1-s, the same as that of the singular base. This is a direct derivative identity in the chosen coordinates. For the present ambient-codimension-four class, every marked cone with singular base reduces to the same theorem on a noncone lower-dimensional cubic. If its base is smooth, the essential dimension satisfies r<=4. Absolute integrality forces r>=3. The two residual cases are therefore exactly smooth plane cubics and smooth cubic surfaces with the inherited mark.

In particular, start with an arbitrary smooth cubic surface G in four variables, append any number a>=1 of unused coordinates, and use a nonzero linear chart on the original variables. The resulting hypersurface is singular with ambient singular codimension four, admits a projective rational vertex, yet every marked solution is exactly a marked solution of the original smooth cubic. Taking the finite disjunction of the four coordinate charts recovers its projective solubility. Analogously three-variable smooth plane cubics give ambient codimension three. This supplies a literal reduction of the still difficult smooth cases to marked singular cones, not merely an analogy or an example where a chosen point happens to lie at infinity.

Accordingly the affine sentence in the consolidated singular-threefold theorem should be read as applying unconditionally to NONCONICAL inputs and to cones whose inherited quotient branch is already solved. A cone over a smooth surface in P^4 cannot be declared solved on a chart annihilating its vertex. The projective theorem is unaffected. The marked all-arity theorem is exact after this one interface correction.

## Three cross-project lenses

* [Convex cut repair](https://github.com/eliottcassidy2000/math/commit/ac10ad16d9d18ab5defef365f9cd0e19bb36ebd5) charges the actual support gaps: here each dimension cut preserves the explicit singular-locus deficit and never needs to assume a vanished component is still present.
* [Balanced residual ports](https://github.com/eliottcassidy2000/math/commit/5884ecc31d170227e4c6c282c266d3cda559ac31) marks the exact boundary at which an existing theorem ceases to apply. Here ambient codimension four and hypersurface codimension four differ by one, and the quotient chart is the genuine unclosed gate.
* [Full span of bad indicators](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) demonstrates why a scalar vanishing statement does not control every marked map. The projective cone vertex is a genuine witness, but its entire radical can disappear under the affine mark.

No new claim of unrestricted cubic rational solubility or proof in IΣ1.
