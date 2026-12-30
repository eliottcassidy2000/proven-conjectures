# Primitive-recursive witnesses for stable four- and five-singular frames

**Status:** proved scoped theorem, not the full cubic solubility conjecture and not a formalization in IΣ₁. On a geometrically integral, nonconical cubic in projective dimension at least two, a Galois-stable independent set of four or five singular points suffices for a primitive-recursive positive witness off any rational hyperplane, given the finite frame (including the recognized case where it is the entire finite singular set). The span need not cut an integral cubic.

[Full proof, including the three-frame counterexample](https://github.com/eliottcassidy2000/each-problem/commit/b30d05077b8f21edb4560b8f4e2641a255b79902). [Full-frame Boolean and witness compiler](https://github.com/eliottcassidy2000/each-problem/commit/a15c359ad48d2ac1e5b12c4fea3aaa4ee88b202d).

The proof uses the rational line determined by a degree-two orbit, or the étale norm-adjugate complement of a transitive four/five orbit. The four-orbit gives a linear equation over its coordinate field; the five-orbit gives a quadratic form with an isotropic nonzero image over an odd-degree field, hence over Q by Springer descent. Cassels provides a bounded rational seed, and the [bounded cubic escape construction](https://github.com/eliottcassidy2000/each-problem/commit/02f5203625b21d78cf761fecbb9b92ff301176b3) supplies the marked affine point.

Three singularities alone are not enough: N_E(x)−2y³−4z³ for E=Q[θ]/(θ³+θ+1) has exactly a transitive three-frame, no cone, and no Q₂ point because the norm and two cube summands have valuations in distinct classes modulo three. This is compatible with the classical Hasse principle on singular cubics and does not negate the PR Boolean local-solubility test on that stratum.

The unrestricted primitive-recursive cubic algorithm, in particular positive witness height for smooth low-dimensional cases, remains open.
