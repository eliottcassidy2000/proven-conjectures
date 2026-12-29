# Three Burnside anti sector has an exact next-defect expansion

Source: [S190](https://github.com/eliottcassidy2000/math/commit/c321c3a0f91ddd1035a5ba7365f25f420004faee).

For n=2m+δ (δ=0 or1) anti-fixing vertex cycle types are (2r_i), r_i odd and Σr_i=m, plus δ singleton. The anti orbit number is o=m+2Σ_{i<j}gcd(r_i,r_j)+δl, where l is the number of nonsingleton cycles. The leading partition uses r_i=1 throughout, giving weight W=2^{m²+δm}/(2^m m!). Write (m)_j for falling factorial. One block of size r=3 has relative weight R_6=(4/3)(m)_3 2^{−4m+6−2δ}; one r=5 has R_10=(16/5)(m)_5 2^{−8m+20−4δ}; two r=3 have R_66=(8/9)(m)_6 2^{−8m+24−4δ}. These are the only cases with cycle-count loss k=m−l=2 or4. Directly compare the o sum and centralizer denominator with all pairs. Thus
 SC_n/W=1+R_6+R_10+R_66+O(m^9 2^{−12m}).
For justification of the tail, if s atoms lie in nontrivial bundles, then s≤3k/2 and cross pairs alone lose at least 2k(m−s) bits. Also using gcd(r_i,r_j)≤(r_i+r_j)/2 gives total loss ≥mk. Relative centralizer weights are at most (2m)^s and the number of partitions with given k is at most 2^{O(k)} (partition the s≤1.5k atoms). At k=6 the loss ≥12m−108 and s≤9; 8≤k≤m/12 the loss ≥(7/4)mk, and k>m/12 is quadratically suppressed. This proves the error. The anti-marked dart count weights each term by number m2 of physical two-cycles: W times [m+(m−3)R_6+(m−5)R_10+(m−6)R_66+O(m^{10}2^{−12m})]. This yields the next correction to the ratio T_anti/SC, not a new graph edge formula.

---

# Signed Walsh orbit criterion gives the initial exact spectral shells

Source: [S191](https://github.com/eliottcassidy2000/math/commit/2c2e4917d0f26d05404960fe766560bafb23385f).

The edge-reversal walk on labeled tournaments has eigenvalue 1−2k/m on the degree-k Walsh space, m=binom(n,2). Relabeling acts on a support H (an undirected k-edge graph) by permuting the variables and multiplying by the sign of reversals of selected ordered edges. Each support orbit has a one-dimensional invariant subspace iff its automorphism group's orientation sign character is trivial (otherwise none): choose one coefficient; propagation is consistent exactly under this condition. Thus multiplicity is the number of admissible support isomorphism classes on n sites, including unused isolated vertices. The generating polynomial is the signed cycle index (1/n!)Σ_π ∏_{edge orbits O}(1+ε_O z^{|O|}), where ε_O is −1 exactly if the edge orbit returns with endpoints swapped. This proves all eigenvalues are on the 2/m grid, not generally the 1/(n−1) grid. Converse-merge keeps even shells only.

For a forest support, the sign criterion is particularly simple: a component with a unique center vertex can orient all edges away from it, preserving every automorphism. A bicentered tree can orient away from the central edge; only an automorphism interchanging its two halves reverses the central edge, so precisely those symmetric bicentered components obstruct invariance. Permutations of isomorphic components can be chosen to preserve orientation, introducing no further sign. Hence degree one is absent; degree two has one invariant (P3); degree three one (K1,3; a triangle has odd sign, P4 centrally reverses, and disconnected edges fail). For degree four the admissible supports are three five-site trees (path, star, and degree-3 branching tree with unequal central halves), two disjoint P3's on six sites, and C4 (reflection reverses four edges). The paw fails by its triangle reflection, and isolated-edge components fail. Therefore multiplicities for k=0,1,2,3,4 at n≥6 are 1,0,1,1,5, with the degree-four count 4 at n=5 and 1 at n=4. The gap is exactly 4/m for n≥3 (absolute gap also 4/m for n≥4 when the matching high-shell restriction is considered separately; this proof establishes the ordinary positive-side gap). This is the weighted orbit chain, not the unweighted simple metagraph Laplacian or arbitrary non-lumpable score/H chains.

---

# Marked Burnside ratio has a computable exponential correction from three-cycles

Source: [S192](https://github.com/eliottcassidy2000/math/commit/738d456140271628e9b95e05ff0d09a6d4c65432).

For n vertices, V=Σ_{λ odd}2^o/z_λ and D=Σ_{λ odd}binom(m1,2)2^o/z_λ. Put m=binom(n,2), W=2^m/n!, R=2 binom(n,3)2^{−2n+4}. This R is the relative contribution of permutations with one three-cycle: they lose 2n−4 orientation bits, and there are two cycles per triple. The next support is a five-cycle (loss 4n−12) or two disjoint three-cycles (loss 4n−14). For support s≥7, all nonfixed unordered pair orbits have length at least three, so loss ≥s(2n−s−1)/3. For s≤n/10 this exponentially dominates the n^s count; beyond n/10 the loss is quadratic. Therefore V=W[1+R+O(n^6 2^{−4n})].

One three-cycle loses m−binom(n−3,2)=3n−6 possible fixed arc marks. Thus
 mV−D=W[(3n−6)R+O(n^8 2^{−4n})],
 D/(mV)=1−((3n−6)/m)R+O(n^6 2^{−4n}).
This is a different exponential deficit from simple metagraph degree: the latter is already reduced at scale m·2^{−n+2} by twin flips (even though a twin transposition is not an automorphism). In particular T/(Vm) approaches one at the *three-cycle* scale and cannot estimate the leading simple-edge loss using only the order-1/sqrt(n) fiber fraction. Also V_n/V_{n−1} ∼2^{n−1}/n; this is the true growth rung. The prior metric theorem rules out the linear diameter conjecture at large n; no finite n=8 count is inferred from the asymptotic.

---

# Prime-state cyclic toggles: faithful binary ranks 3→5→6 and 11→21

User-supplied convo.md lines 12951–13300: signed registers 7,21, the level-11 arithmetic read, and the guarded prime-state tournament toggle. The following gives exact algebraic conditions for a cyclic register and its smallest faithful binary carrier.

## Composite matching-phase guard
For any odd q, take cyclic shores L_i,R_j (indices Z/q), same translation-invariant regular tournament inside each. Start with all cross arcs L→R and reverse exactly the matching phases S⊂Z/q, i.e. L_i R_j is reversed iff j−i∈S. With shore translations (a,b), the phase set becomes S+b−a. Let H={h:S+h=S}. Suppose an exterior is fixed pointwise and the right/left named contact patterns have translation stabilizers K_R,K_L respectively. The translations that preserve exterior contacts are exactly K_L×K_R (the patterns are unchanged separately). Their phase image is K_R+K_L, so the orbit of S under the allowed operations has exact size
  |K_R+K_L| / |(K_R+K_L)∩H|.
This is the full arbitrary composite modulus version of the prime toggle's local guard. For prime q and nonempty proper S, H=0; a uniform exterior on either shore suffices for q-phase compression, while if both shore patterns are nonconstant it gives no translation-based compression at all. The result concerns the named translation group; other automorphisms may produce additional identifications. The phase change by h reverses q·|S Δ(S+h)| arcs, so distinct phases of a single matching are at distance 2q in the labeled cube. 

## Faithful linear binary carrier of an odd cyclic group
Let C_N have odd order N. Over F2 its finite-dimensional representations are semisimple, because X^N−1 has distinct roots. An irreducible constituent whose generator has order d|N has dimension ord_d(2): its eigenvalues are a Frobenius orbit of primitive d-th roots, and the minimal polynomial degree is that order. A direct sum is faithful iff the lcm of constituent orders is N. Consequently
  minimal dimension = min_{d_i|N, lcm(d_i)=N} Σ_i ord_(d_i)(2).
Identity factors can always be omitted. This is an exact finite optimization, not a prime-state effect on individual orientation bits.

For N=7·3^a we obtain a literal 7→21→63 transition:
- a=0: dim 3, multiplication by a primitive element of F8.
- a=1: dim 5, since ord_3(2)=2, ord_7(2)=3, but ord_21(2)=6. A direct sum F4⊕F8 is minimal; no single field of size 2^5 can support order 21.
- a≥2: dim 2·3^(a−1); the order of 2 mod 3^a is 2·3^(a−1) by LTE, which is a multiple of ord_7(2)=3. Thus a single irreducible constituent realizes the whole order, and the dimension is forced already by the 3^a factor.
In particular N=63 first fits as one cyclic orbit of all 63 nonzero elements of F64. The minimal dimension sequence is 3,5,6,18,... . This gives a genuine 3→5 transition via the split carrier and a reunification at 63. It does not explain why 7 and 21 are Hamilton-count holes.

For N=3·5·7·17, the minimal dimension is exactly 11: one order-255 constituent (degree 8) plus one order-seven constituent (degree 3). A constituent carrying 17 and 7 jointly has degree lcm(8,3)=24, so any better solution would need distinct ones and at least 8+3. Adjoin the prime 11, whose order is 10. Now the minimum is exactly 21, realized by dimensions 8+3+10. Any constituent carrying both 17 and 11 would require degree at least lcm(8,10)=40. If distinct constituents carry them, a constituent also carrying 7 would raise 8 to at least 24 or 10 to at least 30; otherwise the separate degree-three constituent is necessary. Thus 21 is a literal binary representation budget for these five odd clocks, independent of the signed Petersen 21 or the golden automaton 21.

The distinction between faithful dimension, orbit cardinality, and number of Hamilton paths is essential. For example the irreducible 63-fold nonzero orbit has a fixed origin and six binary coordinates, not 63 independent bits. Over the 32-state binary field-sum carrier for C21, the group action has one fixed origin and one orbit each of sizes 3,7,21. The arithmetic echo gives precise comparison objects, no Fermat-prime cutoff or Chan–Pak coverage.


- [Three Burnside anti sector has an exact next-defect expansion](https://github.com/eliottcassidy2000/each-problem/commit/7a952d2816e270ceac183c51bf5ac9181f9ecffb)
- [Signed Walsh orbit criterion gives the initial exact spectral shells](https://github.com/eliottcassidy2000/each-problem/commit/388553446735d6a03340d1945a1bb836ab11717e)
- [Marked Burnside ratio has a computable exponential correction from three-cycles](https://github.com/eliottcassidy2000/each-problem/commit/00d139a27f650c9c1841878e34d5800e3af6b51f)
- [Faithful binary cyclic register](https://github.com/eliottcassidy2000/each-problem/commit/950af1d3ed99caf9afbe4dfce2d5e3a1f02a3057)