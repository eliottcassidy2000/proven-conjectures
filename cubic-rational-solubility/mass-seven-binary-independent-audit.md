# Independent mass-seven binary cubic audit

Audited the two pinned theorem packets [full H=3289 binary shell](https://github.com/eliottcassidy2000/proven-conjectures/commit/a696a07fbcc5fa6add460c0cd7b7cca1e354a045) and [no-infinity H=23 shell](https://github.com/eliottcassidy2000/proven-conjectures/commit/4a4e3a6374ecd7d337189b2e022ae6684fc7e4b4), with a fresh exact code replay and a separate review of the arithmetic implications.

## Exact replay

Extracted the named JS/C++/Python blocks from the pinned commit texts and ran them unchanged on a separate cloud environment. Stage1 independently reproduced 6533,2944,2131,203,1255. Stage2 reproduced 60,13,1146,516 and the torsion ordinate bank 35256. All 516 analytic rank-zero assertions passed. The maximum normalized invariants in this bank were |c4|=1728, |c6|=209952, |Delta|=25509168, and conductor 279942. The maximum primitive homogeneous tangent coordinate in stage1 was 4377, so the integer-valued JS cubic evaluations there were below 2^53.

The no-infinity replay reproduced 7789 canonical classes, 1256 without rational infinity, 716 height-one, 211 local obstructions mod4 or9, 194 height<=15, three height23, twelve additional local exclusions, forty signed-coordinate classes of everywhere-local torsors, fifteen direct Fisher identifications, six GL3 identifications, nineteen independent elliptic models, and maximum clock prime601. All nineteen Fourier coefficient/functional-equation certificates passed. The two analytic rank-one derivative bounds matched exactly:
- conductor789184, cutoff5655, L'(1) in (21.483,21.484);
- conductor5606976, cutoff15074, L'(1) in (21.614,21.615).

Both Sympy physical cover/fiber proofs passed the syzygies, all three projective Groebner charts, exact division polynomial tests, resultant expansions and modular root exclusions.

Independently compared the normalized 516 curve models against the eleven relevant [Cremona ecdata allcurves blocks](https://github.com/JohnCremona/ecdata/tree/master/allcurves): 516/516 matched their precise minimal Weierstrass coefficient arrays and computed conductors. All have recorded rank0 and recorded torsion order equal to the chart's rational infinity count. This is an implementation cross-check, not an input to the proof.

## Source and theorem audit

All twenty-one literal coefficient arrays were fetched independently and matched under the exact corresponding curve labels in [Tom Fisher's primary order-three Sha tables](https://github.com/TomAFisher/Tables-of-Sha--Genus-1/blob/main/order3.md). The precise table blob SHAs (in increasing conductor intervals 0–99999,100000–199999,200000–299999,300000–399999,400000–499999) were 40524f4dd519c7340fc31a52995c130f2e370ccf, f1035f87eaaa40c1ae55270c291d8bdbaa260a69, a0f47b4e525a7ce1ea7347cdd3d2c100719d81af, a75b92262c72f916d8e9ff7dc11595ee7e6433fd, f6623b863e02384e7747b6899b355cf3c624601c. Fisher explicitly states that each listed Selmer subgroup was checked to intersect the rational Mordell–Weil image trivially; insolubility is not inferred from analytic Sha order.

The Fricke signs are correct for weight two on the positive imaginary axis: the negative factor from z^(-2) converts the Fricke eigenvalue into the global root number, so same signs imply +1. Directed pi, exponential and E1 intervals and the |an|≤2n tails have the claimed orientation. Analytic rank zero and one imply algebraic ranks by modularity and Gross–Zagier/Kolyvagin. The short-model Nagell–Lutz factor is exactly 2^8·3^12 times the integral Weierstrass discriminant, as used by the code. The three possible tangent-clock comparisons annihilate the rational class [3P−H] by 168,171,10; these cover the exponents of all Mazur torsion groups.

For the rank-one torsors the independent non-three-divisibility and trivial-torsion checks make O,±P a complete coset bank mod3. Over a geometric flex origin, the verified degree-nine cover sends all nine flexes to O and kills precisely E[3]; hence it is [3] followed by an isomorphism. The Jacobian homomorphism descends, and so does its unique factor through [3]. The rational torsor action therefore shifts any rational image by 3E(Q); rational flexes and both nonzero fibers have been excluded. The resultant factors have leading coefficients prime to their obstruction primes, so their no-root tests exclude rational roots, not just integral roots.

## Scope and correction

The exact binary mass-seven height conclusions pass this audit, with no missing insoluble case detected. A nomenclature correction is required in the no-infinity theorem: the forty surviving projective equations are distinct under signed coordinate permutations, **not** necessarily distinct under GL3(Q). For example, a direct and a sheared 56227.a1 record have the same Fisher coefficient array and an explicitly checked unimodular transformation. This does not alter any affine-chart count, Hasse obstruction, or height conclusion.

The lower-height sharp search uses the exact a,b discriminant-square test described in the main theorem; a separate collaborator independently audited that minimum. This audit does not claim a general decision procedure beyond the finite shell.
