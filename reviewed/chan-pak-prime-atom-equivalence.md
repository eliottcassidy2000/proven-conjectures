# Chan–Pak reduces exactly to prime-labeled strong atoms

**Status:** proved equivalence; the infinite strong-atom assertion remains open. This is not a proof of Chan–Pak.

Write H(T) for the number of directed Hamilton paths in a nonempty tournament. The [Chan–Pak statement](https://www.math.ucla.edu/~pak/papers/DominoPermanent16.pdf#page=17) asks whether the range is the positive odd integers other than 7 and 21. This note uses the classical oddness of H and the [strong-component exclusions and short census](https://github.com/eliottcassidy2000/each-problem/commit/d96030e6e62ffff787c48927895119ef4142a136); it does not assume conjectural sufficiency.

## Equivalence

Chan–Pak holds if and only if the following values all occur on strongly connected tournaments:

- every odd prime p other than 7;
- 7p for every odd prime p other than 3 and 7;
- 49, 63, and 343.

**Proof.** Every tournament is an ordered join of its strongly connected components. Each directed Hamilton path traverses the components in that order and induces a Hamilton path in each. Conversely the paths concatenate independently. Hence H is the product of the component values. A nontrivial strong component has at least one directed triangle and H≥3 (for example, by extending a cyclic triangle one vertex at a time using Hamilton-path insertion). Singleton components have H=1.

Each listed value is multiplicatively indecomposable in the candidate range once 1 is discarded: for 7p, 49 and 343 any nontrivial split exposes a forbidden 7; for 63 it exposes 7 or 21. The prime case is immediate. Thus realization by any tournament forces realization by a single nontrivial strong component.

Conversely, let h be in the proposed range. Factor h=7^a m with 7 not dividing m. If a is even, use a/2 copies of 49 and the prime factors of m. If a is odd and at least 3, use one 343 and (a−3)/2 copies of 49 plus the factors of m. If a=1 and some prime p≠3 divides m, use one 7p and all remaining prime factors. Otherwise m is a power of 3; admissibility forces its exponent at least 2, so use one 63 and remaining factors 3. The value 1 is transitive. Taking ordered joins realizes every resulting product.

In particular, a proof of all odd prime atoms alone does not finish the conjecture: the mixed prime atoms 7p must also be addressed. The [127-smooth generator bank](https://github.com/eliottcassidy2000/each-problem/commit/3588fbf6ffce0ef2650d1aa3b09e5956f786acfd) verifies these requirements for prime parameters through 127. This writes the finite work and the remaining infinite problem in the same exact grammar.
