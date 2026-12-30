# A coefficient-mass-preserving reduction of the cubic height conjecture to 15 original variables

Combines the verified [12-essential-variable Boolean reduction](https://github.com/eliottcassidy2000/proven-conjectures/commit/08b203624043afa4b0254e18a6b8e64b701084d1) with a sharper coordinate restriction principle than the [111-variable minor support bound](https://github.com/eliottcassidy2000/each-problem/commit/20496ed6bb180c4de0f895847ffc5833932689a1). The proof only uses named derivative rows and columns, with no line-height or unirationality search. This preserves the coefficient mass and the separate-coordinate height, which an arbitrary rational change of variables need not preserve.

## Lemma (degree-three essential rank selection)

Let p be a genuine affine cubic of essential rank r≥k, where k≥7. There is a coordinate restriction (set omitted coordinates to zero) to at most k+2 variables that is still genuinely cubic and has essential rank ≥k.

Proof. Among subsets of original coordinate variables whose restriction is genuine cubic and has essential rank ≥k, choose one of minimal size m. Denote the restriction by g. The essential rank of g equals m: otherwise choose independent coordinate columns of the coefficient matrix of its first derivatives. Their coordinate subspace surjects onto the quotient by the directional-derivative kernel, so restricting to it retains all values and degree of g, and its essential rank. This contradicts minimality of m.

Now protect the at most three variable indices appearing in one nonzero cubic monomial of g. Its m-column derivative coefficient matrix has rank m; choose m independent rows, indexed by distinct monomials of degree ≤2. Across these m rows there are at most 2m incidences of a variable with a row. Among the ≥m−3 unprotected indices some j belongs to at most floor(2m/(m−3)) selected rows. If m≥k+3≥10, then 2m/(m−3)<3, so j belongs to at most two selected rows.

Delete variable j (set it to zero). In the derivative matrix this removes column j and exactly those rows whose monomial contains j. Using the chosen rows, the rank decreases by at most 1+2=3. Therefore the remaining essential rank is at least m−3≥k. The protected cubic monomial remains, so the restriction is still genuine cubic. This contradicts minimality of m. Hence m≤k+2. ∎

The argument is constructive by bounded subset search or greedy deletion preserving degree and rank, with the dependent-column deletion as above. Note the polynomial itself is never linearly transformed in the final restriction. Every witness lifts by zero-padding. A restriction cannot increase coefficient l1 mass.

The bound k+2 is sharp as an essential-rank selection lemma for k=13: take five disjoint products x_i y_i z_i. Essential rank is 15, and any 14-coordinate restriction loses an entire three-variable product, leaving rank at most 12. (These particular polynomials have trivial zeros; the sharpness only concerns rank-preserving selection.)

## Consequence for the exact Laver +5 conjecture

Let H(k) denote any nondecreasing proposed strict height bound as a function of coefficient mass k (e.g. the user's exponent-indexed q(5+k), when total). Suppose the bound is established for all cubics in at most 15 original variables. Then it holds for every arity.

* An input of degree <=2 must also be included in that finite-arity claim, or separately handled by its bound. For the genuine-cubic assertion, focus on degree exactly three.
* For essential rank r≤12, choose independent named derivative columns, retaining at most 12 original variables. The restriction preserves the entire value set of p and all zeros can be replaced by zeros on this coordinate subspace. If the restricted polynomial has a zero, its mass is ≤ the original, and padding its bounded witness with zeros gives the same height bound on the original.
* For essential rank r≥13, use the lemma with k=13. Retain a genuine cubic, essential rank ≥13, in at most 15 original variables. By the established essential-dimension YES theorem using Heath–Brown's 14-variable result and Kollár's noncone unirationality, this restriction has a rational affine point. Apply the assumed 15-variable strict height bound to the restriction. Zero-padding gives a solution of the original with no increase in mass or height.

Thus **the genuine cubic inverse-Laver witness conjecture has an exact 15-variable reduction**, independent of how rapidly the candidate bound grows. The theorem does not prove the bound at those arities, does not of itself establish q totality, and treats the decision and height problems differently: the Boolean problem reduces to 12 essential variables, but the height problem preserves original named coordinates and requires the 15-coordinate finite-arity case.

If the recent [Artin–Davenport ten-variable preprint](https://arxiv.org/abs/2610.08226v2) is ultimately verified, the essential YES threshold becomes 9; the same lemma with k=9 gives an **11-variable** height reduction (and the Boolean problem reduces to eight essential variables). This further sharpening is conditional on that unverified proof, not claimed as established here.

The named row argument is a literal use of the previous repository's pivot-depth / finite detection register. It improves the 111-variable selection cost from selecting all support of a single minor to deleting unprotected columns with at most two named monomial rows; the degree-three support mark controls the one possible loss of genuine cubicity.
