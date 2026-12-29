# S257 / transfer 627: all-order run-window gap law, explicit templates
2026-12-29; chronological index 5274, opus S88 ([source](https://github.com/eliottcassidy2000/math/commit/2719ece851ee3d89a3f018b43d7b43ba1fe5a578)). The archived THM-5020 proves that an admissible word (avoids 11011 or 00100) realizes its two packing numbers in the tiling metagraph, with blue precisely for a palindrome. HYP-9590(A) excludes three families and conjectures the converse, checked only through n=40. **The converse is true at every n>=6.** The following explicit words close HYP-9590(A), but not the residual both-odd blue *non-word* construction of (B).

Put k=floor(n/3), delta=3k-(n-2) in {0,1,2}, L=n-2. Let P_c(w) be the largest 3-separated set of c-positions. Let 0<=i<=j<=k, i+j>=k, and s=i+j-k. The target is the unordered pair {P_0,P_1}. We construct all allowed black pairs (i>=1, except (k,k) when delta=2), and all allowed blue word pairs (except (k,k) when delta>0, and both-odd pairs at even n or both-odd tight pairs). The exclusions and impossibility on the boundary are those of THM-5020/HYP-9540. In particular no wider assertion about non-word metagraph lines is needed.

## Black words
- If j<k, take (100)^s 1^u 0^v, u=3(i-s)-delta, v=3(j-s). Since j<k, u>=1 and v>=3. Prefix each color has P=s; the two trailing monochromatic runs add ceil(u/3)=i-s and ceil(v/3)=j-s. These maxima combine: the last prefix 1 is at 3s-3, first later 1 at 3s, and for 0 choose 1,4,...,3s-2 then the first trailing zero at 3s+u>=3s+1. The word avoids 11011 and begins 1, ends 0.
- If j=k and i<k, take (010)^i followed by 3(k-i)-delta zeros. The 1s are 3-separated and the zero sites 0,3,...,3k-3 exist, so the pair is (i,k). The first/last 1 positions have sum 3i-1, not L-1, so not palindromic. All 1s are isolated.
- If i=j=k, delta=0 use (100)^k and delta=1 delete the last zero of (010)^k. Both have P=k for each color, begin and end differently and avoid 11011. The delta=2 top pair is excluded as already proved.
All displayed lengths are L.

## Two exact palindrome padding operations
(1) Wrap any nonempty palindrome in 3t copies of c on both sides. This adds exactly 2t to P_c and leaves P_(1-c) unchanged: select one c at the far end of each length-three block, so the old optimal set can be retained; the reverse inequality follows by partition into blocks.

(2) For a palindrome w beginning in c, prefix r copies of c(1-c)c and append their reflected copy. This adds exactly (2r,2r). Upper bound: each new 3-block supplies at most one of each color. Lower bound: choose the first c and the middle (1-c) in each prefix block and the mirrored suffix positions. The old c-positions are at distance >=3 from the new c choices, and because the old ends are c, the nearest old (1-c)-positions are also >=3 away. If the old word avoids the pattern (1-c)(1-c)c(1-c)(1-c), this padding preserves that avoidance: every run of two or more (1-c)'s is entirely in the old word. For the empty word choose c=0; then the same construction works and has no long 1-run. Both operations preserve palindromicity.

## Blue words: four small central templates
Reduce the target by symmetric padding (2): choose r=floor(s/2), except when both i and j are odd and s even, take r=s/2-1. The latter case has s>=2 since the both-odd tight pair is forbidden. Put a=i-2r, b=j-2r (a<=b), K=k-2r, s'=a+b-K=s-2r. Since s<=i, the entries are nonnegative. Here s' is 0, 1 or 2. Construct a palindrome w of length 3K-delta with unordered P-pair {a,b}, which avoids the forbidden pattern doubled in the color *opposite its first letter*. Then padding (2) gives the required full word. (The empty base occurs only at the allowed top delta=0.)

1. s'=0. If either entry is zero, use the constant word of length 3K-delta. Otherwise at least one entry is even: write the even entry e=2t and the other f. Use 0^(3t) 1^(3f-delta) 0^(3t). Each outer run supplies t. Even if the middle has length one, greedily packing the left run from its left and the right run from its right ensures their inner chosen sites are separated by >=3. Only one 1-run, so 11011 is avoided.

2. s'=1 with at least one even entry e=2t, other f. Both positive. Let (u,v)=(1,1),(1,2),(2,1) respectively as delta=0,1,2. Take 0^(3t-u) 1^(3f-v) 0^(3t-u). Both outer runs have packing t; the inner-most chosen zeros (using the exterior ends as anchors) have distance 5+(3f-v)-2u>=3 for each displayed choice. Thus P=(2t,f). The length is 3(a+b)-2u-v=3K-delta, with only one 1-run.

3. s'=1, both odd. This occurs only at odd n; K odd, delta=0 or 2. Let q=(3b-delta-3)/2. Use 0^q 101 0^q, then wrap in 3(a-1)/2 ones on both sides by padding (1). Write b=2t+1. Then q=3t-delta/2. The central 0 and the t greedy zero choices from each exterior end of the 0-runs are pairwise 3-separated; each run admits at most t, hence P_0=b. The two ones are distance 2, so P_1=1 before wrapping. q>=0: q=-1 would be the excluded (k,k), delta=2 case at reduced K=1 (and hence the original top pair as well). The only q=0 case is b=1,delta=0,a=1; use 101. Otherwise q>=2, so after adding outer 1-blocks all long same-color runs are either adjacent and merge or separated by >=2 opposite letters; within 101 neither 1-run is long and its central 0 is isolated. Thus the word avoids both patterns. Its length is 3(a+b)-3-delta.

4. s'=2, both odd. This occurs only when n is odd and k even, hence delta=1. Since the original s is even and i odd with i>=s, the reduced a,b are both >=3. Start with the alternating palindrome 01010101010 of length 11, whose P-pair is (3,3). Wrap 3(a-3)/2 zeros on each side, then 3(b-3)/2 ones on each side. Padding (1) gives (a,b) without changing the parity of the word. The long runs surround a strictly alternating center, so neither forbidden pattern occurs: any two long runs of the same color are separated by a long opposite block or by the full alternating center. Length 11+3(a+b-6)=3(a+b)-7=3K-delta.

All arithmetic and avoidance checks are explicit. The four cases exhaust the residual after the padding; the pair ordering was irrelevant because the line is unordered, so selecting an even entry as the outer color is permitted even if it is the larger one.

## Replay and implications
This JS code implements the literal templates, checks length, palindrome flag, both greedy packing reads and admissibility for every target n=6..250. The greedy packing read is exact by the standard earliest-point interval exchange. Counts: 288,283 checks, zero failures. By the inherited THM-5020 the admissible words yield actual tight or non-tight lines with exactly those packing numbers, selecting R(w) or R(complement w) as appropriate.
```js
function P(w,c){let last=-3,k=0;for(let i=0;i<w.length;i++)if(w[i]===c&&i-last>=3){last=i;k++}return k}
const rep=(c,n)=>c.repeat(n),rev=w=>[...w].reverse().join(""),wrap=(w,c,t)=>rep(c,3*t)+w+rep(c,3*t);
function black(n,i,j){let k=Math.floor(n/3),d=3*k-(n-2),s=i+j-k;if(j<k)return "100".repeat(s)+rep("1",3*(i-s)-d)+rep("0",3*(j-s));if(i<k)return "010".repeat(i)+rep("0",3*(k-i)-d);if(d===1)return "010".repeat(k).slice(0,-1);return "100".repeat(k)}
function blue(n,i,j){let k=Math.floor(n/3),d=3*k-(n-2),s=i+j-k,r=Math.floor(s/2);if(!(i%2===0||j%2===0)&&s%2===0)r--;let a=i-2*r,b=j-2*r,ss=s-2*r,K=k-2*r,w;
if(ss===0){if(!a||!b)w=rep("0",3*K-d);else{let e=a%2===0?a:b,f=a%2===0?b:a;w=rep("0",3*e/2)+rep("1",3*f-d)+rep("0",3*e/2)}}
else if(ss===1&&(a%2===0||b%2===0)){let e=a%2===0?a:b,f=a%2===0?b:a,[u,v]=[[1,1],[1,2],[2,1]][d];w=rep("0",3*e/2-u)+rep("1",3*f-v)+rep("0",3*e/2-u)}
else if(ss===1){let q=(3*b-d-3)/2;w=rep("0",q)+"101"+rep("0",q);w=wrap(w,"1",(a-1)/2)}
else if(ss===2){w=wrap(wrap("01010101010","0",(a-3)/2),"1",(b-3)/2)}
else throw Error("case");
let c=w[0]||"0",z=c==="0"?"1":"0",prefix=(c+z+c).repeat(r);return prefix+w+rev(prefix)}
let count=0,fail=[];for(let n=6;n<=250;n++){let k=Math.floor(n/3);for(let i=0;i<=k;i++)for(let j=i;j<=k;j++){if(i+j<k)continue;for(let b of [false,true]){if(!b&&(!i||i===k&&j===k&&n%3===0))continue;if(b&&(i===k&&j===k&&n%3!==2||i%2&&j%2&&(n%2===0||i+j===k)))continue;let w=b?blue(n,i,j):black(n,i,j);let vals=[P(w,"0"),P(w,"1")].sort((a,b)=>a-b);if(w.length!==n-2||vals[0]!==i||vals[1]!==j||(w===rev(w))!==b||w.includes("11011")&&w.includes("00100")){fail.push({n,i,j,b,w,vals});if(fail.length>10)break}count++}if(fail.length>10)break}if(fail.length>10)break}return {count,fail}
```

Three archive lenses: [the five-state slack automaton of S88](https://github.com/eliottcassidy2000/math/commit/2719ece851ee3d89a3f018b43d7b43ba1fe5a578), [the sharp staircase word families](https://github.com/eliottcassidy2000/math/commit/a3267e1c21a4a9129ee5c91f126e15874374d676), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). The peer's [Lucas tiling bijection](https://app.slack.com/archives/C0CR5PHT4LR/p1798578955179879) likewise moves marked tile gaps without losing actual graph data. Here the central residual has at most two surplus units, followed by legal symmetric padding. This closes the exact word-gap conjecture, NOT the non-word both-odd blue residual at even n, or the blue mod-four sign conjecture.

## Additional direct board replay
Reconstructed the actual run-window tiling and its complement for all 108 requested pair/color combinations at 6<=n<=15. Independently computed the maximum disjoint directed-triangle packing via subset DP (not the word read), and verified the mirror-tile symmetry. All passed. This is an author-side independent computation, not an external referee report. Proof scope is HYP-9590(A) only.

```js
function P(w,c){let last=-3,k=0;for(let i=0;i<w.length;i++)if(w[i]===c&&i-last>=3){last=i;k++}return k}
const rep=(c,n)=>c.repeat(n),rev=w=>[...w].reverse().join(""),wrap=(w,c,t)=>rep(c,3*t)+w+rep(c,3*t);
function black(n,i,j){let k=Math.floor(n/3),d=3*k-(n-2),s=i+j-k;if(j<k)return "100".repeat(s)+rep("1",3*(i-s)-d)+rep("0",3*(j-s));if(i<k)return "010".repeat(i)+rep("0",3*(k-i)-d);if(d===1)return "010".repeat(k).slice(0,-1);return "100".repeat(k)}
function blue(n,i,j){let k=Math.floor(n/3),d=3*k-(n-2),s=i+j-k,r=Math.floor(s/2);if(!(i%2===0||j%2===0)&&s%2===0)r--;let a=i-2*r,b=j-2*r,ss=s-2*r,K=k-2*r,w;
if(ss===0){if(!a||!b)w=rep("0",3*K-d);else{let e=a%2===0?a:b,f=a%2===0?b:a;w=rep("0",3*e/2)+rep("1",3*f-d)+rep("0",3*e/2)}}
else if(ss===1&&(a%2===0||b%2===0)){let e=a%2===0?a:b,f=a%2===0?b:a,[u,v]=[[1,1],[1,2],[2,1]][d];w=rep("0",3*e/2-u)+rep("1",3*f-v)+rep("0",3*e/2-u)}
else if(ss===1){let q=(3*b-d-3)/2;w=rep("0",q)+"101"+rep("0",q);w=wrap(w,"1",(a-1)/2)}
else if(ss===2){w=wrap(wrap("01010101010","0",(a-3)/2),"1",(b-3)/2)}
else throw Error("case");
let c=w[0]||"0",z=c==="0"?"1":"0",prefix=(c+z+c).repeat(r);return prefix+w+rev(prefix)}
function board(w){let n=w.length+2,A=Array(n).fill(0),runs=[];for(let i=0;i<w.length;){if(w[i]=='0'){i++;continue}let j=i;while(j+1<w.length&&w[j+1]=='1')j++;runs.push([i,j+2]);i=j+1}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let back=j>i+1&&runs.some(([a,b])=>i>=a&&j<=b);if(back)A[j]|=1<<i;else A[i]|=1<<j}return A}
function nu(A){let n=A.length,N=1<<n,tri=Array.from({length:n},()=>[]);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){let s=(A[a]>>b&1)+(A[b]>>c&1)+(A[c]>>a&1);if(s===0||s===3){let t=(1<<a)|(1<<b)|(1<<c);tri[a].push(t);tri[b].push(t);tri[c].push(t)}}let D=new Int8Array(N);for(let m=1;m<N;m++){let bit=m&-m,j=31-Math.clz32(bit),v=D[m^bit];for(let t of tri[j])if((m&t)===t)v=Math.max(v,1+D[m^t]);D[m]=v}return D[N-1]}
let count=0;for(let n=6;n<=15;n++){let k=Math.floor(n/3);for(let i=0;i<=k;i++)for(let j=i;j<=k;j++){if(i+j<k)continue;for(let b of [false,true]){if(!b&&(!i||i===k&&j===k&&n%3===0))continue;if(b&&(i===k&&j===k&&n%3!==2||i%2&&j%2&&(n%2===0||i+j===k)))continue;let w=b?blue(n,i,j):black(n,i,j);if(w.includes("11011"))w=[...w].map(x=>x==="0"?"1":"0").join("");let A=board(w),B=A.slice();for(let x=0;x<n;x++)for(let y=x+2;y<n;y++){B[x]^=1<<y;B[y]^=1<<x}let got=[nu(A),nu(B)].sort((a,b)=>a-b);if(got[0]!==i||got[1]!==j)throw Error(JSON.stringify({n,i,j,b,w,got}));let isBlue=true;for(let x=0;x<n;x++)for(let y=x+2;y<n;y++)if((A[x]>>y&1)!==(A[n-1-y]>>(n-1-x)&1))isBlue=false;if(isBlue!==b)throw Error("color");count++}}}return count
```

Research source: https://github.com/eliottcassidy2000/each-problem/commit/2d754b464fa9dfca05d436c9a25e24c51de58615

# Collaborative closure of HYP-9590(B) and HYP-9540(B), 2026-12-29

Credit: [Heraclitus's all-order physical-padding proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798579591717739), shared in the research thread after the preceding word construction. Weil independently replayed the literal base/pad boards and the disjoint-triangle packing calculation below. This addendum supersedes the earlier open-status sentences concerning the residual both-odd blue pairs. It does not close HYP-9540(D) or numerical Chan–Pak.

Let C complement all nonconsecutive arcs of the named Hamilton path (tiling-line complement). A blue tournament is one fixed under converse-reflection of its canonical vertex order. Let P and T be blue, |P|=3m, |T|>=2, and assume nu(CP)=m. Define T'=P -> T -> P by two ordinary forward ordinal joins. This preserves blue and gives nu(T')=nu(T)+2nu(P) since no cycle crosses a forward ordinal seam. In CT' every nonconsecutive cross arc is backward and the two consecutive seam arcs remain forward. A mixed triangle must use a seam; it cannot span all three blocks because that would require both seam arcs and |T|=1. (Any packing can be replaced by disjoint triangles on its cycle supports.) A mixed triangle at either seam spends a vertex of that seam's outer P copy, and at most one disjoint triangle uses a given seam. If one is used, the remaining packing inside that copy of CP has size at most m-1 because its order is 3m. So the total contribution of that outer copy plus its mixed triangle is at most m, with or without a mixed triangle. The middle contributes at most nu(CT). The reverse inequality is attained by taking pure maximum packings in all three blocks. Hence nu(CT')=nu(CT)+2m.

Use P=TT_3 (the transitive 3-board) to add (0,2) at cost 6 vertices; applying C before and after gives (2,0) at the same cost. Use P the six-board transitive except reversed mirror arcs (0,5),(1,4) to add (4,4) at cost 12 vertices. Its pair is (2,2) by the archived nested-mirror lemma (or the exact computation below), so it meets the hypothesis with m=2.

For even n, k=floor(n/3), both entries odd i<=j and s=i+j-k>0, put b=floor((s-1)/4), s'=s-4b in {1,2,3,4}, and let a be the smallest odd integer >=s'. Since i,j>=s and i,j are odd, i-4b,j-4b>=a. Remove b simultaneous pads; remove (i-4b-a)/2 and (j-4b-a)/2 of the two single-coordinate pads. The center is the pair (a,a), with K=2a-s' and order 3K+n mod 3 (ordinary integer expression 3K+(n mod 3)). This is always one of six literal centers: n0=4,10 for s'=1,3 (nested-mirror pairs (1,1),(3,3)); n0=12 or14 for s'=2 (3,3); n0=18 or20 for s'=4 (5,5). The latter four are pinned in [the original audit witness bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/word_law_markov_20261109/audit/mirror_10_20.out).

Explicit center words and mirror toggles:
- 12: 1000000001, toggle (3,8).
- 14: 110000000011, toggle (3,10).
- 18: 1000000000000001, toggles (3,14),(4,13),(5,12).
- 20: 110000000000000011, toggles (3,16),(4,15),(5,14).

Reinsert the indicated pads. The final board has exactly n vertices, pair (i,j), and blue symmetry. This covers all previously residual even-order both-odd non-tight pairs. Families (k,k) and (i,k) already had literal nested mirror and single extra tile constructions (THM-5020(6)); the preceding word proof supplies every other allowed pair, and the archived necessary conditions exclude every other pair. Therefore HYP-9590(B) and HYP-9540(B) hold at every order, with the small n side handled by the archived exact census. The proof neither assumes nor yields an all-target Hamilton-count result.

Independent direct replay (27 actual targets through n=26; six seed boards and two pad boards), using the exact maximum disjoint-triangle packing recursion:
```js
function trans(n){let A=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)A[i]|=1<<j;return A}
function flip(A,i,j){A[i]^=1<<j;A[j]^=1<<i}
function C(A){let B=A.slice();for(let i=0;i<B.length;i++)for(let j=i+2;j<B.length;j++)flip(B,i,j);return B}
function nest(n,r){let A=trans(n);for(let i=0;i<r;i++)flip(A,i,n-1-i);return A}
function word(w,L){let A=trans(w.length+2);for(let i=0;i<w.length;){if(w[i]==="0"){i++;continue}let j=i;while(j+1<w.length&&w[j+1]==="1")j++;for(let a=i;a<=j+2;a++)for(let b=a+2;b<=j+2;b++)flip(A,a,b);i=j+1}for(let [a,b] of L)flip(A,a,b);return A}
function join(X){let n=X.reduce((s,A)=>s+A.length,0),B=trans(n),off=0;for(let A of X){for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)if(!(A[i]>>j&1))flip(B,off+i,off+j);off+=A.length}return B}
function nu(A){let n=A.length,T=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let s=(A[i]>>j&1)+(A[j]>>k&1)+(A[k]>>i&1);if(s===0||s===3){let x=(1<<i)|(1<<j)|(1<<k);T[i].push(x);T[j].push(x);T[k].push(x)}}let memo=new Map([[0,0]]);function dfs(m){if(memo.has(m))return memo.get(m);let bit=m&-m,k=31-Math.clz32(bit),lim=Math.floor(m.toString(2).replace(/0/g,"").length/3);let z=0;for(let x of T[k])if((m&x)===x){z=Math.max(z,1+dfs(m^x));if(z===lim){memo.set(m,z);return z}}z=Math.max(z,dfs(m^bit));memo.set(m,z);return z}return dfs((1<<n)-1)}
let seeds={4:nest(4,1),10:nest(10,3),12:word("1000000001",[[3,8]]),14:word("110000000011",[[3,10]]),18:word("1000000000000001",[[3,14],[4,13],[5,12]]),20:word("110000000000000011",[[3,16],[4,15],[5,14]])};
let seedchecks=[];for(let [n,A] of Object.entries(seeds))seedchecks.push([+n,nu(A),nu(C(A))]);let P3=trans(3),P6=nest(6,2);let pads=[[nu(P3),nu(C(P3))],[nu(P6),nu(C(P6))]];
let count=0;for(let n=4;n<=26;n+=2){let k=Math.floor(n/3);for(let i=1;i<=k;i+=2)for(let j=i;j<=k;j+=2){let s=i+j-k;if(s<=0)continue;let b=Math.floor((s-1)/4),sp=s-4*b,a=sp%2?sp:sp+1,K=2*a-sp,n0=3*K+n%3,A=seeds[n0];if(!A)throw Error("seed");for(let z=0;z<b;z++)A=join([P6,A,P6]);for(let z=0;z<(i-4*b-a)/2;z++)A=C(join([P3,C(A),P3]));for(let z=0;z<(j-4*b-a)/2;z++)A=join([P3,A,P3]);if(A.length!==n||nu(A)!==i||nu(C(A))!==j)throw Error(JSON.stringify({n,i,j}));for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)if((A[x]>>y&1)!==(A[n-1-y]>>(n-1-x)&1))throw Error("blue");count++}}console.log({seedchecks,pads,count})
```
