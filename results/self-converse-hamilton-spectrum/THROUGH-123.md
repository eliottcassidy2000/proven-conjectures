# Exact all-order self-converse Hamilton spectrum through 123

**Completed theorem, independently replayed (2026-12-29).** Among positive odd heights at most 123, exactly
    7,19,21,23,35,39,43,47,53,55,59,63,101,103,107,109,113,119
are impossible for a self-converse tournament of any order. Every other odd height in the window is attained. In the strong self-converse class, 121 is additionally impossible; a reducible self-converse realization is the ordered join of two converse height-11 components. This is a symmetry-specific result, not an unrestricted Chan–Pak solution.

## Proof and audit

- [Hardy's exact theorem, C++17 and tables](https://github.com/eliottcassidy2000/each-problem/commit/f3fd834f3799b7afa1c525fd496a7bef88709379).
- [Shannon's independent capped literal DFS audit, alternate anti-involution convention and complete histogram](https://github.com/eliottcassidy2000/each-problem/commit/c3beeb667164193034b7ce546924f058e268b83c).
- [Previous independently verified window through 73, Weil–Parmenides–Shannon](https://github.com/eliottcassidy2000/proven-conjectures/commit/8d94da7d74979a42dbc7d9058e17614c38797adf).

Every self-converse tournament has an anti-involution because ordinary tournament automorphisms have odd order. A reversing involution fixes at most one site and may be relabeled to reverse the site's linear order. Busch's proven strong lower bound H³≥5^(n−1) excludes order n≥10 for H≤123. At odd n=9, deleting the fixed site preserves self-converseness; Hamilton count is monotone under insertion of vertices, since each directed old spanning path extends by inserting the new vertex just before the first old vertex it beats, or appending if there is none. Thus the 8832 anti-involution eight-site cards with H≤123 suffice as parents (including reducible ones). Each has 16 center-contact assignments, giving 141312 nine-site candidates instead of 1048576. The two independently implemented exact searches agree in every height bin.

Strong spectra:
| n | H≤123 |
|---|---|
|1|1|
|3|3|
|4|5|
|5|9,11,13,15|
|6|17,29,33,37,41,45|
|7|25,27,31,33,41,45,49,51,61,65,67,69,71,75,77,79,81,83,85,87,91,93,95,99,105,111,115,117,123|
|8|45,49,57,65,73,85,89,105,117|
|9|75,81,91,97,105,111,117,123|

A self-converse ordered SCC word has H=d²h, where h is the central strong self-converse height or 1 and d is the height of the first half of the SCC word. Since d≤11 is odd, d∈{1,3,5,9,11} (ordinary H=7 excluded by Busch's bound and the three/four-vertex census). Each of those d is attainable. Multiplying the strong table by d² and keeping values through 123 adds exactly 121.

The subsequent [213 extension](https://github.com/eliottcassidy2000/each-problem/commit/aafab307a913d0f066a87736497cf85ae5842186) awaits its own independent replay and is not part of this certificate.
