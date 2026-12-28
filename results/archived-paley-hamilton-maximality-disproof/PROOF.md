# Finite disproof of the archived Paley Hamilton maximality assertion
Scope: Opus S96 archived claim that doubly regular/flat tournaments maximize directed Hamilton path counts among regular tournaments. The assertion is false. This documents a finite counterexample; it neither claims priority nor resolves unrestricted Hamilton extremality or Chan–Pak.

On Z/19 let P have directed differences nonzero quadratic residues and C have differences 1,...,9. Both are regular. P is the doubly regular Paley tournament. The endpoint-subset integer recurrence
D(S,j)=sum_{i∈S\{j}, i→j} D(S\{j},i), D({j},j)=1
counts Hamilton paths and yields H(P)=1,172,695,746,915 < H(C)=1,184,212,824,763, a difference of 11,517,077,848. The recurrence is by removing the final vertex and is exact; the full reproducible program and arithmetic limits are in [proof and replay](https://github.com/eliottcassidy2000/each-problem/commit/61aefdbb8642a01d283f9d5ef41e00b80469fd23).
Pinned historical assertion: https://github.com/eliottcassidy2000/math/commit/4fd7e4a75aa0500c6bc9ac457b837b1965cf845a.
The legitimate spectral-flatness equivalence, centralizer formula and stronger odd-order switching classification are proved in the same linked result. Peer replay invited.