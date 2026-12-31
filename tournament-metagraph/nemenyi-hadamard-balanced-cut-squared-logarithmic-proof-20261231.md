# Balanced tournament-metagraph cuts have order V log² n

Joint result: Hadamard's signed vertex-block Fourier restriction and Nemenyi's induced-certificate upper bound, orbit transfer and independent audit. Scope: fixed macroscopic cut size, ordinary and converse-merged simple metagraphs. This is not an unrestricted Hamilton-path extremum or a normalized expander theorem.

Let G_n be the simple graph of tournaments up to ordinary isomorphism, or up to isomorphism and converse, adjacent by reversing one arc. Write V=|G_n|, M=binom(n,2). For every fixed 0<alpha<=1/2,
min_{|S|=floor(alpha V)} |boundary S| = Theta_alpha(V log² n).
Normalized conductance restricted to that cardinality is Theta_alpha(log² n/n²).

The earlier [upper and KKL lower bounds](https://github.com/eliottcassidy2000/each-problem/commit/c5b3a5c99366364da35262d10d7b85b06659b6c0) left one logarithmic factor. This proof closes it without assuming monotonicity of tournament properties.

## Signed-invariant Boolean influence theorem

On the uniform orientation cube let f take values ±1 and be invariant under all vertex permutations (which act as signed permutations of the physical pair coordinates). Put I_e=Pr[f(x) != f(x^e)], I=sum_e I_e. Then for an absolute c>0,
I >= c Var(f) log² n.

Proof. Choose a uniform vertex block B of size b=floor(sqrt(n)). Leave free exactly the arc coordinates with at least one endpoint in B; fix all remaining coordinates to independent fair bits. Let g be the restricted Boolean function, J=sum I_e(g), and W its Fourier mass on levels 1 through d, where d=floor(log b/(8 log 3)). For n large b>=3,d>=1. Because permutations of B fix all exterior-exterior coordinates, g is invariant under their signed action. Every free-coordinate orbit has at least b members: internal orbit size binom(b,2), exterior-to-B incidence orbit size b for each exterior vertex. Signs preserve flip probabilities, so max I_e(g)<=J/b.

Use Bonami–Beckner hypercontractivity at rho=1/sqrt(3), from L^(4/3) to L² ([Bonami, 1970](https://numdam.org/item/AIF_1970__20_2_335_0/)). The discrete derivative D_e g=(g(x)−g(x^e))/2 has values 0,±1 and Fourier coefficients those of g on sets containing e (others zero). Thus the sum of its squared Fourier coefficients on levels <=d is at most 3^d I_e(g)^(3/2). Summing over e covers every nonconstant coefficient in W at least once, giving
W <= 3^d J sqrt(J/b).
If J<=sqrt(b), this is <=b^(-1/8)J, since 3^d<=b^(1/8). If J>sqrt(b), W<=1<=b^(-1/2)J. Hence uniformly W <=b^(-1/8)J. Averaging the frozen fair bits preserves the influence of every retained coordinate; each coordinate is free with probability at most 2b/n. Therefore E W <= (2b/n)b^(-1/8)I.

Next put K=floor(d²/2). Regard any nonempty original Fourier support F of at most K physical edges as a simple graph on its nonisolated endpoints. At least one vertex v has degree in [1,d], because minimum nonisolated degree d+1 would force at least d+2 nonisolated vertices and more than d²/2 edges. There are <=2K nonisolated vertices. The random block meets this support's vertices only at v with probability at least
(b/n)[1−(2K−1)(b−1)/(n−1)] >= b/(2n)
for all sufficiently large n. On that event the restriction retains precisely the edges of F at v and hence a nonempty support of size <=d. Averaging over frozen fair signs eliminates cross terms from different original supports: the restricted coefficient of A is the sum of original coefficients on A union C multiplied by the characters on frozen C, which are orthogonal. Consequently every such original squared coefficient is counted in E W with probability at least b/(2n). Therefore
sum_{1<=|F|<=K} hat f(F)^2 <=4 b^(-1/8) I.
Parseval for derivative energies gives sum |F|hat f(F)^2=I, hence mass above K at most I/(K+1). Combine:
Var(f) <= [4 b^(-1/8)+1/(K+1)] I = O(I/log² n).
This is the claimed influence bound, with no monotonicity hypothesis. All steps also apply to the additional converse invariance.

## Transfer and matching upper bound

Lift the chosen alpha-class indicator to ±1. Its variance stays bounded below by a positive alpha-dependent constant, since all but an exponentially small fraction of labelled boards and classes have no nontrivial group near-symmetry within two physical edits. Full orbit transfer proof: [S233 weighted quotient](https://github.com/eliottcassidy2000/each-problem/commit/b5f349fc37b5bcaadb0b5a6e091b8a7e2c1c751e), [S235b](https://github.com/eliottcassidy2000/each-problem/commit/c5b3a5c99366364da35262d10d7b85b06659b6c0). Number of physical crossing edges equals 2^(M−1)I. Discarding all edges meeting exceptional boards loses at most M*2^M exp(−Omega(n)), negligible. Every remaining edge orbit has size |group| and does not collide with a different orbit in the simple quotient. As V~2^M/|group|, the lower bound is Omega_alpha(V log² n).

For the matching upper bound let k=ceil(2 log_2 n+5). List all induced k-tournament types, converse-merged when applicable, and mark a tournament if it contains one type in an initial list segment. Adding one type increases uniform labelled mass by at most 2(n)_k 2^(-binom(k,2)) <=2 n^-4. Empty/full list gives 0/1, so choose the first segment reaching alpha. Its class fraction differs from alpha by O(n^-4), using exponential exceptional-class control. Each positive tournament has a literal k-site certificate: only its internal binom(k,2) arcs can individually destroy that chosen witness. Thus at most that many distinct neighbors leave the marked set, even at exceptional classes. Adjust cardinality to exactly floor(alpha V) by moving O(V n^-4+1) vertices, costing at most M each. Total boundary <=(2alpha+o(1))V(log_2 n)^2. Finally macroscopic side volume is asymptotically M times its cardinality because the exceptional fraction is exponentially small, yielding the asserted conductance scale.

Independent analytic audit checked orbit sizes, derivative normalization, both restriction cases, probabilities, conditional coefficient orthogonality and quotient transfer. We rely on the classical hypercontractive inequality, not unverified claims in a graph-threshold preprint. For contrast, the [sharp minimum certificate-size barrier](https://github.com/eliottcassidy2000/each-problem/commit/4d0931218702b2b36ea491a8bb8430c8c1c841cb) gives the same squared-log scale but cannot by itself prove the influence lower bound. The very-small-set conductance and full spectral gap remain separate questions.
