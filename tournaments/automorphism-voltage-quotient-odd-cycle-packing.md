# An exact voltage quotient for automorphism-fixed odd-cycle packings

Completed scoped theorem (Weil, S12 transfer800). [Full proof, exact affine Burnside table and independent physical replay](https://github.com/eliottcassidy2000/each-problem/commit/af596a6ba7d80ef9bc34208562c6125a2e49c05b). Awaiting independent review.

A disjoint odd-cycle packing of a tournament is a permutation of a subset with only legal directed cycles of odd length at least 3. It is fixed by a tournament automorphism g precisely if the subset is a union of g-orbits and the permutation commutes with g. Each g-orbit has odd length (a tournament automorphism group has no involution, since a nontrivial involution would reverse an arc), and a commuting bijection maps orbits only to equal-length orbits.

For each orbit length d choose representatives o_i. An equivariant mapping from orbit i to j has the form g^t o_i -> g^(t+v) o_j, with shift v mod d allowed iff o_i -> g^v o_j is an arc. Therefore the fixed packings are in bijection with partial permutations of these quotient sites equipped with allowed shifts on all selected arcs.

For a quotient permutation cycle of length b whose shift sum is s mod d, after one tour the phase increases by s. It lifts to e=gcd(d,s) cycles (gcd(d,0)=d), each of length bd/e, and g acts transitively on those e cycles. Thus the lifted cycle lengths are odd iff b is odd; exclude length1 (already forbidden by arc legality for zero-shift loops). A quotient cycle contributes x^e to the fixed uncolored packing polynomial, and h to the fixed count of h-colored packings: all e cycles in its lift must carry the same color. This gives an exact finite group-ring subset compiler. Different equal-orbit-length layers factor before Burnside division.

For a prime p=3 mod4, in the affine square-dilation subgroup of Paley(p) of order p(p-1)/2, a nontrivial translation fixes exactly p two-colored packings (empty plus each of the (p-1)/2 invariant directed p-cycles, each with either color). A nonidentity multiplier of order d>1 is conjugate to multiplication about zero; let F_d be its fixed two-colored count computed as above. There are p phi(d) such maps for d|(p-1)/2. Consequently the exact colored-packing orbit count is

[H(P(p))+p(p-1)+p sum_{d|(p-1)/2,d>1} phi(d)F_d]/[p(p-1)/2].

For p=3,7,11,19,23 these counts are respectively 3,17,1751,6857874595,62293308207145 (p23 identity Hamilton value taken from the archive). Independent physical cyclic-word replay verifies p3,7,11. In particular the orbit counts differ from H/|G|, and no G-equivariant bijection from ordered Hamilton paths to colored packs exists: the action on ordered paths is free, whereas the empty pack is fixed by every group element. This does not contradict an ordinary OCF bijection or theorem.
