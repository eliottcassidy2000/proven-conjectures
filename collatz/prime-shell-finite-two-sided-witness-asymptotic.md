# Unconditional asymptotic for finite two-sided Collatz witnesses at prime roots

**Status:** proved using the independently established finite inverse-gain first-crossing bank and classical prime distribution theorems. It is not Collatz convergence, not an asymptotic for unrestricted infinite ancestry, and not a claim that all prime-root trajectories have these witnesses.

**Credits and inputs:** Hadamard's [pure ternary prime-shell theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798607759979129); Shannon's [two-sided CRT proof](https://github.com/eliottcassidy2000/each-problem/commit/41f0a441121afcee185df6eda3d0c16072344a55) and [unconditional rare-deletion upgrade](https://github.com/eliottcassidy2000/each-problem/commit/eda1596dcc0cf6eaccbc75617b62249c102bff05); Heraclitus [independently derived and checked the identical upper-sieve argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798607936340829). Cauchy's [critical first-crossing result](https://github.com/eliottcassidy2000/each-problem/commit/3e1d6026abbb4e1048e70f9210ee513858dec422) also uses this deletion principle.

Let γ=1−4 ln2/(3 ln3), κ=1−ln3/(2 ln2), C_G>0 the previously proved Haar union-tail constant. For every fixed θ<(5/12)γ≈0.0661501 and t→∞ with t≤X^θ, the number of prime roots in (X,2X] in the **selected finite witness bank** with both a smaller odd ancestor of gain at least t and a subsequent certified iterate strictly below that ancestor is
```
(3C_G/2+o(1)) X/(t² log X).
```
Conditionally under Dirichlet GRH, the range extends to θ<γ/2≈0.0793802.

## Proof
The truncated first-crossing ternary bank A at modulus q3=3^K=t^{1/γ+O(ε)} has Haar mass (C_G+o(1))/t², consists of units, and gives an actual odd ancestor x with y/(2t)<x<y/t. The relative unit-class mass is therefore (3C_G/2+o(1))/t². Choose ε small enough that q3<X^{5/12−η}. The [prime-power PNT of Huxley](https://doi.org/10.4064/aa-26-4-435-444), in the precise form set out by [Baier–Pujahari, equation (1.4)](https://arxiv.org/pdf/2107.04348#page=3), is uniform over the individual unit classes modulo powers of fixed 3. The number of primes in A has the claimed asymptotic.

Set h=ceil((1+ε)log₂(t)/κ). In each odd binary class modulo q2=2^h the shortcut parity tape is fixed, its first bit odd and remaining bits independent fair for uniform odd classes. A Chernoff bound shows that all except a relative fraction η_t=o(1) of these classes have an odd fraction at most 1/2+δ, with δ>0 chosen sufficiently small in terms of ε. Their multiplicative factor in T^h is at most t^{−1−cε}. The additive error is bounded by (3/2)^h=o(X/t) in the stated θ range. Thus for the good classes T^h(y)<y/(2t)<x for all y in the shell; this is a deterministic implication.

Only bad binary classes B need to be removed. CRT gives |A||B| mixed unit classes modulo q=q3 q2, with relative mass η_t(3C_G/2+o(1))/t². Because (5/12)γ< (1/γ+1/κ)^{−1}=0.0899471…, q≤X^{1−η'} with η'>0. [Montgomery–Vaughan, The large sieve, Theorem 2](https://doi.org/10.1112/S0025579300004708) gives a uniform upper bound 2X/[φ(q) log(X/q)] on primes in each such class within this shell. Hence the lost mass is O_{η'}(η_t X/(t² log X))=o(X/(t² log X)). Subtraction proves the assertion. Under GRH the pure ternary PNT is uniform at q3≤X^{1/2−η} and the identical upper-sieve proof applies, since γ/2 is below the mixed ceiling.

No independence assumption for primes and no individual mixed-modulus PNT is used. Selecting a finite witness in each ternary class guarantees these are actual positive integer paths. In particular deletion of the bad binary bank alters the conditional law of any retained finite-bank statistic by o(1) in total variation.

## General rare-deletion principle
Suppose a unit-class bank A modulo q1 admits a relative prime asymptotic and a coprime auxiliary modulus q2 has excluded unit-class mass o(1). If q1 q2≤X^{1−δ}, then excluding those auxiliary classes changes the selected prime count by relative o(1), via the same Brun–Titchmarsh bound. This does not establish constant-mass conditioning or unrestricted prime equidistribution.
