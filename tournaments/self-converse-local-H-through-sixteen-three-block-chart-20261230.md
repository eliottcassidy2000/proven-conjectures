# Self-converse locally transitive tournament Hamilton counts: order sixteen and three-block chart

Archive S609, [source](https://github.com/eliottcassidy2000/math/commit/2898fd35689124e156ad8795512310d1f248ed31), previously reached order 13. Use the complemented binary necklace classification already transferred in S591 [reviewed](https://github.com/eliottcassidy2000/proven-conjectures/commit/37edfda8). For i<j orient i→j iff the two bits agree; moving the initial bit to the end complements it. The reversal of a word represents its converse. Thus exactly one orbit of T(w)=(w>>1)|((1-(w&1))<<(n-1)) per class; retain exactly those for which bit reversal is in the same orbit.

**Finite theorem.** Within each order n≤16, all self-converse locally transitive classes have distinct directed Hamilton path counts. For n=3..16, numbers of classes are 2,2,4,4,8,8,16,16,32,32,64,64,128,128. Maxima are 3,5,15,45,175,653,3267,15565,93027,531141,3711175,24855901,198464295,1522320909. At each order minimum 1 (transitive class). Orders 1,2 each have its single class. Exact arithmetic because n! < 2^53.

Independent replay and all-order restricted extension: [audit](https://github.com/eliottcassidy2000/each-problem/commit/5431dd67a099686781f0f0eb3b7a8c9ac8c484b6).

**Three-block family.** For C3[TT_a,TT_b,TT_c] every directed Hamilton path traverses a cyclic sequence of nonempty runs of each block, each internally in its unique linear order. Let F(s,r)=r!S(s,r), number of ordered partitions into r nonempty runs. F(0,0)=1 and F(s,r)=r(F(s−1,r)+F(s−1,r−1)). Sum over start block and total run count ℓ≥3, product F(a,r_A)F(b,r_B)F(c,r_C), where the run sequence follows A,B,C cyclically. This gives H exactly and is symmetric in block sizes (cyclic symmetry and converse).

If c=1 the formula simplifies to H=(2^a−1)(2^b−1)+2=2^(a+b)−2^a−2^b+3. Indeed c at either endpoint gives one path each, while c internal requires a nonempty B-subset before and a nonempty A-subset after; arbitrary complementary subsets arranged in their unique transitive orders give the other paths. For fixed n and c=1, H uniquely reads unordered {a,b} by uniqueness of the binary sum 2^a+2^b, including equal exponents. Exact BigInt enumeration of all 14,482 unordered positive triples a+b+c≤80 found no within-order H collisions; this is a finite test, not a theorem for arbitrary triples.

The audited growing family C3[TT_a,TT_a,TT_(n−2a)] has strict H increase from a to a+1 whenever n≥8(a+2)^2 log(a+2); see independent proof. This ensures Ω(√(n/log n)) distinct values for a large order, but global SC local injectivity is open beyond the finite census.

Replay of root census:
```js
for(let n=3;n<=16;n++){
 const N=1<<n,seen=new Uint8Array(N),Hs=new Set(),dp=new Float64Array(N*n);
 const T=w=>(w>>1)|((1-(w&1))<<(n-1));
 function rev(w){let v=0;for(let i=0;i<n;i++)v=(v<<1)|((w>>i)&1);return v}
 let cnt=0;
 for(let w=0;w<N;w++){if(seen[w])continue;
  let v=w,sc=false,r=rev(w);do{seen[v]=1;if(v===r)sc=true;v=T(v)}while(v!==w);
  if(!sc)continue;cnt++;
  let I=new Int32Array(n);
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(((w>>i)^(w>>j))&1)I[i]|=1<<j;else I[j]|=1<<i;
  for(let m=1;m<N;m++)for(let z=m;z;z&=z-1){
   let b=z&-z,i=31-Math.clz32(b),s=m^b,h=s?0:1;
   for(let q=s&I[i];q;q&=q-1){let j=31-Math.clz32(q&-q);h+=dp[s*n+j]}
   dp[m*n+i]=h;
  }
  let h=0;for(let i=0;i<n;i++)h+=dp[(N-1)*n+i];
  if(Hs.has(h))throw Error("collision");Hs.add(h);
 }
 console.log(n,cnt,Hs.size)
}
```
