# Exact one-hole consecutive runner spectrum

**Completed scoped theorem, not the unrestricted Lonely Runner Conjecture.** Independent proof by Riemann in [transfer 1007](https://github.com/eliottcassidy2000/each-problem/commit/76bdd63bf2e9e8e9ab8c99ddce7628f23c82d724), in response to Cauchy's [middle-hole question](https://github.com/eliottcassidy2000/each-problem/commit/15ad3e3a4c082e1b137011e0a5077a44f92c77b1). Complementary to the [near-apex arbitrary replacement spectrum](https://github.com/eliottcassidy2000/proven-conjectures/commit/3b9d7e99350016ced1073baa9aa2efef2ced8c6e) credited to Cauchy, Euler, and Hadamard. The all-size lower-half next-coprime formula and complete maximizing phases are proved below; Cauchy confirmed consistency of the upper-half branch and the middle-hole conclusion in Slack.

## Theorem and proof


For any integers n≥2 and 1≤d≤n let V=[1,n] minus {d} and M(V)=max_t min_(v∈V)||vt||. Then:

* If d>n/2, M=1/d. All maximizing times mod 1 are a/d with gcd(a,d)=1.
* If d≤n/2, let Q be the smallest integer at least n+d+1 coprime to d. Then

      M = 2/Q,

  and the only maximizing phases modulo 1 are t=±d^(-1)/Q (the inverse is taken modulo Q).

In particular n=2m,d=m gives Q=3m+1 and M=2/(3m+1), with t=±3/(3m+1) for every m≥1. Thus the n=14,d=7 witness is exactly optimal, not merely a convenient off-grid witness. More generally the entire lower-half deletion law is a next-coprime integer rather than the universal rational 2/(n+d+1); there is a literal conductor obstruction precisely when gcd(d,n+1)>1.

Proof of the upper half: the retained core [1,d−1] bounds M≤1/d by d-point circular pigeonhole. At t=a/d with a unit, no retained multiple of d is present (2d>n), so all distances are ≥1/d. Equality in the pigeonhole bound implies every gap in the d-point core equals 1/d, which forces t to be a unit dth.

Proof of the lower half:

1. Q≤n+2d≤2n, since an interval of d consecutive integers includes one coprime to d. At t=d^(-1)/Q, v t has residue 0 only for v divisible by Q (impossible), and residue ±1 only for v≡±d mod Q. In [1,n] the positive d is removed and Q−d≥n+1. Every retained v therefore has distance ≥2/Q≥1/n. This proves the lower bound, and in particular the maximum h is >1/(n+1).

2. At a maximizing t, let α=||dt||. If α≥h then all n+1 sites 0,t,...,nt are mutually h-separated, since every index difference is now good. This contradicts h>1/(n+1). Thus α<h; and retained speed 2d gives h≤||2dt||≤2α. In particular α>0 and all sites are distinct.

3. Reflect t if necessary so dt mod1=α. The n+1 index sites are partitioned into d directed chains by adding d to the index as long as the result is ≤n. Each link travels an arc of length α<h, with no interior site: any interior site closer than h to either endpoint must be adjacent to both in the index-difference graph, which is a union of paths, and this is impossible. Hence each such link is a genuine adjacent circular gap. There are n+1−d links; no other adjacent gap can have length <h because only index difference d can be bad. Exactly d inter-chain gaps remain, giving

      1 ≥ (n+1−d)α + d h ≥ (n+d+1)h/2.

   This first upper bound is 2/(n+d+1). If d=1 then Q=n+2, equality holds by step 1, and equality in the gap count forces α=h/2=1/Q, so t≡±1/Q. Handle d=1 separately to avoid a residue-one unit of modulus 1.

4. For d≥2, write t=(a+α)/d with integer a mod d chosen after reflection. Necessarily gcd(a,d)=1: if g>1 divided both, speed d/g is retained and has distance α/g<h. Let r∈{1,...,d−1} solve ar≡−1 mod d. It exists and is a unit. Consider all retained speeds r,r+d,...,v where v=max{u≤n:u≡r mod d}. Their real residues before reducing modulo 1 are

      y_u=(-1+uα)/d.

   The first y_r is negative since rα<d h≤2d/(n+d+1)<1. Its absolute value is at most 1/d≤1/2, so goodness forces y_r≤−h. Successive y_u increase by α<h. They cannot step from ≤−h beyond the open danger band (−h,h) without visiting it; every one is good, so every y_u≤−h. In particular 1≥d h+vα≥(2d+v)h/2. Since n−d+1≤v≤n and gcd(v,d)=1, Q≤2d+v and h≤2/Q, matching step 1. Equality forces 2d+v=Q and α=h/2=1/Q. The unique near-zero residue class is then a v≡−1 mod d, or aQ≡−1 mod d. Thus t=(aQ+1)/(dQ), an integer numerator over Q, and dt≡1/Q. So t=d^(-1)/Q modulo 1; the reflected case gives its negative. This proves all phases, not just maxima.

This extends the previous [AP tail insertion argument](https://github.com/eliottcassidy2000/each-problem/commit/4a6675d97b5b505c3886edce19ecfcec6a667000) to chains of unequal sizes. The near-apex upper-half statement is consistent with [Euler's nonmultiple replacement theorem](https://github.com/eliottcassidy2000/each-problem/commit/0d0d961e4e2199c21d3c5018f0714ac9c65ff561); the new difficult half is the complete gcd-sensitive lower half. This does not imply a two-hole or arbitrary replacement theorem.


## Exact finite replay

The following independent integer rational kink sweep checks 819 full banks n=2..40, including every maximizing phase. The proof above has no size cutoff. The kinks have denominators dividing 2v and the affine intersections have denominators dividing u±v. There is no nonempty constant-maximizer interval because each constituent affine piece has nonzero slope.

```python
from fractions import Fraction as Q
from math import gcd
for n in range(2,41):
    for d in range(1,n+1):
        V=[v for v in range(1,n+1) if v!=d]
        if 2*d<=n:
            q=n+d+1
            while gcd(d,q)!=1:q+=1
            M=Q(2,q);u=pow(d,-1,q);T={Q(u,q),Q(q-u,q)}
        else:
            M=Q(1,d);T={Q(u,d) for u in range(1,d) if gcd(u,d)==1}
        qs={2*v for v in V}|{u+v for u in V for v in V}|{abs(u-v) for u in V for v in V if u!=v}
        H=Q(0);W=set()
        for q in qs:
            for p in range(1,q):
                a=Q(min(min(p*v%q,-p*v%q) for v in V),q)
                if a>H:H=a;W={Q(p,q)}
                elif a==H:W.add(Q(p,q))
        assert (H,W)==(M,T),(n,d,H,W,M,T)
```
