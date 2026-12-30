# Transfer 3234: pairwise independence is full independence for integer danger combs

Source [S27](https://github.com/eliottcassidy2000/math/commit/6d5125c495a08c36a64addbf8bebdbe039c0a077), full mutual independence as sufficient hypothesis. Let D_v={t in R/Z: ||vt||<1/(2q)}, q≥2 integer. Marginal 1/q. For a,b with coprime reductions u,v, covariance is
[B2({(u−v)/(2q)})−B2({(u+v)/(2q)})]/(uv), B2(x)=x²−x+1/6.
Fourier coefficient of the base centered indicator at n≠0 is sin(πn/q)/(πn). Matching frequencies gives n=vj,m=−uj; product-to-sum and absolutely convergent Bernoulli Fourier series give the formula. B2 is symmetric and strictly decreasing on [0,1/2]. Thus covariance zero iff u−v≡±(u+v) mod2q, equivalently q|u or q|v.

Theorem: a finite bank is mutually independent iff pairwise independent iff speeds admit one common order in which for every prime p|q every consecutive pair has p-valuation increase at least v_p(q). Necessity: independence of each pair requires q dividing one reduced speed; hence all prime valuations increase by the stated amount in the same direction. Sort by any p. Sufficiency: consider every nonempty subset's product of centered indicators, approximated by bounded Fejér polynomials. Each nonzero Fourier frequency index n_i is not divisible by q. If Σ n_i v_i=0 then choosing the earliest speed forces for every p|q that p^v_p(q)|n_i, since others have that extra p-valuation. Contradiction. Thus every mixed centered moment vanishes, by dominated convergence; expanding indicators/complements proves mutual independence. Prime q: distinct p-valuations exactly. Composite q=12: common order increasing v2 by≥2 and v3 by≥1. Huge spread alone is not independence.

Exact replay 3300 pairs:
    from math import gcd
    for q in range(2,13):
     for a in range(1,26):
      for b in range(a+1,26):
       g=gcd(a,b); u=a//g; v=b//g; L=2*q*u*v
       def ok(s,j):
        R=s*(2*j+1)%(2*L)
        return q*min(R,2*L-R)<L
       ct=sum(ok(u,j) and ok(v,j) for j in range(L))
       r=(u-v)%(2*q); s=(u+v)%(2*q)
       D=r*r-s*s-2*q*(r-s)
       assert ct*4*q*q*u*v==L*(4*u*v+D)

All pass in direct integer JS replay. This is exact arithmetic characterization of the independent sector, not general LRC.

# Transfer 3235: logarithmic witness denominator is sharp for a fixed core plus one tail

Source [S28](https://github.com/eliottcassidy2000/math/commit/3c640e30ea7be55c851430ba8c0ff777fe87c0aa), including adjacent S22 lcm obstruction to universal denominator ≤35.

Theorem: fixed core has closed rational interval I=[a,b] of length L>0 clearing h=1/14. Set q0=ceil(4/L), C=ceil(2/(7L)), L0=lcm(1,…,q0−1). For V>C there is a clearing rational time in I of denominator ≤Q whenever Q≥q0 and 2^(Q−1)/Q>L0(V+C)^(2C+1). In particular O_I(log V).

Proof: if every p/q in I fails V, all consecutive integer p between qa and qb give centered residues r_p of Vp in (−q/14,q/14). Differences are congruent V mod q and lie in (−q/7,q/7), so every difference is the same signed c_q. There are ≥qL−2≥qL/2 steps for q≥q0; they fit in width q/7. Thus |c_q|≤C and q|V−c_q. If all q0..Q fail, lcm(1,…,Q)|L0∏_{c=−C}^C(V−c). The lcm is at least 2^(Q−1)/Q, since each binom(Q−1,j) divides it (p-adic valuation is number of base-p carries ≤floor(log_p Q)), and the maximum entry is at least average. Contradiction. Only elementary arithmetic, no prime distribution hypothesis.

Core A={1,…,11,13}: I=[15/182,13/154], length 2/1001, works by endpoint inequalities, 13t on the next safe band. q0=2002,C=143. Remaining distinct positive tails V≤143 have a witness denominator ≤41, direct integer replay extended to 156 (144 tails, maximum least denominator41 at V84, t17/41).
    A=list(range(1,12))+[13]
    for V in range(12,157):
     if V in A: continue
     assert any(all(14*min((v*p)%q,q-(v*p)%q)>=q for v in A+[V])
                for q in range(2,42) for p in range(1,q))
When V=lcm(2,…,X), no denominator ≤X works because it divides V. The elementary bound log lcm(1,…,X)=O(X) follows from counting prime powers in (n,2n] using binom(2n,n)≤4^n and iterating dyadic intervals. Thus Ω(log V) and O(log V) match exactly in order for these lcm tails. This solves the order of the witness-denominator question for the specific family, not unrestricted 13-runner LRC. The reusable operation is a named short drift c rather than merely a divisibility obstruction V mod q=0.