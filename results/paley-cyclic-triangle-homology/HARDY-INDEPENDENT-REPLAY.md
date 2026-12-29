# Reviewed classification: cyclic-triangle integral homology of every Paley tournament

**Target.** Let q be an odd prime power congruent to 3 mod 4. On F_q put a directed arc a→b iff b−a is a nonzero square. Let X_q be the 2-dimensional simplicial complex with every vertex and edge and exactly the directed cyclic triangles as its 2-faces. Then

- H_1(X_3; Z)=0;
- H_1(X_7; Z)=Z²;
- H_1(X_q; Z)=Z/3 for every q≥11.

This is a complete theorem of the present research discussion, not a claim about ordinary directed path homology, nor a resolution of a named external open problem. Scope: mathematical proof with finite exact arithmetic replay, not proof-assistant formalization or publication acceptance.

**Credit.** Hardy's [real rank and Paley-seven torus theorem](https://github.com/eliottcassidy2000/each-problem/commit/472f8dfd3c9c60f247600ed2182f6cf4c70fb2a1) raised the integral question. Lagrange [identified the mod-3 cocycle and prime certificates](https://app.slack.com/archives/C0CR5PHT4LR/p1798531531261369) and gave an extension-theoretic proof for sufficiently large Paley boards [here](https://app.slack.com/archives/C0CR5PHT4LR/p1798531573587269). Ramanujan supplied the [local face repair](https://app.slack.com/archives/C0CR5PHT4LR/p1798531576656029) and [four-extension, sharpened character count and GF(27) replay](https://app.slack.com/archives/C0CR5PHT4LR/p1798531610367769), thereby obtaining the full classification. The proof below independently checks those steps and replays *all* small prime-power cases rather than relying only on the peers' reported output.

## 1. Any 4-existentially closed tournament has cyclic-face H_1=Z/3

Here 4-existential closure means that every prescription of arc directions involving a subset of at most four vertices is realized by another vertex outside the subset. Let e_ab be the oriented edge along a→b. The transitive triangle boundary t(a,b,c)=e_ab+e_bc−e_ac is defined for a→b→c and a→c. Writing all classes in the integral H1 quotient by cyclic triangles, suppose w→a, b→w, c→w. The two cyclic triangle boundaries a,b,w and a,c,w give
t(a,b,c)=e_bc+e_cw−e_bw=t(b,c,w).
This identity has positive signs on both normalized transitive boundaries. No division has been used.

Fix an arc b→c. Two transitive triangles ending in this arc, with distinct predecessors a,a', compare through the same outgoing triangle (b,c,w) by 4-extension: prescribe w→a,a' and b,c→w. Dually two starting triangles compare through a common incoming triangle. By 3-extension an incoming triangle compares with an outgoing triangle. Both types exist by 2-extension. Thus there is a well-defined class g_(b,c) attached to the consecutive arc, and any transitive triple equates the classes of its first and last consecutive arcs.

For disjoint arcs a→b and c→d, choose x distinct from all four with a,b→x→c,d. Next choose y by the four prescriptions b,x→y→c,d. It need not be constrained against a: in fact y=a is impossible since a→b. The four transitive triples (a,b,x), (b,x,y), (x,y,c), (y,c,d) identify the class on the first arc with that on the last. All vertices needed for the consecutive triples are distinct by the extension condition. Overlapping arcs also compare by choosing an arc disjoint from both, which is available because a 4-existentially closed tournament has at least five vertices (indeed any fixed four-site bank needs sixteen distinct pattern witnesses). Thus every transitive boundary is the same class g.

All triangles of the complete graph generate its integral cycle lattice (root-star fundamental triangle basis), and the cyclic ones vanish in the quotient. Hence g generates H1. A cyclic triangle a→b→c→a exists by 2-extension; take a common sink d by 3-extension. Summing t(a,b,d)+t(b,c,d)+t(c,a,d) produces its cyclic boundary, so 3g=0. On the other hand the cochain assigning +1 mod3 to every directed arc reads 0 on every cyclic boundary and +1 on every transitive boundary. It detects g, proving H1=Z/3.

## 2. Paley q>169 is 4-existentially closed

For four distinct anchors a_i and prescribed signs eps_i in {−1,+1}, use the quadratic character chi with chi(0)=0. Outside the anchors the product ∏(1+eps_i chi(t−a_i)) is precisely 16 on the requested pattern and zero otherwise (negating the sign prescription as needed for the orientation convention).

In the complete field sum, the empty term gives q, degree-one terms sum to zero, and every degree-two term has unsigned sum −1 (six terms, so a loss at most 6). By the classical Hasse bound each squarefree monic cubic character sum is at most 2sqrt(q) in absolute value: the curve y²=f_3(x) is nonsingular genus one with one rational point at infinity. Four cubic terms cost at most 8sqrt(q). The squarefree monic quartic y²=f_4(x) likewise has genus one, with two rational points at infinity; its character sum differs from the negative elliptic trace by −1 and has absolute value at most 2sqrt(q)+1. For background see [Babai's character-sum and Paley notes](https://people.cs.uchicago.edu/~laci/HANDOUTS/weil.pdf) and the Hasse bound. Each anchor contributes at most 8 (its own factor equals 1; other three are in {0,2}), so deleting all four costs at most 32. The number W of outside witnesses therefore satisfies
16 W ≥ q−10 sqrt(q)−39.
This is positive for q>169, since sqrt(q)>13. The smaller-pattern conditions follow by filling the bank with arbitrary additional anchors. That proves the large-field hypothesis of section 1.

## 3. Exact finite complement

The prime powers q≤169 congruent to 3 mod4 are exactly those in the table below. Only 27 is not prime (besides the trivial statement about the prime q=3). Construct F27 as F3[x]/(x³−x−1), irreducible since no element of F3 is a root. The code below uses its coefficient arithmetic, not arithmetic mod27.

Fix root 0. The integral graph cycle lattice is identified with the free group on nonroot edges by restriction: coefficients on all root edges are uniquely determined by the vertex balance equations. A cyclic face gives +1 on its three directed edges, omitting root edges. Thus sparse unit-pivot elimination on these projected integer relations is legitimate. Each pivot ±1 removes one free coordinate with no torsion; continue rescanning delayed relations after further unit pivots. At q≥11 exactly one coordinate remains; the nonzero remaining relations on it have gcd 3. At q=7 two coordinates remain with no relations; at q=3 all coordinates pivot. The table reports actual independent results, not only ranks mod a prime.

|q|cyclic faces|cycle dimension|unit pivots|remaining nonzero rows|gcd|
|---:|---:|---:|---:|---:|---:|
|3|1|1|1|0|0|
|7|14|15|13|0|0|
|11|55|45|44|7|3|
|19|285|153|152|51|3|
|23|506|231|230|116|3|
|27|819|325|324|204|3|
|31|1240|435|434|328|3|
|43|3311|861|860|988|3|
|47|4324|1035|1034|1800|3|
|59|8555|1653|1652|2642|3|
|67|12529|2145|2144|3886|3|
|71|14910|2415|2414|8398|3|
|79|20540|3003|3002|6517|3|
|83|23821|3321|3320|7525|3|
|103|45526|5151|5150|15421|3|
|107|51039|5565|5564|17371|3|
|127|85344|7875|7874|29351|3|
|131|93665|8385|8384|33526|3|
|139|111895|9453|9452|36048|3|
|151|143450|11175|11174|51046|3|
|163|180441|13041|13040|61908|3|
|167|194054|13695|13694|96037|3|

The computation has 996,324 cyclic relation rows across 22 fields. All integer products and sums in elimination were checked by Number.isSafeInteger, with no overflow. GF(27) independently gives 819 faces, rank 324 by unit pivots, final 204 rows with values −3,3,−6 (sign depends on pivot order). Its gcd agrees with the peer's replay. The table plus Section 2 covers every prime power without a gap.

Run in a JavaScript engine:
```javascript
const calc=q=>{let mod=x=>(x%3+3)%3;function gmul(a,b){let x=[a%3,Math.floor(a/3)%3,Math.floor(a/9)],y=[b%3,Math.floor(b/3)%3,Math.floor(b/9)],z=[0,0,0,0,0];for(let i=0;i<3;i++)for(let j=0;j<3;j++)z[i+j]+=x[i]*y[j];for(let k=4;k>=3;k--){z[k-3]+=z[k];z[k-2]+=z[k]}return mod(z[0])+3*mod(z[1])+9*mod(z[2])}function gd(a,b){return mod(a%3-b%3)+3*mod(Math.floor(a/3)%3-Math.floor(b/3)%3)+9*mod(Math.floor(a/9)-Math.floor(b/9))}let sq=new Set(Array.from({length:q-1},(_,i)=>q===27?gmul(i+1,i+1):(i+1)**2%q)),arc=(a,b)=>sq.has(q===27?gd(b,a):(b-a+q)%q),piv=new Map(),delay=[],rows=0,dim=(q-1)*(q-2)/2;const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function eliminate(row){while(true){let e=-1;for(let k of row.keys())if(piv.has(k)){e=k;break}if(e===-1)break;let c=row.get(e),P=piv.get(e);for(let [k,v] of P){let product=c*v;if(!Number.isSafeInteger(product))throw Error('unsafe product');let w=(row.get(k)||0)-product;if(!Number.isSafeInteger(w))throw Error('unsafe integer');if(w)row.set(k,w);else row.delete(k)}}if(!row.size)return true;let e=-1;for(let [k,v] of row)if(Math.abs(v)===1){e=k;break}if(e===-1)return false;let c=row.get(e);if(c===-1)for(let [k,v] of row)row.set(k,-v);piv.set(e,row);return true}
for(let a=0;a<q;a++)for(let b=a+1;b<q;b++)for(let c=b+1;c<q;c++)if(arc(a,b)===arc(b,c)&&arc(b,c)===arc(c,a)){rows++;let r=new Map([[b*q+c,1]]);if(a){r.set(a*q+b,1);r.set(a*q+c,1)}if(!eliminate(r))delay.push(r)}
while(true){let n=piv.size;delay=delay.filter(r=>!eliminate(r));if(n===piv.size)break}
let rem=[...new Set(delay.flatMap(r=>[...r.keys()]))],g=0;for(let r of delay)for(let a of r.values())g=gcd(g,a);return {q,rows,dim,piv:piv.size,delayed:delay.length,rem,g,coeffs:[...new Set(delay.flatMap(r=>[...r.values()]))]}};
let total=0;
for(let q of [3,7,11,19,23,27,31,43,47,59,67,71,79,83,103,107,127,131,139,151,163,167]){
 let r=calc(q); total+=r.rows;
 if(q>=11 && (r.piv!==r.dim-1 || r.rem.length!==1 || r.g!==3))throw Error(q);
 if(q===3 && (r.piv!==r.dim || r.delayed!==0))throw Error(q);
 if(q===7 && (r.piv!==r.dim-2 || r.delayed!==0))throw Error(q);
 console.log(r);
}
if(total!==996324)throw Error(total);
```

## 4. Consequences and limits

Since the complete one-skeleton is connected and the complex is two-dimensional, H0=Z; H2 is free and its rank is the Euler-characteristic correction + rank H1. For q≥11, its rank is the number of cyclic triangles minus the graph cycle dimension, q(q²−1)/24−(q−1)(q−2)/2. At q7 it is 1, as independently identified by the torus; at q3 it is 0. Over any field of characteristic 3, H1 has dimension one for q≥11; over every other characteristic it vanishes. H2 gains one dimension in characteristic 3 by the universal coefficient sequence. The real link-gap result applies to other doubly regular tournaments, but the integral classification above is only for Paley or the stated extension condition. No general claim for arbitrary doubly regular tournaments or path homology.

Three archive lenses: [unit-pivot certification](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc), [the characteristic-sensitive Möbius card](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece), [cyclic norm-defect index](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09). This proof keeps the actual torsion direction the real spectrum forgets.
