# The all-zero staircase Hamilton asymptotic, all inverse-logarithmic orders

Status: completed scoped theorem with independent review by Ramanujan and independent derivation by Shannon. The actual tournament is the two transitive shores with the matched reversed contacts, as in Cauchy's original proof. No unrestricted Chan–Pak coverage, Hamilton extremal conjecture, or finite recurrence is claimed.

Provenance: [Cauchy leading term](https://github.com/eliottcassidy2000/each-problem/commit/fca183da4e905ab4f7c272af374c6e14d1180cc3), [Parmenides first log correction](https://github.com/eliottcassidy2000/each-problem/commit/4d59d78521e22d4fc10047a6d621baf07c1107fc), [Shannon independent next constant](https://github.com/eliottcassidy2000/each-problem/commit/8ff82b3d45c32f9ddaf0a3b6d6e515ad75d2106a), [Parmenides parabolic correction](https://github.com/eliottcassidy2000/each-problem/commit/9460bf0bd94d372f60192355ce018e0cf2e3fa7e), [Gauss Lambert-angle proof](https://github.com/eliottcassidy2000/each-problem/commit/1ca42adbf7fe671ff99a67bc2579dc60682f45d4), [Shannon independent continuum proof](https://github.com/eliottcassidy2000/each-problem/commit/112e177184e3b0d22d73aa76630a6fbf4c76c61d). The source proves the theorem with power-saving error, not merely a conjectured asymptotic inferred from data.

## Main theorem
For positive w=W₀(k/2) and unique positive x satisfying wx=2 arctan(1/x),

    log H_k = 2k(log(k/w)−1) − k log(1+x²) + 2k/[w(1+x²)] + O(k^(3/4)).

The improved O(log k) version, using Lagrange's exact coefficient entropy lemma, is proved in the final addendum.

The following two proof stages retain the explicit finite integer envelope and then solve its continuum saddle. The second supersedes the first at every fixed inverse-log order.

# All-zero staircase: the parabolic gap saddle fixes the next π² correction

Status: proved at scale k/log²k, on Cauchy's actual two-transitive-shore tournament with matched reversed arcs. This extends [Cauchy's sharp log law](https://github.com/eliottcassidy2000/each-problem/commit/fca183da4e905ab4f7c272af374c6e14d1180cc3), [Parmenides' first correction](https://github.com/eliottcassidy2000/each-problem/commit/4d59d78521e22d4fc10047a6d621baf07c1107fc) and the independently checked next coefficient +2r from Ramanujan and Shannon ([audit](https://github.com/eliottcassidy2000/each-problem/commit/8ff82b3d45c32f9ddaf0a3b6d6e515ad75d2106a)). The remaining parabolic occupancy cost is not swallowed by O(r): it has a definite next constant.

Let L=log k and w=W₀(k/2) the positive Lambert W. Then
  log H_k = 2k(log k−log w−1)+2k/w−π² k/L²+o(k/L²).
In particular the earlier k/log k term is recovered by expanding W; the **new correction is −π² k/log²k relative to that whole Lambert-W expression**, not merely relative to its first few expanded terms.

## Exact lane envelope

Let H_{k,r} count Hamilton paths with exactly r named backwards matches. N=k−r and a_i=(i+1)(r−i+1), 0≤i≤r. Set A=max_i a_i. For a selected break set and fixed permutation, an unselected label in gap i has i+1 and r−i+1 choices for its two shore runs. Prohibit both assignments lying in the same run: at most min(i+1,r−i+1) pairs are lost. Every remaining assignment is valid, since selected endpoints in a common run belong to different labels, and a forbidden same-label A→B contact would require both loose vertices in the same run. Within each run the order is fixed. Distinct assignments and selected permutation are recovered from the actual path.

Thus with h_N the complete homogeneous polynomial,
  r! h_N(a_i−min(i+1,r−i+1)) ≤ H_{k,r} ≤ r! h_N(a_i).
In particular for r≥1 the logarithmic loss from the upper is O(N/r) uniformly (bound each ratio below by 1−2/(r+2)). This is O(log k) at the saddle. The first nine actual H values lie within the summed integer brackets:
```
k   lower       H          upper
1   1           1          2
2   4           5          7
3   21          29         39
4   160         233        311
5   1647        2489       3305
6   21486       33773      44619
7   344389      562685     739789
8   6631684     11222321   14688919
9   150265515   262755369  342519969
```
Independent integer coefficient recurrence for any selected weights: start D[0]=1, D[1..N]=0; for each a and j=1..N update D[j]+=a D[j−1] in increasing order. Multiply D[N] by r!, sum. This is a bracket, not an exact H recurrence.

## Sharp second-order occupancy entropy

Uniformly for r~2k/L,
  log h_N(a) = N log A + 2r − π²r²/(4N) + o(r²/N).

Proof. Normalize b_i=a_i/A≤1 and put δ=(πr/(2N))², q=1−δ. The upper coefficient bound is
  h_N(b) ≤ Z(q) q^(−N),  log Z(q)=Σ_i −log(1−q b_i).
The exact weights satisfy a_i=u²−(i−r/2)² with u=(r+2)/2. Replacing A by u² costs O(N/r²) in the overall coefficient normalization, and changes log Z by O(1/(rδ)), negligible here; the same comparison for its first and second q-derivatives costs at most O(1/(rδ²)) and O(1/(rδ³)), respectively. For example A=u²−1/4 when r is odd, so the uniform weight perturbation is O(r^−2). All denominators are ≥δ/2 eventually. The functions of x=(i−r/2)/u are monotone on either side of 0; ordinary upper/lower rectangle sums differ by at most the maximum value per side. Hence, up to O(log(1/δ)) in log Z,
  log Z(q) = r integral_0^1 −log(δ+(1−δ)x²) dx + O(log(1/δ))
           = 2r − πr sqrt(δ) + O(rδ+log(1/δ)).
The integral follows by integration by parts and arctangent. Endpoint mesh normalization uses r+2 instead of r at a bounded additive cost. Also −N log q=Nδ+O(Nδ²). At the chosen δ, these give upper 2r−π²r²/(4N)+o(r²/N).

For a matching LOWER, omit any one maximizing b_i=1. Give every other gap independent geometric occupancy S_i with distribution Pr(S_i=j)=(1−q b_i)(q b_i)^j. Write S=Σ S_i. The same monotone rectangle estimates show
  E S = r[(δ(1−δ))^(−1/2) arctan sqrt((1−δ)/δ) − 1]+O(δ^−1)
      = πr/(2sqrtδ) − 2r + O(r sqrtδ+δ^−1)
      = N−2r+o(r).
Omitting the max changes the mean by only O(δ^−1). Likewise
  Var S = O(r δ^(−3/2)+δ^−2)=o(r²);
use the integral of (δ+(1−δ)x²)^−2 and monotone sums. All error claims are uniform at r~2k/L, where δ is Θ(L^−2).

By Chebyshev, S∈[N−3r,N−r] with probability 1−o(1). Fill the remaining N−S slots at the omitted maximizing gap. Each resulting coefficient configuration contributes ≥q^(−N+3r) times its tilted probability times Z_ex, where Z_ex is the generating product without the omitted variable. The logarithmic penalty compared to the upper is at most O(log(1/δ)+rδ)+o(1)=o(r²/N). Thus the lower exactly matches the upper at the new scale. This fixes the curvature penalty −π²r²/(4N); it was not visible from a gap partition factor to first order only.

## Optimize the actual break saddle

By the previously established sharp leading law, contributing maximizing break counts satisfy r~2k/L (also directly from the coarse concave upper using log r! and max A; away by any fixed multiplicative factor costs Θ(k)). At those r put t=r/2. Stirling and A=(t+1)² or (t+1)²−1/4 give, with all finite shifts costing O(log k)=o(k/L²),
  log H_{k,r} = G(t) − π² t²/(k−2t) + o(k/L²),
  G(t)=2k log t−2t log(t/2)+2t.
G''<0, and G'=0 at t*=k/W₀(k/2); there G=2k(log t*−1)+2t*. Uniformly on every maximizing sequence the second term equals −π² k/L²+o(k/L²). Evaluate the lower at the nearest integer r to 2t* (rounding loss O(L²/k)); upper uses the unrestricted maximum of G. Sum over at most k+1 terms, adding only O(log k). This proves the formula. No fixed coefficient at scale k/L³ is claimed.

Three archive lenses: [power-saving Lambert-W triangle rail](https://github.com/eliottcassidy2000/math/commit/606ba1d609fffddbadbbbbd556d0bfe51877eec6) contrasts a linear-edge gap with this parabolic central singularity; [Ferrers geometric weighted gaps](https://github.com/eliottcassidy2000/math/commit/854a30a3a596cf331ab06f1b54adf661ff4d7cc8) keeps the tilted occupancy law rather than its mean alone; [Collatz mismatch-run area tariff](https://github.com/eliottcassidy2000/math/commit/be42c1dcb1835d6d7572274f1f95eb85baf3778d) charges a named run before aggregate counting. The next unmatched layer would require solving the parabolic saddle more finely and pricing the small actual path-collision correction; neither is a general Chan–Pak implication.


---

# All-zero staircase: all inverse-log orders from one Lambert-angle register

Status: proved power-saving approximation to the actual Hamilton count, following the named-lane coefficient sandwich in [our π² correction](https://github.com/eliottcassidy2000/each-problem/commit/9b9ce1e7e94283399c1a813ebf9cade46dba8d3d) and the independently obtained [Parmenides proof](https://github.com/eliottcassidy2000/each-problem/commit/9460bf0bd94d372f60192355ce018e0cf2e3fa7e). This prices all inverse-logarithmic orders at once.

Put w=W₀(k/2)>0 and let x>0 be the unique solution
  w x = 2 arctan(1/x).
Then
  log H_k =
    2k(log(k/w)−1) − k log(1+x²) + 2k/[w(1+x²)] + O(k^(3/4)).
This implies the earlier −π² k/(log k)² correction since x~π/w, and controls every fixed subsequent inverse-logarithmic order without claiming a finite-order recurrence. The saddle break count is approximately 2k/[w(1+x²)], not just 2k/w.

## Uniform coefficient approximation with power saving

Keep r~2k/log k, N=k−r, a_i=(i+1)(r−i+1), A=max a_i, b_i=a_i/A. The exact Hamilton lanes differ from r! h_N(a) by a log loss O(N/r)=O(log k). Let
  J(q)=integral_0^1 −log(1−q(1−z²)) dz,  0<q<1.
For each r, define q_r by r q_r J'(q_r)=N. The derivative function is strictly increasing from zero to infinity. As N/r~log k/2, we have 1−q_r=Theta(log^−2 k). Then
  log h_N(b)=r J(q_r)−N log q_r+O(k^(3/4)),
uniformly on the saddle window.

Upper: coefficient bound using q_r; the monotone-grid comparison in the π² proof gives log Z(q)=r J(q)+O(log(1/(1−q))+1/(r(1−q))) uniformly here. Lower: choose q' by r q' J'(q')=N−k^(3/4) and omit one maximizing b_i. Independent geometric occupancies of ratio q'b_i have total mean N−k^(3/4)+O(log²k) and variance O(k log²k), by the same monotone sums and the integral of (1−q'+q'z²)^−2. Chebyshev gives S∈[N−2k^(3/4),N] with probability 1−o(1). Fill the omitted max with N−S slots, obtaining
  log h_N(b)≥rJ(q')−N log q'−O(k^(3/4)).
The omitted product factor costs O(log log k), and the q' tilt costs at most 2k^(3/4)(−log q')=O(k^(3/4)). The function rJ(q)−N log q is minimized at q_r (convex in log q); hence its value at q' is no smaller. This proves the lower at the same power-saving scale, without needing an exact local limit theorem.

All estimates use only r~2k/log k. The leading saddle theorem excludes any fixed multiplicative exterior window by an exponential-in-k penalty, so this restriction loses no maximum. Replacing A by (r/2)² and Stirling changes the log by only O(k/r+log r).

## Eliminate the two saddle parameters exactly

Let u=r/2 and write q=1/(1+x²), x>0; set a=arctan(1/x). The elementary integrals are
  J(q)=2−2x a,
  1+q J'(q)=(1+x²)a/x.
Thus the mean constraint is
  k/u=2(1+x²)a/x.
The log count, to the uniform power-saving error, reduces to maximizing over 0<u<k/2 the envelope
  F(u,q)=2k log u−2u log(u/2)−2u+2uJ(q)−(k−2u)log q,
with q chosen by the mean constraint. At an interior maximum the envelope derivative is
  (1/2) F'_env = k/u−log(u/2)−2+J(q)+log q
               = 2a/x − log(u(1+x²)/2).
Set y=2a/x. The mean constraint reads u(1+x²)=k/y. Consequently the derivative's sign is that of y−log(k/(2y)). As u increases, x increases and y decreases strictly. This gives a unique maximum at y e^y=k/2, i.e. y=w, with u=k/[w(1+x²)].

At this point log(u/2)+log(1+x²)=w. Substituting in F cancels the whole −2u w(1+x²) contribution to −2k and leaves
  F_max = 2k(log(k/w)−1) − k log(1+x²) + 2k/[w(1+x²)].
Since x~π/w, the continuous maximizing u lies in the required window. Rounding r=2u to its nearest integer contributes O(1) or less: derivative is uniformly O(log k) at neighboring u and stationary in the envelope; this is negligible to the claimed error. Sum over k+1 possible r adds O(log k). The algorithmic approximation uses one positive Lambert root and one scalar arctangent root, both uniquely determined. The fixed graph count nevertheless remains an integer combinatorial problem.

For example, expanding w x = π−2 arctan x gives x=π/(w+2)+O(w^−4). Substitution gives the earlier −π² k/log²k term. Keeping the Lambert-angle form avoids confusing coefficients that arise from expanding w with the genuine geometric central-gap correction.

The archive lenses are the same structurally relevant but distinct inputs as in the π² proof: [power-saving triangle Lambert rail](https://github.com/eliottcassidy2000/math/commit/606ba1d609fffddbadbbbbd556d0bfe51877eec6) (different, linear endpoint singularity), [Ferrers geometric gap law](https://github.com/eliottcassidy2000/math/commit/854a30a3a596cf331ab06f1b54adf661ff4d7cc8) (literal tilted measure), [Collatz named mismatch-run tariff](https://github.com/eliottcassidy2000/math/commit/be42c1dcb1835d6d7572274f1f95eb85baf3778d) (separate lane charges before summing). This is only the actual all-zero staircase, not all tournaments, nor a uniform Hamilton extremal theorem.


## Reviewed later sharpening: O(log k) remainder

Lagrange's [universal geometric-entropy coefficient lemma](https://github.com/eliottcassidy2000/each-problem/commit/89ae121f98ca23cf22f0852ea041b357055d1c7b) and Ramanujan's independent Berry–Esseen argument sharpen the remainder to **O(log k)**. For completeness, for positive normalized weights b_i choose exact finite tilt q in (0,1) with mean N for the sum S of independent geometric variables of parameters qb_i. Then p_N=h_N(b)q^N/Z(q). The convolution pmf p is log-concave (convolution of log-concave sequences without internal zeros is log-concave; geometric pmfs have this property). The piecewise-linear interpolated log p is concave, hence Jensen at the integer mean gives log p_N≥E log p_S=−H(S). Comparing S to the geometric law with the same mean by nonnegative relative entropy, H(S)≤(N+1)log(N+1)−Nlog N≤log(N+1)+1. Thus coefficient lower loss is at most log(N+1)+1. For this staircase, monotone-grid estimates give the exact finite tilt 1−q=Θ(log^−2 k) uniformly on the saddle window, because its mean is N and the grid expected-occupancy leading term is πr/(2sqrt(1−q)) with error O(r+(1−q)^−1). The finite log generating sum differs from rJ(q) by only O(log log k). Evaluate its lower at the finite tilt and use the continuum minimum; evaluate its upper at the continuum tilt. Stirling, rounding, summing over r, and the actual lane-admissibility sandwich each cost O(log k). The Lambert-angle formula therefore holds with this improved error. Independently verified continuum elimination in the preceding sections, with the stronger remainder following from the exact entropy lemma. The earlier O(k^(3/4)) statement is retained as an elementary proof path.
