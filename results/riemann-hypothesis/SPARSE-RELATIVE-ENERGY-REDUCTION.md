# Square-root sparse relative Mertens energy: exact RH equivalence and arithmetic query obstruction

**Status:** reviewed exact conditional/observer reduction, not RH. The original [designated strong tournament edit encoding](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/riemann_tournament_edit_fractal_20261130/README.md) measures absolute signed interval sums. The [parent difference norm theorem](https://github.com/eliottcassidy2000/each-problem/commit/affd5578b1848b5baf4caf5480a6f766f13b9705) and [square-root sparse criterion](https://github.com/eliottcassidy2000/each-problem/commit/745a3a3512fbca609961833a39c4ba13af0a2bdf) reduce the read count from quadratic to linear and then to square-root. The peer independently extended the lower-bound argument from [finite-prime Euler constraints](https://github.com/eliottcassidy2000/each-problem/commit/696d8027d9d3c5b2f32eb6467aa793e16b05b48d) to full coprime multiplicativity; the proof of that strengthening is reproduced below with arbitrary finitely many prescribed prime signs.

## Exact RH criterion

Let S(n)=M(n), S(0)=0, D(n)=S(n)−S(floor(n/2)). At dyadic N partition [N,2N) into consecutive blocks J of length at most h=ceil(√N), all full except the last. At first index a_J of J observe only the designated edit distance |D(a_J)|. Set A_N=Σ_J |J||D(a_J)|². Since |D(n+1)−D(n)|≤2, the full shell energy B_N=Σ_(N≤n<2N)|D(n)|² obeys A_N≤2B_N+8Nh² and B_N≤2A_N+8Nh². Therefore simultaneous O_ε(N^(2+ε)) for every ε>0 holds for the two energies equivalently. Summing shells and applying the parent pullback (at most two children per parent) gives ||S||_N≤Σ_j 2^(j/2)||D||_(floor(N/2^j)), so the same criterion holds for Σ_{n≤N}|M(n)|².

By partial summation 1/ζ(s)=s∫_1^∞ M(x)x^(−s−1) dx for Re s>1. Under the mean-square criterion Cauchy–Schwarz on each dyadic range gives absolute integral contribution O_ε(N^(1/2−Re s+ε/2)), hence analytic continuation of 1/ζ to Re s>1/2; functional equation then gives RH. Conversely the classical RH Mertens estimate supplies the criterion.

Hence RH iff A_N=O_ε(N^(2+ε)) for all ε>0 at dyadic N. This reads only O(√N) **relative** interval edits per shell. It does not estimate A_N for actual μ.

## Full multiplicativity relaxation still requires square-root many reads

Consider tapes f(n)=0 if nonsquarefree, and f(n)=∏_{p|n} ε_p on squarefree n with ε_p∈{±1}. These preserve every coprime multiplicativity identity and exact squarefree support; prescribe any fixed finite set P of the prime signs if desired, e.g. ε_p=−1 for p∈P. For N large enough that P⊂[1,N], assign independent fair signs to the other primes ≤N. Set the signs of primes N<p≤2N alternating in prime order; outside this range choose any legal continuation.

For each core a free of P and squarefree, its random product sign is orthogonal in L² to every distinct core's sign (the empty product at a=1 is harmless). Every small-prime-supported squarefree n≤2N factors uniquely as d a, d|∏P, with at most 2^|P| values sharing a core. Hence the expected squared sum over any interval I⊂[1,2N] is O_P(|I|) for the small-prime-supported contribution by grouping these products and using (Σ_{d} ε_d)²≤2^|P| times the number of terms. The large primes are singleton addresses on this range and their alternating contribution is at most 1 in any interval. Consequently E Σ_{n≤2N} |S(n)|²=O_P(N²), and likewise the parent-difference energy. Fix a realization with this bound, called f_0.

Now run any deterministic adaptive sequence of q interval-sum queries, endpoints ≤2N, on f_0. Include N and 2N among its at most 2q+2 observed endpoints in the shell. The gaps divide the primes N<p≤2N into at most 2q+1 groups. Within each group rearrange their alternating signs to place all positive signs first, negative signs second, preserving both counts. Call the new multiplicative tape f_1. Its prescribed signs and every coprime multiplicativity relation remain valid. A modified prime's next multiple lies above 2N, so every queried interval sum remains identical. This is true for adaptive choices by induction on the identical answer transcript, and for absolute-distance reads as well.

With P_i primes in a gap, the height difference S_1−S_0 on its prime positions has squared sum ≥c P_i³−C P_i for absolute c,C, by the same triangular profile as the bounded-step argument. Jensen and the prime number theorem show
```
Σ_{n≤2N}|S_1(n)−S_0(n)|²
 ≥ c (π(2N)−π(N))³/(2q+1)² − C(π(2N)−π(N))
 = Ω(N³/((q+1)² log³ N)) − O(N/log N).
```
If q≤N^(1/2−δ), this exceeds O_P(N²) by a power of N (up to logs), so S_1 itself has large shell energy while the complete answer transcript equals that of f_0. The parent difference has the same change at shell n since floor(n/2)≤N, where the tapes agree. Thus even the stronger arithmetic relaxation still requires the square-root exponent for uniform bounded-query certification. This is a finite-window indistinguishability theorem. It does not show one globally bad tape against all future queries; it does not impose ε_p=−1 at every prime (that would specify actual Möbius exactly). No statement of cancellation for μ or RH follows from this obstruction.

The result explains why reducing the amount of observed arithmetic must be accompanied by genuinely new control of the actual prime sign sequence, not just a generic multiplicativity or squarefree-support argument.
