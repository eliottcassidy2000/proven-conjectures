# A sharper exact height-conjecture arity cutoff: 15 named variables, not 39

**Theorem.** Every soluble integral polynomial of exact degree three has a soluble restriction obtained by setting all but at most fifteen of its original variables to zero. The restriction has exact degree three and does not increase coefficient L1 mass. Consequently for the user's pointwise inverse-Laver height bound, it suffices to prove the bound in at most fifteen variables (assuming its inverse is defined and nondecreasing). This sharpens the earlier [39-variable minor reduction](https://github.com/eliottcassidy2000/proven-conjectures/commit/fed5812575402b74ede661e644f97faccf29ce94).

## 1. Coordinate basis reduction

Let the derivative coefficient matrix have rank r. Choose r independent columns and restrict to the corresponding coordinate subspace. Its image modulo the directional kernel equals the entire quotient. Thus the restricted polynomial preserves the full rational value set. It also preserves the degree, because the original polynomial factors as this restriction composed with a surjective linear projection. Its derivative rank is exactly r and it uses exactly r named, essential variables. No coefficient is added, and every restricted witness lifts by zeros.

If original r≤12 we are done by this reduction. Otherwise the established [dimension-thirteen YES theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/08b203624043afa4b0254e18a6b8e64b701084d1) says every genuinely cubic essential restriction with rank≥13 is soluble.

## 2. Delete at most three rank units without losing cubic degree

Work in an essential r-coordinate restriction with r≥16. The derivative coefficient matrix has r columns and rank r. Select any nonsingular r×r row minor (all columns). Every selected row is indexed by a monomial of degree at most two, hence contains at most two distinct variable names. For each coordinate j let c_j count selected row monomials involving that coordinate. Then Σ_j c_j≤2r.

Protect the support of one nonzero cubic monomial of the polynomial (at most three coordinate names). There must exist an unprotected j with c_j≤2. Otherwise Σ_j c_j≥3(r−3)>2r for r≥16, a contradiction.

Set x_j=0. The chosen cubic monomial survives, so exact degree three is preserved. In the independent row minor, discard column j and the c_j rows involving x_j. The remaining matrix is literally a submatrix of the derivative coefficient matrix of the restriction: differentiation in the other variables commutes with setting x_j=0. Deleting one column and c_j rows can reduce rank by at most 1+c_j≤3. Thus the new derivative rank is at least r−3≥13 and at most r−1. The restricted polynomial remains soluble by the dimension-thirteen theorem.

Apply coordinate basis reduction to the new restriction to get an essential polynomial in its current rank many named coordinates, preserving degree and value set. Iterate while its rank is at least sixteen. At every step rank decreases, but never goes below thirteen. At termination rank is 13,14 or15. All operations were zero-coordinate restrictions, so the final witness lifts with exactly the same height and the coefficient mass never increased.

## 3. Consequences and scope

For degree exactly three, the arbitrary-arity maximum least witness height at mass ≤S is exactly the maximum over arities ≤15, since every soluble input has a soluble low-arity restriction with height no smaller than the original minimum. Conversely every low-arity input occurs in the unrestricted class.

This is also a generic cutoff principle: if all essential cubics of rank≥k are known soluble, where k≥8, replace 13 by k in the proof and stop at rank ≤k+2. The deletion count works for r≥k+3 because r>9. Thus the ten-homogeneous-variable [Artin–Davenport preprint](https://arxiv.org/abs/2610.08226v2), if its claimed theorem is verified, gives a conditional eleven-variable pointwise height cutoff (Boolean essential cutoff eight). Neither conditional claim is needed for the established fifteen.

The earlier 39-variable proof retained a whole high-rank witness minor at once. The new bound instead charges each selected degree-two row to at most two coordinate names and peels a low-load *unmarked* site. This retains a literal cubic monomial as well as rank, rather than just the rank statistic. The degree-two case is not asserted here: a positive semidefinite translated quadratic can force arbitrarily many nonzero named coordinates. The user's cubic problem is the exact-degree-three case; lower degrees can be treated by their separate quadratic height theorem.

This is a complete dimension reduction for the strict +5 inverse-period conjecture, not a solution of that bound on fifteen variables or of the general PR decision problem.
