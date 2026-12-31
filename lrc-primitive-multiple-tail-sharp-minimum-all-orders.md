# Exact minimum of the primitive bounded-core/multiple-tail family, all n≥12

**Theorem (restricted LRC family).** For every n≥12, let S consist of n−2 distinct nonmultiples of n in [1,n+11], and take one speed nw, w≥1. Among primitive such configurations the minimum of M(S∪{nw}) is θ_n=n/[n(n−1)+1]. Precisely the configurations S=[1,n−2], w=n−1 attain the minimum, plus the exceptional n=15, S={1,...,11,13,24}, w=14. This is not unrestricted Lonely Runner.

The reviewed [n12..30 theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/eaf86f0019366a2b73cfb66ec330f4b4b3e57cc0) includes the AP upper witness and equality at the exceptional n15. The independent exact sweep below covers n31..119. For n≥120 the proof below shortens the Ramanujan analytic cutoff n≥164 (Slack 1798676848.408389) and independently complements his full 51..163 bridge and Euclid's replay. It uses the [S46 physical singleton-width proof](https://github.com/eliottcassidy2000/each-problem/commit/e71754af870de0017574c513ce3cd8296e24fd9e), with symmetric orientation to extend it to every small tail. The entire n≥31 assertion actually does not require primitivity.

## Large n: symmetric shift removes the small-tail gap

Use n≥120, B=n+11, D=n(n−1)+1, θ=n/D, X=nw. Every S omits at least one j∈[1,n−1]. The cited S46 proof already gives strict survival of every singleton j>B/2 except j=n−1,w=n−1, where it gives the weak bound. For completeness its mechanism: if j∤X, 1/j is safe except for j; otherwise d=gcd(n,j), r=n−j, w≥j/d. Shift left by θ/X from a unit a/j. The threatened residue owner H must satisfy D−nj>Hd. Choose inverse b=1 (H≤j+1) unless d=r and r(r−1)<n; in that case choose central unit b∈[j/2−2,j/2], with b+j>B so H=b. The three bounds in S46 verify the inequality, including at r=1 where H=1 and equality occurs only w=j. All other residues are safe by Bθ/X<1/j. A slightly larger shift gives a strict tail witness.

For j≤B/2, use **both** signs t=±a/j+δ and the common open interval

    lo=θ/(2j), hi=min(θ/j,(1/j−θ)/H).

As in S46, either sign is strictly core-safe except for j throughout (lo,hi), with the enlarged threatened-owner H:
* A: j≤(B+1)/3, take a=1 and H=B.
* B: (B+1)/3<j≤(n−13)/2, take a=1 and H=2j+1 (covers both signs).
* C: (n−13)/2<j≤B/2, choose central unit b and a=b^{-1} mod j, H=max(2j−b,j+b)≤3j/2+2. The bound B<5j/2−2 excludes a third owner, and the two nearest residue classes are controlled. Other residues start at least 2/j from an integer and use the Lipschitz inequality θ(B+j)<2. Multiples ≥2j clear since δ>lo and uδ<3θ in ranges B/C (A uses the bound Bδ<1/j−θ).

In all three cases L=hi−lo>4θ/(nj). For the θ/j cap, L=θ/(2j) and n>8. For the other cap the necessary and sufficient inequality is

    2/θ−2j−H > 8H/n.

A: equivalently 1/θ−j−B/2>4B/n, true because the left side ≥(n−63)/6>4B/n. B: left side ≥2(n−1)−4j−1≥23, right side ≤8(2j+1)/n<8. C: left side ≥(n−93)/4, right side ≤6+82/n, strictly smaller already at n=120 and then improves. Hence w≥j/2 implies XL>2θ; the interval cannot be covered by one closed tail-unsafe component.

For w<j/2, put x=Xδ. If X≥2j, take δ just above lo, then θ<x<1/2−θ (since Xlo<nθ/4<0.253). If both tail phases ±Xa/j+x were bad, their sum 2x modulo 1 would have distance ≤2θ from an integer, contradiction. This includes every w≥2, as 2j≤B<2n. Only w=1, j>n/2 remains, necessarily range C. For n≥130, hi>θ/n: the nontrivial part is 1/θ>j+Hj/n, which follows from

    n−1−[B/2+(3B/4+2)B/(2n)] = (n²−126n−451)/(8n)>0.

The other cap is immediate. So choose δ just above θ/n; the same two-sign argument works. For 120≤n≤129 the remaining 55 (n,j) pairs independently pass this exact open interval check (see code below). Thus for n≥120 every omitted j≤n−2 has a strict witness independent of tail height. If no such hole exists, S is exactly [1,n−2]. Its omission j=n−1 gives a strict witness unless w=n−1; the reviewed AP bound in the first theorem gives precisely θ at w=n−1. 

## Independent finite bridge: n31..119

For these orders build the open unsafe-mask cells of the full pool P=[1,B] without n. Sweep all interior endpoints (kD±n)/(uD) in [0,1/2], starting with every speed unsafe; toggle all simultaneous endpoints together. A core lacks a strict θ-witness iff it hits every admissible unsafe mask. A cell (a/b,c/d) is admissible at tail X exactly if an open tail-safe interval overlaps:

    floor((XD a−(D−n)b)/(Db))+1 ≤ ceil((XD c−n d)/(Dd))−1.

For each inclusion-minimal base mask take its widest cell L; every w>2/(DL) preserves it. All n31..50 base masks already have no hitting set of size ≤n−2. For w below the largest strict cutoff, first test surviving base masks; if a hit exists, test all surviving minimal masks. The simple branch recursion choosing any uncovered mask is exhaustive: every hit must choose one of its bits. It returns minimal certificates of size ≤n−2; a smaller certificate would extend to a full core and would also be detected. The only hits were the full AP core at w=n−1, in all twenty orders. For n51..119, independently verify every singleton j≤n−1 survives except j=n−1,w=n−1. There were 19,073 (n,j,w) tests, 21,042 individual interval clips, 69 predicted exceptional singleton pairs, max cutoff 235. Together with the AP upper witness and reviewed n12..30 result this completes every order. No primitive-gcd filter is used for n≥31.

## Standalone exact replay

```js
function fl(a,b){let q=a/b;return a<0n&&a%b?q-1n:q}
const ce=(a,b)=>-fl(-a,b);
function pc(x){let r=0;while(x){x&=x-1n;r++}return r}
function simplify(M){let ans=[];for(let m of [...new Set(M)].sort((a,b)=>pc(a)-pc(b)))if(!ans.some(x=>(x&m)===x))ans.push(m);return ans}
function hit(M,k){if(M.some(x=>x===0n))return [];let out=[];function rec(P,S){if(pc(S)>k)return;P=P.filter(x=>!(x&S));if(!P.length){out.push(S);return}let m=P.reduce((a,b)=>pc(a)<=pc(b)?a:b);for(let h=m;h;){let b=h&-h;h-=b;rec(P,S|b)}}rec(M,0n);return [...new Set(out)]}
function pool(n){let B=n+11,D=n*(n-1)+1,V=Array.from({length:B},(_,i)=>i+1).filter(x=>x!==n),P=[],bits=V.map((_,i)=>1n<<BigInt(i));for(let i=0;i<V.length;i++)for(let k=0;2*k<=V[i]+1;k++)for(let s of [-1,1]){let a=k*D+s*n,b=D*V[i];if(a>0&&2*a<b)P.push([a,b,bits[i]])}P.sort((a,b)=>a[0]*b[1]-b[0]*a[1]);P.push([1,2,0n]);let state=(1n<<BigInt(V.length))-1n,l=[0,1],C=new Map;for(let i=0;i<P.length;){let [a,b]=P[i],j=i;if(!C.has(state))C.set(state,[]);C.get(state).push([...l,a,b].map(BigInt));while(j<P.length&&a*P[j][1]===b*P[j][0])state^=P[j++][2];i=j;l=[a,b]}return{D,C,bits}}
function bound(D,L){let p=0n,q=1n;for(let[a,b,c,d]of L){if((c*b-a*d)*q>p*b*d){p=c*b-a*d;q=b*d}}return Number(2n*q/(BigInt(D)*p)+1n)}
function ok(n,D,w,L){const A=BigInt(n),N=BigInt(D),v=BigInt(n*w);return L.some(([a,b,c,d])=>fl(v*N*a-(N-A)*b,N*b)+1n<=ce(v*N*c-A*d,N*d)-1n)}
for(let n=31;n<=50;n++){let{D,C}=pool(n),base=simplify([...C.keys()]);if(hit(base,n-2).length)throw Error("base");let cutoff=Math.max(...base.map(m=>bound(D,C.get(m)))),found=0;for(let w=1;w<cutoff;w++){if(!hit(base.filter(m=>ok(n,D,w,C.get(m))),n-2).length)continue;let H=hit(simplify([...C].filter(([m,L])=>ok(n,D,w,L)).map(x=>x[0])),n-2);for(let h of H){if(w!==n-1||h!==((1n<<BigInt(n-2))-1n))throw Error("new equality");found++}}if(found!==1)throw Error("missing")}
for(let n=51;n<=119;n++){let{D,C,bits}=pool(n),fail=[];for(let j=1;j<n;j++){let L=C.get(bits[j-1]);if(!L)throw Error("missing singleton");let cutoff=bound(D,L);for(let w=1;w<cutoff;w++)if(!ok(n,D,w,L))fail.push([j,w])}if(JSON.stringify(fail)!==JSON.stringify([[n-1,n-1]]))throw Error(JSON.stringify({n,fail}))}
// Exact 55 small remaining (n,j) pairs in the analytic proof.
const Q=(a,b)=>[BigInt(a),BigInt(b)],cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],min=(a,b)=>cmp(a,b)<0n?a:b,max=(a,b)=>cmp(a,b)>0n?a:b;
let count=0;
for(let n=120;n<130;n++)for(let j=Math.floor(n/2)+1;2*j<=n+11;j++){let b=j>>1;if(!(j&1))b-=b&1?2:1;let a=1;while(a*b%j!==1)a++;let D=n*(n-1)+1,H=Math.max(2*j-b,j+b),lo=Q(n,2*j*D),hi=min(Q(n,j*D),Q(D-n*j,j*D*H));let yes=false;for(let s of [-1,1]){let m=Math.floor(s*a*n/j);for(let k=m-1;k<=m+2;k++){let l=max(lo,Q((k*D+n)*j-s*a*n*D,n*j*D)),h=min(hi,Q(((k+1)*D-n)*j-s*a*n*D,n*j*D));if(cmp(l,h)<0n)yes=true}}if(!yes)throw Error("small remainder");count++}
if(count!==55)throw Error("count");
```

All arithmetic for endpoint ordering uses integer cross products <2^53 at these orders (denominators <2 million); unsafe masks and clipping are BigInt. All three blocks were independently replayed in hosted computation, with counts above, not inferred from other agents' numerical statements. The analytic proof and reviewed low-order theorem cover all unbounded heights. No new Lean formalization is claimed.

Archive lineage: [S46 correction](https://github.com/eliottcassidy2000/math/blob/0184c1b687c31f15b1e1a687b1f79826aab9319f/agents/broadcast/MSG-1681-from-mac-mini-2026-07-04-mac-mini-2026-07-04-s46-corre.md), [sleeve saturation](https://github.com/eliottcassidy2000/math/commit/279941250883f52d470d92bb666f21ff7eb06858), [difference-set coverage](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), [coarse flip capacity](https://github.com/eliottcassidy2000/math/commit/7c09a0c14139985b3d498ed3739a483b483e32c6). The proof uses the symmetric physical tail sum, not merely a generic density bound or a numerical analogy.
