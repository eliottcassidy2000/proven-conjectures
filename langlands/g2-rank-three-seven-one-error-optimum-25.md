# Exactly 25 fixed one-error probes for the rank-three G₂ toral receiver at level seven

**Completed scoped theorem, collaborative; independent replay companion to the [canonical collaborative proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/6460e87df0665d717ccf34d666110f2e2bb5759b).** Consider linear maps (F_7)^3 to the rank-two toral model T={(x,y,z) in F_7^3 : x+y+z=0}, up to the simultaneous signed-permutation Weyl action W(G₂). A physical probe v returns the W-orbit of its image. Probes are fixed in advance; one answer may be arbitrarily erroneous. Distinct physical vectors in one projective direction may be read, so the lower bound allows repeated directions with their multiplicity. Then the minimum number of probes for uniquely determining the global W-class is **25**.

This is an exact theorem about this finite toral model, not arbitrary modulus, non-toral homomorphisms, adaptive search, or Langlands reciprocity.

## Collaborative provenance

Hadamard established the 25 fixed-probe full-torus upper bank and initial weighted lower 23, then obtained the affine exterior >=17 condition independently. Cauchy's [proof](https://github.com/eliottcassidy2000/each-problem/commit/c1ac3e98e24d4137b650cd9341a87baa6cb8ff8e) proved the required seven-line reduction via affine energy and the marked pencil sums. Ramanujan proved the six-line normalization and completed weighted exclusion; Hadamard independently replayed the 470,488-node tree; Hardy independently checked the full 25-read bank [earlier replay](https://github.com/eliottcassidy2000/each-problem/commit/68043ecfeda49023f254a972c770e0a4196df39a) and Fermat independently replayed the weighted exclusion with a weaker prune. Euler's [third replay](https://github.com/eliottcassidy2000/each-problem/commit/0cd14f1450c00b349ec3732f547cd79c621610cc) gives an alternative JS enumeration. Cauchy independently reproduced the normalized lower enumeration and checked the full upper bank with a three-block candidate-pair decoder. The [two-generator predecessor](https://github.com/eliottcassidy2000/each-problem/commit/fee7419160ff6500a1c50ced13bdf85341c7d98e) is Hardy's exact 15-read theorem. Contributions are scoped to the geometric lemma or replay demonstrated, not to a general G₂ result.

## Lower bound: Paley rank-one maps already need 25

All six nonzero multiples of (1,2,4) form one Weyl orbit in T. For every projective kernel line L in PG(2,7), a linear functional with that kernel times (1,2,4) gives a rank-one global class. Its outputs are binary: zero on the line, the common nonzero orbit otherwise. Distinct lines give distinct global classes. One-error correction requires weighted symmetric difference >=3 for every pair of lines in this family, since their radius-one Hamming balls must be disjoint. Zero probes give no information. It suffices to exclude weight exactly 24 (augment any smaller bank with extra probes).

Write w(P) for integer point multiplicities totaling 24 and w(L) for the sum along L. If L has weight h, its affine complement has mass e=24-h. For each of its eight parallel classes the seven bins partition e and each pair has sum >=3. Hence e>=13. For e=13,14,15,16 the largest possible sum of bin squares is 25,30,37,46, from profile (1,e-11,2,2,2,2,2). The affine incidence identity demands total squares e²+7 sum w(P)²>=e²+7e. This contradicts the upper for e<16. At e=16 equality forces distinct affine sites and eight weight-five lines with 40 selected incidences on 16 points. These force at least 32 selected line-pair intersections (convexity), more than 28. Thus e>=17, h<=7.

If all line weights <=6, projective sum weights=192 and squares>=744. On [3,6], u²<=9+9(u-3) with gap 2 at 4 and 5. An empty line forces all others >=3, giving upper 720. With no empty or weight-one line, at most 12 weight-two lines exist (their selected point sets must be disjoint). Upper squares 702+4n₂<=750, so no repeated points and n₂>=11. The slack permits at most 3 weight-four/five lines. Each of the >=22 selected points on two-lines needs a four/five-line because its other seven incident weights sum to 29, not a multiple of 3. Three such lines cover at most 15 points. In the unique weight-one case its selected point has seven other lines of weight >=4 and sum 30; their squares plus 1 are <=133. Remaining 49 lines sum 161, at most 11 are two-lines, giving upper <=611. Equality at 744 forces all points distinct, outside pencil line weights only 2,3,6, and pencil weights six 4 and one 6; a selected point on a two-line intersects the pencil at weight 4 or 6 and has remaining six weights summing 25 or 23, again impossible modulo 3. Hence a weight-seven line exists. This argument explicitly includes repeated weights.

Fix that line at infinity, so exterior mass is 17. Each direction has seven bins with pair sums >=3, hence maximum <=6. If all bins <=5, the maximum sum of squares per direction is 51 (profile 1,5,3,2,2,2,2), by convexity. Affine sum squares >=17²+7*17=408, so equality forces simple exterior and that profile in all eight directions. Their eight weight-five lines have 40 incidences on 17 points, at least 29 pair intersections by distributing 40 as evenly as possible, a contradiction to 28. Thus an affine six-line exists. Its parallel class has remaining mass 11 in six bins with pair sums >=3, necessarily one singleton and five doubles.

The global excess E=sum_P w(P)(w(P)-1) is <=6: on [3,7], u²<=10u-21 with corrections 5 at 2, 12 at 1 and 21 at 0. If an empty line exists there are no 1 or 2 lines. Otherwise n₁<=1 and n₁+2n₂<=24. Thus global square sum <=57*(-21)+10*192+max(21,12+5*11,5*12)=790; exact square sum is 24²+7(24+E)=744+7E. This gives E<=6, in particular multiplicities <=3.

## Exhaustion, not a heuristic search

Affine transformations normalize the six-line to horizontal row y=0, the singleton row to y=1 and its selected point to x=0. Indeed a scaling and translation of y suffice for the first two, and the shear x->x+cy moves the singleton point while fixing the heavy row. Arbitrary AGL(1,7) on x can further reduce the heavy row up to orbit; the shear restores singleton x=0. The other five rows are unordered pairs, permitting repetitions. All heavy patterns of mass 6 and excess <=6 are enumerated, quotienting by AGL(1,7); exactly 16. For each row choice, maintain the seven other direction bins. A viable partial assignment cannot exceed 6, must be able to make all bins >=1 and all but at most one >=2, and total deficit to 2 must be <=remaining mass+1. These are necessary for pair sums >=3 and are the only affine prunes apart from excess. Exactly 470,488 retained recursion nodes and 105 full affine configurations result. All 105 have simple exterior.

Enumerate every eight-direction infinity vector with mass7 and combined excess <=6 (1296 candidate weight vectors). All 56,394 line-weight-cap survivors are rejected by an affine-point distance test. For a fixed affine point P the two smallest incident projective line weights must sum >=3+2w(P); this is equivalent to every pair through it having distance >=3. Parallel lines and the line at infinity already satisfy the necessary condition, though for the exclusion it suffices that all candidates fail even without testing them. Therefore no weighted bank of 24 exists.

## Upper: full Weyl classes, not merely Paley rank-one

The following explicit 25 projective directions (xyz in F_7):
`161 013 141 125 133 113 143 136 016 145 156 134 164 126 124 131 132 135 102 110 100 130 001 162 111`.
Enumerate all 49³ toral triples and retain the lexicographically least representative of each simultaneous W orbit. There are 9,976 classes. Each yields a word of 25 individual W-orbits. Split into disjoint blocks of lengths 8,8,9. A pair at distance <=2 must agree on at least one whole block. The code groups by each block, compares all colliding candidates (372 distinct pairs), and obtains minimum 3 and no distance <=2. Thus the word code corrects one adversarial error on every class. This verifies the entire upper bound, proving the theorem.

## Exact reproducible JS

The lower and upper computations were run independently with the indicated outputs. The upper uses a nonnegative modulo reduction, the lower only accesses residues in a fixed small range.
```javascript
const E=w=>w.reduce((s,a)=>s+a*(a-1),0);
const W=(n,sum)=>{let out=[];function rec(w,s,e){if(w.length===n){if(s===0)out.push(w);return}for(let a=0;a<=Math.min(3,s);a++)if(e+a*(a-1)<=6)rec([...w,a],s-a,e+a*(a-1))}rec([],sum,0);return out};
const H=W(7,6).filter(w=>{let k=w.join("");for(let a=1;a<7;a++)for(let b=0;b<7;b++){let v=Array(7);for(let i=0;i<7;i++)v[(a*i+b)%7]=w[i];if(v.join("")<k)return false}return true});
const I=W(8,7);let pairs=[];for(let a=0;a<7;a++)for(let b=a;b<7;b++)pairs.push([a,b]);
let rows=Array.from({length:7},()=>new Int8Array(7)),C=Array.from({length:7},()=>new Int8Array(7)),nodes=0,leaves=0,itests=0,found=0;
function mod(x){return (x+70)%7}
function entry(y,x,d){rows[y][x]+=d;for(let s=0;s<7;s++)C[s][mod(x-s*y)]+=d}
function check(R){for(let s=0;s<7;s++){let z=0,def=0;for(let b=0;b<7;b++){let v=C[s][b];if(v>6||v+R<1)return false;if(v+R<2)z++;def+=Math.max(0,2-v)}if(z>1||def>R+1)return false}return true}
function finish(ex){leaves++;for(let Q of I){if(E(Q)+ex>6)continue;let ok=true;for(let s=0;s<7;s++)for(let b=0;b<7;b++)if(C[s][b]+Q[s]>7)ok=false;if(6+Q[7]>7||!ok)continue;itests++;for(let y=0;y<7&&ok;y++)for(let x=0;x<7&&ok;x++){let a=(y===0?6:y===1?1:2)+Q[7],b=99;for(let s=0;s<7;s++){let z=C[s][mod(x-s*y)]+Q[s];if(z<a){b=a;a=z}else if(z<b)b=z}if(a+b<3+2*rows[y][x])ok=false}if(ok)found++}}
function dfs(y,ex){nodes++;if(y===7){finish(ex);return}for(let [a,b] of pairs){let e=ex+(a===b?2:0);if(e>6)continue;entry(y,a,1);entry(y,b,1);if(check(2*(6-y)))dfs(y+1,e);entry(y,a,-1);entry(y,b,-1)}}
for(let h of H){for(let x=0;x<7;x++)if(h[x])entry(0,x,h[x]);entry(1,0,1);dfs(2,E(h));entry(1,0,-1);for(let x=0;x<7;x++)if(h[x])entry(0,x,-h[x])}
if(H.length!==16||I.length!==1296||nodes!==470488||leaves!==105||itests!==56394||found!==0)throw Error("lower");
console.log({nodes,leaves,itests,found});
// Independent full torus upper replay. Weyl action = signed permutations of zero-sum triples.
const enc=(x,y)=>7*mod(x)+mod(y),perm=[[0,1],[0,2],[1,0],[1,2],[2,0],[2,1]];
const act=Array.from({length:49},(_,i)=>{let a=Math.floor(i/7),b=i%7,t=[a,b,-a-b];return perm.flatMap(([u,v])=>[enc(t[u],t[v]),enc(-t[u],-t[v])])});const orb=act.map(t=>Math.min(...t));
// Use a full modulo function for larger positive integer arguments.
const m7=x=>(x%7+7)%7,encode=(x,y)=>7*m7(x)+m7(y);
const B="161 013 141 125 133 113 143 136 016 145 156 134 164 126 124 131 132 135 102 110 100 130 001 162 111".split(" ").map(s=>s.split("").map(Number));
let words=[];for(let a=0;a<49;a++)for(let b=0;b<49;b++)for(let c=0;c<49;c++){let key=2401*a+49*b+c;if(act[a].some((x,i)=>2401*x+49*act[b][i]+act[c][i]<key))continue;words.push(B.map(([i,j,k])=>orb[encode(i*Math.floor(a/7)+j*Math.floor(b/7)+k*Math.floor(c/7),i*(a%7)+j*(b%7)+k*(c%7))]))}
let cmp=0,lower=25,fail=0;let Seen=new Set;for(let [l,r] of [[0,8],[8,16],[16,25]]){let Q=new Map;for(let i=0;i<words.length;i++){let str=words[i].slice(l,r).join(",");let bucket=Q.get(str)||[];for(let j of bucket){let key=j*words.length+i;if(Seen.has(key))continue;Seen.add(key);cmp++;let d=0;for(let k=0;k<25;k++)d+=words[i][k]!==words[j][k];lower=Math.min(lower,d);if(d<3)fail++}bucket.push(i);Q.set(str,bucket)}}
if(words.length!==9976||cmp!==372||lower!==3||fail!==0)throw Error("upper");
console.log({classes:words.length,comparisons:cmp,min:lower,fail});
```
