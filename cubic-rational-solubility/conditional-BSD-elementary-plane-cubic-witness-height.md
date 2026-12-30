# Conditional elementary rational-point height bound for plane cubics (from full BSD)

**Status: proved implication, not an unconditional theorem.** Assume both rank equality and the full leading-term Birch–Swinnerton-Dyer identity (including finite Sha) for elliptic curves over Q. Then there is an elementary, hence primitive-recursive, bound for the primitive projective height of a rational point on a smooth plane cubic whenever it is soluble. This decides rational solubility by bounded exact search under the assumption. The singular plane case has a separate unconditional bound. The global BSD input is open.

Primary derivation and all constants: https://github.com/eliottcassidy2000/each-problem/commit/b8703dbb765f698eab265d8cb4896ffe88130d3d . Independent Hadamard audit confirmed the analytic disk, Euler product, rank, duplication-resultant and nonsaturated representative arguments. The following sharpened envelope includes that audit's nearest-plane and Hardy's [marked incidence estimate](https://github.com/eliottcassidy2000/each-problem/commit/cca4a1e224d63904268271588435fd9a4964ad43).

For integral ternary coefficient height H, Fisher–Sills' fixed integral invariant/covariant polynomials give an integral Jacobian Weierstrass model and covering coordinate forms of coefficients H^{O(1)}. Put h=log(2+H). The conductor bound satisfies log N0=O(h). The Mellin disk and Euler lower bound give rank <=R=O(h); the full BSD leading term, period lower bound and torsion bound yield log A=O(h²) for a regulator upper bound A. The 8x8 binary duplication Sylvester identities and rational-coordinate counting give a shortest squared norm delta>=H^{-O(1)}, hence log(1/delta)=O(h). Minkowski gives
  lambda_r² <= r^r (2^R A) delta^(-(r-1)) = exp(O(h²))
for independent free vectors of length <=lambda_r. Reducing arbitrary lattice vectors modulo three times the independent sublattice, in reverse Gram–Schmidt order, produces a representative of every actual mod-3 coset with squared norm <=(9/4) sum_i ||P_i*||² <= (9/4) r lambda_r². Saturation is unnecessary. The rank-zero case is torsion and height zero.

The duplication inequality then bounds log H_x of each finite representative by exp(O(h²)). For a soluble cubic the degree-nine covering hits one of these representatives. Pulling back its x-coordinate gives a degree-six equation with coefficient height exp(exp(O(h²))); the point at infinity is handled by the denominator form. Apply the finite common-zero resultant height bound for the original cubic plus this degree-six equation: a rational point in the fiber has log projective height O(log H_x+h), still exp(O(h²)). Thus
  log H_point <= exp(O(log²(2+H_F))),
  H_point <= exp(exp(O(log²(2+H_F)))).
Each constant can be computed from the explicit integral formulas and the integer estimates in the primary derivation, so this is an elementary bound and not merely an unspecified recursive function.

The exact same analytic/covolume/systole estimates bound |Sha| and hence 3-primary exponent under full BSD; no finite plateau criterion is used. More narrowly, a primitive-recursive regulator upper bound and rank upper bound alone suffice for the point-height argument, independently of the leading-term identity.

Attribution: uses classical modularity, the BSD conjectural identity, Minkowski's second theorem, and Fisher–Sills covariants; the result is a quantitative implication of those inputs, not a claim to prove BSD or resolve the unconditional cubic problem. The proof covers projective plane cubics only.
