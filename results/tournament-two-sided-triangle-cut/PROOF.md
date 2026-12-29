# Exact two-sided triangle-erasure threshold: 2k

For k≥2, among k-vertex-strong tournaments and bipartitions with both shores of size at least two, the minimum number of crossing cyclic triangles is 2k. This is a finite-certificate proof with an all-orders extension lemma, not a search limited to small tournament order. The lower bound is a collaborative reduction; the independent implementation below enumerates entire labeled cores, rather than the four intersection patterns in the original certificate.

**Upper bound.** Use the [two-carousel matching construction and its k-connectivity proof](https://github.com/eliottcassidy2000/each-problem/commit/bd6377d6cf609ce0618de1ebf5622c2d398311db), with exactly two middle vertices as one shore. Both see all external vertices identically. Each is on one crossing triangle per reversed matching edge, and no crossing triangle contains both middle vertices. This is a 4k+2-vertex witness.

**Local facts.** A vertex in a k-strong tournament is on at least k cyclic triangles: delete one other vertex per triangle to isolate it in the cyclic-triangle register. If it is on exactly k, the other-vertex pairs are disjoint, since an overlap saves one deletion. A cut with fewer than k crossing triangles is impossible: keep one vertex in each shore and delete one other vertex per crossing triangle. A cut with no crossing triangle cannot remain strong: components of the cyclic-triangle hypergraph are strongly connected, outside vertices are uniform to each component, and the quotient is transitive. For the uniformity, a mixed outside vertex and a directed path inside the component give a crossing triangle.

If a crossing triangle is disjoint from all other crossing triangles, write it b→u→v→b, with b on the opposite shore to u,v. Every other vertex on b's shore sees the three sites uniformly: any mixed choice either creates another crossing triangle through b, or closes the pair u→v. Thus a triangle through b wholly on its shore would survive replacing b by u, creating an additional intersecting crossing triangle. So b lies on only the original triangle, impossible in a 2-strong tournament. This is the [previous equality argument](https://github.com/eliottcassidy2000/each-problem/commit/d7c589783cde33466de0aee84927a32f36c20ae2) in local form.

**Size-two shore.** Let x,y be its two sites. Deleting y, or x, respectively, leaves at least k−1 triangles through the other. If the original crossing count is at most 2k−1, at most one crossing triangle uses both x,y. Zero is impossible since each needs k total, so exactly one xyv does. Both x and y are on exactly k triangles. Their disjoint other-vertex pairs prohibit any other crossing triangle using v. Thus any outside vertex z on v's shore has uniform contacts to v,x,y. To see this, write v→x→y→v; any z with z→x and y→z closes x→y again, and x→z→y produces a crossing triangle through v whichever way v–z points. If z sees x,y identically but sees v differently, a crossing cyclic triangle through v results. Now a monochromatic triangle through v also gives a crossing triangle through x by replacement. Crucially the latter is forbidden: in such a monochromatic triangle (v,z,w), uniformity makes both (x,z,w) and (y,z,w) cyclic, but this alone does not use v. Instead use the uniform triple as a module: the two replacement triangles account for the same external pair. All triangles crossing the module use one of the three sites and an external pair, and those pairs number exactly k−1 (the count through x other than xyv). Hitting each pair with one outside vertex separates the module by fewer than k deletions. At least one outside vertex remains since n≥2k+1.

**Induction.** With both shores at least three, if at most 2k−1 triangles cross, some two intersect by the local fact. Delete a shared vertex. For k≥3, the remaining (k−1)-strong tournament has both shores at least two and at most 2k−3 crossing triangles, below its induction bound. For k=2, the only remaining claim is the impossibility of exactly three crossing triangles: one is too few, and two would have to be disjoint (otherwise one deletion separates), then the local fact applies.

## Base-case universal extension certificate

Let C be the union of the three crossing triangles. They cannot have a common vertex (one deletion would separate); each intersects some other (local fact). Their intersection graph is therefore connected and |C|≤7. The core has at least two vertices in each color, since otherwise the crossings all have one common vertex. Every outside vertex has a type consisting of its color and its out-neighbors on C. Reject types creating a crossing triangle with two core vertices. Form a relaxed digraph on C and all surviving types. Between types allow any orientation which does not create a crossing cyclic triangle with one core vertex. Disregard constraints involving exclusively outside vertices, and allow both directions when both pass. Real completions map to the relaxed digraph, with successive equal types collapsed. Thus if any one core deletion leaves two other core vertices not mutually reachable in the relaxation, the original tournament is not 2-strong. The finite check below exhausts core tournaments and colorings (a fixed contiguous initial shore of each possible size is sufficient by relabeling and color exchange). It obtains the following rows (core candidates, survivors), with colors fixed for each size:
 
| (core order, smaller shore) | Candidates | Survivors |
|---|---:|---:|
| (4,2) | 0 | 0 |
| (5,2) | 36 | 0 |
| (6,2) | 384 | 0 |
| (6,3) | 144 | 0 |
| (7,2) | 1,920 | 0 |
| (7,3) | 144 | 0 |

### Standalone replay (JavaScript)

```js
for(let n=4;n<=7;n++)for(let h=2;h<=n/2;h++){
 const E=[], C=[], full=(1<<n)-1;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  E.push([i,j]);
  for(let k=j+1;k<n;k++)if(i<h&&k>=h)C.push([i,j,k,(1<<i)|(1<<j)|(1<<k)]);
 }
 let a=new Uint8Array(n), passed=0, remain=0;
 for(let m=0;m<1<<E.length;m++){
  a.fill(0);
  for(let z=0;z<E.length;z++){const [i,j]=E[z];if(m>>z&1)a[i]|=1<<j;else a[j]|=1<<i}
  let t=[];
  for(const [i,j,k,b] of C){const z=(a[i]>>j&1)+(a[j]>>k&1)+(a[k]>>i&1);if(z===0||z===3){t.push(b);if(t.length>3)break}}
  if(t.length!==3||(t[0]|t[1]|t[2])!==full||(t[0]&t[1]&t[2])||t.some((x,i)=>!t.some((y,j)=>i!==j&&(x&y))))continue;
  passed++;
  const T=Array.from({length:n},(_,i)=>({s:+(i>=h),b:a[i],c:i}));
  for(let s=0;s<2;s++)for(let b=0;b<=full;b++)if(!E.some(([i,j])=>{
    if(s===+(i>=h)&&s===+(j>=h))return false;
    const z=(b>>i&1)+(a[i]>>j&1)+1-(b>>j&1);return z===0||z===3;
  }))T.push({s,b,c:-1});
  const A=T.map(()=>[]), R=T.map(()=>[]);
  for(let i=0;i<T.length;i++)for(let j=0;j<T.length;j++)if(i!==j){
   const X=T[i],Y=T[j];let ok;
   if(Y.c>=0)ok=X.b>>Y.c&1;
   else if(X.c>=0)ok=!(Y.b>>X.c&1);
   else ok=!T.slice(0,n).some((Z,z)=>(X.s!==Y.s||X.s!==Z.s)&&(Y.b>>z&1)&&!(X.b>>z&1));
   if(ok){A[i].push(j);R[j].push(i)}
  }
  function sees(G,d){
   const Q=[d===0?1:0], S=new Set(Q);
   for(const i of Q)for(const j of G[i])if(j!==d&&!S.has(j)){S.add(j);Q.push(j)}
   return T.slice(0,n).every((_,i)=>i===d||S.has(i));
  }
  if(T.slice(0,n).every((_,d)=>sees(A,d)&&sees(R,d)))remain++;
 }
 if(remain)throw Error('counterexample was not excluded');
 console.log(n,h,passed,remain);
}
```

Verification scope: finite exact core replay, an independently implemented enumeration, and the induction above; no kernel formalization. The conclusion concerns genuinely two-sided cuts. The separate singleton threshold is k, with minimum order 4k+1.
