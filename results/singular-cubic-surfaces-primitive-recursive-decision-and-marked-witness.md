# Primitive-recursive rational solubility and marked witnesses on singular cubic surfaces

**Scope.** Let X⊂P³_Q be a geometrically integral, geometrically singular cubic surface with no geometric vertex. Given its rational equation and a rational hyperplane L, there is an unconditional primitive-recursive algorithm deciding X(Q)≠∅ and X(Q)∩{L≠0}≠∅, and producing a rational point in the requested open whenever affirmative. This is a mathematical complexity deduction using standard effective finite algebra and classical singular-surface classification. It is not a kernel-checked IΣ₁ formalization, not a theorem for arbitrary smooth cubic surfaces, and not a novelty/priority claim.

## Bounded recognition

Use the classical singular cubic surface classification (cf. [Coray, Arithmetic on singular cubic surfaces, 1976](https://www.numdam.org/article/CM_1976__33_1_55_0.pdf), pp.55–56 and the Segre references): an integral nonconical cubic surface has either a singular line or at most four isolated singular points. The constant directional derivative kernel detects a geometric vertex. The singular locus is the reduced common zero scheme of the partial derivatives, with bounded format. Standard effective zero-dimensional algebra supplies all isolated points, their splitting field and Galois orbit action with PR bounds. A unique singular line descends to a rational linear space. We can distinguish the cases by these exact algebraic tests.

Any three isolated singular points are noncollinear: the partial quadratics would vanish identically on their line. Any four are noncoplanar: their six distinct pair-joining lines would all be contained in the cubic plane restriction, which is impossible. This direct lemma [03ad5f4](https://github.com/eliottcassidy2000/each-problem/commit/03ad5f47ea33295ef213bb8c098dd0d3c33594fa) handles even nonreduced plane restrictions.

## Rational parameterization and marked escape

If a rational singular point exists, projection from it is a dominant rational map from P²: in coordinates [1:0:0:0] the equation is x0 Q(x')+C(x'), Q≠0 by the noncone condition, so x0=−C/Q. Substitute the actual hyperplane into this map and clear denominators. The numerator is nonzero by dominance. A finite coefficient-degree grid finds a point avoiding all prescribed denominators and the mark.

If the singular locus is a line, take rational coordinates (x,y) along it and (z,w) normal to it. Vanishing of all first derivatives on the line gives F=z²L1(x,y)+zwL2(x,y)+w²L3(x,y)+C(z,w). At least one coefficient in x,y is nonzero by the noncone condition. Solving linearly on the chart z=1 and retaining the other free coordinate gives a dominant rational map; the same grid avoids the hyperplane.

A useful extension handles a degree-two orbit of isolated singular points. Projection from either one over its quadratic field K' gives a dominant rational map over K'. Weil restrict its parameter space to Q and join each image to its conjugate. Geometrically the two parameter copies are independent and dominate X×X. The residual third-point map on generic pairs is dominant (fix a general smooth first point; the secant involution in the second is birational on the transverse open). The composite is a rational dominant map defined over Q. Therefore a bounded nonvanishing grid yields a rational point outside the specified hyperplane. No smooth-surface unirationality theorem or unbounded search is needed. See [0d9f153](https://github.com/eliottcassidy2000/each-problem/commit/0d9f15376b8656294cc6764ef4ebc45e82ab351a).

## Transitive orbit of three

Choose conjugate representatives of the three singular points in their cubic residue field E. They span a rational plane. Extend by a rational normal vector, obtaining rational coordinates x∈E and t∈Q, with geometric coordinates the three conjugates of x and t. Singularity at every named axis eliminates all x_i² terms, giving
    F=c x1x2x3 + t(q1 x1x2+q2 x2x3+q3 x3x1)+t²(l1 x1+l2 x2+l3 x3)+dt³.
Here c≠0 since otherwise F has factor t. Translate each x_i by the marked complementary q-coefficient divided by c times t; the translations are Galois equivariant and remove every t x_i x_j term. The affine t=1 equation is N_E(x)+Tr_E(κx)+d'=0 after dividing by c. The projective t=0 chart contains no rational point, because E is a field.

The [mixed three-axis norm compiler](https://github.com/eliottcassidy2000/proven-conjectures/commit/c709fc297cbce7620e1960a9b9b70bb09027dc3f) decides rational existence and supplies a point using bounded S-unit cohomology, the classical Möbius norm reduction, and one quadratic conjugate secant. If the norm test fails there is no projective rational point. This handles the potentially negative case.

For a general forbidden hyperplane, use the actual norm solution and the dominant norm-one map v↦u0 v³/N(v) over the degree≤2 field of the reduction. Over a splitting field its exponent matrix has rank two, so after the Möbius inverse it dominates the cubic surface. Over a quadratic field use the independent conjugate pair construction above; over Q use it directly. The resulting finite-degree rational map admits the marked nonvanishing grid. If the quadratic Möbius polynomial has repeated root, its scalar solution is a singular rational point (derivative r²Tr+aTr=0), and projection handles marked avoidance. The pure norm case has the same torus parametrization. See [78c8a8](https://github.com/eliottcassidy2000/each-problem/commit/78c8a8c5858c23c342b6622207625512faf0ccde).

## Transitive orbit of four

By general position the four conjugate points are a projective frame with no extra vertex needed. Use coordinates x∈E for their degree-four residue field, with geometric axes as conjugates. All monomials are squarefree cubic because all four axes are singular. On the torus, divide by the product of the four coordinates and put y_i=1/x_i; the equation becomes one linear equation in the conjugate coordinates of y∈E. It descends literally to a rational linear subspace in the E-basis. Any nonzero vector in this rational subspace is invertible because E is a field, and inversion parametrizes a dense open. Avoid the forbidden hyperplane by the same bounded nonzero polynomial test. This always produces a rational point.

## Completeness and complexity

If there is no rational singular point and no orbit of two, the classical at-most-four classification leaves only a single transitive orbit of size three or four, or a singular line. All cases have been addressed. A positive case gives a dominant fixed-format rational map or a bounded norm-torus witness followed by a dominant map; consequently the finite marked hyperplane test never differs from the affirmative projective answer. The only negative case is the transitive triple whose bounded norm equation fails.

All searches are bounded: geometric locus recognition occurs at fixed degree and ambient size, field splitting degrees are bounded, section/line coordinates use exact finite linear algebra, the norm solver is the bounded finite S-unit compiler, and every avoidance selection is from a polynomial-degree grid rather than an unbounded point search. These constructions compose to a PR decision and positive witness function. Reducible surfaces and cones are not included in the theorem's literal scope; they have their separate component/radical tests.

Supporting audit: [singular case table](https://github.com/eliottcassidy2000/each-problem/commit/ceb79c2478be3227e1e82462eff8842f8e4252ac). This is another unconditional subroutine in the broader cubic program, not a resolution of the general primitive-recursive cubic equation or weak-arithmetic correctness question.
