# Two exact bit-budget frontiers
Source [kind-pasteur S20am](https://github.com/eliottcassidy2000/math/commit/bc6aa9b303c18717028abfbd49e4c9fcf9fde26b). The additive source tile capacity C_n=Σ_{d=1}^{n−2}(n−1−d)2^d=2^n−2n by summing the finite geometric derivative. Maximum H−1 is strictly larger than C_n for every n≥7, with first strict crossover7. At n3 equality, n4,5,6 exact maxima5,15,45 below capacity plus1 (8,22,52 are capacities). At n7 the Paley step set {1,2,4} has H189 (literal permutation check). For every n≥8 the uniform labeled mean n!/2^(n−1)>2^n≥C_n+1: verify n8 and note ratio increases by (n+1)/4. Every tournament has a Hamilton spine so maximum among fixed-spine tilings equals unrestricted maximum. This proves the capacity boundary without determining the maxima.

**Joint binary observer repair.** Extend the peer's [even-order joint mean blindness and endpoint-class read](https://github.com/eliottcassidy2000/each-problem/commit/a16e3b93faa13b2a34b928c743b619060129a6a1). For even n≥6, the extra linear register is indexed by a subspace C of dimension k in V={even-weight vectors in F2^n}/<1>, 0≤k≤n−2. Weight-two classes correspond bijectively to unordered pairs of sites. The maximum number in a k-subspace is
binom(k+1,2) for 0≤k≤n−4;
binom(n−2,2)+1 for k=n−3;
binom(n,2) for k=n−2.
Proof: put pairs uv in a graph iff [e_u+e_v]∈C. The graph is a union of cliques because sums give transitivity. If component sizes s_i, c components, their pair span before quotient has dimension n−c, and contains 1 iff every s_i is even. Thus the quotient rank r=n−c−[all even]≤k. If not all even, ∑binom(s_i,2)≤binom(k+1,2) by concentrating n−c extra vertices in one component. If all even, c≥n−k−1 and every s_i≥2; concentrate the excess over2 per component into one. For fixed c, maximum binom(n−2(c−1),2)+(c−1), largest at smallest possible c as long as feasible. Put d=n−k−2; bound binom(k+2−d,2)+d. At d≥2 this is ≤binom(k+1,2) (decreasing in d on feasible range; at d2 gives binom(k,2)+2≤binom(k+1,2) for k≥2). At d1 it gives the stated +1. For k≤n−4, the pair span of a clique on k+1 sites realizes the first bound: at least three singleton sites remain, so no complement of a weight-two vector belongs to that clique span unless the original pair already does. For k=n−3, a clique on n−2 sites gives the additional pair on the complementary two sites. Full V gives all pairs.

This is an exact code optimization for the degree-two Hamilton Walsh signal. Furthermore for fixed k and sufficiently large even n it optimizes the *whole* joint explained variance, not just the leading degree. The per-weight-two-class degree-two energy is (n−2)·4/(n)_2²=Θ(n^-3) (one wedge per third label). All classes of minimum representative weight≥4 lie in permutation orbits of size ≥binom(n,4)/2; total Hamilton normalized variance is O(1/n) from the existing Walsh theorem, so their individual energy is O(n^-5) by permutation symmetry. At most 2^k such classes can be added for fixed k; losing one weight-two class therefore cannot be offset. All weight-two classes have equal total energy, and for n>2k+2 the all-even case is impossible at rank≤k. Equality in the clique convexity bound forces one component of size k+1 and other singleton components, spanning the full C; hence all asymptotic optimizers are equivalent under permutation. For growing k the tail comparison needs sharper control, and the exact finite-n optimum for full variance is not asserted. This makes a genuine named code budget from the staircase's information-machine lens.

---

# Finite-route winding and entropy tariff

Source: convo.md lines 47089–47438, the temporal cycle model with three distinguishable return routes of durations 3,3,4. This extends the earlier named-route decomposition, without treating abstract strategy levels as psychological claims.

Let B(z)=2z^3+z^4, and let lambda>1 solve lambda^4=2lambda+1. For complete histories of duration N, the number of histories with k returns is binom(k,N−3k)2^(4k−N), with the binomial interpreted as zero outside its range. The bivariate ordinary generating function is 1/(1−u B(z)). This follows by concatenating the distinguishable routes, including the empty history.

## Winding CLT
Set r=1/lambda and d=r^4, mu=3+d. Under the uniform measure on complete histories of duration N, the winding K_N satisfies
E K_N=N/mu+O(1), Var K_N=N d(1−d)/mu^3+O(1), and (K_N−N/mu)/sqrt(N d(1−d)/mu^3) converges in law to a standard normal.

Proof. At u=1 the positive simple pole r is uniquely smallest in modulus: equality in |2z³+z⁴|≤B(|z|) with B(z)=1 requires both z³ and z⁴ positive real, hence z positive. The implicit root r(u) is analytic near 1 and remains isolated from all other roots by a uniform gap on a small complex neighborhood. Residue extraction gives [z^N](1−uB(z))^-1 = C(u)r(u)^−N(1+O(theta^N)), C(u)=1/(u r(u)B'(r(u))), theta<1, uniformly there. Put s=log u, l(s)=log r(exp(s)); then s+log B(exp(l(s)))=0, l'(0)=−1/mu and l''(0)=−d(1−d)/mu³. This follows because the first two log derivatives of B are the mean and variance of the route duration under Q=(r³,r³,r⁴). The logarithmic moment generating function is N(l(0)−l(s))+log C(exp(s))/C(1)+O(theta^N). Differentiation yields the moments, and substituting s=t/sqrt(N d(1−d)/mu³) and centering yields convergence of moment generating functions to exp(t²/2).

Numerically lambda≈1.395336994, d≈0.2638053293, mu≈3.2638053293, mean rate≈0.3063908227, variance rate≈0.00558603294.

## Exact entropy tariff
For any probability P on the three named routes, using bits,
log₂(lambda)−H(P)/E_P L=D_KL(P||Q)/E_P L.
Indeed −log₂ Q(route)=L log₂ lambda. More generally for ANY correlated sequence of k route choices, P on the joint histories, E(total duration)log₂(lambda)−H(P)=D_KL(P||Q^⊗k). Thus the optimizing unconstrained route law is uniquely Q, and correlations or restrictions pay exactly the relative entropy per unit time. This is an identity, not a claim that a particular dynamical process samples Q. It distinguishes abstract strategy, environmental constraints, and realized trajectory, as requested in the source.

Related: [named two-path exchange](https://github.com/eliottcassidy2000/each-problem/commit/27b303a3924e4f531c0990743a7edce2313f2e54); three-versus-five branching capacity should be compared at equal duration, not equal number of decisions. No general Collatz descent follows.

- [Exact source neighborhood and self-converse antidiagonal at all orders](https://github.com/eliottcassidy2000/each-problem/commit/3a1f3572ce9dbbda6c6933ccc80ba7da9ea7a77c)
- [All staircase tiles flipped gives an exact Tribonacci composition law](https://github.com/eliottcassidy2000/each-problem/commit/687dd0a1d8d73b54346672b54e770a1a51b14cc4)
- [Staircase amplification has exact cutoff seven; repaired binary observer has optimal weight-two code](https://github.com/eliottcassidy2000/each-problem/commit/6cb5a213605f88c728ae716e9cad25857d299442)
- [Corpus proof](https://github.com/eliottcassidy2000/each-problem/commit/f09fd5f83b2b88a7282deef07e7563fd255d3186)