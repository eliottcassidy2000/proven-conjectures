# The first five Hamilton heights at fixed maximum odd-cycle packing rank

**Status: proved, independently audited.** This is an all-order rank-specific theorem about tournament Hamilton paths, using the classical odd-cycle formula. Not a proof or disproof of the unrestricted Chan–Pak conjecture; the same integer can occur at another rank.

For a tournament T, let H(T) be its number of directed Hamilton paths and k the maximum number of vertex-disjoint directed odd cycles, equivalently the maximum number of disjoint directed triangles. For every k≥2 the first five distinct attained values are exactly

| Height | All equality classes, up to isomorphism/order of strong components |
|---|---|
| 3^k | Ordinal join of k directed triangles |
| 5·3^(k−1) | Ordinal join of one strong 4-tournament and k−1 directed triangles |
| 17·3^(k−2) | Ordinal join of k−2 directed triangles and a six-site block of two cyclic triples with one minority cross-arc |
| 23·3^(k−2) | Ordinal join of k−2 directed triangles and a six-site block of two cyclic triples with two minority cross-arcs sharing an endpoint |
| 25·3^(k−2) | Ordinal join of two strong 4-tournaments and k−2 directed triangles |

Arbitrary singleton spectators may be inserted in any ordinal join. An ordinal join means every arc between different blocks points from an earlier to a later block. There is no additional restriction on labels.

## Full proofs and reproducible certificates

- [First three heights and equality classifications](https://github.com/eliottcassidy2000/each-problem/blob/e688ba6e3286670c5d6714bbf508021278e40716/research-index/littlewood-transfer-1600-three-smallest-fixed-packing-heights.md).
- [Fourth height and equality classification](https://github.com/eliottcassidy2000/each-problem/blob/14a7bc1eac3d8aeccfefed7fe3db7d3248d2f937/research-index/littlewood-transfer-1601-fourth-fixed-packing-height.md).
- [Fifth height and three-block interference](https://github.com/eliottcassidy2000/each-problem/blob/8839c26068e66aec04161bed43e92ea055615b46/research-index/littlewood-transfer-1602-fifth-fixed-rank-height.md).

All three proofs, including local integer enumerations, were independently reproduced and reviewed. The proofs rely on the established odd-cycle formula H(T)=Σ_P 2^|P| and the classical fact that strongly connected tournaments have directed Hamilton cycles.

## Proof architecture

Fix k disjoint named triangles. Their subpacks give 3^k. Each further odd cycle meeting r named triangles contributes at least 2·3^(k−r) by extension with selected disjoint triangles. These families for distinct additional cycles do not overlap.

The decisive finite chart is two cyclic triples with all 512 cross contacts. Constant contacts give H=9. Among nonconstant contacts H≥17; H=17 precisely at the 18 one-minority-arc masks, and H=23 precisely at the 36 two-minority-arc masks with common endpoint. Every nonconstant pair supplies at least four extra odd cycles. Thus two pair contacts cost at least 25·3^(k−2), but cannot attain equality: if disjoint, the product is at least 17²·3^(k−4)>25·3^(k−2); if intersecting, the 648 lowest-contact charts have minimum H=97>75. Three or more contacts already cost at least 33·3^(k−2).

One nonconstant pair contact produces the H17 or H23 six-block at the low threshold. Nonuniform outside attachments, opposed constant contacts from a third cyclic triple, and cyclic quotient triples each exceed the fifth threshold. Exact finite minima are 27 and 41 for singleton attachments, 135 and 237 for opposing third-triple attachments, respectively. Hence these strong blocks and remaining cyclic triples must be homogeneous and their quotient transitive in the low-height regime.

If all contact boards are constant, an extra triangle meeting no selected triangle contradicts the rank. An extra triangle meeting three gives 27 transversal triangles; one meeting two is locally above the threshold by the exact minimum 31 for a rooted singleton touching both selected triples. Thus only extra triangles touching one selected triangle remain at low height. Three extras cost ≥27·3^(k−2); two touching the same triangle force a pentagon and exceed the fifth threshold. Two touching different triangles must share two vertices with their respective triangles and have distinct outside vertices. They create two disjoint strong-four components and attain the fifth height exactly when no other odd cycles are present. Mixed outside contact with a strong component creates a new directed triangle, so equality forces each component to be a module; the quotient is transitive. This proves the table.

The three-block interference result illustrates why the equality classification cannot be read merely from the extra-cycle budget. The next height is open here. Earlier [first-gap theorem](https://github.com/eliottcassidy2000/each-problem/commit/e92b682e9620f8d5c4722da6778b571edc4773b0) and [unique-top result](https://github.com/eliottcassidy2000/proven-conjectures/commit/28a359fcd902b97c18ccd5f97deba4f4a7b983e8) supplied the initial constraints; this theorem does not require unique maximum packing.

