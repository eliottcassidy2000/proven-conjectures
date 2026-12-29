# A sharper exact reduction of regular tournament H2 vanishing

**Proved equivalence; the remaining restricted conjecture is open.** Universal second regular GLMY path homology vanishing for finite tournaments over Z (or any fixed field) is equivalent to its restriction to strong prime tournaments whose H1=0 and which have at most two H1-positive vertex deletion cards.

1. [Module-cone reduction](https://github.com/eliottcassidy2000/proven-conjectures/commit/7aee884e4e3af6843349f820488c80360405b65e) implies a smallest counterexample is strong prime.
2. [Positive H1 higher-vanishing theorem](https://github.com/eliottcassidy2000/each-problem/commit/41cdd07050f58962741604544188f6a0a5378337) gives the H1=0 restriction in the regular convention.
3. [Hardy's integral bad-triple theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/edf7e1046fa7b65e4b33008c6f72973131873ca9) bounds H1-positive deletions by three.
4. [New primitive overlap-patching theorem](https://github.com/eliottcassidy2000/each-problem/commit/e883b9254508de99e4a86766409548ee8be04f0e), extending [Euler's relative section](https://github.com/eliottcassidy2000/each-problem/commit/89713bf363a3cadcbdda17b4e4c85e30fe5e6686) and [Shannon's exact relative H2](https://github.com/eliottcassidy2000/each-problem/commit/c7935984e2b30c386e2776581c3da173fc515c40), shows that if three bad deletion cards exist then the sum of their absolute H2 maps surjectively onto H2(T), not just H2 of their chain-subcomplex sum. A minimal counterexample cannot be of this kind because the smaller groups vanish. The key is that the pair H1 diagram is a primitive two-edge tree or a triangle filled by the primitive triple-card class, so degree-two cycles patch without any extra obstruction.

Thus only the stated strong prime H1-zero class with at most two bad cards remains. All steps are integral and work over every field. The three-card generation theorem itself also holds in the distinct-vertex convention, separately; step 2 has not been established for that convention, so do not apply the entire last restriction there without qualification.

No universal H2-vanishing claim is made. A natural next target is the two-bad-card relative quotient.
