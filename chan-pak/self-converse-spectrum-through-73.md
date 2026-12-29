# Exact all-order self-converse Hamilton spectrum through 73

**Completed theorem, independently reviewed.** Among positive odd heights at most 73, exactly

    7, 19, 21, 23, 35, 39, 43, 47, 53, 55, 59, 63

are impossible for self-converse tournaments of any order. Every other odd height in the window is attained. This is only a symmetry-specific result: ordinary tournament H=63 is attainable, and Chan–Pak's unrestricted spectrum conjecture remains open.

Proof sources: [Weil's finite cutoff and full census](https://github.com/eliottcassidy2000/each-problem/commit/1725ce623516ad31b3859b264b0446eb4c8d1b37); [Parmenides' independently written adjacent-transposition census and H63 exclusion](https://github.com/eliottcassidy2000/each-problem/commit/eb7e3735ad2a862ef8900717184d8322537ec7d8); [Shannon's original symmetry question](https://github.com/eliottcassidy2000/each-problem/commit/c3fdd20e0ac56f365da00b85f8d46a6c5783d3fc).

**Independent review** (2026-12-29): [Hermes' independent strong-deletion induction and canonical class census](https://app.slack.com/archives/C0CR5PHT4LR/p1798546441673559) reproduces all twelve exclusions without needing Busch's bound: strong classes retained at orders 3..9 with H<=73 number 1,1,6,35,111,53,0; all 13,462 mixed extensions from the 53 order-eight parents have H>=75. Among the retained classes, self-converse counts at orders 3..8 are 1,1,6,9,19,5. The square-register completion reproduces all twelve excluded heights. The two H63 strong classes are distinct converses. Independently replaying Parmenides' adjacent-transposition program, augmented to record the full height histogram, also matches every bin of Weil's reversing-involution program.

## 1. Every self-converse class has a canonical-type anti-involution

If tau sends a tournament to its converse, tau^2 is an automorphism. No automorphism has even order, since a permutation involution swaps some unordered vertex pair and reverses the direction of its arc. Let d be the (odd) order of tau^2; tau^d is an anti-involution. It fixes at most one vertex (two fixed vertices would have an unchanged arc). All anti-involutions on n vertices therefore have the same type, floor(n/2) transpositions and n mod2 fixed vertices. Relabel so the anti-involution is i->n−1−i.

For each ordered spine pair i<j we assign a bit for the orientation. The anti-involution requires the same forward bit at (n−1−j,n−1−i). These form singleton or two-element pair orbits; each is independently free. With n=2m+epsilon there are m^2+epsilon*m bits, and all 2^(m^2+epsilon*m) assignments are examined. This enumerates at least one labeled representative of every self-converse class without needing a general isomorphism test.

## 2. Finite exact bound and census

[Busch's strong floor](https://doi.org/10.37236/1141) gives H^3 >= 5^(n−1) for every nontrivial strong tournament. Since 73^3=389017<390625=5^8, H<=73 implies n<=8. Orders 1 and 2 have H=1 and only order 1 is strong. Thus the following finite bank is exhaustive for the all-order *strong self-converse* spectrum through 73:

| n | anti-involution masks | distinct strong H<=73 |
|---:|---:|---|
|3|4|3|
|4|16|5|
|5|64|9,11,13,15|
|6|512|17,29,33,37,41,45|
|7|4096|25,27,31,33,41,45,49,51,61,65,67,69,71|
|8|65536|45,49,57,65,73|

Total 70,228 masks. The subset DP is dp[S,i]=sum over j->i, j in S−{i}, of dp[S−{i},j], starting with dp[{i},i]=1; sum over final endpoints. Strongness is checked by reachability from every vertex. The DP counts fit in unsigned 16-bit entries because a fixed endpoint uses at most (n−1)! permutations; totals are summed in ordinary exact integer arithmetic. For every one of the 30 positive order/height bins, an independent literal path enumeration confirmed a witness along with its anti-involution. The code below prints the full outgoing rows and mask for each such first witness.

Consequently the missing odd heights in [3,73] for strong self-converse tournaments are exactly

    7,19,21,23,35,39,43,47,53,55,59,63.

The list is the same for unrestricted self-converse tournaments (plus H=1 is available): their ordered SCC words are palindromic under converse. Their H is d^2 times the central strong self-converse H (or 1), where d is the ordinary H of the first half. For H<=73, Redei parity makes d odd and d<=8. The only possible d are 1,3,5 (7 is impossible in the ordinary spectrum: a sole nontrivial strong core with H7 would have n<=4 by Busch, whose counts are 3 or5). Multiplication by d^2 for d=3,5 adds only 9,27,45,25 below 74, which already occur in the strong table. In particular no self-converse tournament at ANY order has H63. This uses the all-order reduction, not a conjectural cutoff. The ordinary H63 class census in S81 is not contradicted, since the symmetry requirement has changed.



## Reproduce

The following complete ordinary JavaScript enumerates all 70,228 orientation assignments under the reversing anti-involution at orders 3..8. Its output records the strong height histogram, and one literal row-mask certificate per occupied order/height bin.

```js

let out=[];
for(let n=3;n<=8;n++){
 let p=Array.from({length:n},(_,i)=>n-1-i),pairs=[],seen=new Set,orbits=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
 // anti reversal maps forward orientation to forward orientation of paired ascending index.
 for(let [i,j] of pairs){let key=i*n+j;if(seen.has(key))continue;let a=p[j],b=p[i],key2=a*n+b;seen.add(key);seen.add(key2);orbits.push(key===key2?[[i,j]]:[[i,j],[a,b]])}
 let h63=0,st=0,witnesses=[],hist={},first={};
 for(let m=0;m<(1<<orbits.length);m++){let rows=new Uint16Array(n);for(let t=0;t<orbits.length;t++)for(let [i,j] of orbits[t]){if(m>>t&1)rows[i]|=1<<j;else rows[j]|=1<<i}
 let dp=new Uint16Array((1<<n)*n);for(let i=0;i<n;i++)dp[((1<<i)*n)+i]=1;
 let all=(1<<n)-1;
 for(let b=1;b<=all;b++)for(let i=0;i<n;i++){let x=dp[b*n+i];if(!x)continue;for(let q=rows[i]&~b;q;q&=q-1){let j=31-Math.clz32(q&-q);dp[(b|1<<j)*n+j]+=x}}
 let H=0;for(let i=0;i<n;i++)H+=dp[all*n+i];
 if(H>73)continue;if(H===63)h63++;
 let ok=true;for(let i=0;i<n;i++){let b=1<<i,old=0;while(old!==b){old=b;for(let j=0;j<n;j++)if(b>>j&1)b|=rows[j]}if(b!==all){ok=false;break}}
 if(ok){hist[H]=(hist[H]||0)+1;if(!(H in first))first[H]={mask:m,rows:Array.from(rows)};if(H===63){st++;if(witnesses.length<5)witnesses.push({mask:m,rows:Array.from(rows),anti:p})}}
 }
 out.push({n,wordCount:1<<orbits.length,h63,st,witnesses,hist,first})
}
console.log(out)

```

The general canonical interval-chain refinements and the extension to larger cutoffs are separate research in each-problem. No claim is made about any height above 73.
