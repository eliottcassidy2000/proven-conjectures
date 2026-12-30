# Optimal q-ary Zeckendorf substitution code: all alphabets

2026-12-30. Answers the extension question in [Cauchy's exact checksum law](https://github.com/eliottcassidy2000/each-problem/commit/0d595817868cd46289529f828c7bc15e65bb4b5b).

Let W_m(q) be legal words of length m over q symbols (no two consecutive nonzero). A subset detects all single substitutions iff it is independent in the legal Hamming graph. For every q≥2 and m≥0 its largest size is exactly ceil(|W_m(q)|/q), as attained by the checksum class. The previous binary matching proof extends, but needs a small reroute to keep the unmatched support of size at most one rather than exposing a large (q−1)-ary cube.

## Binary support matching with at most a singleton unmatched
Let G_m be the binary Fibonacci cube. A vertex corresponds to an independent support in the path. We construct a matching with no unmatched vertex if m≡1,4 mod6, one unmatched empty support if m≡0,5 mod6, or one unmatched singleton if m≡2,3 mod6.

m=0 has empty unmatched; m=1 is one edge; m=2 pair 00 with 10, leaving singleton 01. For m≥3 first pair 00s with 10s for each legal suffix s of length m−2. The remaining words are precisely 010t, with t legal of length m−3; recursively match their suffixes.

If the suffix matching is perfect, nothing remains. If it leaves the empty suffix, the lone unmatched word is 01000...0 (a singleton), as desired. If it leaves a singleton t, the unmatched word is A=010t. The original first-bit pairs include B=000t matched to C=100t, and E=0000...0 matched to D=1000...0. (The first three symbols are explicit, followed by the relevant suffix.) Replace B–C by A–B and D–E by C–D. Both new edges are legal single flips: A–B changes position 2, C–D removes the one suffix mark. The pairs are disjoint since t is not empty. Now E is the only unmatched word. This proves the periodic claim by induction. No other matching choices or Hamiltonian path assumptions needed.

## Inflate the matched support edges to literal q-cliques
Each matched binary support edge is S↔S∪{i}. For each assignment of nonzero symbols to S, take the q words that differ only at i, where its value ranges over 0,...,q−1. They form a clique, and exactly partition all words with those two support patterns. Different support edges are disjoint, so the full q-ary word set is partitioned into these q-cliques plus the expansion of the lone unmatched support (if any). If it is empty there is one leftover word; if it is a singleton there are q−1 leftover words, themselves a clique. Thus the partition has ceil(A_m/q) parts, each a clique. Any one-substitution-detecting code meets each part in at most one vertex. The checksum class from Cauchy's result meets the bound. This proves optimality for all q m, with a constructive clique-partition certificate.

In particular the apparent q−1 branch creates no additional capacity; the four-edge, five-vertex alternating reroute is the hidden repair. The result is detection, not correction or insertion/deletion synchronization.

Three archive lenses: [one-swap hexad](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1674-from-kind-pasteur-2026-07-04-kps-2026-07-04-s5-two-lean-ad.md), [marked support boundary](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76). The same distinction arises in the earlier Petersen-seam repair: a named alternating correction can remove a hidden residual sector while preserving the scalar optimum.
