# Collatz critical ancestor potentials have a strict regularity obstruction

**Scope:** the ordinary accelerated odd-unit inverse map, weighted by virtual multipliers 2^a/3. This theorem does not settle positive-integer forward convergence.

For s>0 write q=2^(-s), alpha=3^(s-1)/(2^s-1). A nonnegative nonzero integrable function h on the 3-adic units satisfying h(u) ≤ Σ eligible a (3/2^a)^s h((2^a u-1)/3) gives, after normalization, the measure inequality μ≤αP_s μ. Here P_s applies the affine contraction f_a(w)=(3w+1)/2^a with probability (1-q)q^(a-1); the change-of-variables factor relative to Haar is 1/3 for each legal branch. Necessarily alpha≥1.

1. If h is constant on residue classes modulo 3^k, then alpha−1≥((1-q)/(1+q))^k/[6(k+1)]. See the [full finite-memory proof](https://github.com/eliottcassidy2000/each-problem/commit/1e432107ff5e02ad49d52ec8c7b44910160e8d09). The geometric clock gives the exact stationary identity D_*π=(1-q)f_*π+qπ with D(w)=2w and f(w)=3w+1. Comparing it to uniform lift-refills propagates the missing residue 1 mod9 at each precision. Contraction gives TV(μ,π) on level k+1 at most (k+1)(alpha−1).
2. At s=1, alpha=1 forces stationary equality μ=P_1 μ. The branch a=1 fixes -1 and maps the -1 mod3^k cylinder into the -1 mod3^(k+1) cylinder. Its probability is 1/2, while π(-1 mod3)=2/3. Thus π(-1 mod3^k)≥(2/3)2^(-(k-1)), whereas Haar mass is 1/(2·3^(k-1)). No bounded critical potential exists, even with infinite memory. Restricted Hölder on these nested cylinders excludes L^p for p≥log3/log(3/2), including equality by absolute continuity of the integral. [Full proof](https://github.com/eliottcassidy2000/each-problem/commit/3929b67f3aab8c99692e029f7f0702afc4a4ebf2).

These are exact limitations on a potential-certificate architecture. They leave ordinary Collatz, the critical physical ancestor exponent, and absolute continuity of the stationary measure open.
