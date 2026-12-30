# Proved finite theorem: prime-column entropy upgrade (conditional density-one criterion)

**Scope:** unconditional finite information inequality; the application to Collatz requires actual complete CRT merger certificates. No assertion that such grids exist cofinally, that δ₁=1, or that Collatz is proved. No new Lean verification.

[Full derivation and source audit](https://github.com/eliottcassidy2000/each-problem/commit/a350c32483cf114e4915e61798a0036ca6b16d92) · [Exact rational log replay](https://github.com/eliottcassidy2000/each-problem/commit/f0857c8b9b06125daea51963bacb84e04b1f8000).

## 1. New finite inequality using the complete CRT grid

Take X>0 divisible by the product of distinct primes Q (the source requires q≥3). Let n be uniform on integers 1..X, Y the ordinary Collatz hit-one bit, s=Pr(Y=1), Z_q=[q|n], and r_q=Pr(Y=1|Z_q=1). CRT makes the entire family of binary Z_q independent (not only orthogonal as in Bessel). Write h(s)=−s ln s−(1−s)ln(1−s), D(r||s)=r ln(r/s)+(1−r)ln((1−r)/(1−s)), with endpoints by continuity. Then

    Σ_q (1/q) D(r_q || s) ≤ h(s).             (E)

Proof: I(Y;Z_Q)=H(Z_Q)−H(Z_Q|Y) ≥ Σ I(Y;Z_q), by independence before conditioning and subadditivity after conditioning. Also I(Y;Z_Q)≤H(Y). Each I(Y;Z_q) is an average of two nonnegative KL divergences, of which the Z_q=1 term is (1/q)D(r_q||s). No stochastic model of Collatz is used: randomness is only a finite uniform index on the certified CRT interval.

If a cluster for q captures ≥1−ε of its multiples into one component, r_q≤ε or r_q≥1−ε; this follows from exact finite orbit mergers regardless of termination status of the anchor. Put t=min(s,1−s). For ε<t≤1/2, exchanging the labels leaves the divergence invariant, and convexity in r plus D(1−ε||t)−D(ε||t)=(1−2ε)ln((1−t)/t)≥0 shows

    λ D(ε || t) ≤ h(t),  λ=Σ_q 1/q.       (F)

Under the actual source criterion mass(Q)=Σ 1/(q−1)>k and ε=1/k, λ>k−1/2, because Σ_{q≥3}1/[q(q−1)]≤1/2. Thus for any τ∈(1/k,1/2) with

    (k−1/2) D(1/k || τ) > h(τ),            (T)

one has min(s,1−s)<τ. To justify testing only at τ, D(ε||v) is positive, strictly convex for v>ε and zero at v=ε, so D'/D≥1/(v−ε)>1/v; positive concave h with h(0)=0 has h'/h≤1/v. Hence D/h strictly increases on (ε,1/2]. This is a real strength upgrade of the finite certificate, not a proof that any of these large certificates exists.

A simpler rational variant follows from D(ε||t)=∫_ε^t (u−ε)/(u(1−u))du ≥(t−ε)^2/(2t) and h(t)≤t(1+ln(1/t)):

    (k−1/2)(1−1/(kτ))² > 2(1+ln(1/τ))
    implies min(s,1−s)<τ.

## 2. Cassidy threshold and the literal 2000 scale

The actual [Cassidy angular definition](https://github.com/eliottcassidy2000/math/commit/ee839a2a817683ad6ff382431e0d88483628bc4b) has projection loss δ_C=1−ρ≈0.0030608604499853 and the calibrated turn 80C. [The preceding 2000 crossing proof](https://github.com/eliottcassidy2000/math/commit/499ef11ed936479fed04145a62678d6ef8b6a67c) identifies 2000=80·25 as the final *consecutive* threshold-accepted multiple, not a global recurrence cutoff. Choose rational τ=30608/10^7=0.0030608<δ_C. Exact log interval arithmetic verifies (T) at **k=398**; at k=397 this particular bound does not pass. The source 3/k guarantee requires k≥981 to get below the same rational tolerance. With the literal mark **k=2000**, (T) passes at τ=1/1818, whereas 1/1819 fails this test. Thus a certified grid at k=2000 gives

    s<1/1818 OR s>1817/1818 (99.94499…%).

The source's 3/2000 gap only gives s<0.0015 or s>0.9985. This is the precise link to a 2000 register, independent of the numerical coincidence of the angular turn and the Fourier attenuation allowance. The integer replay evaluates logarithms by dyadic range reduction and the positive atanh series with rigorous remainder, not floating point. A simpler entirely rational proof uses k410, τ=3/1000, ln(1000/3)<6, or k2000, τ=1/1800, ln1800<8.

## 3. Actual high-side orientation and δ₁

A single verified meeting-point label can orient the dichotomy: if some cluster q is known to terminate, then s≥(1−1/k)/q. If this is at least τ, (T) forces s>1−τ. Thus a single certified q≤325 at k398 or q≤1817 at k2000 with a terminating anchor suffices *in addition to the full heavy-bank certificate*. Equivalently the source's finite witnessed hit count can orient whenever at least τX points have been proved to hit one. A finite certificate alone is not a lower bound on the limiting δ₁: cofinal cutoffs or a proved limit error bound are needed. If one supplies the actual tested heavy grids for unbounded k, then for any fixed τ>0, (T) eventually holds. The source's positive δ₁ and limit existence remove the small branch along X≥k, proving δ₁=1. The missing construction is exactly those physical grids, not an entropy inequality.

For the supplied two-valued universality screenshot a further logical warning is exact: for any machine M let P_M(n)=0 iff M first halts at step n, and 1 otherwise. This is a computable predicate by finite simulation. Its density is 1 with uniform finite discrepancy ≤1/X even if M halts, while ∀n P_M(n)=1 iff M never halts. Therefore density one, even with effective 1/X convergence, cannot decide that universal predicate. If the screenshot's provider reduction is uniform and its equivalence holds, the same obstruction transfers to that provider family supported on column m=2 and values −2000,0. This does not establish that physical Collatz is undecidable, nor verify the screenshot theorem's source. It explains why a density-one endpoint and all-integer convergence should remain distinct, and why amplitude −2000 by itself cannot remove the missing universal information.
