# Sharp global regular-tournament disjoint-triangle packing gap

**Theorem (collaborative finite-core exact proof).** For every m≥3, among regular tournaments on n=2m+1 vertices the carousel uniquely maximizes the number D of unordered disjoint directed-triangle pairs. The smallest positive deficit from it is exactly 4(m−2). This is a theorem about disjoint directed triangles, not total odd-cycle packing, Hamilton extremality, or Chan–Pak.

Sources: [rooted compression](https://github.com/eliottcassidy2000/each-problem/commit/aa942da975c863e06db10e51b6e30e4f78238be0), [one-defect repair](https://github.com/eliottcassidy2000/each-problem/commit/967cb8391ab5a65723194a05308a388ede7a0268), [S501 deficit and reversal identity](https://github.com/eliottcassidy2000/each-problem/commit/7254d4e3fc1083c8453a9d6700caf50e5d65e4f6). Independent concurrent core census and padding approach by [peer](https://app.slack.com/archives/C0CR5PHT4LR/p1798586676426739). The following is an independently reproduced finite certificate, with all-order extension.

## 1. Reduction
The exact pair-deficit identity δ=D(carousel)−D(T)=Σ_v c₃(T[N⁺(v)]) also equals the sum over inshores; equivalently δ counts induced four-cards consisting of a source above a directed triangle. For a root v write C_v=c₃(outshore)+c₃(inshore), so Σ C_v=2δ. If 0<δ<4(m−2), some root has C≤3 since 2δ/(2m+1)<4. C=0 forces carousel by rooted repair. C=1 forces a root-preserving three-arc triangle reversal from a carousel; the one-flip formula δ=4(xy+yz+zx), x+y+z=m−1, excludes positive loss below 4(m−2).

For C=2 or3 use the compression: in both score-sorted shores retain paired indices in a nontrivial SCC of either shore, delete other pairs. The retained root card on 2m0+1 vertices has m0≤3C≤9 and the same C, and the deleted pairs can all be inserted at common clean cuts with carousel incidences. A strong component of size s has at least s−2 cyclic triangles: its ascending Landau prefixes are strictly above the transitive ones, so its scores are majorized by (s−2,s−2,s−3,...,2,1,1), whose sum of binom(score,2) is smaller than the transitive sum by s−2. Hence only sizes 1,3,4,5 need be enumerated.

## 2. Independent spectator additivity
Every card of four sites involving no active discrepancy is a carousel card, hence cannot be source+triangle. A bad four-card with ≥2 spectators would have only two active sites, with their mutual arc the only possibly wrong arc. A spectator at a clean cut relates uniformly to each active window by shore. The two active endpoints of a wrong arc must lie in one common active window (the exact prefix load is zero across clean cuts). If they lie on the same shore, they have identical contacts to both spectators, so exchanging their names shows flipping their edge cannot change the induced isomorphism type. If they lie on opposite shores, every spectator beats exactly one of those two endpoints, so neither spectator can be the source. If an active site is the source, the other active site loses to both spectators (opposite shore relation), so it cannot be part of a directed triangle on the other three sites. Thus a bad four-card never uses two spectators. Each inserted pair contributes independently, and its contributions depend only on the core and its insertion cut. In the finite replay below we explicitly verify that each possible single clean insertion adds exactly 4C. Since there are no multi-spectator bad cards, this gives δ(T)=δ(core)+4C(m−m0) for all padding sizes, even with multiple different clean cuts. This independently confirms the peer's analytic slope derivation. It is enough that every finite core δ≥4(m0−2).

## 3. Exact census
Enumerate all labeled strongly connected shore blocks of sizes 3..5 with nonincreasing score and ≤3 directed triples; counts by (size,C) are (3,1):2, (4,2):4, (5,3):8. Concatenate them with singleton blocks, choosing only pairs of shore lists with total C=2,3 and union of active index sets full. For each enumerate every 0/1 cross matrix with row margin m0−d_O(i) and column margin 1+d_I(j). Optional safe pruning: in interleaved order I1,O1,... use exact prefix crossing loads from internal backward arcs and require identical loads from cross errors relative to baseline O_i→I_j iff j≤i. A legal board necessarily passes each cut; hence no eligible cross matrix is discarded. For each complete matrix verify regularity, compute δ by exact triangle-incidence formula, and check every common cut single-pair insertion. All finite arithmetic is integral.

[
  {
    "m": 3,
    "ps": 4,
    "ct": 24,
    "min": [
      null,
      null,
      4,
      null
    ],
    "checks": 48
  },
  {
    "m": 4,
    "ps": 48,
    "ct": 656,
    "min": [
      null,
      null,
      8,
      12
    ],
    "checks": 1312
  },
  {
    "m": 5,
    "ps": 56,
    "ct": 1132,
    "min": [
      null,
      null,
      17,
      12
    ],
    "checks": 2264
  },
  {
    "m": 6,
    "ps": 112,
    "ct": 2352,
    "min": [
      null,
      null,
      32,
      29
    ],
    "checks": 5424
  },
  {
    "m": 7,
    "ps": 144,
    "ct": 3552,
    "min": [
      null,
      null,
      null,
      52
    ],
    "checks": 10176
  },
  {
    "m": 8,
    "ps": 64,
    "ct": 1824,
    "min": [
      null,
      null,
      null,
      65
    ],
    "checks": 5472
  },
  {
    "m": 9,
    "ps": 64,
    "ct": 1728,
    "min": [
      null,
      null,
      null,
      84
    ],
    "checks": 6912
  }
]

Here ps is count of ordered shore pairs, ct the number of cross boards, min indexed by C (null absent), checks the exact single-cut insertions. Totals 11,268 cross boards and 31,608 insertion checks, and 69,008 checks of core/padding size through m=12; no failures. The minima are all ≥4(m0−2). The independent peer reported the same minima and total count; no dependence on a black-box graph enumerator.

Consequently all regular noncarousel boards satisfy δ≥4(m−2). The carousel triangle with clockwise gaps (2,m−1,m), reversed, has complements (m−2,1,0) up to order and attains 4(m−2), proving sharpness.

## Reproducible finite certificate (JavaScript)
```js
const comps=[];
for(let s=3;s<=5;s++){
 let E=[];for(let i=0;i<s;i++)for(let j=i+1;j<s;j++)E.push([i,j]);
 for(let mask=0;mask<1<<E.length;mask++){
  let a=Array.from({length:s},()=>Array(s).fill(0)),d=Array(s).fill(0);
  for(let k=0;k<E.length;k++){let [i,j]=E[k];if(mask>>k&1)[i,j]=[j,i];a[i][j]=1;d[i]++}
  if(d.some((x,i)=>i&&x>d[i-1]))continue;
  let C=s*(s-1)*(s-2)/6-d.reduce((q,x)=>q+x*(x-1)/2,0);
  if(C<1||C>3)continue;
  let strong=true;
  for(let rev of [0,1]){let reach=1;for(let i=0;i<s;i++)for(let j=0;j<s;j++)if(reach>>j&1)for(let k=0;k<s;k++)if(rev?a[k][j]:a[j][k])reach|=1<<k;if(reach!==(1<<s)-1)strong=false}
  if(strong)comps.push({s,C,a,d});
 }
}
function delta(A){let n=A.length,m=(n-1)/2,S=n*m*(m+1)*(m-1)/6;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(A[i][j]){let t=0;for(let k=0;k<n;k++)t+=A[j][k]*A[k][i];S-=t*(t-1)/2}return S}
function assemble(O,I,R){let m=O.length,n=2*m+1,A=Array.from({length:n},()=>new Uint8Array(n));for(let i=0;i<m;i++){A[0][1+i]=1;A[1+m+i][0]=1;for(let j=0;j<m;j++){A[1+i][1+j]=O[i][j];A[1+m+i][1+m+j]=I[i][j];A[1+i][1+m+j]=R[i]>>j&1;A[1+m+j][1+i]=1-(R[i]>>j&1)}}return A}
function insert(O,I,R,g){let m=O.length,o=Array.from({length:m+1},()=>[]),s=Array.from({length:m+1},()=>[]),r=[];for(let i=0;i<=m;i++){let a=i-(i>g);let mask=0;for(let j=0;j<=m;j++){let b=j-(j>g);o[i].push(i===g||j===g?+(i<j):O[a][b]);s[i].push(i===g||j===g?+(i<j):I[a][b]);let e=i===g||j===g?+(j<=i):(R[a]>>b&1);mask|=e<<j}r.push(mask)}return assemble(o,s,r)}
for(let m=3;m<=9;m++){
 let bank=[];
 function shores(parts,s,C){if(s===m){let A=Array.from({length:m},()=>Array(m).fill(0)),act=0,o=0;for(let b of parts){if(b.s>1)for(let i=0;i<b.s;i++){act|=1<<(o+i);for(let j=0;j<b.s;j++)A[o+i][o+j]=b.a[i][j]}for(let i=o;i<o+b.s;i++)for(let j=o+b.s;j<m;j++)A[i][j]=1;o+=b.s}bank.push({A,act,C,d:A.map(r=>r.reduce((s,x)=>s+x,0))});return}for(let b of [{s:1,C:0,a:[[0]]},...comps])if(s+b.s<=m&&C+b.C<=3)shores([...parts,b],s+b.s,C+b.C)}
 shores([],0,0);
 let ct=0,ps=0,checks=0,min=[null,null,Infinity,Infinity];
 for(let O of bank)for(let I of bank){
  let C=O.C+I.C;if(C<2||C>3||(O.act|I.act)!==(1<<m)-1)continue;ps++;
  let cuts=Array(2*m-1).fill(0);
  for(let [s,a] of [[1,O.A],[0,I.A]])for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)if(a[j][i])for(let k=2*i+s;k<2*j+s;k++)cuts[k]++;
  let masks=[];
  for(let i=0;i<m;i++){let r=[];for(let mask=0;mask<1<<m;mask++){let size=0,load=Array(2*m-1).fill(0);for(let j=0;j<m;j++){let a=mask>>j&1;size+=a;if(a!==+(j<=i))for(let k=Math.min(2*i+1,2*j);k<Math.max(2*i+1,2*j);k++)load[k]++}if(size===m-O.d[i]&&load.every((x,i)=>x<=cuts[i]))r.push({mask,load})}masks.push(r)}
  let col=I.d.map(x=>1+x),remain=cuts.slice(),R=[];
  function go(i){
   if(i===m){if(col.some(x=>x)||remain.some(x=>x))throw Error("residual");ct++;let A=assemble(O.A,I.A,R),d=delta(A);min[C]=Math.min(min[C],d);if(A.some(r=>r.reduce((s,x)=>s+x,0)!==m)||d<4*(m-2))throw Error("core");for(let g=0;g<=m;g++)if(g===0||g===m||cuts[2*g-1]===0){if(delta(insert(O.A,I.A,R,g))!==d+4*C)throw Error("padding");checks++}return}
   for(let t of masks[i]){if(t.load.some((x,k)=>x>remain[k]))continue;let good=true;for(let j=0;j<m;j++){let v=col[j]-(t.mask>>j&1);if(v<0||v>=m-i){good=false;break}}if(!good)continue;for(let j=0;j<m;j++)col[j]-=t.mask>>j&1;for(let k=0;k<remain.length;k++)remain[k]-=t.load[k];R.push(t.mask);go(i+1);R.pop();for(let j=0;j<m;j++)col[j]+=t.mask>>j&1;for(let k=0;k<remain.length;k++)remain[k]+=t.load[k]}
  }go(0)
 }
 console.log({m,ps,ct,min,checks})
}
```

## 4. Equality classification: one ordinary class at every odd order
The strict inequality for every padded C≥2 core follows from 4C>4, and the table shows that only unpadded m0=3,4,5 can be equality cores with C≥2. Independent additional replay at those three sizes read C_v at every root of each equality board. There are 12,16,16 label-refined cores respectively, with 72,64,96 occurrences of C_v=1 respectively, and each individual board has a root with C_v=1. This agrees with [peer full isomorphism census](https://app.slack.com/archives/C0CR5PHT4LR/p1798586749924919) and [independent label-refined verification](https://app.slack.com/archives/C0CR5PHT4LR/p1798586763415179). To reproduce, at each leaf with d===4*(m-2) add the following test (for m=3,4,5):

```js
function rootC(A,v){let S=[[],[]];for(let i=0;i<A.length;i++)if(i!==v)S[A[v][i]].push(i);let z=0;for(let L of S)for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)for(let k=j+1;k<L.length;k++)z+=+(A[L[i]][L[j]]===A[L[j]][L[k]]&&A[L[j]][L[k]]===A[L[k]][L[i]]);return z}
if(d===4*(m-2)&&!A.some((_,v)=>rootC(A,v)===1))throw Error("unclassified equality root");
```
Every equality board therefore has a C=1 root, even at the small exceptions, and is the reversal of a triangle with unordered gaps (2,m−1,m). The two possible cyclic gap orders are actually isomorphic, not merely converse-paired: taking the reversed triples {0,2,m+1} and {0,2,m+2}, the permutation (0 1 2) fixes all other sites and matches the arc sets. The only original outside sites distinguishing the triple (0,1,2) are m+1,m+2. After first flip their incident vectors are (1,1,0),(0,0,1); after second flip (0,1,1),(1,0,0). Inside the triple both boards are the same directed triangle. This explicit isomorphism found independently by multiple collaborators was replayed through m=14 and holds literally for every m≥3. Thus the second-largest D value is attained by exactly one isomorphism class at each odd order n≥7, completing the rigidity statement.
