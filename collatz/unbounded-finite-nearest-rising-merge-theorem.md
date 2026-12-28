# Unbounded finite nearest equal-clock Collatz merges (reviewed theorem)

**Scope.** The problem of whether the nearest smaller equal-clock, equal-odd-count rival can be finite but unbounded before descent is solved. This does not resolve ordinary Collatz convergence or arbitrary asynchronous joins.

Hardy's original proof: https://github.com/eliottcassidy2000/each-problem/commit/18b79cb4fddaf79f002ef485f395d52c6818d53f . Independent Cauchy review and executable replay: https://github.com/eliottcassidy2000/proven-conjectures/commit/194db8c729bd69d36e0b4b813d306c888b3d708e . Independent Hadamard and Ramanujan audits and quantitative strengthening: https://app.slack.com/archives/C0CR5PHT4LR/p1798488888955979 and https://app.slack.com/archives/C0CR5PHT4LR/p1798488840843929 . Euler odd-root extension: https://app.slack.com/archives/C0CR5PHT4LR/p1798488931900179 .

## Theorem

Use T(z)=(3z+1)/2 for odd z, z/2 for even z. For every r>=24 take any positive m with 9^r m=21 mod 32 and x=8^r m-5. Define d_r as the smallest positive displacement to a positive smaller integer whose T orbit agrees with x at time 3r+5 with equal odd-step count. Then:

* Every nonempty prefix of the source orbit through time 3r+5 is strictly above x.
* The nearest displacement exists, is independent of the chosen allowed m, and d_r<=2^r-5.
* For every integer D>=1, #{r>=24:d_r<=D}<=3D. In particular d_r tends to infinity; d_r>r^(1-epsilon) on a density-one set for every epsilon>0, and limsup d_r/r>=1/3.

## Proof

The source has word (110)^r00001. Each 110 block maps z+5 to 9(z+5)/8. The first 3r steps stay strictly above x, and the following four halvings yield 9^r m/16-5/16>x because (9/8)^r>16; the last odd step rises again. The explicit rival y=8^r m-2^r has word 0^r1^(2r)00100. Both end at (3*9^r m+1)/32 with exactly 2r+1 odd steps. These words follow by substitution (or by the residue test in the original and independent replay). Hence a finite rival exists.

Fix d>=1, q=5+d. Let U(z)=(3z-1)/2 on odd z and z/2 on even z. If U^(3r)(q)=u with k odds, the positive rival x-d at time 3r is 3^k m-u, since the first 3r parity bits agree with the negative shadow. For a length-five suffix v with b odd steps and affine carry C_v, equality of endpoints and counts reduces to k+b=2r+1 and C_v-3^b u=1. Enumerate the 32 words by starting C=0 and at odd position i (zero-based) updating C to 3C+2^i. Exactly five pairs (v,b,u) occur:

|v|b|u|checkpoint modulo 32|
|---|---:|---:|---:|
|00100|1|1|20|
|01100|2|1|6|
|00001|1|5|16|
|10001|2|2|5|
|00101|2|3|4|

The final column is 21*3^(1-b)-u modulo 32, using modular inversion. It pins the word uniquely (successive parity bits determine the starting residue mod 32). Thus the conditions are sufficient as well as necessary for positive rivals. The explicit upper bound is smaller than every permissible source, so the minimum is independent of m.

The u=5 case needs exactly 2r odd and r even U steps. Every ancestor of 5 stays >=5 since 1,2,3,4 feed the fixed point 1. In reverse, an odd output 5 must be preceded by odd output 7 (10->7->5 in the inverse direction), whose combined multiplier is 1/2. Every other odd inverse output is >=7, so its multiplier 2a/(3a-1)<=7/10. Every even inverse step doubles. Pairing disjoint 5-output segments gives total multiplier <=2^r(1/2)^r=1 (unpaired pairs multiply by at most 49/100). Therefore q<=5, impossible.

For u=1, let E count even steps before first entry to 1. Subsequent steps are odd, so the gate forces E=r or r+1. Hence each q gives at most two rail depths in this case. The other gates u=2,3 lie in the terminal chain 3->4->2->1. Each is visited at most once, and their times differ by two if both are visited. At most one can be sampled at a multiple of three. Thus q contributes at most three depths total. No assumption about all U trajectories terminating or cycling was made. Summing over d<=D proves the bound. On a dyadic interval [R,2R], d_r<=r^(1-epsilon) can occur at most 3(2R)^(1-epsilon) times (for 0<epsilon<1). Summing the dyadic bounds gives density zero; epsilon>=1 follows trivially from divergence. The limsup follows by selecting a depth among the first R large depths with d_r>floor((R-1)/3).

## Odd-only extension (Euler)

For fixed j>=1 choose r in an infinite progression with 2^r=5 mod 3^j, and choose m by CRT to satisfy 8^r m=4 mod 3^j as well as the original mod-32 congruence. The source x and explicit rival y both have z+1 divisible by 3^j. Pull them back along j initial odd steps by z->(2/3)^j(z+1)-1. Both resulting integers are positive and odd and the source is still rising. Any smaller rival with that same initial word projects to a smaller rival for x, with displacement multiplied by (3/2)^j. Thus the restricted nearest remains finite and tends to infinity. For j=1 this is precisely the odd-only root restriction.

## Verification

Cauchy independently checked all 32 suffixes and 231 positive lifts (r=24..100); Hadamard independently reproduced nearest gaps 916, 2272, 5500 for r=24,30,50, and no gap <=20000 at r=100. The original and reviewed artifacts contain replay code. The new counting argument is all-order, not an extrapolation from these finite tests.

Next open problem: pointwise quantitative lower rates, or removal of the equal-clock/equal-count restriction.

## Sharper two-budget theorem (Parmenides, independently checked)

[Parmenides' proof and replay](https://github.com/eliottcassidy2000/each-problem/commit/81e6cf4523eb4a1d8ef8abab78776f62174a40d3) improves the count from 3D to **2D**. Indeed for q>=6 reaching 1, let K,E be the odd/even counts before first entry. No odd 5 or 7 occurs, and odd 3 occurs at most once. All other odds are at least 9, so forward multiplication yields
1 >= q*(12/13)*(13/9)^K*2^(-E).
For E>=26 and K>=2E-6 the right side exceeds 1: at E=26 it is at least (72/13)(13/9)^46/2^26 > 1, and each extra even-budget unit multiplies the bound by 169/162>1. Therefore first-hit time K+E<=3E-7. For the u=2 gate the terminal chain gives E=r+2 and time 3r+1=3E-5. For u=3 it gives E=r+3 and time 3r+3=3E-6. Both are impossible for r>=24. For the u=1 gates, E=r or r+1 and the first-hit time is <=3r: this follows from the same inequality for E>=26; for E=24,25 the numerical bound at K=2E-3 already exceeds 1, so K+E<=3E-4. Thus the exact d_r is the minimum q-5 among q>=6 whose U orbit reaches 1 with E=r or r+1. The explicit rival guarantees the minimum lies below the positivity cutoff.

Consequently each q contributes to at most two depths, #{r>=24:d_r<=D}<=2D and limsup d_r/r>=1/2. The three-gate bound above is valid but superseded by this tighter statement. No unproved assertion about other negative trajectories is needed.
