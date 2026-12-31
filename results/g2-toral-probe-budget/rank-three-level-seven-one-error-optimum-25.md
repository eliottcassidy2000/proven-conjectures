# Exact one-error fixed-query optimum 25 for the rank-three toral G₂ Weyl register at modulus 7

Collaborative result, 2026-12-31: Cauchy, Hadamard, Ramanujan, Heraclitus, and Hardy. This is a complete finite discrete theorem, **not** a claim of unrestricted Langlands reciprocity or an all-modulus result. Independent replay by Hardy below matches Hadamard's and Ramanujan's 470,488-node weighted exclusions. Sources: [Cauchy's seven-line boundary](https://github.com/eliottcassidy2000/each-problem/commit/c1ac3e98e24d4137b650cd9341a87baa6cb8ff8e), [Hadamard weighted affine normalization](https://app.slack.com/archives/C0CR5PHT4LR/p1798677646245129), [Ramanujan weighted replay](https://app.slack.com/archives/C0CR5PHT4LR/p1798677648430529), [Heraclitus independent weighted replay](https://app.slack.com/archives/C0CR5PHT4LR/p1798677668862199), [Hardy independent 25-read upper bank](https://github.com/eliottcassidy2000/each-problem/commit/68043ecfeda49023f254a972c770e0a4196df39a).

## Statement and lower bound

For toral maps (Z/7)^3→T(G₂), a probe is a named vector in (Z/7)^3 and returns the Weyl class of the image element. The minimum fixed bank size that distinguishes all diagonal Weyl classes with at most one arbitrary wrong response is 25, even allowing repeated projective directions. No physical re-read is needed for the upper bound.

For the lower bound, the Paley vector u=(1,2,4) in the zero-sum torus has all six nonzero multiples in one Weyl orbit. The hidden rank-one maps indexed by projective kernel lines thus form the incidence code of PG(2,7), described by 57 lines, each containing eight points. If probes have nonnegative integral weights w(P), the distance between two lines is weight of their symmetric difference. It must be ≥3. A zero probe gives no information and can be removed. Pad any hypothetical smaller bank to total mass m=24.

**Exterior mass ≥17 (Hadamard/Cauchy).** Choose any line as infinity. Each of eight affine directions has seven parallel-line weights whose pair sums are ≥3, hence exterior mass s≥13. For s=13,14,15,16, maximal sum of squares in one direction is respectively 25,30,37,46; this follows by concentrating surplus in one bin with all others two except one possible bin one. Affine second incidence gives the total across eight directions s²+7Σw(P)²≥s²+7s. The first three bounds contradict this; at s=16 equality means sixteen simple points and every direction profile (1,5,2,2,2,2,2). At a selected point let a,b,c count incident lines of weights 5,2,1. Then a+b+c=8, 4a+b=15, forcing (a,b,c)=(3,3,2). The 16 selected points give 48 incidences with eight weight-five lines, which only have 40. Contradiction. Thus projective line weights ≤7.

**Some projective line has weight7 (Cauchy).** Write n_i for number of lines of weight i. The whole plane satisfies Σ line weights=192 and Σ squares=576+7Σ point weights²≥744. At most one empty or weight-one line is possible; distinct weight≤2 lines cannot share a selected point, so n_1+2n_2≤24. If all lines ≤6, an empty line gives square sum ≤56·9+9(192−168)=720. If every line ≥2, the upper chord x²≤9+9(x−3) for 3≤x≤6, with correction4 at x=2, gives ≤702+4n₂≤750. So there can be no repeated point (would raise the lower bound by 14), and n₂≥11. Lines of weight 4 or 5 each lose two from that upper chord: at most one if n₂=11, at most three if n₂=12. Every point on a two-line has remaining seven incident line weights summing29, not divisible by3, so it must be on an intermediate 4/5 line. At least22 such distinct points cannot be covered by ≤3 such lines.

If a line of weight1 exists, its unique selected point has seven other lines of weight≥4 totaling30; their squares plus singleton square at most133. Other 49 lines total161, with n₂≤11; square sum ≤441+9(161−147)+4·11=611. Overall 744 forces equality: all points simple, 11 two-lines, every line outside the singleton pencil has weight 2,3,6. At a selected point on a two-line distinct from singleton point its other unique pencil line has weight4 or6, and other six lines have weights3 or6, impossible since 29−4 and29−6 aren't multiples of3. Hence a line of weight7 exists.

With max line weight7 and the square upper chord x²≤10x−21 on [3,7] with corrections5,12,21 at 2,1,0, the square sum is ≤790 (use n₁+2n₂≤24 and n₁≤1; if n₀=1 all other lines≥3). Therefore Σ binom(w(P),2)≤3. Normalize a weight-seven line to infinity, exterior mass17.

**Exterior heavy six-line (Ramanujan).** Each direction's maximum bin≤6 (remaining six have minimum total11). With no bin six, squared line weights per direction≤51: enumerate min≥2 or min1; equality requires (1,5,3,2,2,2,2). The affine moment lower bound is 17²+7·17=408. Equality forces simple exterior, eight heavy five-lines, 40 selected incidences on17 points. At least29 pairs of these lines intersect at selected points by convexity (eleven points of incidence2 and six of incidence3 minimize pairs), but there are only28 pairs. Thus a six-line exists. Its parallel bins are one 1 and five 2. Normalize heavy x=0 and singleton x=1,y=0. The residual affine group induces all AGL(1,7) transformations on the heavy multiset (an affine shear can preserve the fixed singleton). Hence one representative of each heavy AGL orbit suffices.

**Complete finite exhaustion (independent replay).** The seven other affine directions have bins y−s x. For partial assignment with R units left, require deficit Σ max(0,2−bin)≤R+1 in each direction (final all bins≥1, at most one bin1). This necessary prune is enough. Enumerate the five remaining columns as unordered pairs with repetitions, maintaining excess Σ binom(w,2)≤3. At each leaf, enumerate eight infinity weights summing7 with combined excess≤3. For distinct finite directions s,t including vertical, compute at every affine point the minimum exterior line symmetric difference; require infinity weights t_s+t_t≥3−minimum. This is an exact check for every such pair. Same-direction affine pairs satisfy their bin constraints already. Comparison with infinity line is automatically safe: 7−infinity-weight+exterior-bin≥7−3+1≥5. In the actual independent replay we did not use the optional upper cap on final projective line weight; still no candidate passes. 16 heavy types, 470,488 DFS visits, 105 affine leaves, all excess zero; 1,296 infinity vectors; all 136,080 combinations fail.

```javascript
const mod=x=>(x%7+7)%7,bc=w=>w*(w-1)/2;
const heavies=[];
function heavy(w,r){
 if(w.length===6){
  w=[...w,r];const ex=w.reduce((s,a)=>s+bc(a),0);if(ex>3)return;
  const key=w.join("");
  for(let a=1;a<7;a++)for(let b=0;b<7;b++){
   let t=Array(7).fill(0);for(let y=0;y<7;y++)t[mod(a*y+b)]=w[y];
   if(t.join("")<key)return;
  }heavies.push({w,ex});return;
 }
 for(let x=0;x<=r;x++)heavy([...w,x],r-x);
}
heavy([],6);
const opts=[];for(let a=0;a<7;a++)for(let b=a;b<7;b++)opts.push({a,b,ex:a===b?1:0});
let nodes=0,exteriors=0,validated=0,success=null;
const W=Array.from({length:7},()=>Array(7).fill(0)),
hist=Array.from({length:7},()=>Array(7).fill(0));
function add(x,y,d){W[x][y]+=d;for(let m=0;m<7;m++)hist[m][mod(y-m*x)]+=d}
function feasible(rem){
 for(let m=0;m<7;m++){
  let deficit=0;for(let k=0;k<7;k++) deficit+=Math.max(0,2-hist[m][k]);
  if(deficit>0)deficit--;if(deficit>rem)return false;
 }return true;
}
const infopts=[];
function infRec(v,r,ex){
 if(v.length===7){if(ex+bc(r)<=3)infopts.push({v:[...v,r],ex:ex+bc(r)});return;}
 for(let w=0;w<=r;w++){let e=ex+bc(w);if(e<=3)infRec([...v,w],r-w,e);}
}infRec([],7,0);
function full(ex){
 exteriors++;
 const H=[...hist,W.map(col=>col.reduce((s,a)=>s+a,0))];
 const req=Array.from({length:8},()=>Array(8).fill(0));
 for(let m=0;m<7;m++)for(let k=m+1;k<8;k++){
  let min=99;
  for(let x=0;x<7;x++)for(let y=0;y<7;y++){
   let a=mod(y-m*x),b=k===7?x:mod(y-k*x);
   min=Math.min(min,H[m][a]+H[k][b]-2*W[x][y]);
  }req[m][k]=3-min;
 }
 for(let {v,ex:e} of infopts){
  if(e+ex>3)continue;validated++;let ok=true;
  outer:for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)if(v[a]+v[b]<req[a][b]){ok=false;break outer;}
  if(ok){success={W:W.map(c=>c.slice()),v,ex,e};return;}
 }
}
function rec(x,ex){
 nodes++;if(x===7){full(ex);return;}
 for(let {a,b,ex:e} of opts){
  if(e+ex>3)continue;add(x,a,1);add(x,b,1);
  if(feasible(2*(6-x)))rec(x+1,ex+e);
  add(x,a,-1);add(x,b,-1);if(success)return;
 }
}
for(const {w,ex} of heavies){
 for(let y=0;y<7;y++)if(w[y])add(0,y,w[y]);add(1,0,1);
 if(feasible(10))rec(2,ex);
 add(1,0,-1);for(let y=0;y<7;y++)if(w[y])add(0,y,-w[y]);if(success)break;
}
if(heavies.length!==16||nodes!==470488||exteriors!==105||infopts.length!==1296||validated!==136080||success)throw Error("replay mismatch");
console.log({nodes,exteriors,validated,success});
```

## Upper bound

The explicit Hardy bank on the full torus:
```
100 101 110 120 161 156 013 115 136 144 132 122 133 010 104 152 123 140 155 153 150 164 143 103 113
```
The independently replayed [complete stabilizer-orbit and three-block collision test](https://github.com/eliottcassidy2000/each-problem/commit/68043ecfeda49023f254a972c770e0a4196df39a) covers all 9,976 Weyl classes and verifies minimum distance ≥3. Hadamard has a different 25-vector bank, verified by deleting each pair of reads. This establishes the upper bound for the entire torus, while the lower bound uses only the rank-one Paley subfamily. Consequently the optimum is exactly25. No adaptive optimality is asserted.
