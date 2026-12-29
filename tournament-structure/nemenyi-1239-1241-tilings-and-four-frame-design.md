# The one-return Hamilton tilings carry a Gaussian-binomial inversion law

Source [S20bs](https://github.com/eliottcassidy2000/math/commit/ea6bdc7ecb61c43b920c30295bbc49e805fe571b). In transitive order reverse a→b, with k=b−a−1 internal sites. With exterior SCCs fixed, a Hamilton path either is the original increasing order or uses b→a and is S in increasing order, b,a, complement of S in increasing order, for some S⊆{a+1,…,b−1}. Thus H=1+2^k. For the actual permutation inversion number I relative to the original increasing labels the *entire* distribution is
Σ_path q^I = 1 + q^(k+1) Σ_{r=0}^k [k choose r]_q.
Indeed the endpoint pair contributes one inversion and each internal site contributes exactly one with an endpoint. The only extra inversions are pairs i<j with i outside S,j inside S, whose generating function for fixed subset size is the Gaussian binomial (standard recurrence by the last indicator). This attaches a marked height to every tile, rather than just reading the total H.

Conditioned on using the return edge, E I=k+1+k(k−1)/8 and Var I=(3/16)binom(k,2)+(1/8)binom(k,3). For proof, each extra pair indicator (1−X_i)X_j, X_i iid fair, has mean1/4 variance3/16. Disjoint pairs independent. On each triple the three covariance terms are +1/16,+1/16,−1/16 according to shared first, shared last or middle. Summing twice gives the formula. At k=1 the three-cycle's 3 paths are one orbit of its C3 automorphism group; for k≥2 the return arc belongs to k cyclic triples while every other arc belongs to at most one; hence its directed endpoints are fixed, and the internal transitive order is fixed, and the entire tournament has trivial automorphism group. The rooted tiling count equals H for k≥2. Self-converse still requires the two exterior shores have equal length, as earlier transfer 1203 proved.

---

# A marked partial path has an exact signed fixed-tiling count

Source [S20bt](https://github.com/eliottcassidy2000/math/commit/2be8cdf498176fd92fb30d71903cd75786f8f3a8). The archive's equality Tilings·|Aut T|=H(T) is all-order: a labeling with fixed ascending path corresponds to a Hamilton path modulo Aut(T), which acts freely on every complete path (a permutation fixing its ordered vertex list fixes each vertex). Uniform labeled tiling equals uniform tournament conditioned on one named ordered Hamilton path. Therefore its isomorphism measure is exactly H(T)/E H times the ordinary uniform labeled class measure, and the tiling law can be debiased by acceptance 1/H. Its exact mean acceptance is 2^(n−1)/n!, since E H=n!/2^(n−1). To obtain uniform *unlabeled* classes instead, accept reciprocal tiling multiplicity, with mean A000568(n)/2^binom(n−1,2).

A useful new joint mark is an arbitrary system F of prescribed directed contacts (e.g. a whole path or a partial path). For site permutation π with no even cycle, its invariant tournaments consist of one independent binary choice per unordered-pair orbit. Let o(F) count distinct such orbits touched by prescribed contacts. If two propagated prescriptions disagree, fixed count is zero; otherwise it is 2^(c(π)−o(F)), proved by propagating each orientation around its orbit. Even-cycle π always has zero fixed count. The same rule for π·converse uses the compatible reversing cycle type and propagates a sign at each step. Thus a fixed marked tiling calculation depends on simultaneous consistency of physical orbit pins, not merely number of marked edges. The complete-path case explains exactly why the path labels are additional information and why Burnside's unmarked class weights cannot be substituted for tiling weights.

---

# Exact flip-edge orbit count and sharp asymptotic for simple metagraph edges

Source [S20bu](https://github.com/eliottcassidy2000/math/commit/ad0d83d121ac3d5aca29fcc04b9b512dcff2b227). Let M=binom(n,2), c(π) the unordered-pair orbit count, f(π) number of fixed sites. The number of orbits of *actual cube edges* under S_n (keeping parallel edges or loops in the quotient) equals
(1/n!) [Σ_{π all odd cycles} binom(f(π),2)2^(c(π)−1) + Σ_{π exactly one 2-cycle and all other cycles odd} 2^(c(π)−1)].
Proof: an invariant unordered cube edge has a fixed coordinate e. On every other orbit the tournament signs must be consistent. If π fixes the two endpoints of e singly, every site cycle must be odd; choose any two fixed sites. If it swaps the endpoints then that 2-cycle's antipodal orbit is the unique reversing orbit allowed, all others odd. The two free endpoint values of e define the SAME cube edge and give the exponent c−1. No longer even site cycle can work, since its reversed orbit has length>1. This is an exact orbit count, not the simple quotient's edge count.

For the simple metagraph G_n, a sharp leading asymptotic follows:
|E(G_n)| ~ M·2^(M−1)/n!.
Proof: call a labeled tournament good if every nonidentity π moves its mask by Hamming distance >2. For such a tournament its stabilizer is trivial, all M one-bit neighbors belong to distinct classes, and none is the original class. For fixed π, a specified displacement determines a sign recursion per edge orbit, with at most 2^c solutions; there are at most 1+M+binom(M,2) displacements of weight≤2. If t sites move, at most t/2 pairs within moved support are fixed, and every remaining pair touching the support lies in an orbit of length≥2. Thus M−c≥t(2n−t−2)/4. Sum polynomially many possible displacements times n^t 2^(−t(2n−t−2)/4) over t≥2 to get o(1): up to n/2 the tail decays exponentially in n, and beyond n/2 the deficit is Ω(n²). Good labels fraction 1−o(1), their orbits all have size n!, degree M, giving lower bound M(1−o(1))2^M/(2n!). The displayed edge-orbit Burnside formula gives upper bound with identity contribution M2^(M−1)/n! and negligible rest by the same deficit sum, using at most M times 2^(c−1) per permutation. This resolves the asymptotic simple-edge quantity, not an exact formula for all n. It also separates the source's finite width conjecture from the physically generic high-degree metagraph.

---

# The {2,4,8} prime-gap palette is a literal cube on the mod-24 wheel

Source: math/convo.md lines 3151–3500, twin displacement Fano line {11,13,23} and Fermat/Bott clocks. Let G=U(24), an elementary abelian group of size eight. Build an undirected marked graph on G: connect residues differing by ±2, ±4, ±8 modulo 24, with the edge labeled by the permitted absolute step. Each vertex admits exactly one neighbor of each label; all three move from one mod3 class to the other. Hence the graph is three-regular bipartite with shores of size four: it is K4,4 minus one perfect matching, exactly the cube graph. The missing matching consists of differences ±10. This uses cyclic modular distances, not arbitrary cube-coordinate Hamming distance.

Literal multiplicative displacements: gap2 uses 11 or 23; gap4 always multiplies by 5; gap8 always by 17; gap10 uses 11 or 23 in the complementary positions. The two displacement pairs satisfy 11·23=5·17=13 mod24. All four displacements are in the negative χ_{−3} affine plane, and span all three dimensions; the gap2 Fano line extensions alone preserve χ_3, but the full palette breaks that invariant. The actual directed positive-gap graph is not the undirected cube Cayley action: from z=0 (a≡1 mod3) only +4 is allowed, while z=1 permits +2 or +8. Counting two-step returns to z=0 gives +6 or +12. On the four residues 1,7,13,19, write a=1+6k, k mod4; these return steps are exactly k→k+1 or k+2.

Therefore the number of length-j two-step marked return words to the initial residue is
(1/4)[2^j+(-1+i)^j+(-1-i)^j+0^j],
with j≥1, by the four Fourier modes. Each word of positive-gap labels lifts to a distinct increasing path on the integer line; the modular return only says total gap is divisible by24. The k+1 rail consumes 6 in actual height and the k+2 rail 12, so the physical endpoint distribution after j pairs is 6(j+B), B∼Bin(j,1/2) on a uniform word. This separates exact finite return symmetry from prime adjacency. The mod24 wheel cannot by itself force an upper bound on consecutive-prime runs: a repeated two-step return can continue forever as an admissible residue path. Primes at higher moduli are an independent constraint.

This extends the previous mod24 nonlinear twin quotient with the entire requested {2,4,8} palette, and produces the cube through literal physical gap edges rather than the coincidence of an eight-element set. The Fermat-doubling periodicity of all nonzero residues is another exact symmetry; no finite-prime cutoff follows.


---

# Four physical projected tournament orbits are necessary and sufficient for a spherical 4-design

We extend the [two-orbit obstruction](https://github.com/eliottcassidy2000/each-problem/commit/294c894d65037524bd1421605328548840dff282) and distinguish this physical family from the peer's [0,±1 circulation rays](https://github.com/eliottcassidy2000/each-problem/commit/0bf99b9f68471dfb976861354430142040911c60), which need three orbits.

Use the same twelve canonical binary tournament masks, project y=(5I−BᵀB)x, normalize, then symmetrize by converse. A positive mixture of exactly four relabeling orbits r=0,2,4,8 with respective weights (675,1053,1183,289)/3200 matches the sphere in the six-dimensional cycle space through degree four. Antipodality gives odd moments. The covariance of each orbit is the cycle projector divided by 6 (the real circulation representation is irreducible, or use the same incident covariance argument from transfer 1229 since row sums vanish). For the fourth moments, exact full tensor replay: enumerate all 715 multisets i≤j≤k≤l from the ten physical arc coordinates, get integer moment sums of y_i y_j y_k y_l over all distinct relabelings. Let d_r=orbit size·||y||⁴, p_ij=5δ_ij−(BᵀB)_ij, W_r integer weights above. Check
Σ_r W_r M_r(i,j,k,l)/d_r = 3200(p_ij p_kl+p_ik p_jl+p_il p_jk)/1200.
All 715 rational identities checked with integer cross-products.

For necessity, three entries suffice: indices (0,0,0,0), (0,0,1,1), (0,0,1,4) in lexicographic edge order. Sphere numerators over 1200 are (27,11,−5). The table gives raw moments A,B,C over d:
| mask | d | A | B | C |
|---:|---:|---:|---:|---:|
| 0 | 300000 | 4920 | 2360 | 600 |
| 2 | 324000 | 7848 | 2984 | -2360 |
| 4 | 2028000 | 46776 | 20408 | -10920 |
| 5 | 324000 | 7848 | 2984 | -2360 |
| 8 | 3468000 | 97656 | 29048 | -7720 |
| 9 | 2028000 | 46776 | 20408 | -10920 |
| 10 | 3468000 | 74616 | 30328 | -14120 |
| 11 | 324000 | 7848 | 2984 | -2360 |
| 12 | 5292000 | 84024 | 52792 | -16680 |
| 40 | 1764000 | 35688 | 12904 | -5560 |
| 41 | 5292000 | 84024 | 46392 | -19880 |
| 76 | 1500000 | 15000 | 15000 | -5000 |
Form the integer residual vector v_r=(1200A−27d,1200B−11d,1200C+5d). Every distinct triple (220 tests) has nonzero determinant except those containing two of {2,5,11}, or both {4,9}, or one mask from {2,5,11} together with 0 and 10. The first two groups reduce to at most two distinct rows, already excluded. For the only remaining residual pattern, v_10 = 4 v_0 + 7 v_2, and v_0,v_2 are independent. No nonnegative nonzero combination of these three is zero (dividing by positive row denominators only rescales coefficients). Thus three orbits are impossible and four is sharp. This is a result about the projected tournament orbit bank; unconstrained orthogonal rotations or the simpler circulation-ray class are different.


- [The one-return Hamilton tilings carry a Gaussian-binomial inversion law](https://github.com/eliottcassidy2000/each-problem/commit/b338e04636c1e3f89ee44413bebae475bc4c8dc8)
- [A marked partial path has an exact signed fixed-tiling count](https://github.com/eliottcassidy2000/each-problem/commit/7da02eecccb167be9f33994d62cadd73d4fad72b)
- [Exact flip-edge orbit count and sharp asymptotic for simple metagraph edges](https://github.com/eliottcassidy2000/each-problem/commit/47838063496e2d4df644c93e44cbe537b15f64f8)
- [Corpus proof](https://github.com/eliottcassidy2000/each-problem/commit/6bf1353e0b96dc888298b76477175a0e0deea37a)
- [Four-orbit design](https://github.com/eliottcassidy2000/each-problem/commit/cdc29b269845fff2472b482176cb8c344d770e5d)