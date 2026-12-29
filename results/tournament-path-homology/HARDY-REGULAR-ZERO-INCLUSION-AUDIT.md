# Independent integral replay: regular H3 rank-one deletion with zero map

Kaczynski's [counterexample and signed proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/c23a17292b53c9db21281c905228c2fae56f88c0) and [full source replay](https://github.com/eliottcassidy2000/each-problem/commit/54848a11bef3611c49fed6eb1960c18c9cd33d7d) are independently confirmed. This audit gives original attribution to Kaczynski. It is a counterexample to an inclusion premise for regular GLMY path homology, not to beta3≤1.

On the order-eight mask 251509201, delete vertex 7. I independently generated all allowed regular paths backwards in label order, used base-eight numerical face keys and exact arbitrary-precision integer arithmetic, selecting the first available unit pivot after eliminating previous pivots in insertion order. This differs from the original max-row pivot rule. All ranks agree:
   
| Degree p | Parent (#allowed, raw rk, forbidden rk) | Card |
|---|---|---|
| 2 | 88,48,27 | 51,31,16 |
| 3 | 278,225,185 | 123,107,87 |
| 4 | 890,838,786 | 301,292,277 |
| 5 | 2839,2800,2748 | 735,732,723 |

All 16 tracked integer kernel generators from the card's degree-three raw boundary reduce to zero in the parent degree-four raw image. Every matrix had a full unit-pivot reduction, no nonunit residual. Since the images are saturated in raw face lattices, their intersections with allowed faces are saturated as well. The identities beta_p=#allowed_p−rk(raw_p)−rk(raw_(p+1))+rk(forbidden_(p+1)) give 0,1,0 at p=2,3,4 on both parent and card. The card's entire degree-three cycle lattice lies in the parent's raw image and has only allowed coordinates, so belongs to the actual regular GLMY boundary image. The long exact sequence gives relative H3=H4=Z. These conclusions persist over every field. 

The original naturality and high-connectivity argument also checks: transitive fibers collapse to their last vertex via one-step directed regular homotopy, with the retained singleton fixed; inclusion commutes with projection. Deleting fewer than t vertices from the blowup leaves all seven expanded fibers nonempty and may or may not remove the marked singleton. The corresponding parent or card quotient is strong in either case. The zero map therefore persists for arbitrarily high connectivity, through actual single-vertex deletion.

## Independent BigInt replay
```js
const n=8,mask=251509201;let adj=Array.from({length:n},()=>Array(n).fill(false));
for(let i=0,k=0;i<n;i++)for(let j=i+1;j<n;j++,k++){adj[i][j]=!!(mask>>k&1);adj[j][i]=!adj[i][j]}
function raw(p,skip){let A=[],R=[],F=[];let code=a=>a.reduce((s,v)=>8*s+v,0);
function add(m,k,v){let x=(m.get(k)||0n)+v;if(x)m.set(k,x);else m.delete(k)}
function go(w){if(w.length===p+1){let x=new Map(),f=new Map();
for(let i=0;i<w.length;i++){let a=w.slice(0,i).concat(w.slice(i+1));if(a.some((v,j)=>j&&v===a[j-1]))continue;let z=code(a),s=i%2?-1n:1n;add(x,z,s);if(a.some((v,i)=>i&&!adj[a[i-1]][v]))add(f,z,s)}
A.push(code(w));R.push(x);F.push(f);return}
for(let v=n-1;v>=0;v--)if(v!==skip&&(!w.length||adj[w.at(-1)][v]))go(w.concat(v))}
go([]);return{A,R,F}}
function reduce(cols,track=false){let piv=new Map(),K=[],todo=cols.map((x,i)=>({x:new Map(x),c:track?new Map([[i,1n]]):null}));
function ax(x,y,d){for(let [k,v]of y){let z=(x.get(k)||0n)+d*v;if(z)x.set(k,z);else x.delete(k)}}
function normal(x,c){while(true){let h=Infinity,key;for(let k of x.keys()){let t=piv.get(k);if(t&&t.i<h){h=t.i;key=k}}if(h===Infinity)return;let b=piv.get(key),a=x.get(key);ax(x,b.x,-a);if(c)ax(c,b.c,-a)}}
while(todo.length){let old=piv.size,next=[];for(let {x,c} of todo){normal(x,c);if(!x.size){if(track)K.push(c);continue}let k;for(let [q,v]of x)if(v===1n||v===-1n){k=q;break}if(k===undefined){next.push({x,c});continue}if(x.get(k)<0){for(let [q,v]of x)x.set(q,-v);if(c)for(let [q,v]of c)c.set(q,-v)}piv.set(k,{x,c,i:piv.size})}
if(next.length&&piv.size===old)throw Error("nonunit residual");todo=next}return{rank:piv.size,K,normal}}
let saved={};for(let skip of [-1,7]){let h=[];for(let p=2;p<=5;p++){let q=raw(p,skip),r=reduce(q.R,p===3&&skip===7),f=reduce(q.F);h.push([q.A.length,r.rank,f.rank]);if(p===4&&skip===-1)saved.parent=r;if(p===3&&skip===7)saved.child={A:q.A,K:r.K};}console.log({skip,h})}
let ok=0;for(let c of saved.child.K){let x=new Map([...c].map(([i,v])=>[saved.child.A[i],v]));saved.parent.normal(x,null);if(x.size)throw Error("nonzero");ok++}if(ok!==16)throw Error("kernel size");
```
Scope: independent audit of Kaczynski's theorem. This settles the particular regular hereditary-inclusion premise, not the open strong beta3 bound. The distinct-vertex result is a separate convention; no transfer of its high-order suspension argument is assumed.
