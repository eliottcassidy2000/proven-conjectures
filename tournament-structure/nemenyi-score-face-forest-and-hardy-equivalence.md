# Gamma fractional-base reference family has a unique convex minimum

Source S20bd: 667096e303b485bff4861a4d8849595133dbc354. The analytic family G(b)=Γ(1/b)^b is meaningful for real b>0, but the prior transfer disproved the interpretation as a universal b-ary comparison probability. There is nevertheless a sharp all-real landscape theorem.

Put x=1/b and F(b)=log G(b)=b logΓ(x). Then F'(b)=logΓ(x)−x ψ(x) and F''(b)=x³ ψ'(x)>0 (trigamma's positive series). Hence F is strictly convex. F(1/2)=F(1)=0 from Γ(2)=Γ(1)=1, so F is negative strictly between 1/2 and 1 and positive outside, and the unique minimizer b_* lies strictly between them. Strict convexity and these two equal endpoint values prove uniqueness without a numerical fit. Its exact defining equation is logΓ(1/b_*)=(1/b_*)ψ(1/b_*). This refutes any identification with e or a golden-ratio base. Since Γ at 1/b is positive, the same unique minimum governs G.

For b>1, the convergent expansion logΓ(1+x)=−γx+Σ_{j≥2}(−1)^j ζ(j)x^j/j gives
F(b)=b log b−γ+π²/(12b)−ζ(3)/(3b²)+O(b^−3).
Therefore G(b)/b^b→e^−γ, and the first relative correction is π²/(12b). At b↓0, Stirling yields F(b)=−log b−1+(b/2)log(2πb)+O(b²) (the logarithmic correction follows by writing x=1/b), so bG(b)→e^−1. Both limits are distinct normalizations, not a universal generalized π. For the actual neutral b-ary uniform comparison rate the constant is instead √(3/(π(b²−1))) as proved previously. This keeps the Gamma family as an analytic reference, not an unsupported fractional-alphabet model.

---

# Every named score fiber has an exact SCC face factorization

Source S20be: 82263c886687ec7c3a214cded6fe4ee751b2f9f9. The simplex/staircase/permutohedron comparison is exact only after fixing coordinates: arbitrary orientations are endpoint vertices of the cube, score projection is a lattice point of the permutohedron, and a staircase chart fixes a Hamilton spine. Here is a precise face-to-fiber theorem.

For a named feasible score vector s on V let a subset U be tight if Σ_{u∈U}s_u=binom(|U|,2). In every realization this holds iff all exterior arcs point INTO U, because internal edges contribute one win and all other wins are nonnegative. Any two tight subsets are nested: if incomparable, take x∈U\W and y∈W\U; tightness forces simultaneously y→x and x→y. Thus all tight sets form a single chain ∅=U₀⊂...⊂U_k=V. Its differences are forced consecutive SCC layers, in reverse order (sink first). Indeed all arcs from a later layer to an earlier layer are forced by tightness; if an internal layer were not strongly connected, its final SCC would give another intermediate tight set. Conversely the suffixes of the SCC order are tight. Hence every realization of the same NAMED scores has identical ordered SCC vertex partition, not merely the same lengths.

For a block B=U_j\U_(j−1), its residual scores are s_v−|U_(j−1)|. Realizations within the block can be chosen independently, and their ordinal concatenation is the unique global cross orientation. Therefore the entire fiber size factors as the product of the block fiber sizes, and the Hamilton-height multiset is the multiplicative convolution of block height multisets, since every Hamilton path in the ordinal sum concatenates paths in the components. In particular if all but one block have a unique height, the remaining height ambiguity is localized to that one block; if several have independent ambiguity, the full support is their product set. A tight chain is exactly the actual minimal-face ordered partition of the score point under the permutohedron's subset inequalities. The relative face dimension is Σ(|B|−1)=n−k.

This establishes an exact geometry–Hamilton dictionary but not an assertion that every score is a vertex or every staircase tiling reads all tournament arcs without a spine. The peer's fixed-spine SCC factorization and H-size bias are consistent with the same forced subset faces; here the read is the named integer score vector, independent of the chosen spine.

---

# Named score lattice points: exact forest count and Poisson component asymptotic

Source S20bf: 6a4a9ea47127649f61d51db62a153e73e72f27ee. The sorted score histograms reported in the archive are NOT the full permutohedron lattice point count. With the affine translation to zero-sum coordinates, the score polytope is the graphic zonotope Σ_{i<j}[0,e_i−e_j], and every lattice point is feasible by the partial-score flow inequalities (the complete graph case). Its exact lattice point count is the number of labeled forests, not just trees, and the full dilation enumerator is
L_G(t)=Σ_{F⊂E(G) forest} t^|F| for integer t≥0.
Proof by deletion–contraction, allowing multigraphs and discarding loop vectors. For a primitive nonloop edge vector v, project lattice modulo Z v; this is the contracted graph's root lattice. In each nonempty projected lattice fiber the deleted-edge zonotope tZ_(G−e) gives a real interval [α,β]; adding [0,tv] lengthens the upper endpoint by integer t, adding exactly t lattice points even if the original interval had no integer. The projection of the two zonotopes is identical and equals tZ_(G/e). Thus L_G=L_(G−e)+tL_(G/e). Forest counts obey the same recurrence by whether e belongs to the forest, with base no edges giving 1. This also proves leading lattice-normalized volume is the spanning-tree count for connected G; geometric Euclidean volume uses a different lattice covolume. The Eulerian numbers describe the ordinary face h-vector of the simple permutohedron, not the Hamilton count spectrum.

For K_n let T(z)=Σ_{m≥1}m^(m−2)z^m/m!, taking m=1 as 1. The EGF of forests with u marking connected components is exp(uT(z)) by the labeled set construction. Define a_m=m^(m−2)e^−m/m! (m≥1), so a_m~(2π)^−1/2 m^−5/2 and A=Σa_m=1/2. The latter follows from rooted tree series R=ze^R, T=R−R²/2 (differentiate: zT'=R), and R(e^−1)=1 by monotone limits.

For fixed j, convolution satisfies (a^*j)_n/a_n→j A^(j−1). Proof for j=2: split m≤L and n−m≤L, use a_(n−m)/a_n→1; middle sum bounded by C a_n Σ_{m>L}a_m using m≤n/2 or symmetry. Let L→∞. General j follows inductively with same edge/middle split, using sum(a^*j)=A^j and a^*j≤C0^(j−1)a from the two-convolution uniform bound. This bound also permits dominated summation of u^j/j! for fixed u. Hence n![z^n]exp(uT)/n^(n−2)→u exp(u/2). In particular the number of distinct NAMED score vectors is asymptotic to e^(1/2)n^(n−2), and for a uniform labeled forest its component count tends in law to 1+Poisson(1/2) by the probability generating function ratio. This is a uniform forest statistic, not the induced distribution of scores under a uniform tournament (whose entropy is smaller). The distinction between #possible integer scores and the actual score distribution is exactly the previous codec theorem.

---

# Exact Egyptian-circle tail equivalence for Hardy and divisor discrepancy

Source convo.md lines 1401–1750. The user asks how the marked negative-real-to-negative-real loop encoding the natural numbers relates to prime geometry, and separately asks for links to the Gauss circle problem and Dirichlet divisor problem. Use the literal angular intervals of widths 2π/[n(n+1)], indexed by positive integers. The remaining normalized angular length from n is exactly 1/n, by telescoping. This is an arithmetic coordinate chart, not a claim that a rotation parameter equals a transcendental tournament angle.

For a real sequence a_n with summable weighted tail T(N)=Σ_{n≥N} a_n/[n(n+1)], set A(x)=Σ_{n≤x}a_n. Then for integers x≥1,
A(x)=2Σ_{n=1}^x n T(n)−x(x+1)T(x+1).
Proof: a_n=n(n+1)(T(n)−T(n+1)); telescope. There is an exact reversible equivalence for every fixed 0<θ<2:
A(x)=O(x^θ) iff T(N)=O(N^(θ−2)).
The forward direction follows by summation by parts (boundary A(x)/(x(x+1)) vanishes and Σ_{n≥N} A(n)(1/[n(n+1)]−1/[(n+1)(n+2)])=O(N^(θ−2)), including the endpoint −A(N−1)/[N(N+1)]. The reverse follows directly from the displayed inverse and Σ_{n≤x}n^(θ−1)=O(x^θ). This prices signed angular tails, not mere total intercepted length.

## Gauss circle and Dirichlet divisor
Take r₂(n)=# integer pairs with x²+y²=n, a_n=r₂(n)−π. Then A(x)=R₂(x)−πx−1 where R₂ includes the origin. Thus the conjectural Hardy/Gauss circle bound R₂(x)−πx=O_ε(x^(1/4+ε)) in squared-radius variable x is EQUIVALENT to
T(N)=Σ_{n≥N} (r₂(n)−π)/[n(n+1)] = O_ε(N^(−7/4+ε)).
Similarly for d(n) the divisor function and H(x)=x log x+(2γ−1)x (H(0)=0), a_n=d(n)−H(n)+H(n−1), the divisor conjectural exponent is equivalent to the SAME angular tail exponent. These are exact conditional reductions to tail cancellation of a named signed register. The angular transformation by itself does not produce the needed cancellation. The same equivalence works for any exponent 0<θ<2; in terms of remaining angle δ=2π/N the target tail is O(δ^(7/4−ε)).

For primes put a_n=1[n prime], and let T_p(N) be the normalized angular mass of prime intervals beyond n. The prime number theorem is equivalent to T_p(N)~1/(N log N). Forward by partial summation (main integral weight gives ∫_N^∞ dt/(t² log t)~1/(N log N)); reverse by the exact inverse: 2Σ nT_p(n)~2x/log x, and x(x+1)T_p(x+1)~x/log x. Thus π(x)~x/log x. Finite residues or the palette wheel certify certain marked positions but do not by themselves prove the angular asymptotic.

The key distinction for the proposed Cassidy parameter is that a constant reference angular unit can calibrate the chart, but the reversible exponent equivalence requires a bound varying with the physical remaining length. A fixed epsilon cannot replace the N-dependent tail. This links the spherical/Euclidean/divisor themes without an unproved claim of Hardy, Collatz, or prime distribution.

- [Gamma fractional-base reference family has a unique convex minimum](https://github.com/eliottcassidy2000/each-problem/commit/674e0013b32e9d57659307544ae78f2f1882eb3d)
- [Every named score fiber has an exact SCC face factorization](https://github.com/eliottcassidy2000/each-problem/commit/06f0bc98901b42b06984196bc4def0bc4081b9c2)
- [Named score lattice points: exact forest count and Poisson component asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/1ef5f2bf20767bcf667617e2d9e79a9351af7a22)
- [Egyptian-circle Hardy/divisor tail equivalence](https://github.com/eliottcassidy2000/each-problem/commit/c29b4ff7808c99426df75c3afb064c3070ea1654)