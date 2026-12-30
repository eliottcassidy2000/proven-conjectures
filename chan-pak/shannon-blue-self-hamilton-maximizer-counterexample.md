# Disproof: an even-order Hamilton maximizer need not admit a blue-self GS tiling

Archived question [S77](https://github.com/eliottcassidy2000/math/commit/976e9b49bccb65c3df91a34bcf78d134fe1c5266) suggested that an H-maximizing tournament of even order always belongs to a blueself class. This scoped conjecture is false at order eight, even interpreting it as existence of some maximizing class with a blue-self GS tiling.

See [complete independent 4096-word GS census and replay](https://github.com/eliottcassidy2000/each-problem/commit/3482a418b16953114daafb9872ea5fa9b3c59a56). Use zero-based ordered vertices, consecutive forward backbone and bits on other arcs in increasing lexicographic (i,j) order, 1 meaning backward. GS means the reflection orbit bits agree. The 21 free-edge indices collapse into 12 independent orbit bits, so there are exactly 4096 GS boards. With F complementing every free edge, an actual blue-self GS board is one isomorphic to F(T).

The complete list of blue-self GS masks and Hamilton path counts is:
    (1401321,621), (615338,637), (1428697,653), (642714,657),
    (1454437,657), (668454,653), (1481813,637), (695830,621).
All other GS masks fail actual isomorphism to their flip. A GS mask 156956 has H=661. Therefore global maximum is >=661 whereas ANY class admitting a blue-self GS tiling has H<=657. No assertion that global maximum is exactly 661 is needed.

Independent replay beyond the canonical-word method in each-problem: enumerate all GS words, form A and flipped B, backtrack over bijections preserving each vertex's score, pruning unless every already mapped pair has identical arc direction. This yields exactly the eight listed masks. Count H directly via recursive extension of simple directed paths until all eight sites used, separately from subset DP; the eight counts and 661 agree exactly. This is a finite exhaustive counterexample, not a statement about all even-order extremizers or the unrestricted Chan–Pak realization conjecture.

A separate archive parity conjecture needs a convention correction: unordered blue-edge counts in the double-counted convention are always even because flipping pairs both directed incidences. Directed weights need not be even; the transitive class has precisely one backbone tiling, giving directed weight 1 to the path-tournament flip at every n>=3.
