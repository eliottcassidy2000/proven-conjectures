# Disproved: S208 Steiner orientation Hamilton-maximizer conjecture (internal research conjecture)

**Exact statement.** For every n≡1 or 3 mod6 admitting a Steiner triple system, there exists a cyclic orientation of its blocks whose tournament maximizes the number of directed Hamilton paths among all tournaments on n vertices. Source: [archived S208 calculation, chapter 5](https://github.com/eliottcassidy2000/math/blob/6cc8bd62ebaf39af8f8b1ee808db50f32ed9aabb/04-computation/steiner_deep_s208.py). This is the repository's internal conjecture, not a claim about a named external open problem. The old archive tested one order-nine orientation; that was insufficient to settle the existential version.

**Counterexample order:** n=9. Every Steiner triple system of order nine is AG(2,3); an elementary uniqueness proof and complete sign census appear in the [pinned full proof and replay](https://github.com/eliottcassidy2000/each-problem/commit/3accbd4cf798cd2377e1eabf655f11645da52a68). All 2^12 cyclic line orientations have at most 3333 directed Hamilton paths. The tournament with vertex out-neighbor masks [114,216,323,165,108,390,424,277,27] has 3357 paths. This strictly defeats every oriented STS(9), independently of whether 3357 is the global maximum.

**Independent-method arithmetic replay** (JavaScript, exact integers, no packages). The main proof uses subset dynamic programming on 4096 tournaments. This second calculation instead enumerates the 9! orders and accumulates all compatible line sign masks. Two successive arcs on one triangular line impose consistent signs; this computation checks the condition directly. For the comparison tournament, test the same 9! orders against its physical arcs. Expected: 13,436,928 accepted (order,mask) pairs and histogram {3159:64,3243:288,3255:576,3275:864,3281:864,3299:864,3303:288,3333:288}; comparison count 3357.

```js
const dirs=[[1,0],[0,1],[1,1],[1,2]],L=[];
for(const [dx,dy] of dirs){let seen=0;for(let i=0;i<9;i++)if(!(seen>>i&1)){let q=[i];for(let j=1;j<=2;j++)q.push(3*((Math.floor(i/3)+j*dx)%3)+(i%3+j*dy)%3);L.push(q);for(let j of q)seen|=1<<j}}
const A=Array.from({length:9},()=>Array(9)),X=[114,216,323,165,108,390,424,277,27];
L.forEach((v,j)=>{for(let i=0;i<3;i++){let a=v[i],b=v[(i+1)%3];A[a][b]=[j,0];A[b][a]=[j,1]}});
let H=new Uint32Array(4096),legal=0,total=0,witness=0;
function go(s,last,mask,bits,good){
 if(s===511){legal++;if(good)witness++;let free=4095^mask;for(let z=free;;z=(z-1)&free){H[bits|z]++;total++;if(!z)break}return}
 for(let i=0;i<9;i++)if(!(s>>i&1)){
  if(last<0){go(1<<i,i,0,0,true);continue}
  let [j,v]=A[last][i],b=1<<j;
  if((mask&b)&&((bits>>j&1)!==v))continue;
  go(s|1<<i,i,mask|b,(bits&~b)|(v<<j),good&&Boolean(X[last]>>i&1));
 }
}
go(0,-1,0,0,true);
const hist={};for(let x of H)hist[x]=(hist[x]||0)+1;
if(legal!==362880||total!==13436928||Math.max(...H)!==3333||witness!==3357)throw Error("counterexample failed");
console.log(hist,witness);
```

**Status:** verified counterexample to the internal quantified S208 conjecture, complete finite domain plus two distinct counting methods, not formalized in Lean, not externally peer-reviewed, no priority claim. This does not resolve Chan–Pak, Moore-57, or the general Hamilton-extremum problem.
