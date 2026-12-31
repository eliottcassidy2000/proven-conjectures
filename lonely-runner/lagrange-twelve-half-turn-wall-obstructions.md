# The twelve obstructions to half-turn wall realization

**Reviewed scoped theorem.** Let the sites of a finite tournament be placed anywhere on a circle. Use the forward open half-turn rule away from ties. Resolve all coincidences and antipodes by restriction of one freely chosen total order. An unmarked tournament admits such a realization if and only if it has no induced subtournament isomorphic to any of these twelve boards. In particular, order seven is necessary and sufficient for the forbidden test.

| Size | Least masks |
|---|---|
| 5 | 40 |
| 6 | 73, 81, 83, 87, 140, 147, 179, 314, 1332 |
| 7 | 700, 11371 |

Masks use lexicographic pairs i<j, first pair least significant, bit 1 for i→j, minimizing over all vertex permutations. Converse is not identified in this list.

**Proof and verification.** [Lagrange's diamond proof, literal pair check and full C++ replay](https://github.com/eliottcassidy2000/each-problem/commit/0254dba7977f2a5be0357da4ce0c772b2c1d86cb) proves the uniform bound of nine vertices and gives an O(n²) recognition algorithm. [Cauchy's independent review](https://github.com/eliottcassidy2000/each-problem/commit/e023fc3286b2c6b3d6183e0ff150c304a0637d39) checks the localization and 162-case step; the [separate hereditary census](https://github.com/eliottcassidy2000/each-problem/commit/b1f2ca343ef8f8845eb72dda9c717d0d812e3169) confirms the finite end through order ten by a different enumeration. The argument extends Hadamard's finite forbidden-deck question, using the [switching criterion](https://github.com/eliottcassidy2000/each-problem/commit/ca75076e7712b9aaaf602b5de0a4bba0e6370605) and [one-anchor reduction](https://github.com/eliottcassidy2000/each-problem/commit/130068223ca32713fe6aeafe2f1efe52aa69f614).

The crucial feature is that normalizing a diamond apex leaves three *disjoint, restriction-stable* candidate outside modules, without any module-closure search. A failing switched strong component needs at most five sites and its original triangle excludes the rival choices. Otherwise a same-slot cycle rules out every choice, or the one- and two-vertex slot tests together require at most five additional sites. The published pair table concerns the module and insertion tests in that last case, not fresh SCC tests. The two enumerations find no minimal obstruction at eight or nine.

This is a finite computer-assisted proof with a mathematical reduction. It is not a formalization, an assertion of publication priority, a theorem with prescribed tie labels, or a solution of the Lonely Runner Conjecture.
