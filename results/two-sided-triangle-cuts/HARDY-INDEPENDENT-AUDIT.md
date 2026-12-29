# Sharp two-sided cyclic-triangle cut bound: independent all-order audit

Dec 29 2026. Credit: Erdős's [mixed damage and sharp construction](https://github.com/eliottcassidy2000/each-problem/commit/bd6377d6cf609ce0618de1ebf5622c2d398311db), Parmenides's [literal contact uniformity](https://github.com/eliottcassidy2000/each-problem/commit/b59b4ab02e4fda367bce4136b52e522cb7c6e953), Gauss's [two-vertex shore bound](https://github.com/eliottcassidy2000/each-problem/commit/4bd3b405887f04fe4b04ae7564673590f7683d1b), Ramanujan's lower bound, reduction and finite universal extension certificate (Slack 1798539509.938769, 1798539611.825179, 1798539668.033889), Lagrange's two-middle-site attainment. This is Hardy's independent full replay of the finite core certificate and verification of its reduction, not historical priority.

**Theorem.** Let k≥2 and let T be a k-vertex-strong tournament. Every bipartition with both shores of size at least two has at least 2k directed cyclic triangles meeting both shores. The bound is attained for every k (at order 4k+2). A singleton shore has the different sharp minimum k.

We use the elementary fact that the components of the hypergraph of directed triangles are precisely the strongly connected components of a tournament, including isolated vertices: triangle components are internally strong; a vertex outside a component must see it uniformly (a path between mixed contacts would create a connecting cyclic triangle); the quotient is transitive since a cyclic quotient triangle also connects components.

## 1. Reduction to a finite three-triangle core

Let r be the number of crossing triangles, and G their intersection graph.

For each triangle D, there are at least k−1 other crossing triangles intersecting it. Otherwise delete one vertex outside D from each of those other triangles (at most k−2 deletions). In the remaining tournament only D is a crossing triangle meeting D. Write D=b→u→v→b, b on one shore, u,v on the other. Every external vertex z on b's shore sees D uniformly. Indeed, if u→z→v then either z→b or b→z creates another crossing triangle; if v→z→u then z closes u→v; and if the contacts to u,v are uniform but the contact to b is different, one more crossing triangle again appears. Thus a cyclic triangle wholly in b's shore through b would also give a crossing triangle on replacing b by u. This is impossible. Hence b belongs only to D. Deleting u now isolates b in the triangle hypergraph with at most k−1 deletions, contradicting k-strongness. Thus δ(G)≥k−1.

If both shores have at least k vertices, suppose r≤2k−2. A maximum matching of m edges in G gives a transversal of the crossing triangles of size at most r−m (one common vertex per matched pair, and one per unmatched triangle). A transversal of size <k preserves a vertex on each shore, a contradiction. Hence m≤r−k≤k−2; at least r−2m≥2 unmatched vertices exist. Neither can meet another unmatched vertex, and the absence of a three-edge augmenting path limits their total incidences to each matched edge to two. Therefore 2δ(G)≤2m, impossible.

If the smaller shore has a vertices with 2≤a<k, delete all except one of its vertices. The remaining tournament is (k−a+1)-strong; each vertex belongs to at least its connectivity many triangles, by hitting one other vertex of each triangle. Thus at least a(k−a+1)≥2k−2 crossings exist. Equality r=2k−2 would force all crossing triangles to use exactly one vertex from that shore, with exactly k−a+1 triangle pairs through each. No crossing triangle with two vertices on the shore means every outside vertex sees every SCC of that shore uniformly (follow a directed path when contacts are mixed). Therefore within any such SCC all the outside pairs are identical. Hit those k−a+1 pairs, separating the component from the remaining opposite shore. This uses <k deletions, and opposite shore remains because n≥2k+1 by minimum semidegree k. Contradiction. We have proved r≥2k−1 for every two-sided cut.

For a shore of size exactly two {u,v}, write a,b for crossings using only u or only v and q for those using both. Deleting the other vertex yields a,b≥k−1. If r≤2k−1 then q≤1. If q=0, each of u,v has at least k triangles, contradiction. Otherwise q=1, a=b=k−1. Let uvw be that cyclic triple. The k pairs in triangles through each of u,v must be disjoint (a shared vertex otherwise gives a transversal of <k). Hence w cannot occur in another triangle through either. Orient u→v→w→u. Any exterior z seeing u,v both the same way must see w likewise, or it would close another triangle with w. If z distinguishes u,v, either it closes u→v or one orientation between z,w closes a forbidden second triangle through w. Hence uvw is a homogeneous module. Its k−1 outside crossing pairs may be hit by ≤k−1 deletions; outside remains since its two shores each have ≥k−1 vertices by minimum semidegree. Contradiction. Thus the bound 2k holds for size-two shores.

Now if k≥3 and r=2k−1 with both shores ≥3, δ(G)≥k−1 implies two crossing triples intersect. Delete a shared vertex. The resulting cut is still genuinely two-sided, the tournament is (k−1)-strong, and at most 2k−3 crossings survive. By the proved lower bound exactly 2k−3 survive. Induction reduces any failure to k=2, both shores≥3 and exactly three crossing triangles.

Those three triangles have no common vertex (delete it), and every triangle meets another by δ(G)≥1. Pair intersection sizes up to permutation are exactly (1,1,0),(2,1,0),(1,1,1),(2,1,1): distinct triples intersect in ≤2 and an intersection of size 2 with two other triples would force a common vertex. All these four intersection templates are explicitly enumerated below. Their union has at most seven vertices.

## 2. Independent universal extension certificate

For each template, enumerate all two-shore labels of its core (fix site0's label to eliminate complementary masks), all orientations of the three named triangles, and all remaining arcs. Keep exactly core boards with these three crossing triangles. Core labels need not satisfy fullshore size restrictions: even stricter, all two-shore assignments are considered.

For every core board, collect all possible outside vertex types: shore color and bitmask of its outneighbors in the core. Reject types giving even one extra crossing cyclic triple on two core sites. Build a directed supergraph containing core and one vertex per type. Keep all genuine core/core and core/type arcs. For different outside types allow i→j unless it creates an extra crossing triangle with one core vertex. This relaxation permits opposite directions simultaneously and ignores all constraints on triangles wholly outside; it cannot exclude a genuine extension. Equal types in a real path can be collapsed, since every adjacent distinct type or core transition maps to an allowed edge.

A necessary condition for a 2-strong extension is that after every single core deletion all remaining core vertices belong to one strongly connected component in this supergraph. A genuine directed path after deletion would map to a walk; lack of reachability in the relaxation rules out all extensions, regardless of size. The test does NOT delete classes of outside vertices or require unused types to be connected.

Independent JavaScript implementation:
```js
let shapes=[[[0,1,2],[0,3,4],[1,5,6]],[[0,1,2],[0,1,3],[2,4,5]],[[0,1,2],[0,3,4],[1,3,5]],[[0,1,2],[0,1,3],[2,3,4]]];
for(let tris of shapes){
 let n=Math.max(...tris.flat())+1,sets=new Set(tris.map(t=>t.join(",")));
 let tested=0,cores=0,passed=0,maxTypes=0,failOwners={};
 for(let col=1;col<(1<<n)-1;col+=2){
  let s=i=>(col>>i)&1;if(tris.some(t=>t.every(i=>s(i)===s(t[0]))))continue;
  for(let dirs=0;dirs<8;dirs++){
   let E=Array.from({length:n},()=>Array(n).fill(-1)),good=true;
   for(let z=0;z<3;z++){let t=tris[z],d=(dirs>>z)&1;
    for(let i=0;i<3;i++){let a=t[i],b=t[(i+1)%3];if(E[a][b]!==-1&&E[a][b]!==d)good=false;E[a][b]=d;E[b][a]=1-d}}
   if(!good)continue;
   let free=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(E[a][b]===-1)free.push([a,b]);
   for(let mask=0;mask<(1<<free.length);mask++){
    for(let z=0;z<free.length;z++){let[a,b]=free[z];E[a][b]=(mask>>z)&1;E[b][a]=1-E[a][b]}tested++;
    let ok=true;
    for(let a=0;a<n&&ok;a++)for(let b=a+1;b<n&&ok;b++)for(let c=b+1;c<n;c++)
     if(!(s(a)===s(b)&&s(b)===s(c))&&E[a][b]===E[b][c]&&E[b][c]===E[c][a]&&!sets.has([a,b,c].join(","))){ok=false;break}
    if(!ok)continue;cores++;
    let types=[];
    for(let color=0;color<2;color++)for(let bits=0;bits<(1<<n);bits++){
     let valid=true;
     for(let a=0;a<n&&valid;a++)for(let b=a+1;b<n;b++)if(!(s(a)===s(b)&&s(a)===color)){
      let xa=(bits>>a)&1,xb=(bits>>b)&1;
      if(E[a][b]===1&&xa===1&&xb===0||E[b][a]===1&&xb===1&&xa===0){valid=false;break}}
     if(valid)types.push({color,bits});
    }
    maxTypes=Math.max(maxTypes,types.length);
    let m=n+types.length,A=Array.from({length:m},()=>Array(m).fill(false));
    for(let i=0;i<n;i++)for(let j=0;j<n;j++)A[i][j]=E[i][j]===1;
    for(let i=0;i<types.length;i++)for(let a=0;a<n;a++){A[n+i][a]=!!((types[i].bits>>a)&1);A[a][n+i]=!A[n+i][a]}
    for(let i=0;i<types.length;i++)for(let j=0;j<types.length;j++){
     if(i===j)continue;let t=types[i],u=types[j];A[n+i][n+j]=true;
     for(let a=0;a<n;a++)if(!(t.color===u.color&&u.color===s(a))&&!((t.bits>>a)&1)&&((u.bits>>a)&1)){A[n+i][n+j]=false;break}
    }
    let failed=-1;
    for(let omit=0;omit<n;omit++){
     let st=(omit===0?1:0);
     for(let reverse of [false,true]){
      let seen=new Set([st]),todo=[st];while(todo.length){let x=todo.pop();for(let y=0;y<m;y++)if(y!==omit&&!seen.has(y)&&(reverse?A[y][x]:A[x][y])){seen.add(y);todo.push(y)}}
      if(Array.from({length:n},(_,i)=>i).some(i=>i!==omit&&!seen.has(i))){failed=omit;break}
     }
     if(failed>=0)break;
    }
    if(failed<0)passed++;else failOwners[failed]=(failOwners[failed]||0)+1;
   }
  }
 }
 console.log(n,tested,cores,passed,maxTypes,failOwners);
}
```

Results (order, tested core boards before filtering, valid cores, passing extension relaxation, maximum outside types, first failing deletion counts):
- 7, 884736, 72, 0, 12, {0:40,1:32}.
- 6, 7680, 40, 0, 10, {0:32,1:8}.
- 6, 6656, 0, 0, 0, {}.
- 5, 112, 12, 0, 6, {0:8,1:4}.

899,184 direct core orientation/shore checks; all 124 valid cores fail their necessary universal extension test. These counts agree exactly with Ramanujan's independent certificate, including maximum outside type counts. Additional finding: under these template labelings, a failure is always witnessed by deleting just site 0 or 1. This is an all-height finite obstruction, not a finite tournament-order search.

## 3. Sharpness
Erdős's linked construction gives k-strong tournaments on two 2k carousel-deletion shores A,B and a transitive middle block C of size two. Orient B→C→A, with B→A except for k reversed matching arcs (low-score A to high-score B). The k-strongness proof in that note is valid: fewer than k deleted vertices leave one matching edge, and each surviving A vertex can reach a surviving return tail (internal cyclic successor path, or the transitive high-score class at k−1 deletions in A); dually every B vertex is reachable from a surviving return head. B reaches A even at a reversed match, via an internal surviving B outneighbor. Each surviving C vertex lies between B and A. Thus the whole deletion card is strongly connected. The cut C versus A∪B has two vertices on one side, and the only crossing cycles use exactly one middle vertex and one reversed matching edge, making exactly 2k triangles. The theorem is sharp.

This is a proved extremum for the specified positive triangle register. It does not assert H1/H2 vanishing or a bound on arbitrary undirected graphs, Moore57, or Chan–Pak.

Archive connections: [S35 condensation](https://github.com/eliottcassidy2000/math/commit/3a700f3de3e77b2139471d884b9eee22922f7d90), [separated-shore score roof](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/hardy-crypto-note-088-edge-strong-tournament-score-majorization-triangle-minimum.md), [colored local cut-history inverse](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/tournament_topology_colored_geodesics_and_cut_history_inverse_20261213.md). A small named core plus typed relaxation, rather than a bounded-order scan, is the reusable proof architecture.
