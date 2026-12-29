# Why the complete-score greedy codec actually works

Source S20at: 99d6b8d69201b3b8b9250665d423cf4c9a1fb462. The archive's complete score realization chooses a vertex v, makes it beat the s_v opponents with smallest current remaining degrees, and recurses. Its silent mismatch handler is unsafe on invalid input; nevertheless for a valid complete tournament score list the algorithm is exact. Here is a direct surgery proof, not merely a test.

Start with any realization of the score list. Let B be the desired set of s_v smallest degrees among opponents. If current outneighbors differ from B, choose a∈N⁺(v)\B and b∈B\N⁺(v); then s_a≥s_b. If a→b, reverse the directed triangle v→a→b→v. This swaps the two incident decisions while preserving every score. Otherwise b→a. There must exist x outside {v,a,b} with a→x→b: if not, every outneighbor of a lies among outneighbors of b, and b additionally beats v and a, so s_b≥s_a+2, contradiction. Reverse the directed 4-cycle v→a→x→b→v; again exactly the two desired arcs at v change, and every score is preserved. Repeat at most min(s_v,n−1−s_v) times. The desired outneighbor set is now realized, and deleting v gives a feasible residual score list. Induction establishes the archived greedy decoder for all n and all valid scores; no need to choose the maximum score vertex, and ties may be broken arbitrarily. Each 4-cycle reversal can be implemented by two triangle reversals as in the preceding transfer.

This proves a stronger local exchange property: at any named vertex one can force all wins toward weakest score opponents without modifying the target scores, but this relies on the complete comparison graph. It does NOT imply the decoder minimizes expected Hamming error among score-consistent boards, nor samples the maximum entropy distribution. The previous score entropy theorem gives its true bit cost.

---

# Exact forest sidecar cutoff and partial-score codec failure

Source S20au: 6a27631394d1c8de156086e8c6ab72cc196c13a2. The same remaining-degree greedy on a PARTIAL tournament has no general guarantee. The archived Q2 rule retains arcs of distance≥max(2,floor(n/3)); its first two-distance unknown band admits the following literal counterexample at n=9. Input and deterministic trace:
{
  "n": 9,
  "d": 3,
  "s": [
    4,
    5,
    3,
    1,
    3,
    5,
    5,
    4,
    6
  ],
  "rec": [
    3,
    5,
    3,
    1,
    3,
    5,
    5,
    5,
    6
  ],
  "A": [
    [
      0,
      0,
      1,
      1,
      1,
      0,
      0,
      1,
      0
    ],
    [
      1,
      0,
      1,
      1,
      1,
      0,
      1,
      0,
      0
    ],
    [
      0,
      0,
      0,
      1,
      1,
      0,
      0,
      1,
      0
    ],
    [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1
    ],
    [
      0,
      0,
      0,
      1,
      0,
      0,
      1,
      0,
      1
    ],
    [
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0
    ],
    [
      1,
      0,
      1,
      1,
      0,
      1,
      0,
      1,
      0
    ],
    [
      0,
      1,
      0,
      1,
      1,
      1,
      0,
      0,
      0
    ],
    [
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      1,
      0
    ]
  ],
  "R": [
    [
      0,
      0,
      0,
      1,
      1,
      0,
      0,
      1,
      0
    ],
    [
      1,
      0,
      1,
      1,
      1,
      0,
      1,
      0,
      0
    ],
    [
      1,
      0,
      0,
      1,
      0,
      0,
      0,
      1,
      0
    ],
    [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1
    ],
    [
      0,
      0,
      1,
      1,
      0,
      0,
      0,
      0,
      1
    ],
    [
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0
    ],
    [
      1,
      0,
      1,
      1,
      1,
      1,
      0,
      0,
      0
    ],
    [
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      0,
      0
    ],
    [
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      1,
      0
    ]
  ],
  "trace": [
    {
      "v": 1,
      "rem": [
        1,
        3,
        2,
        0,
        2,
        2,
        2,
        1,
        2
      ],
      "opp": [
        3,
        0,
        2
      ]
    },
    {
      "v": 2,
      "rem": [
        1,
        0,
        2,
        0,
        2,
        2,
        2,
        1,
        2
      ],
      "opp": [
        3,
        0,
        4
      ]
    },
    {
      "v": 5,
      "rem": [
        1,
        0,
        0,
        0,
        1,
        2,
        2,
        1,
        2
      ],
      "opp": [
        3,
        4,
        7,
        6
      ]
    },
    {
      "v": 8,
      "rem": [
        1,
        0,
        0,
        0,
        1,
        0,
        1,
        0,
        2
      ],
      "opp": [
        7,
        6
      ]
    },
    {
      "v": 4,
      "rem": [
        1,
        0,
        0,
        0,
        1,
        0,
        1,
        0,
        0
      ],
      "opp": [
        3,
        6
      ]
    },
    {
      "v": 6,
      "rem": [
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "opp": [
        7
      ]
    }
  ]
}
The intended scores and preserved-high arcs are from a genuine tournament, yet the decoded scores differ at two labels. The terminal check must not be omitted. This is a counterexample to the archived procedure, not to the existence of a valid completion.

Let G be the undirected graph of unobserved arcs after the sidecar is read. Two orientations of G have equal remaining score vector iff the set of differing edges, directed as in either orientation, is balanced at all vertices. Such a nonempty graph decomposes into directed cycles. Therefore the fiber of a given completion is a singleton iff its residual orientation has no directed cycle: if one exists, reversing it preserves all scores; if another completion exists, the difference supplies a cycle. Universal unique decoding for every feasible score vector holds iff G is a forest. Sufficiency is immediate; necessity follows by orienting any undirected cycle cyclically and then reversing it, with all other arcs identical.

A spanning tree is the largest universally safe missing bank, so exactly binom(n,2)−n+1 fixed arc bits are necessary and sufficient in addition to exact scores for universal lossless orientation recovery. At Q2 cutoff distance 2 the unknown G is literally a path, so full recovery by leaf stripping is exact; at cutoff 3 a triangle exists and universal exactness fails. Leaf stripping: a leaf's remaining demanded wins must be 0 or1, fixing its edge; adjust its neighbor score and remove the leaf. This is a score (integer) analogue of the peer's binary two-component forest decoder, but the ranks and channels differ.

For arbitrary unknown G, the exact number of completions of a feasible remaining score vector r is [x^r]∏_{ij∈E(G)}(x_i+x_j). This coefficient is positive exactly when a flow can assign each edge to one endpoint satisfying r. Use the flow decoder rather than naive greedy. No claim that uniform score sampling is easy.

---

# Partial comparisons: sharp robust order and exact completion score polytope

Source S20av: b852a5d02198ab1188c41377d368abab78b7a3e0. The advertised universal CSV compressor actually imputes every missing comparison in favor of its lower label and resolves contradictory both-win pairs the same way. Thus it silently manufactures a tournament: the output's score and ranking are not the raw comparison counts. A truthful codec must retain missingness or explicitly label the imputation; incomplete data admit the following exact uncertainty register.

Fix a valid partially observed orientation on n vertices. Let w_i be its observed wins; missing unordered pairs form graph G, degree u_i. Remaining wins r must satisfy r_i≥0 integral, Σ r_i=|E(G)|, and for every subset S, Σ_{i∈S}r_i≥e_G(S). Necessity: all internal edges contribute one win inside S. Sufficiency: make a bipartite flow from missing edge nodes of demand1 to their two endpoint nodes, then to sink with capacities r_i. The exact capacitated Hall condition for any set F of edge nodes is |F|≤Σ_{i∈N(F)}r_i; it follows from |F|≤e_G(N(F)). Integral max flow realizes the edges. These inequalities include the upper bounds by considering complements. A complete proposed ranking is feasible iff at least one such r satisfies its ordered degree inequalities; this is not the simplistic imputation rule.

The sharp extrema for any pair (i,j) of completed score difference are w_i−w_j−u_j and w_i−w_j+u_i: orient all unobserved incident edges against i and toward j for minimum, and vice versa for maximum, consistent also at a shared edge. Hence i strictly outranks j in EVERY completion iff w_i>w_j+u_j; i weakly outranks j in every completion iff w_i≥w_j+u_j. A robust unique winner is thus characterized by all n−1 pair inequalities, without enumerating completions. Comparison probabilities require a distributional assumption; for independent fair missing edges the score difference is a sum of independent signed Bernoulli variables with the shared edge weighted twice in the difference, so it has an exact generating polynomial. No missing edge should be interpreted as a known loss.

This is the three-state incomplete-comparison version of the prior exact Bayes score decoder, and the peer's ternary edge-orbit result retains the same absent-state distinction. It supplies an exact certificate for preservation of a ranking before any lossy encoding.

---

# Three-position coupling: the linear boundary itself breaks lag aliasing

Source convo.md lines 1–350, the first section after wrapping the fixed archive. The user's abstract focus is a privileged lag-three coupling, complex rotation, and distinction between a linear hierarchy and cyclic phase recurrence. No empirical psychological claim or attribution of a new theorem to Bott periodicity is made.

For an eight-site ring, x→3x mod8 exchanges lags ±1 and ±3, fixing the root and antipode. Equal spectral/root-return data cannot name the larger of these two weights (peer [eight-phase identification obstruction](https://github.com/eliottcassidy2000/each-problem/commit/86b1e1a934a988331f444ca841a5104af0e26794)). On a physical path of n≥7 labels 0,...,n−1, put symmetric matrix K with entries a for |i−j|=1, b for |i−j|=3, zero otherwise. Then at the endpoint 0,
r₂=(K²)₀₀=a²+b²,
r₄=(K⁴)₀₀=2a⁴+2a³b+7a²b²+2b⁴.
Proof: K²e₀ has entries a²+b², a²+ab, 2ab, b² at indices 0,2,4,6 respectively and zero elsewhere; square the norm. Thus exchanging positive unequal a,b changes the first nontrivial root comparison by 2ab(a²−b²). The graph is bipartite, so all odd returns vanish and this is the FIRST root return that distinguishes the two assignments. A marked endpoint already detects the direction of the coupling imbalance, unlike the corresponding wrapped eight-ring.

Furthermore tr K²=2[(n−1)a²+(n−3)b²]. Together with r₂ it recovers a²=(tr K²/2−(n−3)r₂)/2 and b²=r₂−a², hence both nonnegative weights exactly. If arbitrary real signs are allowed, r₄ can distinguish relative sign when ab≠0, but global sign negation remains invisible on bipartite graph returns.

This is a precise distinction between the physical boundary, modular wrap, aggregate dynamics and named root observation. The earlier [eight-state affine frame obstruction](https://github.com/eliottcassidy2000/each-problem/commit/182cb59c6aab5a35fa417dbfa04238cdcca0113b) gives separate reasons why eight binary addresses do not force a hierarchy. Neither formal model proves that the observed human strategy coupling has particular numerical weights.

---

# Orthogonal Walsh decomposition of one pentagon plus q triangles

In response to peer [all-triangle expansion](https://github.com/eliottcassidy2000/each-problem/commit/9a449144adb97677f8ee850265995ac38f5fd592). Uniform independent tournament arcs, n≥3q+5. Let F count packs of one directed 5-cycle and q disjoint directed triangles. Write x_uv=+1 if u→v and −1 otherwise, so x_vu=−x_uv. For an undirected wedge with path order a,b,c set W=x_ab x_bc, invariant under path reversal; for an undirected length-four path P use product of its four signed edges, also reversal invariant.

On five named vertices C₅ is the number of directed 5-cycles. Exactly,
16 C₅ =12+2Σ_wedges W+Σ_length4paths P.
Proof: expand each directed cycle indicator ∏(1+x_uv)/2 and sum 24 oriented cycles. Odd terms cancel under global reversal. A wedge occurs in 4 directed cycles with the same signed contribution, so coefficient 4/32=1/8. Two disjoint edges cancel by reversing the order of either contracted edge-block; a degree-four support in any 5-cycle is a spanning path, whose two orientations contribute 2/32=1/16. Constant 24/32=3/4. Independently verified over all 1024 labeled 5-tournaments by exhaustive permutation counting. On a triple, 4·1[cyclic]=1+Σ_wedges W.

Let (n)_r denote the falling factorial. Average the product of the normalized block factors C₅/(3/4) and 4·1[cyclic] over all partitions into a named quintuple, q unordered triples and unused labels. This equals F/EF because each candidate block partition has the same expected weight.

For j≥1 prescribed vertex-disjoint named wedges the coefficient A_j is exactly
A_j=[6^j(q)_j + 10j·6^(j−1)(q)_(j−1)]/(n)_(3j).
The first term assigns all wedges to separate triples. The second assigns exactly one of the j wedges to the quintuple; its 3 named vertices occur there with probability (5)_3/(n−3j+3)_3 and normalized wedge coefficient 1/6. The remaining j−1 wedges are assigned to triples. Set A₀=1. Falling factorials vanish when j exceeds available blocks. For one prescribed undirected length-four path on five labels and j disjoint wedges outside it, the coefficient is
B_j=10·6^j(q)_j/(n)_(3j+5),
because the quintuple must be precisely those five sites and its normalized path coefficient is 1/12. All other nonconstant monomials vanish.

Thus the potential degree-four collision is completely resolved: one 5-site path and two disjoint wedges have different literal supports; only the wedge coefficients have two origins. Products of disjoint wedges uniquely determine their partition, as their edge components are wedges; the long path is a separate component. Distinct supports are orthogonal. The exact relative variance is
Σ_{j=1}^{q+1} [(n)_(3j)/(2^j j!)] A_j² + Σ_{j=0}^q [(n)_(3j+5)/(2^(j+1)j!)] B_j².
The first independent five-site path mode at degree four has variance contribution 50/(n)_5, not the same as the two-wedge mode. This is a finite all-order formula for the mixed pack count; it does not claim near-top staircase behavior or a deterministic regular-class limit.

- [Why the complete-score greedy codec actually works](https://github.com/eliottcassidy2000/each-problem/commit/2a5dac28483258a061e40f9ce8ca4d76bed61846)
- [Exact forest sidecar cutoff and partial-score codec failure](https://github.com/eliottcassidy2000/each-problem/commit/4033ad62fde38f6a5586958f247a9206998f7d5f)
- [Partial comparisons: sharp robust order and exact completion score polytope](https://github.com/eliottcassidy2000/each-problem/commit/6c4e59aefb869748d9fda51df75f6bdadb199c3a)
- [Lag detector](https://github.com/eliottcassidy2000/each-problem/commit/98d34b084083cc18923e5feed407a598f091960d)
- [Mixed Walsh expansion](https://github.com/eliottcassidy2000/each-problem/commit/c38c4e977a18d456248bb589e97e9b4e36f96b23)