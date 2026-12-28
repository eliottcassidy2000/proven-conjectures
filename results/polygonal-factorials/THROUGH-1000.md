# Polygonal factorials through 1000 sides: exact extension

This extends the [independently reviewed all-family cutoff and classification through 50](https://github.com/eliottcassidy2000/proven-conjectures/blob/a9a59168ad34ed7dd7c9cffe267317db568353df/results/polygonal-factorials/PROOF.md). That proof gives n<max(300000,3(s−4)) for s≥5, in particular n<300000 over the entire bank here. Triangles and squares were addressed separately in the same proof. No new unproved height hypothesis is added.

For P_s(m)=((s−2)m²−(s−4)m)/2, every integer solution n!=P_s(m) with 3≤s≤1000 and n,m≥1 is (n,m)=(1,1), or one of exactly the following twelve triples:

| s | n | m | factorial |
|---:|---:|---:|---:|
|3|3|3|6|
|6|3|2|6|
|9|4|3|24|
|24|4|2|24|
|3|5|15|120|
|6|5|8|120|
|41|5|3|120|
|120|5|2|120|
|241|6|3|720|
|720|6|2|720|
|148|8|24|40320|
|892|11|300|39916800|

The last five triples are new relative to the 3–50-side bank. The two nonautomatic higher-index cases are especially distinct: 24+146·276=40320 and 300+890·44850=39916800. The linear m=2 and m=3 formulas alone cannot find them.

## Independent complete finite replay

The necessary condition is that `D=(s−4)^2+8(s−2)n!` be square. For each prime p, compute n! modulo p by successive multiplication, precompute the quadratic residue table, and require D to survive at each p. An initial independent research pass used the first 28 primes above 300000 and found 50 survivor pairs, max n=11, then precisely the twelve solutions above. The second replay below deliberately uses a DIFFERENT bank: the first 36 primes above 310000. It begins with 997·299998=299098006 pairs (s=3 through 1000 except square s=4; n=2 through 299999). There are 1,167,572 survivors after 8 primes, 73,233 after 12, 4,680 after 16, 335 after 20, 63 after 24, 51 after 28, and 50 after 32 and 36. Every surviving factorial index is at most 11. Exact BigInt square-root and root divisibility checks give exactly twelve solutions. These two independent finite replays agree with different prime panels. All preliminary products are less than 2^53. Squares are excluded at n≥2 by Bertrand's prime in (n/2,n]. The positive quadratic is strictly increasing for m≥1, so m=1 is the unique solution at n=1 for each s.

```js
function prime(p){if(p%2===0)return false;for(let d=3;d*d<=p;d+=2)if(p%d===0)return false;return true}
const ps=[];for(let p=310001;ps.length<36;p+=2)if(prime(p))ps.push(p);
const N=300000,fac=[],res=[];
for(const p of ps){
 const f=new Uint32Array(N),r=new Uint8Array(p);let v=1;f[0]=1;
 for(let n=1;n<N;n++){v=v*n%p;f[n]=v}
 for(let x=0;x<p;x++)r[x*x%p]=1;
 fac.push(f);res.push(r);
}
let survivors=[];
for(let s=3;s<=1000;s++){
 if(s===4)continue;
 const a=(s-4)**2,b=8*(s-2);
 for(let n=2;n<N;n++){
  let pass=true;
  for(let j=0;j<8;j++)if(!res[j][(a+b*fac[j][n])%ps[j]]){pass=false;break}
  if(pass)survivors.push(s*N+n);
 }
}
const counts=[survivors.length];
for(let j=8;j<ps.length;j++){
 const keep=[];
 for(let x of survivors){
  const s=Math.floor(x/N),n=x%N;
  if(res[j][((s-4)**2+8*(s-2)*fac[j][n])%ps[j]])keep.push(x);
 }
 survivors=keep;
 if((j+1)%4===0)counts.push(survivors.length);
}
const want=[1167572,73233,4680,335,63,51,50,50];
if(counts.some((x,i)=>x!==want[i]))throw Error("residue count");
const maxn=Math.max(...survivors.map(x=>x%N));
if(maxn!==11)throw Error("index");
function sqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const f=[1n];for(let i=1;i<=maxn;i++)f[i]=f[i-1]*BigInt(i);
const sols=[];
for(let x of survivors){
 const s=Math.floor(x/N),n=x%N,D=BigInt(s-4)**2n+8n*BigInt(s-2)*f[n],t=sqrt(D);
 if(t*t!==D)continue;
 const u=t+BigInt(s-4),v=2n*BigInt(s-2);
 if(u%v===0n&&u/v>=1n)sols.push([s,n,Number(u/v)]);
}
const expected=[[3,3,3],[3,5,15],[6,3,2],[6,5,8],[9,4,3],[24,4,2],[41,5,3],[120,5,2],[148,8,24],[241,6,3],[720,6,2],[892,11,300]];
if(JSON.stringify(sols)!==JSON.stringify(expected))throw Error("solution list");
console.log(sols);
```

## Scope
This is a complete classification in the stated side-count range, based on the reviewed height cutoff and independent finite modular screens, not an all-side bound. No assertion of publication priority. See Hotta's [December 15 preprint](https://hexagonmath.org/pdf/2612.02559v1), with the triangular-factorial case, and the earlier pinned polygonal proof for the underlying height input.
