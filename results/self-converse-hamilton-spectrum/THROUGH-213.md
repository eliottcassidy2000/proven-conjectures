# Exact all-order self-converse Hamilton spectrum through 213

**Completed theorem, independently replayed (2026-12-29).** Among positive odd heights at most 213, precisely the following 28 cannot occur as the number of Hamilton paths of a self-converse tournament of any finite order:

    7,19,21,23,35,39,43,47,53,55,59,63,101,103,107,109,113,119,131,163,167,181,183,185,203,205,207,209.

Every other odd height in [1,213] occurs. In the strong self-converse class, H=121 is additionally impossible; a reducible self-converse realization is an ordered pair of converse height-11 components. This is a symmetry-specific exclusion, **not an unrestricted Chan–Pak solution**.

## Proof and independent verification

- [Hardy's normalized pair-deletion theorem, table and complete C++17 implementation](https://github.com/eliottcassidy2000/each-problem/commit/aafab307a913d0f066a87736497cf85ae5842186).
- [Weil's independent capped literal DFS, constructed pair-contact bank and full labeled-normalized histograms](https://github.com/eliottcassidy2000/each-problem/commit/f2177b5236cb17c362503a7ee82ead88ed703cf0).
- [Reviewed prior windows through 123](https://github.com/eliottcassidy2000/proven-conjectures/commit/5bb14a230b1741c0fd0a26f9b72090fce4592a5b) and [73](https://github.com/eliottcassidy2000/proven-conjectures/commit/8d94da7d74979a42dbc7d9058e17614c38797adf).

Every self-converse tournament admits an anti-involution: if σ reverses all arcs then σ² is an ordinary automorphism of odd order d, and σ^d is an involution reversing all arcs. A reversing involution fixes at most one site. Swapping labels within each transposed pair commutes with the involution and normalizes its internal arc independently of every other pair. Hence all self-converse classes are covered by the bank with matched arcs oriented forward. There is no assumption about generic stabilizer size or canonical class count.

Busch's established strong bound H³≥5^(n−1), together with 213³<5^10, restricts the strong bank to n≤10. An induced card's Hamilton path count cannot exceed the parent's: extend each distinct path by insertion of new sites, preserving the old path upon deletion. At n=9 remove the fixed center; at n=10 remove an entire involution pair. In both cases the eight-site retained card is self-converse, but need not be strong. Thus the 1040 normalized eight-site cards of H≤213 suffice. There are 16 possible center extensions and 256 possible paired extensions per card, so 16640 and 266240 exact candidates. Independent implementations agree through all bins (normalized strong counts at orders 3..10: 1,2,12,50,462,752,840,960). The published tables give each occupied height, and both linked programs reproduce them.

Finally a self-converse SCC word is palindromic under converse, with H=d²h, where h is central strong self-converse height or 1 and d the ordinary Hamilton count of its first half. Here d≤14 odd. The ordinary H=7 is impossible by Busch's bound and the three/four-site strong census, so d∈{1,3,5,9,11,13}, all attained already by lower-bank witnesses. Applying square completion yields exactly the displayed all-order list, adding 121 and no other new value to the union of strong heights.

No claim is made above 213, about the unrestricted tournament spectrum, or about existence of degree-57 Moore graphs.
