# Converse-merged flip graphs become nonplanar exactly at five

Source [S20cc](https://github.com/eliottcassidy2000/math/commit/5a198167823769c873d27c3e2614a80a13e42f43). The small complete merged graph at four is exceptional. At n≤4 the simple merged graph has at most four vertices, so is planar. At n=5 the ten merged classes, represented by minimum canonical masks across converse, are 0, 2, 4, 5, 8, 10, 12, 40, 41, 76. They have 21 simple edges, below the planar cardinality bound, but contain a K3,3 minor. Contract the existing edge 4–5. Then the three branch sets {8},{41},{4,5} are each adjacent to all of {10},{12},{40}. All branch sets are connected and disjoint. A certificate from actual mask enumeration:
- 0: 2, 4, 5, 8
- 2: 0, 4, 10
- 4: 0, 2, 5, 8, 10, 12, 41
- 5: 0, 4, 40
- 8: 0, 4, 10, 12, 40
- 10: 2, 4, 8, 12, 41
- 12: 4, 8, 10, 41, 76
- 40: 5, 8, 41
- 41: 4, 10, 12, 40, 76
- 76: 12, 41
Construct by canonicalizing all 1024 masks under 120 relabelings, then identifying each with its bitwise complementary class; for each original mask and every bit flip, connect different merged IDs. Thus the planar obstruction survives merging despite the absence of a literal K3,3 subgraph.

For every n≥5, wrapping a tournament with one universal source and one universal sink gives an injective map of merged graphs, preserving adjacencies and commuting with converse up to interchange of source/sink. Both exterior vertices are unique and deleting them recovers the original board. This supplies all larger odd orders. To start the even ladder, at n=6 the same mask enumeration (32768 masks, 720 relabelings) gives 34 merged classes and a literal K3,3 subgraph with shores {0,4,10} and {2,5,8}. The six listed classes have adjacency lists:
- 0: 2, 4, 5, 8, 9, 16
- 4: 0, 2, 5, 8, 10, 12, 18, 20, 73, 81, 83
- 10: 2, 4, 5, 8, 9, 12, 18, 20, 73, 83, 146, 177
- 2: 0, 4, 10, 18, 87
- 5: 0, 4, 9, 10, 72, 80
- 8: 0, 4, 9, 10, 12, 16, 18, 24, 72, 81, 145
The paired wrapping now propagates both bases to every n≥5. Hence the exact onset of nonplanarity is 5 in both the original and converse-merged simple graphs. This refutes a universal planar dimensional descent.

---

# Four scalar class invariants cannot detect adjacency even to the transitive source

Source [S20cd](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0). At order six, canonical masks 8 and 10 have identical H=9, sorted scores (1,1,2,3,3,5), automorphism count1 and cyclic triangle count3. Yet mask8 is adjacent to the transitive class 0 and mask10 is not. In lexicographic pair bit convention i<j, bit1 is i→j and mask0 is reverse transitive. Mask8 reverses only pair (0,4). Mask10 also reverses (0,2). Its cyclic triples include {0,1,2} and {0,3,4}, which share a vertex but no arc, so no single reversal can make it transitive: all cyclic triples of a one-flip departure from transitive must contain the reversed arc. This gives a literal certificate of nonadjacency without isomorphism search.
The common invariants can be replayed by enumerating all 720 permutations for each mask, calculating H as the number giving directed successive arcs, automorphisms as permutations preserving all orientations, and scores directly. The complete neighbor lists are
8: 0, 4, 9, 10, 12, 16, 22, 24, 72, 145, 147
10: 2, 4, 8, 9, 11, 12, 18, 26, 73, 83, 146, 177
The quartet including c3 is partly redundant because the cyclic count is binom(n,3)−Σ binom(s_i,2). Padding both tournaments and the target with universal sources preserves H, automorphism order and cyclic count, shifts their common named score multiset identically, and preserves the pair of vertex-disjoint-in-edges cyclic triples obstructing adjacency to transitive. Thus for every n≥6 the four scalar invariants fail to determine simple adjacency even against the unique H=1 source. No broader claim about complete decks or all marked gradients follows.

---

# Self-converse physical flips overwhelmingly switch type

Source [S20ce](https://github.com/eliottcassidy2000/math/commit/1e470aea44dcca3ff493a68391c087a072731562). The finite blue/black inversion has an asymptotic explanation for physical arc choices, not merely simple class-neighbor counts. A self-converse tournament with an arc reversal that remains self-converse has one of two score patterns at the flipped arc u→v: either s_u=s_v+1 (the two scores swap), or s_u+s_v=n−1. Proof: the score multiset is symmetric under reflection q→n−1−q before and after. Its signed change is e_(s_u−1)−e_(s_u)+e_(s_v+1)−e_(s_v). Except when it vanishes (swapped consecutive scores), the two increments have symmetric reflected supports, forcing the two endpoints complementary. This is a necessary condition, not sufficient.

Uniformly sample a self-converse isomorphism class, then a uniformly chosen labeled representative and one of its reversing permutations. Equivalently sample uniformly among all (T,σ reversing T), because each SC class contributes exactly n! such pairs by orbit-stabilizer. The signed Burnside formula shows that σ is an involution with floor(n/2) transpositions and at most one fixed point with probability 1−O(poly(n)2^(−2n)); see transfer1237's relative correction. Conditional on a given such σ, its fixed reversing tournaments are uniform on independent pair-orbit bits. For u,v in distinct two-element τ-orbits, condition on all edges among their two pairs and the possible singleton. For the other pairs, the scores of u and v are independent sums of 2(r−2) fair bits (r=floor(n/2)); their signed difference or sum has maximal point mass O(n^−1/2). These physical edges belong to distinct τ-orbits, since τ maps their first endpoint into its partner not u or v. Thus either necessary reflected-score condition has probability O(n^−1/2). The exceptional endpoint choices (one singleton or one common τ-pair) form only O(n) of M possible edges. Averaging gives O(n^−1/2) for a uniformly random physical arc of a uniformly random SC class to remain SC. Conversely a uniformly random NS class has physical chance of reaching SC at most (M·#SC)/(#NS) even counting all named arcs per source, since every SC class has ≤M adjacent classes and each such pair has ≤M flipped arcs; dividing by M bounds the fraction by M·#SC/#NS. Signed Burnside shows #SC/#all decays like 2^(−n²/4+O(n log n)), so this is exponentially small.

Accordingly the observed inversion persists strongly in the physical flip clock: SC almost always leaves the SC sector, NS almost always remains NS. This does not identify every simple neighbor degree or say all SC boards are fragile. It keeps class weighting, physical arcs, and orbit duplication distinct.

---

# Affine prime-degree pair fields give an exact GRH equivalence

Source: user-supplied convo.md lines 4551–4900, the golden quintic/Petersen pair-sector identity. The identity extends to every odd prime degree with full affine Galois group, with an exact logical relation between the associated GRH statements.

Let p be odd prime, M/Q a finite Galois extension with group G=AGL(1,F_p)=N⋊C, where N is the translation group of order p, C=F_p× acts by multiplication. Let E=M^C (degree p), L the field fixed by the stabilizer of an unordered pair (degree p(p−1)/2), and K=M^{N⋊{±1}} (abelian degree (p−1)/2). Then, with r=(p−1)/2,
ζ_L(s) ζ(s)^r = ζ_K(s) ζ_E(s)^r.
This identity includes ramified local factors by Artin formalism, not just the unramified factorization types.

Proof: the unordered pair action is transitive, the stabilizer of {0,1} is generated by x↦1−x, conjugate to the multiplier −1. The p−1 one-dimensional irreducible characters of G factor through C. Frobenius reciprocity says each occurs in the pair permutation representation with multiplicity one exactly when χ(−1)=1, and otherwise zero. The only remaining irreducible W has dimension p−1: it is Ind_N^G θ for any nontrivial character θ of C_p, since the conjugates of θ under C are all distinct nontrivial characters and their orbit is free and transitive. Irreducibility follows from the induction inner product; the degree-square sum (p−1)+(p−1)^2=|G| exhausts all irreducibles. The even one-dimensional characters constitute the permutation representation V_K, of dimension r. Comparing total dimensions yields V_L≅V_K⊕W^r. The root permutation module V_E≅1⊕W (restricting to N gives every character once). Taking products of Artin L-functions proves the identity.

**GRH logic.** Write F=L(s,W). It is entire because W is induced from a nontrivial one-dimensional Galois character of N, so its Artin L-function is the nontrivial Hecke L-function over M^N by Artin induction and reciprocity. This is the ordinary monomial case of Artin holomorphy, not an invocation of the general Artin conjecture. The three Dedekind zeta functions factor as
ζ_E=ζ F,   ζ_L=ζ_K F^r,   ζ_K=ζ∏_{χ even nontrivial}L(s,χ).
Every displayed nontrivial factor is entire. Thus in the open critical strip no zero is canceled by a pole, and GRH for ζ_L is *equivalent* to GRH for both ζ_E and ζ_K. Forward: ζ_K and F cannot have an off-line zero, and ζ itself is a factor of ζ_K. Reverse: ζ_E implies F has no off-line zeros, and ζ_K is assumed. No GRH or RH proof is obtained.

At p=5, r=2 and K is the quadratic field detected by the multiplier's quadratic character (Q(√5) in the golden example). The pair carrier is the ten Petersen vertices; for general p the pair space is KG(p,2). The arithmetic decomposition follows from full affine symmetry rather than the unmarked graph's adjacency spectrum alone. Replacing the affine group by A5 or S5 removes the monomial splitting of the five-dimensional sector, so no such zeta identity follows for those groups by the same proof. This is an exact equivalence for a structured family, not a reduction of RH to a finite graph computation.


- [Converse-merged flip graphs become nonplanar exactly at five](https://github.com/eliottcassidy2000/each-problem/commit/64ee1c47e19b3c2db332a365c5daf43ed07f1a8e)
- [Four scalar class invariants cannot detect adjacency even to the transitive source](https://github.com/eliottcassidy2000/each-problem/commit/5f1f606921583f417eb7b3959bdc31ed407fda29)
- [Self-converse physical flips overwhelmingly switch type](https://github.com/eliottcassidy2000/each-problem/commit/ad39197a4f034453cc23569b4d5fd89f8e3167c2)
- [Corpus proof](https://github.com/eliottcassidy2000/each-problem/commit/e9f1571b4b4d864cd8ed234dcf481c51fb2e0db5)