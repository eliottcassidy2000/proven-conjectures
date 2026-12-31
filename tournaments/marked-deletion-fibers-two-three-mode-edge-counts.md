# Exact unordered marked deletion fibers at a rigid, locally unique base

**Completed scoped finite theorem**, not the unmarked tournament reconstruction conjecture. Let B be a k-vertex tournament with no nonidentity relabeling within two edge errors of itself, and no anti-isomorphism within two edge errors. In the converse-merged marked graph, keep the deleted set of r vertices as an actual unordered mark. Put A=2^k. The simple induced fiber above B has:

| r | vertices | simple edges |
|---|---:|---:|
| 1 | A | kA/2 |
| 2 | A² | kA²+(A²-A)/2 |
| 3 | (4A³+2A)/3 | (2k+2)A³-A²-kA/2 |

A base arc flip to a neighboring class with unique transport gives a perfect matching on these fibers. This is not a complete bipartite connection.

For r=1 the fiber is the attachment cube. For r=2 the orientation of the deleted pair orders its two columns canonically. The attachment cube Q_(2k) has kA² edges; reversing the internal arc swaps columns, contributing (A²-A)/2 nonloop edges. The A equal-column words give loops, discarded.

For r=3 the transitive internal triple orders its columns (A³ states) while a cyclic triple has columns modulo rotation ((A³+2A)/3 states). Transitive attachment flips give 3kA³/2 edges. Short internal transitive flips give two adjacent-swap matchings totaling A³-A² edges. The long internal flip contributes A³ cross-type edges, one per transitive word. Cyclic attachment flips have kA³/2 physical edge orbits by Burnside; simple edges collapse exactly kA/2 parallel pairs. Indeed rotation of a word changes twice its number of nonconstant rows, so an ambiguity between distinct physical flips requires at most one nonconstant row; all-constant words are already identified by the stabilizer. In the one-nonconstant case the weight-one and weight-two three-bit cyclic states have two edge orbits but just one simple edge, with k choices of row and 2^(k-1) choices of the others. No attachment loops arise on the cyclic shore by parity. Sum gives the table. The transitive adjacent-swap loop tariff is 2A², and these swaps are noncommuting.

The complete derivations, exact orbit compiler, and exhaustive marked-fiber replays are in [Mode A/B proof](https://github.com/eliottcassidy2000/each-problem/commit/96d9ae23d23343ba2f5b35941fbc8f5342a2e4f3) and [Mode C proof](https://github.com/eliottcassidy2000/each-problem/commit/6c46b89c50f922f89da7a96e9c434f69ce532b8a). The three-mark formulas and the exceptional cyclic duplicate correction have also received an independent derivation and exhaustive replay through k=5; our separate replay reaches k=6. The generic-base hypothesis excludes survivor self-flips and alternative transport, rather than merely assuming the base has a trivial automorphism group.
