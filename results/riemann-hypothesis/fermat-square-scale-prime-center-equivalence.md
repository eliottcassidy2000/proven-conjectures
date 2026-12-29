# Three-scale square dilation: an eventual prime-center sign criterion equivalent to RH

**Status:** A proved equivalence, not a proof of RH or a numerical verification of its premise. Read receipt U001: physical PDF pages 13–24 of the owner's forwarded ONE manuscript (96 physical pages, verified digest 15372d5246fd87f067f5d3849f666733739126922ba2cc845114ed08f58f991f). No source text or attachment is reproduced. This generalizes its three-scale tent/Mellin construction (sections 1.6–1.10); source assertions about its own finite replays are not independently certified here.

## 1. Unequal, arbitrary real scales

For any fixed real 0<a<b<c, put
```
f(u) = (c-b)(1-a/u), a<=u<=b;
       (b-a)(c/u-1), b<=u<=c;
       0 otherwise.
H(s) = integral_0^infty f(u) u^(s-1) du
     = [(c-b)a^s -(c-a)b^s +(b-a)c^s]/[s(s-1)].
D(X) = H(1) X - sum_{p prime} log(p) f(p/X).
```
The removable values of H at 0 and 1 are understood. In particular H(1) = (c-b)a log a -(c-a)b log b +(b-a)c log c >0. (Strict convexity of x log x.)

Integration by parts gives the displayed transform: f' is a(c-b)/u² on (a,b), -c(b-a)/u² on (b,c); their endpoint terms combine. For 0<sigma<1, strict concavity of x^sigma gives
```
(c-a)b^sigma > (c-b)a^sigma +(b-a)c^sigma.
```
The triangle inequality therefore proves H(s) != 0 throughout that open strip, independently of Im(s). This proves the noncancellation property for every fixed unequal triple; it is not a zero-location assertion.

As X grows, each summand of -log(p)f(p/X) has slope jumps at p/c, p/b, p/a equal to
```
-c(b-a)log(p)/p, +(c-a)b log(p)/p, -a(c-b)log(p)/p.
```
Only the middle jump is positive. D is concave on each interval between consecutive prime centers p/b. Consequently D(X)>=-B sqrt(X) eventually iff that inequality holds at all sufficiently large prime centers: add B sqrt(X), still concave for B>=0. Likewise eventual strict positivity on the prime centers is equivalent to eventual strict positivity on the full ray.

## 2. The exact analytic equivalence

For every fixed triple above, the following are equivalent:
1. RH.
2. D(X)=O(sqrt X).
3. D(p/b)>=-B sqrt(p/b) for all sufficiently large primes p, for some fixed B>=0.

Let P(s)=sum_p log(p)p^(-s), initially Re(s)>1. Then
```
integral_1^infty D(X) X^(-s-1) dX = H(1)/(s-1) - H(s) P(s) + E(s),
P(s) = -zeta'(s)/zeta(s) - sum_{p,k>=2} log(p)p^(-ks).
```
E is entire: only the finitely many primes p<c can contribute to the omitted interval X<1; the integral for each has compact support bounded away from zero. The prime-power tail is holomorphic for Re(s)>1/2. At s=1 the pole cancels; at real s in (1/2,1), zeta is nonzero by the alternating eta identity. Every zero rho of zeta with Re(rho)>1/2 in the critical strip induces a genuine pole, since H(rho) != 0 and the prime-power tail is holomorphic there.

For 3=>1 the concavity result gives G(X)=D(X)+B sqrt(X)>=0 eventually. Its Mellin transform differs by B/(s-1/2) and an entire finite-interval term. Landau's theorem for nonnegative Laplace transforms implies a real singularity at its finite abscissa of convergence. As the transform is analytic on the real ray s>1/2, its abscissa is <=1/2, contradicting any pole there. If the abscissa is -infinity the result is immediate. Reflection of zeros establishes RH. No assumption of a zero-free strip stronger than the ordinary symmetry was used.

For 1=>2 apply the classical smoothed von Mangoldt explicit formula:
```
S_all(X) := sum_{n>=1} Lambda(n) f(n/X)
 = H(1)X - sum_rho H(rho) X^rho + O_{a,b,c}(X^(-2)).
```
For large X, this follows by integrating the Riemann--von Mangoldt formula against -f'(u) with x=Xu. The constant term drops out as f vanishes at both ends; the trivial-zero part is O(X^-2); the zero sum is absolutely convergent since H(rho)=O((1+|Im rho|)^(-2)) on the critical strip and the zero counting function is O(T log T). Under RH the sum is O(sqrt X). Prime powers k>=2 contribute O(sqrt X) by the usual Chebyshev bound. This proves 2, and 2=>3 is immediate.

References: classical explicit formula and Hadamard logarithmic derivative: [Tao, 246B Notes 4, section 2](https://terrytao.wordpress.com/2021/02/12/246b-notes-4-the-riemann-zeta-function-and-the-prime-number-theorem/); [Rubinstein, shortened proof outline, Lemma 1.1](https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/outline_versions/rh-outline-v1.5.pdf) for the positivity/abscissa argument. The present result is not a proof or audit of that separate RH proof claim.

## 3. The new strict sign family, with an easy 1,4,9 example

Define T=(c-a)sqrt(b), U=(c-b)sqrt(a)+(b-a)sqrt(c), so T>U. Put K=2+gamma-log(4*pi)=0.0461914179... . By the standard xi Hadamard product and the functional equation, under RH sum_rho 1/[rho(1-rho)]=K, each summand positive. Indeed the logarithmic derivative difference at 1 and 0 gives the identity using xi'(1)/xi(1)=1+gamma/2-log(2 sqrt(pi)). Thus
```
sum_rho |H(rho)| <= K(T+U).
```
On the other hand the prime-square layer has the exact leading term
```
sum_p log(p) f(p^2/X) = (H(1/2)/2 + o(1)) sqrt(X)
                      = (2(T-U)+o(1)) sqrt(X).
```
This is unconditional, by partial summation of the prime number theorem with y=p/sqrt(X). All powers k>=3 total O(X^(1/3) log X)=o(sqrt X), and the weights are nonnegative. So RH implies
```
liminf_{X->infinity} D(X)/sqrt(X) >= 2(T-U) - K(T+U).
```
If 2(T-U)>K(T+U), RH is equivalent to eventual strict positivity of D at the prime centers p/b. The converse is Section 2 with B=0. For (a,b,c)=(1,4,9), T=16, U=14, H(1/2)=8, and the lower margin is 4-30K >2.6. The former (1,2,3) triangle does not meet this simple absolute-sum criterion (it needs a sharper estimate); the new family is deliberately wider, not fitted to the finite data.

Explicit 1,4,9 formulation: H(1)=27 log 9-32 log 4; f(u)=5(1-1/u) on [1,4] and 3(9/u-1) on [4,9]. Thus RH iff, for *all sufficiently large primes p*, the log-weighted prime sum with center p and support (p/4,9p/4) stays below (p/4)(27 log 9-32 log 4). Under RH the margin is eventually >2.6 sqrt(p/4). This is an asymptotic equivalence, not a finite all-prime certificate.


Source extension and archive context: [each-problem proof packet](https://github.com/eliottcassidy2000/each-problem/commit/5a75d9fb00cc3d86c0e649f9f2b8614877384147). The proved equivalence does not establish its premise.
