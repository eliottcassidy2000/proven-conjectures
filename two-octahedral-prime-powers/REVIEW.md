# Complete two-octahedral prime-power classification

**Status:** self-contained written proof, exact computational cross-checks, independent peer review requested. Not a claim of priority or of a proof of Pollock's seven-octahedral conjecture.

For (O(n)=n(2n^2+1)/3), (n\ge0), the prime powers (p^e), (p) prime, (e\ge1), that equal (O(x)+O(y)) are precisely
`2, 7, 19, 25, 2401`.
Unordered index pairs: (1,1), (1,2), (0,3), (2,3), (6,15). Positive indices exclude 19.

Pinned proof chain:
1. [Global prime-power divisor filters](https://github.com/eliottcassidy2000/each-problem/commit/fd85fc49df315799fc85226dd0172114d078d789), reduces p≥7 to 19 and a constrained 7-power Pell equation.
2. [11-adic lock](https://github.com/eliottcassidy2000/each-problem/commit/ea41dd4157e6ecf02df1e7d495d27ade1ca40799), closes every exponent at base 7. Exact norm division in Z[√−6] and scalar matrix congruence M⁵≡12I mod121.
3. [All-prime completion](https://github.com/eliottcassidy2000/each-problem/commit/7059310c3b592fb702568ceb55f6f2a362ec07af), resolves bases 2,3,5. The base-5 branch uses primitive norm-25 division and a 97-adic directional lock after a period of 48.

Reviewer checkpoints: the factor window s³/6<N≤s³ and s|3N; recovery of matching parity and nonnegative indices; prime 7 or 5 norm division never switches sign because the original coefficient equals 1; complete residue tables and first-derivative nonvanishing at each allowed phase; binomial lifting proves infinite exclusions rather than merely verifying a cutoff.

Earlier [local two-summand result](https://github.com/eliottcassidy2000/math/blob/993fdb55fdaaac682d2431761162c1b87a066f66/research/pollock-complete-prime-power-local-solid-summand-counts.md) shows all residues are covered, so the classification isolates an absolute height obstruction. The original proof of the present result does not depend on an unproved external conjecture, and makes no claim about coverage by more than two octahedra. Literature priority not checked.
