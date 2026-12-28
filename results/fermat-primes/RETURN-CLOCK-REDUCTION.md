# Exact Fermat-prime reduction and non-prime-power redundancy

**Status:** unconditional equivalence theorem and complete one-erasure classification away from prime-power rungs. The remaining prime-power redundancy statement, and in particular the assertion that there are only five Fermat primes, are open here.

Proof provenance: [Littlewood's sharp physical erasure law](https://github.com/eliottcassidy2000/each-problem/commit/4e830f78c164d86e79d7b65d4d75175775ef321b), and [Ramanujan's independent extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798488140231379). The [archived period-birth theorem](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/zsigmondy_clock_geometry_natural_numbers_20261209.md) supplies the underlying geometry, with the classical Bang–Zsigmondy primitive-divisor theorem explicitly distinguished from prime-power birth.

## Exact physical erasure

For coprime a>b≥1 and n>1, let M=a^n−b^n, and attach one maximal-precision return period ord_{p^{v_p(M)}}(a/b) for each prime p|M. Their least common multiple is n, since ord_M(a/b)=n by size. Fix q|n and let N_q=a^(n/q)−b^(n/q), R_q=M/N_q. An observer contains the entire q-primary part of n iff its period does not divide n/q, iff v_p(M)>v_p(N_q). Thus the minimum number of physical primes to erase so the lcm is no longer n is min_{q|n} ω(R_q). If the individual depth levels are independently erasable, the answer is min Ω(R_q). If only prime-level observations are retained, the answer is min [ω(M)−ω(N_q)], including 0 if the shallow bank is insufficient initially. These conclusions require neither statistical assumptions nor a conjecture.

## Non-prime-power rungs

Put α=v_q(n). The factorization R_q=∏ Φ_d(a,b), over d|n and v_q(d)=α, has τ(n/q^α) distinct indices. They are all at least 2. Bang–Zsigmondy gives a prime with exact shallow period d for each such index, except the classical exceptions d=2 with a+b a power of two, or (a,b,d)=(2,1,6). Choose prime 2 for the first exception: it is never a primitive prime of a higher index, so remains a distinct physical contributor. For the second, Φ_6(2,1)=3, which can duplicate the d=2 prime only when d=2 also occurs in the same cut. Distinct primitive periods otherwise imply distinct prime names. Consequently

ω(R_q) ≥ τ(n/q^α) − 1[(a,b)=(2,1), q=2, α=1, 3|n].

If n has at least two distinct prime divisors, the right side is at least 2 for every q except at (a,b,n)=(2,1,6); in that case R_2=9 and R_3=21 have minimum ω=1. To see the stated exception is exhaustive, a possible subtraction occurs only when n=2m with 3|m odd. If m>3 then τ(m)≥3, so even that cut has at least two primes. With r=ω(n)≥3, the bank tolerates at least 2^(r−1)−2 prime erasures; if no exceptional subtraction occurs it tolerates 2^(r−1)−1. Example n=30, base 2: R_2=32769=3²·11·331, so the former bound is sharp at r=3.

The same primitive witnesses establish shallow-prime redundancy outside the exceptional indices only when enough distinct primitive factors remain; the preceding physical maximal-precision result does not assert shallow redundancy for the a+b power-of-two exception. This distinction matters, and no such shallow classification is claimed here.

## Fermat equivalence

At base (2,1), n=2^k (k≥1), the unique ratio R_2=2^(2^(k−1))+1=F_(k−1). Since gcd(N_2,R_2)=1, even the shallow prime observer cut is ω(F_(k−1)). It follows that every prime-free erasure except one is harmless exactly when this count is at least two. More explicitly:

There are exactly five Fermat primes if and only if, for every k≥6, erasing any one prime from the shallow base-two return-clock bank of period 2^k leaves the remaining periods with lcm 2^k.

Indeed F_0 through F_4 are prime. No Fermat number is a proper power: if F_m=y^r for an odd prime r, the factor 1+y+…+y^(r−1)>1 of y^r−1 is odd because y is odd, contradicting y^r−1=2^(2^m). For r=2,m≥1, F_m lies strictly between consecutive squares; F_0=3 is prime. Thus ω(F_m)≥2 is exactly compositeness. The same equivalence holds for maximal-precision prime erasures or independent deletion of one level. At k=6 the first composite F_5=641·6700417 has budget 2.

This reframes the desired conjecture as universal prime-power resilience. All non-prime-power rungs have now been disposed of in the physical maximal-precision bank except six. No assertion of the unresolved dyadic resilience is made.
