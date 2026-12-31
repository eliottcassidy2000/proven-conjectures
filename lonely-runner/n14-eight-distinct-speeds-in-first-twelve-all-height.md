# All-height LRC14 with eight named distinct small speeds

Independent universal replay of the [Euler height-free interval tariff](https://github.com/eliottcassidy2000/each-problem/commit/4d9c4597e5a39887055f23a58f76b10d1f5ec707), following Ramanujan's 1/15 and Hardy's 1/14 core-bank work. Unlike the 14-moving-speed 1/15 result, this addresses THIRTEEN moving speeds at 1/14.

**Theorem (exact finite certificate with unbounded heights).** Any bank of 13 positive integer speeds containing at least eight distinct speeds in [1,12] has a common time with all distances to integers >=1/14. Repeated speeds are allowed. This also holds for a common integer dilation of the complete bank.

Proof. For a fixed named prefix, let I be its exact closed safe set at h=1/14 in [0,1/2], and L the longest interval length. Let r be the number of remaining speeds, in increasing order, and let w be their minimum. A dangerous interval pattern of speed v has mass on an interval of length L at most pL+p(1-p)/v, p=2h=1/7; the bound follows by integrating the centered periodic indicator, whose primitive has oscillation p(1-p). Thus the union of the r dangers on the longest interval has measure <L whenever
w> r p(1-p)/[(1-rp)L] = 24r/[14(14-2r)L].
This proves the entire infinite tail strictly safe at h, without enumerating any of its heights. Otherwise enumerate the next w from the previous+1 through the floor of this exact bound. Intersect I with [(14j+1)/(14w),(14j+13)/(14w)] for all relevant j, including isolated endpoints. Continue until r=0. A nonempty terminal set gives a witness; a zero-length nonterminal would require further work and is treated as a failure, not silently discarded.

To avoid duplicating banks with more small speeds, process c=12,11,10,9,8 distinct named small speeds in decreasing order, taking exactly c of [1,12], and only outsiders >12. Any bank with c'≥c small speeds was covered at its own c' stage. Repeated speeds can first be padded by distinct new speeds >12 to 13 without reducing the number of distinct small speeds; safety of the enlarged distinct bank implies safety of the original.

## Exact census
| c | root and successive node counts | maxima of next-speed caps |
|---|---|---|
|12|1,12|24|
|11|12,157,148|44,52|
|10|66,1291,4100,863|72,60,62|
|9|220,6510,48050,55064,3444|104,108,107,76|
|8|495,24637,521728,1348771,573970,11196|150,200,165,137,71|

Every terminal safe set was nonempty. Every nonterminal had strictly positive L. The c=8 stage has 2469601 nonterminal nodes. No externally imposed speed cutoff; the maximum cap 200 is the largest locally derived one, not a premise. The c=9 counts differ from the unrestricted outsider enumeration because we prune all outsiders <=12 after the earlier stages. 

## Reproducible exact code
Integers stored in Number for the short-grid fractions are exact; the largest endpoint denominator is 14*200, and endpoint cross-products are <=7,840,000. The interval-index divisions involve small integers; floors/ceilings cannot cross an integer because the nonintegral quotients have distance >=1/39200 from integers (integer quotients are exactly representable). The longest-width comparison and cap floor use BigInt. No numerical approximation to distances or interval endpoints.

```js
function* comb(a,k,i=0,p=[]){if(!k){yield p;return}for(let j=i;j<=a.length-k;j++)yield*comb(a,k-1,j+1,[...p,a[j]])}
const n=14, all=Array.from({length:12},(_,i)=>i+1),
lt=(a,b)=>a[0]*b[1]<b[0]*a[1],min=(a,b)=>lt(a,b)?a:b,max=(a,b)=>lt(a,b)?b:a;
function cut(I,w){let out=[];for(let [a,b] of I){
 let lo=Math.max(0,Math.ceil((n*w*a[0]-(n-1)*a[1])/(n*a[1]))),
 hi=Math.floor((n*w*b[0]-b[1])/(n*b[1]));
 for(let j=lo;j<=hi;j++){let l=max(a,[n*j+1,n*w]),r=min(b,[n*j+n-1,n*w]);if(!lt(r,l))out.push([l,r])}}
 return out}
function cap(I,r){let bn=0,bd=1;for(let [a,b] of I){let num=b[0]*a[1]-a[0]*b[1],den=a[1]*b[1];if(BigInt(num)*BigInt(bd)>BigInt(bn)*BigInt(den)){bn=num;bd=den}}if(!bn)return null;
 return Number(BigInt(2*r*(n-2))*BigInt(bd)/(BigInt(n*(n-2*r))*BigInt(bn)))}
for(let c=12;c>=8;c--){let r0=13-c,counts=Array(r0+1).fill(0),caps=Array(r0).fill(0);
 function rec(I,r,last){let d=r0-r;counts[d]++;if(!I.length)throw Error("empty");if(!r)return;
  let B=cap(I,r);if(B===null)throw Error("zero width");caps[d]=Math.max(caps[d],B);
  for(let w=last+1;w<=B;w++)rec(cut(I,w),r-1,w)}
 for(let core of comb(all,c)){let I=[[[0,1],[1,2]]];for(let w of core)I=cut(I,w);rec(I,r0,12)}
 console.log(c,counts,caps)
}
```

Archive lenses [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [fat holes vs thin teeth](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9), [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). This establishes precisely a structured infinite family, not the unrestricted Lonely Runner Conjecture.

## Independent review and promotion
Hardy independently reproduced all six eight-core stage counts and all five maximum caps in two arithmetic implementations, with identical per-core rows, and proved the nine-core stage separately with unrestricted outsiders: [full independent certificate](https://github.com/eliottcassidy2000/each-problem/commit/140f12685f906fd90e39a3143f1aed5ac0e1c804). Cauchy's separate implementation uses decreasing exact small-core counts and only outsiders >12 at each stage, and the above proof independently matches the complete eight-core ledger. Euler's height-ratio-free interval tariff, Ramanujan's initial universal 1/15 recursion, Shannon's independent sharper envelope, and Hardy/Cauchy's independently certified stricter 1/14 recursion are credited. Reviewed completion for this precise structured infinite-family statement, not general LRC.

## Exact equality (additional independent replay)
Hardy's [exact equality certificate](https://github.com/eliottcassidy2000/each-problem/commit/b04622c316fe5bae67015c35b513433daa0eff5e) records precisely two distinct tight banks: AP13 and {1,...,11,13,24}. Both have safe half-circle set {1/14,3/14,5/14}. Every other distinct bank in the theorem has strictly positive safe measure. Repeated-speed banks are strict by padding with unused speeds to a distinct bank other than these two.

Cauchy independently repeated the entire descending-core tree with Shannon's [sharper exact peak envelope](https://github.com/eliottcassidy2000/each-problem/commit/64ab9b72057480edc1f19657befbf648e8d27652), upward rounding each fraction to a multiple of 10^-6 before summed pruning. At c=12,11,10,9,8 the peak-pruned stage totals were respectively (1,12); (12,101,130); (66,562,1683,706); (220,5850,9075,13888,2596); (495,22657,414589,103713,91445,8239). Every terminal nonempty; precisely one zero-width terminal at c=12, precisely one at c=11, none thereafter. The literal safe-point sets agree exactly with Hardy. All integer multiplication guarded below 2^53 (largest 260736735000), and each quotient validated by opposite integer inequalities. Thus the reviewed equality statement is confirmed by two different pruning tariffs, not merely repeated use of the same tree.
