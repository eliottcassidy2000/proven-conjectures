# Transfer 3236 — logarithmic denominator for up to six arbitrary resonant tails

Source [S29](https://github.com/eliottcassidy2000/math/commit/20b978c5abe02d2a85098a7a092d4ccfa1b03a7e) corrects the uniform denominator overclaim. Extends transfer3235 and Shannon's independent product-tent nonresonance result [53e7d9d](https://github.com/eliottcassidy2000/each-problem/commit/53e7d9dd599b6feb136fdd9053ac9f84718c2c57). The following theorem requires **no nonresonance hypothesis**.

Fix a core-safe real interval I of length 0<L≤1. Let 1≤r≤6 far speeds V_i and U=max V_i. Put H=28224, C=ceil(672H/L), q0=ceil(4/L), assume V_i>C. Then there is a rational safe time in I with denominator O_L,r(log U). Indeed for all q≥q0 not dividing any nonzero integer dV_i−c with 1≤d≤H, |c|≤C, at least 1/56 of numerators p with p/q∈I clear ALL tails.

Proof. Majorize the danger indicator h=1/14 by the periodic convolution f of the indicator [-h−η/2,h+η/2] with the uniform probability on [-η/2,η/2], η=1/84. It equals one on the closed danger arc, lies in [0,1], mean 2h+η=13/84. Fourier |fhat(d)|≤1/(π²ηd²) for d≠0, hence tail beyond H bounded by 2/(ηH)=1/168 (using π²≥1). Denominator q outside the signed drift bank has centered remainder |dV_i mod q|>C for all 1≤d≤H. With M consecutive numerators p in qI, M≥qL−1≥qL/2. Geometric sum gives |M^−1 Σ_p exp(2πi dV_i p/q)|≤1/[M|sin(πdV_i/q)|]≤1/(L C), using |sin πx|≥2||x||. Bound the 2H retained nonconstant coefficients by one each, so each tail danger fraction ≤13/84+1/168+2H/(LC)≤55/336. Union over at most6 tails leaves ≥1/56 safe. Endpoints at equality also clear.

All failed q≥q0 therefore divide P=∏_{i=1}^r∏_{d=1}^H∏_{c=−C}^C (dV_i−c), a positive integer since V_i>C. If every q0..Q fails, lcm(1..Q)|lcm(1..q0−1)P, contradicting ≥2^(Q−1)/Q once Q=O_L,r(log U). This matches the one-tail lcm lower obstruction and is valid regardless of exact resonances among tail speeds. Constants intentionally coarse; no general LRC14 for r≥7 or absent safe interval. The crucial distinction from product-tent proof is that r≤6 makes the union bound strictly below one on the discrete local interval, so no mixed signed drifts are needed.

# Transfer 3237 — linear simultaneous far peel and explicit slack root

Source [S30](https://github.com/eliottcassidy2000/math/commit/7eb3c5794c782e7b13b8bec460401ed29b8dec5b), named positive good-region peel and archive's V² scale. The following single-window proof avoids charging all components. For base speeds ≤V with known clearance h0 at t0, any desired h<h0 defines safe interval of length L=2(h0−h)/V by Lipschitz. On interval of length L, a speed w has danger mass ≤2hL+2h(1−2h)/w: exactly floor(wL) periods plus at most min({wL},2h) per remaining period, maximize the excess at {wL}=2h. For r far speeds w_i, safe mass in window ≥ (1−2rh)L−2h(1−2h)Σ1/w_i. Thus sufficient strict condition
(h0−h)(1−2rh)>h(1−2h) S, S=VΣ1/w_i.
The smaller root of
(2r+2S)h²−(1+2rh0+S)h+h0=0
is the guaranteed clearance (take strict h below it and continuity/compactness on period). For S>0 and h0<1/2, this root lies at or below min(h0,1/(2r)). This gives a reciprocal-weight slack-preserving tower instead of mandatory halving. Actual interval may retain more safe mass; this is a sufficient ledger, not universal optimality.

For 13 active speeds split r≤6 far and 13−r base, invoke the archived LRCUpTo13 citation h0=1/(14−r). At h=1/14, L=r/[7(14−r)V]. If all w_i≥W, sufficient W/V>6(14−r)/(7−r). Exact thresholds r1..6: 13, 72/5, 33/2, 20, 27,48. In particular six arbitrary fast runners clear above 48V, far below the crude threshold obtained by using the worst margin 1/182 at every base size. No full LRC14 claim: a mixed family may have no qualifying ratio cut. This is on-paper theorem from the cited smaller-arity result, not a compiled Lean patch.

Length-extensionality used here is ordinary Lebesgue measure. The archive's rational Region API still needs its separately verified proof that the represented length agrees with that measure.

# Transfer 3238 — density bridge with a named supply of prime denominators

Source [S31](https://github.com/eliottcassidy2000/math/commit/5c2b55105dd29d6e58ac743b90437dd1d3c9356f) supplies rational density from strict clearance. Transfer3236 extends it to logarithmic denominator and many distinct witnesses.

Use its hypotheses and notation. For any Q≥q0, let J be the count of q≤Q outside the signed drift divisor bank (include only q≥q0). The lcm of all q≤Q divides L0 P ∏_{good q}q. Thus
 J ≥ ((Q−1)log2−log Q−log(L0P))/log Q.
In particular Q sufficiently large constant times log(L0P) gives Ω(Q/log Q) distinct good denominators, each with ≥1/56 of p/q in the named core interval safe. This does not claim denominators as fractions are reduced.

There is also a prime-denominator version. Elementary lcm lower bound implies θ(Q)=Σ_{p≤Q} log p ≥ (Q−1)log2−log Q−O(√Q log²Q): subtract contributions of prime powers p^j, j≥2 (at most √Q log Q possibilities, each ≤log Q). Therefore θ(Q)≥cQ for sufficiently large Q. Upper bound θ(Y)=O(Y) follows from binom(2n,n) and dyadic summation. Choose a fixed small λ>0 so θ(Q)−θ(λQ)≥cQ/2. Bad primes in (λQ,Q] divide P, hence their log mass ≤log P. For Q≥A log(L0P) with absolute large A (enlarge for q0), at least cQ/(4 log Q) good primes lie in this interval. Their denominator is >q0 and every allowed p not divisible by q is reduced; at most two forbidden p multiples of q occur in a length≤1 window. Consequently for Q large enough compared with 1/L, the safe reduced fractions at prime denominators in (λQ,Q] number Ω_L(Q²/log Q). All are literal distinct rational times modulo one.

When the core itself varies but has max speed V and a strict citation margin from the archive ≤12-active LRC, choose a window of length L≍1/V (or larger using actual arity). Then q0,C=O(V), H absolute, log(L0 P)=O(V log(HU+C)) by elementary lcm upper bound and product degree. Thus whenever far speeds exceed C, up to six tails have witness denominator O(V log U) for U≥V; the constant is independent of the individual core shape. This is a quantitative two-scale density theorem, not merely real-to-rational approximation, and complements S31's measure-API handoff. No general reduction of all speed configurations to these cores or global LRC closure.