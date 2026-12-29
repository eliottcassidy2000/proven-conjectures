# Pochhammer flip fraction measures a boundary, not compression entropy

Archive source: https://github.com/eliottcassidy2000/math/commit/c852b9fb7b006907191b440d1cea24d80f9a1db0 (S196).

Let a uniform labeled tournament have M=binom(n,2) independent fair bits and sorted score multiset D. A flip preserves D exactly when the winner's outdegree is one larger than the loser's: otherwise replacing the pair (a,b) by (a−1,b+1) changes its multiset. Conditional on the named arc orientation, this is equality of independent Bin(n−2,1/2) external scores. Thus the exact probability is f_k=binom(2k,k)/4^k, k=n−2. Expected number of preserving flips is M f_k.

This does NOT measure the bits conditioned on D. The entropy identity H(T|D)=M−H(D) is exact. There are at most binom(2n−1,n) sorted multisets of n integers in [0,n−1], via stars and bars; hence H(D)≤log₂ binom(2n−1,n)<2n. In particular H(T|D)≥M−2n and its fraction tends to ONE, not zero. Every uniquely decodable representation preserving the uniform labeled board given its score class has expected conditional length ≥H(T|D). Even for unlabeled boards, H([T]|D)≥M−log₂(n!)−2n because each isomorphism class has at most n! members. The implication of the archived boundary asymptotic for near-optimal lossless compression is therefore false, without changing its exact Wallis count.

A named score vector also carries at most n log₂ n bits, so even retaining all named scores cannot compress a uniform tournament by an asymptotically nonzero fraction. This distinguishes local neutral moves, global fibers and information content. No claim about lossy Hamilton observer compression.

---

# A positively correlated exchangeable arc model retains the Wallis pi constant

Archive source: https://github.com/eliottcassidy2000/math/commit/cb648f61698f5e6b1bd303088244598ca12c708f (S197).

Fix two named endpoints and k outsiders. Choose P uniformly on [0,1]; given P, let the 2k endpoint-to-outsider bits be independent Bernoulli(P). The designated endpoint arc is fixed, all remaining arcs arbitrary. Distinct marked bits have covariance Var(P)=1/12 and correlation 1/3. The sorted score-preserving flip is still precisely equality of the two marked external scores.

Integrating the conditional tie probability yields
g_k = Σ_{j=0}^k binom(k,j)^2 ∫_0^1 p^{2j}(1−p)^{2k−2j} dp
= (k!)²/(2k+1)! Σ_j binom(2j,j)binom(2k−2j,k−j)
= 4^k(k!)²/(2k+1)! = 1/((2k+1) f_k).
The convolution follows by squaring (1−4z)^(-1/2). Consequently (2k+1) f_k g_k=1 exactly and g_k~sqrt(pi)/(2sqrt(k)). In the correlated model pi occurs in the numerator rather than the denominator. The covariance cancels in the *difference* of the two external scores conditional on P, yet mixing changes its unconditional local density.

The same result gives an exact duality with the fair independent Pochhammer law. The archived assertion that correlation removes pi is false; the essential question is the local limit law and its mixture, not independence alone. No claim that the latent model is vertex-exchangeable beyond the marked endpoint/outsider experiment.

---

# Disjoint marked score-neutral flips have an exact sign-changing covariance

Archive source: https://github.com/eliottcassidy2000/math/commit/423aa57e90f4d7c044c711750e93501f13f0b694 (S198 hidden circles).

For a uniform independent tournament on n=k+4 sites mark two disjoint unordered pairs. Let I,J be their respective sorted-score-preserving reversal indicators on the original board. Both events are equality of outside scores; their actual marked internal arcs do not matter. The four cross arcs are bits x,y,z,w (first pair rows, second pair columns); their contributions to the two external differences are x+y−z−w and y+w−x−z. Of 16 patterns four give (0,0), eight give (±1,±1), and four give (±2,0),(0,±2). Outside the four marked sites the difference sums are independent.

Set f=binom(2k,k)/4^k, r=k/(k+1), s=k(k−1)/((k+1)(k+2)). The return probabilities at displacement 0,1,2 are f,fr,fs. Hence E[IJ]=f²(1+2r²+s)/4 and E[I]=E[J]=f(3+4r+s)/8=f_{k+2}. Subtraction gives
Cov(I,J)=f²(7−8k−8k²)/(16(k+1)²(k+2)²).
It is positive at n=4, negative at every n≥5, and asymptotic to −1/(2pi k³). Thus even fully independent input bits give correlated local tie events, with a sharp sign change at the four-to-five boundary. This exact second-moment correction uses the named 2×2 cross block, not a Gaussian approximation. The formula is for two disjoint pairs on the same original board, not successive flips or overlapping pairs.

---

# Full Moore binary clock: parity distinguishes a projection from a two-cycle

Corpus reference: user-supplied convo.md lines 13651–14000. The cited even-parity clock and spectral divisibility are the starting point. This is an independent extension, not a proof of degree 57 existence.

Let A be the adjacency of a nondegenerate diameter-two Moore graph of odd degree d and order n=d²+1. On the full binary space A²+A=J, AJ=JA=J, J²=0 (n even). Thus A³=A and A²−A=J. For every odd-weight input x, Ax and A²x differ by the all-one vector and are interchanged by A. Every even-weight input is fixed after one tick. This is exact, with no genericity assumption. The full clock has a two-cycle on *every* odd tape after the first tick even though the even chart is idempotent. There are 2^(rank(A)−2) two-cycles: odd image vectors number 2^(rank(A)−1), and each orbit has size two. On the augmentation lattice the distinct mod-2 roots 0 and 1 give rank r=5,21,1729 at d=3,7,57 respectively (last conditional), using the already derived multiplicities. The full rank is r+1 because odd inputs map to odd outputs. Hence the exact number of genuine periodic pairs is 2^(r−1), giving 16 for Petersen and 2^20 for Hoffman–Singleton. The full binary Jordan form has one size-two block at eigenvalue 1, r−1 size-one blocks at 1, and n−r−1 blocks at 0: the rank of J is exactly one.

For d=2, n=5 odd, split the constant line and augmentation directly; A=0 on constants, and A²+A+I=0 on augmentation. Every nonzero augmentation vector has period three, giving five three-cycles, plus the zero fixed point. Thus the degree 2→3 transition on full tapes is a 3-clock to a 2-clock, not 3→1 unless the observer imposes even parity. The 3-adic analogue for Petersen can be read using the edge-incidence matrix B of K5, whose 2-subsets are the Petersen vertices. A=J+I−BᵀB; over F3 on augmentation, (A−I)²=0 since BBᵀ=3I+J. B has rank5 (a relation on rows must have c_i+c_j=0 for every pair, forcing all zero); it sends augmentation onto the 4-dimensional sum-zero shore, and Bᵀ is injective. Consequently rank(A−I)=4 there, with four size-two and one size-one Jordan block. The cubic-period clock is therefore unipotent in characteristic 3 on Petersen, distinct from its characteristic-2 involutive defect.

---

# Lucas law for the excess-one regular carousel layer

Let n=2k+1, carousel arcs have clockwise step 1,...,k. Relative to natural linear order the reversal cost of a directed cycle of length ell and winding w is ell−2w (w wraps). For a regular board, changed arcs form a balanced directed graph and split into directed cycles. Since wn≤k ell, each cycle costs ≥1. Excess exactly one means one cycle with ell=2w+1, 1≤w≤k. Its steps k−d_i have nonnegative d_i summing k−w. Every such word closes and has no repeated vertex, since a repeat would split into positive-cost closed walks. Rooting gives n/ell * binom(k+w,2w).

Put r=k−w. This equals n/(n−r) binom(n−r,r), the count of r disjoint dimers on a labeled n-cycle: mark one of n−2r monomers, choose its position, weakly distribute r dimers in its successive monomer gaps, then divide by n−2r. This is an enumerative equality, not an asserted equivariant bijection. The absent r=k stratum has n tilings and corresponds to forbidden w=0. Let I_n(z)=trace([[1,z],[1,0]]^n), the cyclic independent-set polynomial. I_n(1)=L_n, the Lucas numbers. The winding enumerator is y^k I_n(1/y)−n; total exactly L_(2k+1)−(2k+1). Counts k1..8 are 1,6,22,67,188,508,1349,3554.

Under the uniform one-excess board law, r/n→(5−sqrt(5))/10 and w/k→1/sqrt(5) in probability. The mgf for r before deleting r=k is I_n(e^t)/I_n(1); the larger eigenvalue (1+sqrt(1+4z))/2 dominates analytically near z=1. First two log derivatives give mean n(5−sqrt(5))/10 and variance n/(5sqrt(5)), up to exponentially small errors with polynomial prefactors; deleting r=k also contributes only exponentially small errors. Chebyshev gives concentration. This concerns all regular one-excess boards, not arbitrary larger cost or a Hamilton extremum.

- Pochhammer flip fraction measures a boundary, not compression entropy: https://github.com/eliottcassidy2000/each-problem/commit/df838a216d055d55206a1ffa1aa3b78fd72f6c03
- A positively correlated exchangeable arc model retains the Wallis pi constant: https://github.com/eliottcassidy2000/each-problem/commit/e948bf90198affbb6d931e022db1e776c51cc784
- Disjoint marked score-neutral flips have an exact sign-changing covariance: https://github.com/eliottcassidy2000/each-problem/commit/0671d3c0599ab713a54a70295284c5bfc218ce54
- Full Moore clock: https://github.com/eliottcassidy2000/each-problem/commit/c81abd319201b7f523950ea8a086854508823f68
- Lucas winding: https://github.com/eliottcassidy2000/each-problem/commit/676fa708110f80947741eaecc98a02f63446d390