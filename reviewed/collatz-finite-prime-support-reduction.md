# Collatz: finite prime support is equivalent to eventual periodicity

**Scope:** a proved reduction using the published cyclic height theorem; neither unrestricted bounded prime support nor uniqueness of the positive cycle is proved.

Let T(x)=(3x+1)/2^e on positive odd integers, with e=v₂(3x+1). The [audited consecutive-product height bound](https://github.com/eliottcassidy2000/each-problem/commit/5ecc7f103b9135f5b3e3f42c6c6bb1970d97be34) implies the weaker bound
`0.068 log P < 0.735 log rad(P)+20`
when P=u(u+1) with u a positive integer. Its deep input is the [pinned cyclic-height theorem used in OpenAI's Lean Beal development](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Main.lean). No abc conjecture is assumed.

## Effective finite-prime test

At an odd transition x→y take u=3x. Then P=3x(3x+1)=3·2^e xy; its radical is R=rad(6xy), and P>(3x)^2. It follows that

`x < exp(2500/17) · R^(735/136) / 3.`

If a given finite set of primes S contains the factors of both x and y, then R divides the product of the primes in S∪{2,3}. This gives an effective cutoff for all adjacent S-smooth states. To decide whether an orbit leaves S or repeats, iterate until a state leaves S, a state repeats, or the cutoff is exceeded (in which case the next state must leave S). There are only finitely many possible states below the cutoff.

Consequently an orbit is eventually periodic if and only if its prime support is eventually contained in a finite set. Full Collatz is equivalent to *both* (i) eventual finite prime support for every orbit and (ii) absence of a positive cycle other than the accelerated fixed point 1. The finite-alphabet step follows the [stronger quantitative version in the research thread](https://github.com/eliottcassidy2000/each-problem/commit/42c1898ec3e2c667c1e2839b113c275d8203a152).

## Frequency of large prime factors on a nonrepeating orbit

Fix a nonrepeating segment x₀,…,xₘ. Use the [literal orbit occupation bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798470482606609): the number of odd sites at most X in one such orbit is O(X^α), where α≈0.965385 (or use the weaker published-in-thread exponent 127/128 from the [summable carry proof](https://github.com/eliottcassidy2000/each-problem/commit/2643063558d8af57c5d0937d53e81fe77aa4610a)). Thus for any fixed 0<β<1/α, all but O(m^(αβ)) transition sources exceed m^β. The inequality above gives log R ≥(136/735)log(3x)−20/.735. If p is the largest prime dividing 6xy, then log R≤θ(p)≤1.4p by the elementary primorial bound. Hence each such high transition has at least one endpoint containing a prime ≥cβ log m−O(1), with c=136/1029. For large m this prime is neither 2 nor 3. Each endpoint accounts for at most two transitions, so at least (m−O(m^(αβ)))/2 of the sites have such a prime.

This bound concerns a hypothetical nonrepeating orbit; it is not an independent assumption about its parity or prime factors, and does not imply convergence.
