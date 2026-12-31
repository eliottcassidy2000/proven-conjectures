# Complete all-order, all-height single arithmetic-progression replacement theorem

**Status: proved, independently reviewed.** This settles the archived S609 mod-3 doubling conjecture and the continuum step S610/S612, and corrects the finite S612b family list, giving a complete all-order classification for one replacement. The unrestricted Lonely Runner Conjecture remains open. This proof is deliberately scoped to a single speed replaced in the standard AP.

Original source: [S609](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_doubling_sporadic_mod3_s609.py), [S610](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-doubling-law-proof-s610.md), [S612b](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_single_swap_classification_s612b.py).

## Main result at a glance

For every integer n>=4, every 1<=a<n and every b>=n, the bank ({1,...,n-1} minus {a}) union {b} satisfies M>=1/n. The exact lower-half tight exceptions are (5,2,7) and (6,2,9). For upper-half a>=ceil(n/2), put r=n-a and w_* = min_{1<=c<a,gcd(c,a)=1}(c+a*1[c<r]). Tightness occurs precisely when b=ell*a and ell*r<w_*. Every other bank is strictly lonely. For upper-half replacements the maximum and the full maximizing-time set have an exact formula (Part II). The even-n n-2 doubling is tight iff 3 divides 2n-1. At large n other tight families genuinely occur, including (32,30,90) and (33,30,60).

**Review and reproducibility:** A separate literal-proof audit checked all continuum cells, strict/closed endpoint distinctions, the equality exclusion in the upper lane, and the lower-half denominator cases d>=3, d=1, d=2, including both exceptions; no gap was found. Independent exhaustive rational pair-pinch maximization (including peaks/self-pairs) checked 3,438 physical banks, n=4..15, all a=1..n-1 and b=n..4n, with zero discrepancies in the claimed exact radii and complete witness sets. This is distinct from the original endpoint-sweep tests (1,294 all-doubling and 9,443 upper-half banks, 8,953 lower-half physical banks) and the 843,051 full-cap compiler checks through n=100. The exact proof, not these finite enumerations, establishes the all-order result. No computational proof of unrestricted LRC is claimed.

## Part I. Exact deleted-AP continuum cells (upper half)


The standard AP has maximum 1/n (circular pigeonhole on n orbit points). Therefore if every speed other than a is STRICTLY safe at t, the omitted speed must have ||a t||<h. Equality at a is impossible: its unique tent is locally affine at h<1/2 and can be increased by a one-sided perturbation while all other guards stay strict, contradicting the AP bound.

Write a t=k+epsilon, |epsilon|<h, k integral. Necessarily gcd(k,a)=1: if g=gcd(k,a)>1, speed a/g is in the undeleted AP and has distance |epsilon|/g<h. Conversely at such a unit k, every remaining speed w has a nonzero residue r_w=w k mod a, since a>=n/2 ensures no other multiple of a in 1,...,n-1. Its fractional phase is

    (r_w+w epsilon)/a

without wrap, because |w epsilon|<1. For epsilon>0 every guard automatically clears the lower endpoint h since r_w>=1 and 1/a>h. Every residue r_w<=a-2 likewise clears the upper endpoint because r_w+w epsilon<a-1<a(1-h). The ONLY possible upper blocker has r_w=a-1. Its strict inequality is w epsilon<1-a h=r/n. Hence in this positive half-cell the exact strict-core interval is

    0 < epsilon < min(h, r/(n w_-)),
    w_- = max{w in [1,n-1] minus {a}: w k = -1 mod a}.

For negative epsilon the analogous maximal physical representative w_+ has w k=+1 mod a. At epsilon=0 the core is strict as well. This describes ALL strict-safe points of the deleted AP; it came from the exact AP bound, not from a local guess around selected pinches.

The doubled runner 2a has distance 2|epsilon| throughout these cells (since 2|epsilon|<2/n<=1/2). It is strict iff |epsilon|>h/2. Therefore the enlarged bank is strictly safe iff some maximal representative w_+ or w_- is <2r.

As k ranges over units, the residue c=±k^{-1} ranges over all units modulo a. Its maximal representative in the physical bank is exactly

    w(c)=c+a if c<r, and c otherwise, for 1<=c<a.

We have proved strictness iff some unit c has w(c)<2r. If a>=2r, every c<r has w(c)>2r, and the exact condition reduces to a unit in [r,2r-1]. If a<2r-1, c=1 works (here r>=2). If a=2r-1, the unit c=a-1=2r-2>=r works. This proves the strictness classification in every case. For a>n/2 the closed time 1/n is safe, since 2a is strictly between n and 2n, and all other speeds are <n. When a=n/2 the strict case a<2r applies. Thus all non-strict cases are precisely tight, not counterexamples.



## Part II. Exact upper-half arbitrary replacement theorem

## Theorem
Let n>=4, h=1/n, ceil(n/2)<=a<n, r=n-a. Replace a in the AP {1,...,n-1} by any integer b>=n. Put

    w_* = min_{1<=c<a, gcd(c,a)=1} (c+a*1[c<r]).

Then the exact maximum and full witness set are:

1. If a does not divide b: M=1/a exactly, attained precisely at t=k/a with gcd(k,a)=1.
2. If b=ell*a (ell>=2): M=max(1/n,ell/(ell*a+w_*)).
   - If ell*r>w_*, the only maxima are the two reflected times t=(k+1/(b+w_*))/a and 1-t, where k c_*=-1 mod a and c_* uniquely minimizes the maximal representative.
   - Otherwise the bank is tight, and all maxima are precisely the unit j/n clocks; the deleted runner and the new replacement never bind there.

Every upper-half single replacement is therefore lonely, at ALL replacement heights. In particular a multiple of n used as replacement is always strictly safe in this family.

## Proof
Reuse the exact [deleted AP core cells](https://github.com/eliottcassidy2000/each-problem/commit/65eab7b052bff800d8ee094c683f77935f599e62). Any time strictly safe for the undeleted speeds has a t=k+epsilon, |epsilon|<h, k a unit modulo a. At epsilon=0 the core has exact clearance 1/a: all nonzero residues mod a occur. For epsilon>0 every speed except those with residue -1 stays at distance >=1/a; the decreasing guard of maximal representative w(k) has distance (1-w(k)*epsilon)/a. The reflected statement applies to epsilon<0. Hence any noncentral strict-core point has clearance strictly below 1/a.

If a does not divide b, every unit a-clock makes b k a nonzero residue modulo a and has minimum 1/a. No other time attains this above-h clearance. This proves case 1, with the full labeled witness set.

If b=ell*a, its distance is ||ell epsilon||. On each positive half-cell the optimum is at epsilon_*=1/(b+w(k)): for epsilon<=epsilon_* one has ell epsilon<=ell/(b+w(k))<1/a<=1/2, so the replacement distance is ell epsilon and increases to this value. For larger epsilon, including when the replacement wraps, the decreasing core constraint is strictly below that value. The candidate is inside |epsilon|<h since b>=n and w(k)>0. It is strict for the full bank exactly if ell/(b+w(k))>h. Thus the maximum above the floor, if any, is precisely ell/(b+w_*), attained in the unique minimizing residue and its reflected half-cell. This comparison explicitly controls every later period of the high speed, not only the first period.

If no strict case exists, then ell*r<=w_*<n. This forces n not to divide b: if n|ell*a, then n|ell*r, positive, hence ell*r>=n, contradiction. Thus t=1/n is a closed witness and M=h. As in S609, no new tight witness can occur in |epsilon|<h unless w(k)<=ell*r; combined with tightness this implies w_*=ell*r. But w_* is coprime to a, so if equality held, then gcd(r,a)=1. When r<a, c=r is a unit and w(r)=r, so w_*<=r<ell*r, contradiction. When r=a, the strict inequality ell*r>w_* already holds because w_*<=n-1<2r. Thus there is no such noncentral tight point. Every maximizer must satisfy the whole original AP, and hence is a unit j/n from circular pigeonhole. All those ticks work since n does not divide b. Tightness requires gcd(r,a)>1 (otherwise w_*<=r), hence gcd(a,n)>1 and gcd(b,n)>1, so neither the removed nor added speed binds.

This proves the theorem. For the S610 original n even, a=n-2, b=2n-4, the non-tight lane w_*=3 gives unique opposing bottlenecks {3,2n-4}, sum 2n-1, and the tight lane gives the inherited unit n-clock. The source's exact continuum maximum formula now follows without projecting all continuum points onto the fine lattice.



## Part III. Exact lower-half continuum cells and height cap

Let n>=4, h=1/n, 2<=a<n/2, r=n-a. Delete speed a from {1,...,n-1}. Every point strictly safe for the remaining core must have a t=k+epsilon, |epsilon|<h, k unit mod a, exactly as proved in S608. As before each w not divisible by a has phase (r_w+w epsilon)/a with 0<r_w<a and |w epsilon|<1. Thus on the positive side only the residue -1 can approach the forbidden endpoint; write

    W(k)=max{1<=w<n : w k=-1 mod a}.

The additional feature is that 2a belongs to the core. Every multiple ja with 2<=j<=floor((n-1)/a) has phase j epsilon, and |j epsilon|<(n-1)/(na)<1/a<=1/2, so the strongest lower constraint is precisely |epsilon|>h/2, from 2a. Consequently all positive-side strict-safe intervals of the deleted core are exactly

    L_k=(k+h/2)/a < t < U_k=(k+min(h,r/(n W(k))))/a.

The negative intervals are their reflections. Every such interval has positive length because r>n/2 and W(k)<=n-1. There are phi(a) positive-side intervals. No other strict-core times are missing: the proof uses the AP obstruction and every actual multiple and residue constraint.

## Exact decision for ANY replacement b>=n
Intersect each of these actual intervals with the new strict guard. There is an admissible time iff some integer j satisfies

    b L_k -1+h < j < b U_k -h.

Indeed the new allowed cells are ((j+h)/b,(j+1-h)/b), and intersection of two open intervals is exactly those two strict endpoint inequalities. The integer count inside the displayed range is max(0, ceil(b U_k-h)-floor(b L_k-1+h)-1). Thus the exact strict-safe decision costs O(phi(a)) rational comparisons once W(k) is found (the maximum representative is computed from -k^{-1} mod a and the upper limit n-1). This is independent of the replacement height in arithmetic operation count and polynomial in its bit length.

The explicit physical corridor length has the uniform lower bound

    U_k-L_k >= (n-2a+1)/(2 a n(n-1)).

If b times this width exceeds 2h, the entire interval cannot fit into a single closed bad tooth of the new guard, so a strict witness exists. In particular

    b > 4 a(n-1)/(n-2a+1)

always gives a strict full bank. For a<=n/6 this right side is strictly below n, so EVERY replacement b>=n is strictly safe in that entire low-deletion lane. For a=1 separately, the strict-core interval near zero is (h/2,h); b>=n gives phase length >=1/2 >=2h, strict escape, with the only equality n=b=4 still strictly safe on the first interval (phases 1/2 to 1). Thus all a=1 replacements are also strict.

Together with S610 (a>=n/2), this reduces the remaining general AP single-replacement classification to a finite O(n^2) replacement cap for every fixed n and a in (n/6,n/2). If the exact strict test fails and b is not a multiple of n, the original unit n-clock is a closed witness, so the bank is tight. The possibility b divisible by n in the remaining finite-width lane is not ruled out here; no unrestricted all-n single-swap theorem is claimed.



## Part IV. Complete classification: finish the lower-half lane

## Theorem
For n>=4, 1<=a<n, b>=n put V=({1,...,n-1} minus {a}) union {b}. Every such bank has M(V)>=1/n. Its tight cases are exactly:

1. The lower-half exceptions (n,a,b)=(5,2,7),(6,2,9).
2. Upper-half a>=ceil(n/2), with b=ell*a, ell>=2, r=n-a, and
       ell*r < w_* := min_{1<=c<a, gcd(c,a)=1} (c + a*1[c<r]).
   No equality case ell*r=w_* is possible in this lane.

Every other replacement is STRICT (M>1/n). The upper-half exact radius and witness set are given in [S610](https://github.com/eliottcassidy2000/each-problem/commit/c1ac9cb04a41b508f8af94111ca41c09690a7bf2). In particular the familiar n-2 doubling with even n is tight iff 3|(2n-1), but infinitely many other tight families exist. For example (n,a,b)=(32,30,90) has r=2, w_*=7 and ell*r=6; (33,30,60) has r=3, w_*=7. Thus the exact bounded archive result does not extrapolate to its asserted family list.

The upper-half proof and the case a=1 are already complete in S610 and [S612](https://github.com/eliottcassidy2000/each-problem/commit/40783153b1d1acd427078c6318674317b3c8a015). We prove the remaining lane 2<=a<n/2 below.

## Lower-half proof

Put h=1/n, r=n-a, lambda=b/a, s=n-2a>=1. The exact S612 positive-side strict-core intervals are

    t=(k+epsilon)/a,   gcd(k,a)=1,
    h/2 < epsilon < min(h, r/(n W(k))),
    W(k)=max{1<=w<n : wk=-1 mod a}.

Each of these intervals has positive length. They come from the original AP obstruction, the exact first-cell phases, and the lower constraint from the surviving speed 2a; no residue-to-continuum assumption remains. At the common lower endpoint epsilon=h/2 all other guard distances are strictly safe except possibly 2a, whose clearance increases immediately into the interval. The new runner has phase b*k/a+lambda/(2n) mod1. If it is strictly safe at that lower endpoint, a small positive perturbation makes the whole bank strict.

For later use the S612 corridor width gives strict escape whenever

    lambda > 4(n-1)/(n-2a+1) = 4(n-1)/(s+1).

For a chosen k with W=W(k), a sharper sufficient estimate (when W>=r) is

    lambda > 4 W/(2r-W).

When W<=r the width in epsilon is h/2 and lambda>4 suffices. These are just the condition that b times the physical interval length exceeds 2h, the width of a single closed bad tooth. The replacement cannot cover that whole interval irrespective of phase.

### A. Effective denominator d=a/gcd(a,b)>=3
The values b*k/a mod1 as k ranges over units mod a are exactly the unit residues of denominator d, by surjectivity of unit reduction and multiplication by b/gcd(a,b). In particular the two phases at the lower endpoint corresponding to residues +1/d and -1/d differ by circular distance min(2/d,1-2/d).

For d=3 this distance is 1/3>2/n because a>=3 and n>2a>=6. For d>=4 it is 2/d>=2/a>2/n. They cannot both belong to the same closed bad arc of length 2h. Thus at least one new phase is strictly safe, and the lower-endpoint perturbation gives strictness of the full bank.

### B. Effective denominator d=1
Here lambda=ell is an integer >=3 because b>=n>2a. If ell<2n-2, the lower-endpoint phase ell/(2n) is strictly between h and 1-h (no wrap), proving strictness.

For ell>=2n-2 and s>=2, the corridor-width condition holds since 2(n-1)>4(n-1)/(s+1). If s=1, choose k with -k^{-1}=1 mod a. The maximal runner W=a+1=r gives upper endpoint h, and ell>4 suffices (n>=5, so ell>=8). All cases are strict.

### C. Effective denominator d=2
Now a is even and lambda is a half-integer >=5/2. Every unit k maps b*k/a to 1/2. If lambda<n-2, the lower-endpoint phase 1/2+lambda/(2n) lies strictly in (h,1-h), so strictness follows. The case lambda=n-2 is impossible because lambda is half-integral.

Suppose lambda>n-2. For a>=4:
- s=1: choose representative c=1, so W=a+1=r and lambda>n-2>=7>4.
- s=2 or 3: choose unit residue c=a-1>=s. Its maximal representative is W=2a-1. The corridor escape condition is lambda>4W/(2r-W)=4(2a-1)/(2s+1), which is strictly less than n-2=2a+s-2.
- s>=4: generic escape threshold 4(n-1)/(s+1)<=4(n-1)/5<n-2 since n>=8.

For a=2 and n>=7, W equals n-2=r when n is odd, giving threshold 4<n-2. If n is even W=n-1 and the sharp escape threshold is 4(n-1)/(n-3)<n-2 for n>=8. Thus all these cases are strict.

Only a=2,n=5 or 6 remain. For n=5, lambda>3 and escape at lambda>4 leave only b=7. The positive core interval is (11/20,3/5); multiplication by 7 places it inside (77/20,21/5), with no strict-safe points at h=1/5. For n=6, lambda>4 and escape at lambda>20/3 leave b=9,11,13. The positive interval is (13/24,17/30); multiplying by 11 or 13 contains strict-safe phases, while multiplying by 9 gives (117/24,153/30), entirely in the closed bad arc at the integer 5. The reflected intervals behave identically. Both exceptional banks b=7 at n=5 and b=9 at n=6 have the closed witness 1/n because b is not divisible by n. Thus both are tight, and all other lower-half replacements are strict. This completes the theorem.



## Independent exact interval cap replay

The previous [S612 physical sweep](https://github.com/eliottcassidy2000/each-problem/commit/40783153b1d1acd427078c6318674317b3c8a015) compared the exact core rule directly to 8953 actual physical banks. The following independent compiler replay now sweeps the entire finite-height cap for every lower-half deletion 2<=a<n/2 through n=100; beyond the cap escape is proved. It yields exactly the two exceptional triples above over 843051 distinct rows.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let checked=0,zero=[];
for(let n=4;n<=100;n++)for(let a=2;2*a<n;a++){
 let r=n-a,units=[];
 for(let k=1;k<a;k++)if(gcd(k,a)===1){
  let w=0;for(let v=1;v<a;v++)if((v*k+1)%a===0){w=v+a*Math.floor((n-1-v)/a);break}
  units.push({k,w});
 }
 let cap=Math.max(n,Math.floor(4*a*(n-1)/(n-2*a+1)));
 for(let b=n;b<=cap;b++){
  let pass=false;
  for(let {k,w} of units){
   let lN=2*n*k+1,lD=2*n*a,uN=n*w*k+Math.min(w,r),uD=n*w*a;
   let xN=b*lN*n-(n-1)*lD,xD=lD*n,yN=b*uN*n-uD,yD=uD*n;
   if(Math.ceil(yN/yD)-Math.floor(xN/xD)-1>0){pass=true;break}
  }
  if(!pass)zero.push({n,a,b});checked++;
 }
}
console.log({checked,zero})
```

This closes the **full stated one-replacement problem**, not the unrestricted lonely-runner conjecture. It supplies a complete correction to the archived finite family list and a genuinely uniform continuum proof. The remaining multi-replacement problems and general LRC14 are separate.


### Pinned research steps
- [S608 all-order AP doubling classification](https://github.com/eliottcassidy2000/each-problem/commit/65eab7b052bff800d8ee094c683f77935f599e62)
- [S609 exact doubling radius and witness sets](https://github.com/eliottcassidy2000/each-problem/commit/70f5e8f61dd01ec9a8bea29f05af740e7a4eab1e6)
- [S610 exact upper-half one-replacement radius and witnesses](https://github.com/eliottcassidy2000/each-problem/commit/c1ac9cb04a41b508f8af94111ca41c09690a7bf2)
- [S612 lower-half exact continuum cap](https://github.com/eliottcassidy2000/each-problem/commit/40783153b1d1acd427078c6318674317b3c8a015)
- [S612b complete all-order classification](https://github.com/eliottcassidy2000/each-problem/commit/834232ff92aee2578e05e25bc5eacdddd87db302)
