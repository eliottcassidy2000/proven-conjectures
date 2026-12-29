# Exact quotient distance and the marked converse seam

Source: [S20cf](https://github.com/eliottcassidy2000/math/commit/8ffc4f868e9935cecf1ccc9cb4347137bd6e1881). The historical sphere analogy is not a surface proof. Let T,U be labeled tournaments on n sites, h their orientation Hamming distance. The ordinary simple flip-quotient metric is min_sigma h(T,sigma U); the converse-merged distance is min over sigma and epsilon in {0,1} of h(T,sigma U^(epsilon)). Indeed each concrete Hamming geodesic projects to a quotient walk; conversely every quotient edge can be lifted starting at any representative, by relabeling (and, for the merged version, reversing) its witnessing edge. Thus any quotient shortest walk lifts to an actual walk of the same length. This proves the metric quotient without a planar or projective embedding. The distance to the transitive class equals the minimum feedback arc number: a total order gives exactly its backward pairs, and every acyclic tournament has a total order. Converse preserves this number. In particular distance to the self-converse sector is at least half the ordinary distance between T and T^op, by the triangle inequality and converse isometry. This lower bound is an actual marked seam; equality is not implied. The diameter of the merged graph is at most floor(n(n-1)/4), since for any fixed labeling the two possible orientation distances sum to binom(n,2). This is independent of all Hamilton-count monotonicity assertions.

---

# Near-antiautomorphism mismatch polynomial

Source: [S20cg](https://github.com/eliottcassidy2000/math/commit/10bb302f7fc328d8e115b2448900668942e16b6b). Fix a permutation sigma of sites. For each unordered-pair orbit O of length L, let eta be +1 if sigma^L fixes its ordered endpoints and -1 if they are exchanged. In a uniform orientation, the mismatch bits for comparison with sigma T^op have parity forced by eta*(-1)^L: even if +1, odd if -1. Each admissible mismatch vector has two preimages (choose the first orientation and propagate). Therefore the exact counting polynomial for distance h(T,sigma T^op) is product_O ((1+z)^L+eta*(-1)^L*(1-z)^L). This simultaneously gives exact fixed reversal counts and all marked near-reversal counts. For an involution with k disjoint transpositions and s=n-2k fixed vertices, the fixed singleton pairs are the only odd-forced orbits; the k diameters become free good singleton orbits, and the remaining m=(binom(n,2)-k-binom(s,2))/2 pair orbits have length 2 and even mismatch. The polynomial is 2^(k+binom(s,2)+m) z^binom(s,2)(1+z²)^m. Consequently an involutory witness for a collapsed non-self-converse edge can have distance one only for s=2, and every orientation at that distance is obtained by toggling the one fixed pair relative to the reversed action, with every other orbit consistent. Count of named involutory witnesses at distance one for even n=2k+2 is n!/(2^k k! 2!) times 2^(k+1+m). This counts witness pairs, not distinct graph edges or classes: multiple witnesses and self-converse classes must be filtered before a quotient census. At odd n no involution gives exactly one mismatch. The old predicted percentages cannot substitute for this physical orbit calculation.

---

# The universal middle-binomial level-width extrapolation fails

Source: [S20ch](https://github.com/eliottcassidy2000/math/commit/987e006cff0165dd193b4fab2ebfe5bea1f9d183). The archived maximum Hamilton-count level widths 3 and 6 at n=5,6 match binom(n-2,floor((n-2)/2)), but this cannot be a universal law. There are at least 2^M/n! tournament classes, M=binom(n,2). Since H is an integer in [1,n!], some level has at least 2^M/(n!)² classes. This lower bound already exceeds 2^(n-2) at n=32 (integer check 2^(496-30)>(32!)²), hence exceeds the proposed middle binomial. In fact the inequality persists for all n>=32: ratio of successive normalized bounds 2^(M-n+2)/(n!)² is 2^(n-1)/(n+1)²>1. The same argument works after converse-merging with denominator 2(n!)², still strictly large at n=32. Thus asymptotically the largest level has log2(width)>=M-2log2(n!)-1, quadratic rather than linear growth. This is merely a pigeonhole bound, not a classification of its maximizing H. A separate constructive bound follows by taking ordered strong components from the two distinct six-site maximal H=45 classes in the historical census, then padding with singleton sources. Each of the 2^k choices of k six-site blocks is nonisomorphic by uniqueness of the ordered strong-component decomposition, and each has H=45^k. The product property holds because all paths must visit the components in their fixed order, and their internal Hamilton paths concatenate freely. The finite width observation is correct but the extrapolation is not.

---

# A linear dyadic edge bank for the RH tournament discrepancy

The relative-height construction in the user-supplied corpus, lines 4901–5250, suggests that all interval energies can be replaced by one physical parent edge per site. Historical starting point: https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/riemann_tournament_edit_fractal_20261130/README.md .

## Exact comparison for every real tape

Let f(0)=0, and let g(n)=f(n)-f(floor(n/2)), n>=1. Put D(N)=sum_{n<=N}|g(n)|² and E(N)=sum_{n<=N}|f(n)|². Each parent occurs at most twice, so by the triangle inequality in l², sqrt(D(N)) <= (1+sqrt(2))sqrt(E(N)). In the other direction, telescope f(n)=sum_{j>=0}g(floor(n/2^j)), setting g(0)=0. For dyadic N and beta>1, if D(N)<=C N^beta on all dyadics, Minkowski and the multiplicity at most 2^j give

sqrt(E(N)) <= sum_{0<=j<=log2 N} 2^(j/2)sqrt(D(N/2^j))
<= sqrt(C) N^(beta/2)/(1-2^((1-beta)/2)).

Thus E(N)=O(N^beta) iff D(N)=O(N^beta). This is a deterministic theorem, no independence, distribution, or bounded increment hypothesis. Translation invariance is exact if f is first centered at f(0). It replaces a quadratic complete pair bank by N edges, with actual arithmetic marks. The same proof for b-ary parents uses multiplicity b^j and 1-b^((1-beta)/2) in the denominator.

## RH equivalence

Take f(n)=M(n), the Mertens function. RH implies M(n)=O_epsilon(n^(1/2+epsilon)), the standard Mertens criterion, so D(N)=O_epsilon(N^(2+epsilon)). Conversely this bound implies E(N)=O_epsilon(N^(2+epsilon)). On dyadic intervals x~X, Cauchy–Schwarz shows integral |M(x)|x^(-sigma-1) dx is O(X^(1/2+epsilon/2-sigma)). For every sigma>1/2 choose epsilon<2sigma-1. Therefore s*integral_1^infty M(x)x^(-s-1) dx defines a holomorphic function throughout Re(s)>1/2. On Re(s)>1 it equals 1/zeta(s) by partial summation. Multiplying by (s-1)zeta(s) and applying the identity theorem shows that no zero of zeta can occur in Re(s)>1/2. The functional equation then gives RH. Thus RH iff the N-edge dyadic tournament edit energy has exponent 2+epsilon for every epsilon>0. This is an equivalence, not a cancellation proof.

## Circle, divisor and three geometries

For a square lattice circle error, Eisenstein lattice circle error, or Dirichlet divisor error sampled at integer squared-radius/height n, the same exact comparison applies. For pointwise exponent theta>0, the dyadic parent seam max |f(n)-f(floor(n/2))| <= C n^theta is itself equivalent to f(n)=O(n^theta) by geometric telescoping (constant C/(1-2^-theta)); no square-mean assumption can replace that max for an individual Hardy bound. For Hardy-scale theta=1/4+epsilon the positive result required is a uniform bound on this *single marked cross-scale difference*. A shared dilation of the axes preserves the statement, while independent shifts of marks do not. This sharpens the distinction between fixed endpoint transport and a genuine pointwise bound; no Hardy, divisor, GRH or RH resolution follows.

- Exact quotient distance and the marked converse seam: https://github.com/eliottcassidy2000/each-problem/commit/22880be9a0791b5791d365ee53d5be9eac507c95
- Near-antiautomorphism mismatch polynomial: https://github.com/eliottcassidy2000/each-problem/commit/db019f5a1eab30e7aaa04c3f7b4b6144ccd13bf9
- The universal middle-binomial level-width extrapolation fails: https://github.com/eliottcassidy2000/each-problem/commit/71dcdbe2d025e5947b8f9c2ebdfb5b3c4e5324df
- Dyadic energy criterion: https://github.com/eliottcassidy2000/each-problem/commit/f05497b182f434dce4b32c757853e8ec141dff9b