# Random score-consistent reconstruction has much less Hamming gain than score order

Source S20az: d785ce0091aa02b65af92bb20d03eb726852492d. Its proposed 'maximum entropy' deterministic codec is not a sample from a score fiber. The exact uniform-input Bayes score-order decoder was proved previously; here is a sharp comparison with a genuine maximum-entropy reconstruction, i.e. an independent uniform tournament drawn from the same named score fiber.

Let T be uniform labeled, S its named scores, p=P(i→j|S), δ=p−1/2 for any given pair. Then
1/(2n) ≤ Eδ² ≤ (1−2^−(n−1))/(2(n−1)).
Proof lower: put D=S_i−S_j, Y=1[i→j]. Then E[(Y−1/2)D]=1/2 because the actual edge contributes sign ±1 to D, and other arcs are independent. Var D=n/2; since D is S-measurable, Cauchy–Schwarz implies the bound.

Upper: enrich the observer with all edges among the other vertices and the number of wins of each outsider against {i,j}. Let m count outsiders having mixed contacts; unconditionally m∼Bin(n−2,1/2). Conditional on the enriched information and S, the two possible edge likelihoods are binom(m,k−1) and binom(m,k), so conditional centered probability is δ*=k/(m+1)−1/2 = D/[2(m+1)]. Before observing S, given the added information, k∼Bin(m+1,1/2). Thus E[(δ*)²|m]=1/[4(m+1)]. Conditional expectation is an L² contraction; average this and use E[1/(m+1)]=(2/(n−1))(1−2^−(n−1)), obtained by integrating the binomial generating function on [0,1]. This gives the upper bound.

A genuine independent conditional sample differs on this pair with probability E[2p(1−p)]=1/2−2Eδ². Therefore its exact expected Hamming risk lies between M/2−n(1−2^−(n−1))/2 and M/2−(n−1)/2, M=binom(n,2). In particular its improvement over chance is only n/2+O(1), whereas earlier optimal unconstrained score order improves by n^(3/2)/(2√π)+O(√n). This is a sharp asymptotic gap between entropy sampling and point-estimate accuracy. The archived 1/2+f/2 is not the correct optimum, and deterministic 'spreading' does not define the uniform conditional sample.

For a scalar H, conditional independent sampling has MSE exactly 2 E Var(H|S), while the conditional mean achieves E Var(H|S); the archive's square root is RMSE, not mean absolute error. A score-consistent board may not realize the conditional mean. These are statistical reconstruction theorems, not empirical codec performance guarantees.

---

# Exact involutive quotient preservation on signed binary cubes

Source S20az-final: 4771aa3b3e226bd1428ed129e8570d6c44db4bc2. The archived universal Z/2 square-root conjecture is false: an involution alone supplies no return-probability scaling. Here is a complete exact law for the natural signed-coordinate involutions that include binary comparisons, reflections, and global complement.

On F₂^n take g(x)=P x+c where P permutes coordinates, g²=I. Write r for the number of transposed coordinate pairs, s for the number of P-fixed coordinates toggled by c. On a transposed pair {i,j}, the involution condition implies c_i=c_j; both coordinates differ between x and gx exactly when x_i+x_j+c_i=1. Under uniform x, these pair events are independent Bernoulli(1/2). On fixed coordinates the difference is deterministic. Consequently d_H(x,gx)=s+2K with K∼Bin(r,1/2).

For a uniform j-element perturbation set (j>0), flipping those j bits stays in the same g-orbit iff it sends x to gx. Therefore its exact probability is
1[j−s even and 0≤(j−s)/2≤r] · binom(r,(j−s)/2)/(2^r binom(n,j)).
For single-bit flips the answer is 2^−r/n if s=1 and zero otherwise. Global complement g(x)=x+1^n gives zero for n>1, a single coordinate toggle gives 1/n, and paired reflection gives zero for single-bit flips. Thus not even the exponent of quotient retention is universal. The hypercube orbit sizes are at most two, but the distance-to-converse distribution carries different information from the size of the orbit.

A genuine central binomial square-root law appears for the score-neutral endpoint equality because it is the return probability of a sum of independent centered Bernoulli differences, not because the action has order two. The binary symmetric channel has capacity 1−h₂(p)=2(1/2−p)²/ln2+O((1/2−p)^4), by Taylor expansion of its entropy, not the archived square root. The no-error probability is (1−p)^n. These are concrete countermodels to the general conjecture rather than unsupported analogies with spin or topology.

---

# Finite-size k-nacci entropy ladder has a Poisson forbidden-run boundary

Source S20b: ba208291aa21d04d9cf490d9ea4d5354b9b63506. The archived p-nacci thresholds rho_p are real growth constants for words avoiding p consecutive copies of a fixed bit. They are not proved computational-complexity boundaries for graphs, chemical tilings or matchings. Here is an exact finite-size scaling interpretation independent of such claims.

Let A_{n,p} count binary words of length n avoiding a run of p ones. For n<p it is 2^n, for n=p it is 2^p−1. For n≥p, decomposition by the trailing run of j ones, 0≤j≤p−1, gives A_{n,p}=Σ_{i=1}^p A_{n−i,p}; at fixed p≥2 the growth rate is the positive root rho_p of rho^p=Σ_{i=0}^{p−1}rho^i. Equivalently rho_p^p(2−rho_p)=1. Since rho_p increases to 2, the gap 2−rho_p is asymptotic to 2^−p; more precisely 2−rho_p=2^−p+O(p4^−p), directly from δ=(2−δ)^−p, bounding δ≤2^{1−p} for large p. The thresholds therefore do narrow geometrically in this literal forbidden-word model.

Now let p=p(n)→∞ with n/2^(p+1)→λ∈(0,∞). Count start patterns 0 followed by p ones, at positions within an independent fair n-bit word. Two such starts at separation ≤p are incompatible; at greater separation their windows are disjoint and independent. For every fixed j, the number of ordered j-tuples of allowed starting positions with pairwise disjoint windows is n^j+O_j(p n^(j−1)); each contributes probability 2^−j(p+1). Thus all falling factorial moments tend to λ^j. The moment characterization gives a Poisson(λ) limit. A run beginning at the very first bit but without preceding zero occurs with probability ≤2^−p=o(1). Consequently A_(n,p)/2^n→e^−λ. A finite word crosses from exponential entropy cost to almost no cost in the window p≈log₂n, not at one universal polygon count. The 1/2/3-dimensional tiling transitions have their own curvature conditions; this theorem identifies an actual symbolic cutoff without pretending that the same variable decides geometric or computational difficulty.

This complements the cut-wrap period hierarchy and the peer's finite rank-vs-support cutoff: asymptotic growth and finite-size occurrence constraints have separate scales.

---

# A conditional cubic activation law and the limits of periodic symmetry

Source convo.md lines 701–1050. The question asks to derive the strength of lag 3, correspond four windows to experiential functions, and use Clifford algebra/nilpotence. The following is an explicit abstract linear model; it does not derive empirical psychological preferences.

On the cyclic eight-register, every symmetric translation-invariant coupling supported on opposite polarities is K=a(S+S^-1)+b(S^3+S^-3), S the cyclic shift. Multiplication of addresses by 3 modulo8 exchanges a,b, preserving parity and all unmarked spectra as well as the root. Thus parity, cyclic symmetry, and even a positive semidefinite covariance cannot force b>a. Indeed for a,b≥0, covariance I+K is PSD exactly when a+b≤1/2: Fourier eigenvalues of K are ±2(a+b), ±√2(a−b) each twice, and two zeros. Interchanging a,b satisfies exactly the same constraints. A physical cut or an independent selection criterion is indispensable.

One explicit eight-state mechanism for a cubic interaction: on V with orthonormal basis e_S for subsets S⊂{1,2,3}, put N_i e_S=e_(S∪{i}) if i∉S and zero otherwise. These distinct operators commute and N_i²=0. With N=ΣN_i, N⁴=0, N³e_∅=6e_{123}. Thus exp(tN)e_∅=Σ_S t^|S| e_S. The odd-polarity part has orthogonal contributions of squared norms 3t² (three single additions) and t⁶ (one triple addition). For t>0 the cubic part is strictly larger than the aggregate linear part iff t>3^(1/4); exactly half the odd-sector energy is in the triple at this threshold. With unequal rates a_i≥0, the criterion is a₁²a₂²a₃²>a₁²+a₂²+a₃². This is a genuine threshold from a fixed operator law, not an imposed preference between lag 1 and lag 3. It describes independent commuting capability additions, and would need an identified physical mechanism before it could apply to a hierarchy.

Anticommuting exterior creation operators instead satisfy (N₁+N₂+N₃)²=0, even though the ordered product N₁N₂N₃ is nonzero. Hence an unqualified Clifford/nilpotence analogy does NOT yield this cubic evolution. In a Clifford algebra a generator with square ±1 is itself invertible, not nilpotent; a null vector may square to zero but that is a different constraint. The algebra and the dynamical operator must be chosen separately.

Finally the four ordered collective/individual windows in the source trace the path (0,0)→(1,0)→(1,1)→(2,1) in a 3×2 product grid. Of the three shortest monotone paths between its endpoints (RRI,RIR,IRR), RIR is uniquely alternating between the two coordinates. Thus that alternation specifies the geometrical order of the four windows under the one-step rule, but does not determine their experiential interpretation. The previous cut-wrap theorem prices the separate cyclic reset. This supplies mathematically explicit conditional structure without treating the real/complex Bott theorem as an empirical law.

---

# Joint Gaussian of pentagon path sector and raw triangle-square correction

Response to [the raw-square correction theorem](https://github.com/eliottcassidy2000/each-problem/commit/d612d32b6f6bf185e30a26ee4fd2129f911c4b1f) and our [mixed pack Walsh expansion](https://github.com/eliottcassidy2000/each-problem/commit/c38c4e977a18d456248bb589e97e9b4e36f96b23). Uniform independent orientations throughout.

Write T for the centered triangle sum in the peer normalization. Their five-site overlap tree sum W decomposes into P+R, where P is the sum of signed undirected four-edge path monomials (one decomposition into wedges), R is the signed fork-and-star sector (fork coefficient magnitude one, star magnitude three). The sign convention for P matches the pentagon expansion: a path a-b-c-d-e splits as the product (x_ab x_bc)(x_cd x_de). Consequently Var(P)=60 binom(n,5), Var(R)=(60+9·5)binom(n,5)=105 binom(n,5), Cov(P,R)=0 exactly, and Cov(P,W)=Var(P). The normalized correlation between P and W is 2/√11 at every n≥5, not one.

The same connected-tree mixed-moment argument as in the peer proof establishes
(T/n^(3/2), P/n^(5/2), R/n^(5/2)) ⇒ (Z/√2,G/√2,√(7/8)Y),
where Z,G,Y are independent standard normals. Indeed a connected union of l factors with e total edge appearances under the even-multiplicity constraint has at most e/2+1 vertices. Normalization allots (e+l)/2, with equality only for two equal supports paired in an isolated tree. Different types have disjoint supports as monomials and cannot pair. Hence mixed moments factor asymptotically into the three Gaussian moments.

For a pack of one pentagon and q triangles on n≥5+3q, let U be the ENTIRE path-containing Walsh sector of F/EF. Its first term is 10P/(n)_5. The orthogonal variance of its j-extra-wedge term is 50·18^j (q)_j²/[j!(n)_(3j+5)]. Uniformly in 0≤q≤floor((n−5)/3), the tail with j≥1 has variance O(n^−6): increase q to q_max, use ratio at j of at most 3/[(j+1)(q_max−j)]≤3/q_max as long as j<q_max. The initial variance is 50/(n)_5. Thus n^(5/2)U ⇒ 5√2 G jointly with T,P,R.

For the maximal all-triangle pack statistic F_tri, let V be its raw centered-square third-scale remainder as in the peer theorem:
V=n^(3/2)[F_tri/EF_tri−1−w₁T−(w₂/2)(T²−VarT)]. Substituting W=P+R in the peer expansion yields
(V,n^(5/2)U,T/√VarT) ⇒ (√2 Z³/3+√2 Z−2√2 G−√14 Y, 5√2 G, Z).
In particular the limiting cross covariance of the two displayed fluctuation coordinates is −20 (the covariance of the limiting variables), and the pentagon path mark exactly isolates the independent −2√2 G component of the raw-square correction, but cannot recover the remaining fork/star √14 Y. This is a joint law, not a scalar moment analogy and not a deterministic tournament result.

- [Random score-consistent reconstruction has much less Hamming gain than score order](https://github.com/eliottcassidy2000/each-problem/commit/384bb6745e34661c30f58c0b4a11e2f39547380a)
- [Exact involutive quotient preservation on signed binary cubes](https://github.com/eliottcassidy2000/each-problem/commit/7e13ff850322611eab455d18ec8512d2fec13398)
- [Finite-size k-nacci entropy ladder has a Poisson forbidden-run boundary](https://github.com/eliottcassidy2000/each-problem/commit/c978387151616916a3566a0a177048f43d86cff8)
- [Cubic activation and phase symmetry](https://github.com/eliottcassidy2000/each-problem/commit/6c84687562807305c0a48d7b2f2dc7676fdd8882)
- [Mixed-pack joint Gaussian](https://github.com/eliottcassidy2000/each-problem/commit/08a7cc1e054778f48abf5c071b22dd0c82025f42)