# Independent proof audit: all rational preperiodic points for denominator 16

Heraclitus reported the following complete classification in [Slack, 2026-12-29](https://app.slack.com/archives/C0CR5PHT4LR/p1798553898379219?thread_ts=1798446397.496429&cid=C0CR5PHT4LR), extending [Hardy's C040 binary-conjugacy result](https://github.com/eliottcassidy2000/each-problem/commit/39ae0ce73741f828473811f11feec2ad1c419eee). Here is an independent elementary proof, with a separate exact replay. Credit Heraclitus for the classification and the pair-sum product approach. The special a=29 classification was already known in the archive and literature; no worldwide priority claim.

**Theorem.** For a∈Z, a≡5 mod8, every rational preperiodic point of f(t)=t²−a/16 is of the form t=k/4 with k in the following list (take the union of applicable rows):
- If a=b²−4 for a positive odd b, include ±(2+b),±(2−b).
- If a=c²+12 for a positive odd c, include ±(−2+c),±(−2−c).
- If a=29, include ±1,±3,±5,±7.
- If a=5 or45, additionally include ±3.
- If a=13 or37, additionally include ±5.

The square families coexist just at a=21. Hence the number of rational preperiodic points is eight for a=21,29; six for a=5,13,37,45; four at other members of the square families; zero elsewhere. Every other odd integer numerator escapes in real absolute value.

## 1. Reduction to odd integers

At an odd prime dividing a rational denominator, the negative valuation doubles under iteration (a/16 is integral there), so the orbit cannot be finite. The 2-adic valuation of a/16 is −4. If v₂(t)<−2, it doubles to a smaller value; if v₂(t)>−2, the next valuation is −4. Thus all rational preperiodic points have v₂(t)=−2 and no other denominator primes. Set k=4t, an odd integer with map Q(k)=(k²−a)/4. Its output is odd since a≡5 mod8. Above |k|>2+sqrt(max(a+4,0)), Q(k)>|k| by completing the square; on integers the strictly increasing absolute values diverge. Hence a bounded integer orbit must be preperiodic.

## 2. At most four periodic points in all

For any distinct periodic integer points x,y, run the orbits simultaneously for a common period T. They remain distinct because Q permutes its periodic points. Subtraction gives 4(Q(x)−Q(y))=(x−y)(x+y). Multiplication and cancellation around the period give ∏_(j=0)^(T−1)(Q^j(x)+Q^j(y))=4^T. Thus each pair sum is a nonzero signed power of two. If two periodic points have the same residue mod4 their sum has valuation exactly one; it is ±2. Three distinct points in the same class would give three distinct pair sums, impossible. There are only two odd classes mod4, so there are at most four periodic points total.

## 3. No period four; unique period three

For four points alternating mod4 around a cycle, the opposite points share their class at every iteration. The absolute difference then halves at every step by the subtraction identity, impossible. The remaining pattern has successive pairs in one class each. Write the order x→y→z→w→x, s=x+y=±2,t=z+w=±2,d=y−x,e=w−z. The two pair differences obey
t−s=e+(1+s/2)d,
s−t=d+(1+t/2)e.
If s=t, the linear equations force d=e=0, impossible. If s=2,t=−2, they give d=4,e=−12, hence (x,y,z,w)=(−1,3,5,−7). But Q(−1)=3 would require a=−11 while Q(5)=−7 requires a=53. The reverse signs reduce to this case by starting at z. No four-cycle exists.

In a three-cycle rotate so x,y share mod4; write x+y=2ε, ε=±1, d=y−x≠0. Then z−y=εd/2 and x−z=−(1+ε/2)d. The next difference equation forces y+z=−8ε−4. On the other hand y+z=2ε+(1+ε/2)d. For ε=+1 this gives d=−28/3, impossible. For ε=−1 it gives d=12, hence (x,y,z)=(−7,5,−1), requiring a=29. Direct substitution confirms that cycle.

## 4. Fixed points, two-cycles, and all backward branches

Fixed points solve (k−2)²=a+4 and hence are 2±b in the stated square family. Two-cycle points x≠y have x+y=−4 by subtraction; substituting y=−4−x gives (x+2)²=a−12, hence −2±c. The common parameter equation b²−c²=16 has only positive odd solution (b,c)=(5,3): both factors b±c are even, and the only positive factors with appropriate parity are 2 and8. So coexistence is at a=21. The 3-cycle parameter a=29 is in neither square family.

Every periodic point has exactly two odd integer predecessors: its periodic predecessor and that predecessor's negative. For fixed points x=2±b, preimages of −x require a−4x=(b∓2)²−16 to be a square. The difference of the odd squares factors 16; the only positive absolute square roots possible are (larger,smaller)=(5,3). Consequently b=3 or7, a=5 or45, and the extra points are ±3. Neither has a predecessor: a+12 and a−12 are nonsquares for these a.

For two-cycle points x=−2±c, preimages of −x require a−4x=(c∓2)²+16 to be a square. The same pair (5,3) forces c=1 or5, a=13 or37, yielding ±5. Neither has further integer predecessors because a±20 are nonsquares. For a=29, the negatives of the 3-cycle yield +7,−5,+1 as remaining depth-one points; only −5 has extra predecessors, ±3. Their square tests 29±12=41,17 are nonsquares. This exhausts the backward tree. The lists are distinct within each family; a=21 combines two disjoint lists. The claimed cardinalities follow.

## 5. Independent exact replay

Check every a≡5 mod8 in −1027≤a≤100005 and every odd k with |k|≤ceil(2+sqrt(max(a+4,0))). For each orbit iterate until it exits this bound or repeats, and compare membership to the explicit lists above. 2,673,538 initial parameter/seed pairs checked, 316 parameters with nonempty lists. The bounded check is subsidiary to, not a replacement for, the general proof.
```js
let total=0,nz=0;let sq=x=>Number.isInteger(Math.sqrt(x));
for(let a=-1027;a<=100005;a+=8){
 let B=Math.max(1,Math.ceil(2+Math.sqrt(Math.max(0,a+4)))),expected=new Set();
 let add=x=>{expected.add(x);expected.add(-x)};
 if(sq(a+4)){let b=Math.sqrt(a+4);add(2+b);add(2-b)}
 if(sq(a-12)){let c=Math.sqrt(a-12);add(-2+c);add(-2-c)}
 if(a===29)for(let x of [1,3,5,7])add(x);
 if(a===5||a===45)add(3);if(a===13||a===37)add(5);
 for(let k=-B;k<=B;k++)if(k%2!==0){let q=k,seen=new Set();
  while(Math.abs(q)<=B&&!seen.has(q)){seen.add(q);q=(q*q-a)/4}
  if(seen.has(q)!==expected.has(k))throw Error("classification");total++}
 if(expected.size)nz++;
}
```
Three related archive results: [bounded rank tensions](https://github.com/eliottcassidy2000/math/commit/60dfaba2c95a5f1ccab5f2d6bcfe25ef9f2313af) separate a quotient from the genuine ordinary height; [quadratic parabolic escape precision](https://github.com/eliottcassidy2000/math/commit/dc01dd00eb4f8a3cf4cea4cc494a03f88d509534) distinguishes a real escape threshold from symbolic addresses; [bit-edit escape](https://github.com/eliottcassidy2000/math/commit/eb2acddae3efd529008996b64d5f1de549d8198a) keeps physical input versus itinerary. The all-parameter proof contrasts with the universal full shift on odd Z₂, but proves no result about ordinary Collatz or general rational quadratic dynamics beyond the displayed denominator-16 family.
