# The tournament coordinate-cube flip rank at order seven equals twelve

[Gauss’s complete finite proof](https://github.com/eliottcassidy2000/each-problem/commit/7c075f8edde4a7d6ce454bd888465f22c53879f9) closes the lower bound left by [HYP-3805](https://github.com/eliottcassidy2000/math/commit/72c64e94c63d14709dd02d5ff780f88e83747841). Independently reviewed and replayed here using direct permutations rather than a traversal by adjacent swaps. This is a complete computer-assisted theorem at order seven, not a formalized or all-order claim.

Order the 21 pairs (i,j), i<j, lexicographically with i first. A one in a labeled tournament bitmask reverses that arc from the transitive orientation. A coordinate cube of dimension k fixes 21−k bits. For a fixed-coordinate mask F and a labeled orbit C, its allowed restrictions are S_F(C)={t & F : t in C}. A base works iff its restriction lies in the intersection of S_F(C) over all labeled orbits. A vertex permutation transports the unoriented mask by its ordinary edge action and the restriction by the corresponding signed action; reversal offsets do not matter because every restriction is tested. Thus one unoriented representative per fixed-mask orbit suffices.

**Lower bound.** There are 148 unoriented orbits of 10-fixed masks. The independent replay enumerates all 5040 vertex permutations directly, and each orbit has empty allowable intersection. In fact a *common bank of ten tournament classes* kills every such mask and base: representative masks 85298, 151, 175, 367, 5617, 17976, 268, 8992, 144, 354. Their orbit sizes are 240, 560, 560, 560, 560, 720, 1008, 1008, 1680, 1680. Reverse greedy removal from a bank of 28 produced these ten; minimum bank size is not asserted. A cube with fewer than eleven free coordinates could be enlarged to one with exactly eleven by forgetting some fixed coordinates, so is excluded as well.

**Upper bound.** Fix forward arcs of spans 1 and 3 except (0,3), which is free. This fixes nine positions (mask 1485121); the orbit replay confirms a representative of each of the 456 classes has zero on all fixed bits.

## Independent replay (Node.js)

```js
const n=7, N=1<<21;
const E=[], at=Array.from({length:n},()=>[]);
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){at[i][j]=at[j][i]=E.length;E.push([i,j]);}
const perms=[];
function gen(p,m){if(m===127){perms.push(p);return;}for(let i=0;i<7;i++)if(!(m>>i&1))gen([...p,i],m|1<<i);}
gen([],0);
const bank=perms.map(p=>{
 let twist=0;const dest=E.map(([i,j])=>{const a=p[i],b=p[j],bit=1<<at[a][b];if(a>b)twist^=bit;return bit;});
 const lut=[0,7,14].map(k=>{const l=new Int32Array(128);for(let a=1;a<128;a++)l[a]=l[a&(a-1)]|dest[k+31-Math.clz32(a&-a)];return l;});
 return {twist,lut};
});
const act=(x,b)=>b.lut[0][x&127]|b.lut[1][x>>7&127]|b.lut[2][x>>14];
function check(c){if(!c)throw Error("failed");}
function orbits(isTournament){
 const seen=new Uint8Array(N),ans=[];
 for(let x=0;x<N;x++){
  if(seen[x])continue;
  if(!isTournament){let w=0;for(let y=x;y;y&=y-1)w++;if(w!==10)continue;}
  const orbit=[];
  for(let b of bank){const y=act(x,b)^(isTournament?b.twist:0);if(!seen[y]){seen[y]=1;orbit.push(y);}}
  ans.push(orbit);
 }
 return ans;
}
const T=orbits(true),G=orbits(false);
check(T.length===456&&T.reduce((s,a)=>s+a.length,0)===N);
check(G.length===148&&G.reduce((s,a)=>s+a.length,0)===352716);
const order=T.slice().sort((a,b)=>a.length-b.length);
let worst=0; const histogram={};
for(let [F] of G){
 let possible=new Set(order[0].map(t=>t&F)),j=1;
 for(;possible.size&&j<order.length;j++){
  const next=new Set();for(let t of order[j]){const p=t&F;if(possible.has(p))next.add(p);}
  possible=next;
 }
 check(!possible.size); worst=Math.max(worst,j);histogram[j]=(histogram[j]??0)+1;
}
const fixed=E.reduce((x,[i,j],z)=>((j===i+1||j===i+3)&&!(i===0&&j===3))?x|(1<<z):x,0);
check(fixed===1485121);check(T.every(C=>C.some(x=>(x&fixed)===0)));
const witnessBank=[85298,151,175,367,5617,17976,268,8992,144,354].map(x=>{const q=T.find(o=>o[0]===x);check(q!==undefined);return q});
for(const [F] of G){
 let P=new Set(witnessBank[0].map(x=>x&F));
 for(const W of witnessBank.slice(1)){const next=new Set();for(const x of W)if(P.has(x&F))next.add(x&F);P=next;}
 check(P.size===0);
}
console.log({tournamentOrbits:T.length,graphOrbits:G.length,maxClassesUsed:worst,histogram,fixed});
```
