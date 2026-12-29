# Sharp modular score mixing threshold at pi times square-root n/log n

Source S20ba: 41b8068f0680795be7771abd37aeed6de16f6ca5. The named centered score map is an integral incidence syndrome, not a Boolean linear code at full precision. Its modular quotient has a sharp uniformity threshold. Under the uniform labeled tournament law, let P be the distribution of scores mod an integer q≥2, and U uniform on {s∈(Z/q)^n : Σs=binom(n,2)}. With natural logarithm, for every fixed ε>0,
q≤(π−ε)√(n/log n) implies TV(P,U)→0;
q≥(π+ε)√(n/log n) implies TV(P,U)→1.
These are asymptotic statements with no claim in the critical window.

Proof. Characters of the score hyperplane are indexed by a=(a_1,...,a_n) mod q modulo the common all-ones shift. Independence of arcs gives Fourier modulus ∏_{i<j}|cos(π(a_i−a_j)/q)|. Put d_q for cyclic distance between residues; its square is bounded in the product by exp(−π² Σ_{i<j}d_q(a_i,a_j)^2/q²), using cos x≤e^(−x²/2) for |x|≤π/2. Parseval bounds TV² by one fourth of the sum of these squares over nontrivial characters.

Separate characters with a residue occurring ≥(1−δ)n times, δ∈(0,1/2). Its dominant value may be shifted to zero uniquely. If k other coordinates are nonzero, their cross contribution to distance energy is ≥(n−k)Σ d_q(a_i,0)^2. Summing over choices of labels and residues, the total squared mass is ≤(1+g)^n−1 with g=2Σ_{r≥1}exp(−π²(1−δ)n r²/q²). Under the stated upper threshold choose δ small so π²(1−δ)/(π−ε)^2>1, yielding g=o(1/n).

For nondominant characters choose a root i minimizing Σ_j d_q(a_i,a_j)^2; total pair energy ≥(n/2) this minimum since summing root energies gives twice the pair energy. Shift the chosen root to zero. There must be at least δn nonzero coordinates from every root. Bound the sum by n Σ_{k≥δn} binom(n,k) g0^k, g0=2Σ_{r≥1}exp(−π² n r²/(2q²)). This is o(1), since g0≤O(n^-c) for some c>0 and the sum is at most n2^n max(1,g0)^n g0^(δn) for large n (or simply n2^n g0^(δn)). Both pieces vanish.

For the converse set θ=2π/q and Z=Σ_i exp(iθ(S_i−(n−1)/2)). Under U the mean is zero, and E|Z|²=n because distinct coordinates are pairwise independent (n≥3). Under P its mean is nρ^(n−1), ρ=cos(π/q)>0 for the relevant growing q. For distinct i,j, E exp(iθ(S_i−S_j))=cos θ ρ^(2(n−2)) ≤ρ^(2(n−1)), since cos θ=2ρ²−1≤ρ². Thus E|Z−EZ|²≤n. In the lower regime nρ^(2(n−1))→∞, by log cos expansion uniformly for q≥(π+ε)√(n/log n). The event Re Z≥nρ^(n−1)/2 consequently has probability tending to one under P and zero under U, by Chebyshev. This proves the sharp constant π. This is actual joint information mixing in the integer score observer, not the earlier XOR blind register or an assertion of score recovery from H.

---

# General-alphabet neutral probability is CLT rather than reciprocal Gamma exponent

Source S20bb: fe2b9b250bb45008c7d9d2570e4f202f08493d8d. Its proposal f_(1/b)(k)=(1/b)_k/k! for uniform b-ary comparisons is false. Fix b≥2, independent uniform outcomes r_ij∈{0,...,b−1}, reverse complementary r_ji=b−1−r_ij. Scores are sums. Perturb a pair by reversing its outcome r→b−1−r, conditioning on a nontrivial reversal if b is odd. The two named scores interchange, preserving the sorted multiset, iff the other win-point sums coincide. Thus exact probability is
b^(−2k) [z^{k(b−1)}](1+z+...+z^{b−1})^{2k}, k=n−2.
The two other-score sums are independent, and the difference of uniform outcomes is distributed as U+U'−(b−1).

At fixed b and k→∞, the one-dimensional lattice local central limit theorem (or Fourier inversion and expansion near θ=0) gives
√[3/(π k(b²−1))].
Indeed the single difference has variance (b²−1)/6 and span one; its characteristic function is |(1/b)Σ_{r=0}^{b−1}e^{irθ}|², strictly below one outside zero mod2π, with quadratic expansion 1−(b²−1)θ²/12+O(θ⁴). Gaussian integration of its k-th power proves the formula. For a uniformly selected alternate outcome r'≠r instead, external score equality shifts to external-difference value b−1−r−r'. This offset is bounded for fixed b so averaging the same local limit retains the same leading exponent and constant. Neither model gives k^{1/b−1} for b>2. A soccer 3-1-0 scoring rule is another model with nonconstant pair-score sum, not this one.

There is a genuine probabilistic meaning for the archive's formal f_a(k)=(a)_k/k!, 0<a<1: if X has Beta(a,1−a) distribution, then E X^k=B(a+k,1−a)/B(a,1−a)=f_a(k). Equivalently draw X once and conditionally flip Bernoulli(X) repeatedly, or use a Pólya urn with initial weights a,1−a. The probability of k consecutive successes is f_a(k), precisely an exchangeable, reinforced clock rather than a uniform finite alphabet. The recurrence f_a(k+1)/f_a(k)=(a+k)/(k+1) is its posterior success hazard. For a>1 the coefficients eventually exceed one, excluding this survival interpretation. This establishes an exact alternative model for the hypergeometric coefficients without assuming a universal alphabet law.

---

# Joint lognormal limit for strict and weak Hamilton counts on ternary comparisons

Source S20bc: df5ae1208c752eded9348b39ec24dc8c25bf20b1. Under uniform independent win/loss/tie comparisons let H_s count strict Hamilton paths (only wins), H_w count weak paths (win or tie). The weak graph always has a Hamilton path by orienting ties arbitrarily and applying Rédei; strict counts may vanish at finite n. Their expected counts are n!/3^(n−1) and n!(2/3)^(n−1). The following joint normalization law holds:
(H_s/EH_s,H_w/EH_w) ⇒ (exp(Z−1/2),exp(−Z/2−1/8)) with one standard normal Z. In particular strict Hamilton existence probability tends to one despite its exact finite counterexamples.

Proof. For either model let A_uv be the allowed-step indicator and p=EA_uv (1/3 or 2/3). For each unordered edge define centered symmetric X=(A_uv+A_vu)/(2p)−1 and antisymmetric Y=(A_uv−A_vu)/(2p), oriented in a reference order. By symmetry E X=E Y=E XY=0, and different edge variables independent. The normalized path expansion is over subsets of Hamilton-path edges, each factor 1+X±Y. Such a subset is a linear forest with m edges and c nontrivial components. Contracting the components shows its occurrence probability in a uniformly random permutation path is 2^c/(n)_m. A coefficient with selected Y edges is zero if some component has odd Y count; otherwise it has that occurrence magnitude with reference sign. Supports of X/Y monomials are orthogonal under the input law.

For each fixed m the dominant forest shapes are matchings, necessarily all X since single-edge components cannot contain Y. Their coefficient is 2^m/(n)_m. Nonmatching m-edge forests have at most 2m−1 vertices, only O_m(n^(2m−1)) supports, and coefficient O_m(n^−m), so their summed squared norm vanishes at each fixed m. For the whole tail put K=E X²+E Y²=1/p−1. The degree-m squared norm is at most K^m Σ_{|S|=m}P(S⊂random path)^2. For independent paths, condition on the first: any chosen m of its n−1 edges are present in the second with probability ≤2^m/(n)_m. Thus the squared norm ≤K^m binom(n−1,m)2^m/(n)_m≤(2K)^m/m!, a uniformly summable tail.

Consequently the normalized H differs in L² by o(1) from B_n=∏_{edges}(1+2X_e/n): its matching coefficient (2/n)^m is asymptotic to the required one, its nonmatching coefficients have vanishing fixed-m norm, and its own orthogonal tail is bounded by (2 Var X)^m/m!. This proves the proxy, not just a moment guess.

The logarithm of B_n is (2/n)ΣX_e−(2/n²)ΣX_e²+o(1) uniformly, since X is bounded and there are binom(n,2) factors. The independent CLT and law of large numbers give normal log limit with variance 2Var X and mean −Var X. In the strict model X=1/2 on either directed outcome and −1 on tie, so Var X=1/2. In the weak model X=−X_strict/2 on each edge, Var X=1/8. Applying the same CLT jointly and exponentiating gives exactly the stated pair. This is the uniform ternary model, not a conclusion for real-world ties or any fixed orientation sequence. Unlike pure binary tournaments (where X=0), the symmetric edge register survives at macroscopic fluctuation scale.

---

# Scheduled exterior operator: exact 24-phase ranks and the eight-phase seam

Source convo.md lines 1051–1400. The user-supplied discussion proposes a scheduled exterior forward operator D|n,ω>=|n+1,e_(n mod3)∧ω>, and octagonal phase U|n,ω>=z_n|n,ω>, z_n=exp(−i(2n+1)π/8). It gives a conditional silver-ratio lag strength. Here we make the phase domain and nilpotence explicit.

On n∈Z/24, both the octal angle and the ternary generator schedule are well-defined. Use the eight-dimensional exterior space Λ(F³) over any characteristic-zero field for ranks (or complex Hilbert space for norms). For k≤3 the consecutive generators are distinct on every start; wedge multiplication by their product has rank 2^(3−k), since precisely the basis subsets missing those k letters survive with distinct images. Each phase moves bijectively to n+k. Thus rank D^k=24·2^(3−k) for k=0,1,2,3, and rank D⁴=0. The exact nilpotent Jordan multiplicities are J₄:24, J₃:0, J₂:24, J₁:48, by second differences of the ranks. This is a scheduled square-zero creation mechanism, not the unscheduled sum of anticommuting generators (which squares to zero).

For the eight-position cyclic clock with e_(n mod3) defined via canonical representatives 0,..,7, the wrap breaks the generator schedule. At starts n=6,7 the third wedge repeats a generator, so D³ vanishes there; all other starts support it. Thus ranks are (64,32,16,6,0), Jordan multiplicities J₄:6,J₃:4,J₂:6,J₁:16. The eightfold phase alone loses a genuine ternary address that 24 retains. This is a concrete noncommuting-cut distinction, not a claim that a Bott period changes.

On a vacuum e_∅ at phase n, [U,D^k] gives (z_(n+k)−z_n) times a unit exterior vector if all k generator names are distinct, else zero. Restricting to odd k yields lag-one chord 2 sin(π/8) and lag-three chord 2 sin(3π/8), with ratio 1+√2 whenever k=3 is admissible. Larger k≥4 vanish. On the 24-phase register the ratio holds uniformly; on the eight-cycle it fails at the two identified seam starts. On the linear cut of eight labels it holds for starts n≤4 (no wrap). Note also D³ cannot be iterated on the same exterior state: (D³)²=0. To realize a chain 0→3→6 the internal grade must explicitly reset between interactions or use an enlarged register; simply drawing a path is not an action of repeated D³. The previous commuting cubic-energy model supplies a separate dynamical comparison, whereas this scheduled commutator gives the geometric silver ratio. Neither assigns measured development strengths or proves real/complex K-theory equivalence.


- [Sharp modular score mixing threshold at pi times square-root n/log n](https://github.com/eliottcassidy2000/each-problem/commit/ac8b589741e73a5b4ad46326f71510ff1a1fbc03)
- [General-alphabet neutral probability is CLT rather than reciprocal Gamma exponent](https://github.com/eliottcassidy2000/each-problem/commit/bbce7e69cf5156b2d69854fdbc72dcd993fa7a21)
- [Joint lognormal limit for strict and weak Hamilton counts on ternary comparisons](https://github.com/eliottcassidy2000/each-problem/commit/3f97a3e9c74571adac0861113001ff1abb6a3ce6)
- [Scheduled exterior clock](https://github.com/eliottcassidy2000/each-problem/commit/eda8ebae5400a5227f946e1bbfd8479b52630b2d)