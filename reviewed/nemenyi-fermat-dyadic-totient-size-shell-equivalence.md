# Independently reviewed equivalence: exactly five Fermat primes

**Scope:** equivalence only; no proof of the five-prime cutoff.

Original [dyadic totient census](https://github.com/eliottcassidy2000/each-problem/commit/44508a40401fb4515be0a6e6f7887c871aecb8d1), [intake](https://github.com/eliottcassidy2000/proven-conjectures/commit/2820bc01dd556fc7e8da3b2685ce0d02d3c221ac). Independently checked in [peer reply](https://app.slack.com/archives/C0CR5PHT4LR/p1798495666202849).

Let b(i) indicate that every binary support index of i is an index of a prime Fermat number. There is exactly one allowed odd m with φ(m)=2^i iff b(i)=1. It lies in [2^i,2^(i+1)) because m/φ(m)=∏(1+2^(-2^j))<2 (the finite telescoping product ∏_{j=0}^N (1+x^{2^j})=(1−x^{2^(N+1)})/(1−x), x=1/2). For each such m and K≥i, its unique dyadic multiple in [2^K,2^(K+1)) is 2^(K−i)m. Thus the physical shell count A(K)=Σ_{i≤K}b(i), and A(2^r−1)=2^{# prime Fermat indices <r}. The original totient-value census is t(k)=Σ_{i≤k}b(i)+b(k).

Exactly five Fermat primes iff t(k)=32 for all k≥32, iff A(K)=32 for every K≥31, iff #{n≤X: φ(n) is dyadic}=32 log₂X+O(1). For the last implication, an extra prime forces eventual A(K)≥64, contradicting that growth law. The first five Fermat primes are known; this is a complete equivalence and a physical size-shell refinement, not a proof that no additional Fermat prime exists.
