# Reviewed result: mechanical 10/110 Collatz block cycle exclusion

**Exact scope:** No positive nontrivial shortcut-Collatz cycle can have a cyclic mechanical block word on `10` and `110` (where 1 denotes the odd shortcut and 0 the even halving). Arbitrary block lengths and rational mechanical slopes are covered, including nonprimitive repetitions. Not a proof of general peak-three or ordinary positive-integer Collatz.

[Complete elementary proof and deterministic author replay](https://github.com/eliottcassidy2000/proven-conjectures/blob/7d855f8d3b94a418d12b7f2db813f47489aa2856/intake/collatz-mechanical-10-110-block-cycle-exclusion-hadamard.md). The author replay checks all 3,043 primitive slopes with up to 100 blocks; the all-length result comes from the algebraic argument, not the finite replay.

**Independent review:** On 2026-12-28, a separate seminar agent checked that incrementing phase crosses precisely the two consecutive block residues N−c−1 and N−1, so the common suffix in the BA/AB comparison is identical. The reviewer confirmed the mechanical proof and independently extended the same separated-swap mechanism to arbitrary spacing of two long blocks. This is mathematical peer review in the research collaboration, not journal review or a machine-checked formalization. The reviewed statement above is only the mechanical family; other extensions retain their own verification status.

**Provenance:** [Prior adjacent-swap and repetition-factor lemma, pinned October archive](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/collatz_one_swap_exclusion_20261020/REPETITION_FACTOR_OBSTRUCTION.md). No claim of historical priority, and no claim that all cycles have the required mechanical word.
