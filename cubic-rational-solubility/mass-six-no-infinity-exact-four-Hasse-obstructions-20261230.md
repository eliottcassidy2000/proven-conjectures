# Mass-six no-infinity binary cubic shell: exact height one or insoluble

For a two-variable integral cubic of total degree three and coefficient mass exactly six, with nonzero constant and both variables marked (each occurs squared or cubed in some monomial), suppose its degree-three head has no rational projective zero. Then either the affine curve has a point in {-1,0,1}² or it has no rational point at all. Of 2145 signed-swap canonical binary exact cubics, 259 satisfy the no-infinity condition: 237 have a height-one zero; ten are excluded by primitive projective congruences (four mod 4, six mod 9); twelve are everywhere locally soluble Hasse failures. The twelve affine charts comprise only four projective signed-permutation equivalence classes.

## Proof

Enumerate all nonconstant monomials of degree 1..3 with absolute coefficients summing to 6-C, for positive C. Restrict to hard variables and exact degree three; canonicalize by independent signs and coordinate swap. The rational root theorem tests the binary head at every reduced a/b of height <=6 and [1:0], exhaustively. Evaluate the nine integer points for each no-infinity survivor. For the 22 remaining, use the homogeneous equation and exclude primitive zeros mod 4 and mod 9. The remaining 12 are exact signed permutations, up to an overall sign, of the following *published* cubics in Tom Fisher's [Elements of order 3 in Sha](https://github.com/TomAFisher/Tables-of-Sha--Genus-1/blob/main/order3.md), not merely curves with matching discriminant or Jacobian.

Coefficient order: x³,y³,z³,x²y,x²z,xy²,y²z,xz²,yz²,xyz.

| LMFDB label | Cremona label | coefficients | source |
|---|---|---|---|
| 42067.c1 | 42067a1 | 1 1 1 -1 1 0 1 0 0 0 | [000000–099999](https://github.com/TomAFisher/Tables-of-Sha--Genus-1/blob/main/sha3eqns.000000-099999) |
| 209024.h1 | 209024d1 | 1 1 2 -1 0 0 0 -1 0 0 | [200000–299999](https://github.com/TomAFisher/Tables-of-Sha--Genus-1/blob/main/sha3eqns.200000-299999) |
| 270512.w1 | 270512w1 | 1 1 2 -1 0 0 1 0 0 0 | same |
| 402294.e1 | 402294e1 | 1 1 2 1 0 0 0 0 0 -1 | [400000–499999](https://github.com/TomAFisher/Tables-of-Sha--Genus-1/blob/main/sha3eqns.400000-499999) |

Exact source data blob SHAs, in order: 40524f4dd519c7340fc31a52995c130f2e370ccf, a0f47b4e525a7ce1ea7347cdd3d2c100719d81af, f6623b863e02384e7747b6899b355cf3c624601c. Fisher, Stoll, Donnelly et al.'s explicit descent tables certify nonzero Sha classes: the projective cubic classes have trivial intersection with the image of Mordell-Weil, so no rational point. This is reliance on a published computational theorem, not a BSD inference from the analytic order of Sha. All four listed models have analytic Sha order 9 but that field is not the proof used. The exact signed-coordinate equivalences below are exhaustive, and there are three affine chart classes per model.

For an independent local-solubility check, form the degree-four multiplication matrix of the three quadratic partial derivatives times the six degree-two monomials, 15 rows by 18 columns. A common projective zero of the gradient annihilates every maximal minor. The gcd of these minors is nonzero on each of the 12 forms; in four groups it is respectively 1135809, 5643648, 7303824, 10861938 (ordered by the four rows above). Therefore outside primes dividing the gcd the cubic has smooth reduction. A smooth plane cubic over F_p has genus 1, and Hasse's bound gives a point at every prime p. Hensel lifts it. At every exceptional prime the replay supplies a nonsingular primitive projective residue, including p=67049. Over R a nonzero homogeneous odd polynomial has a real projective zero by continuity on a sphere. This proves the precise everywhere-local obstruction independently of the published classification.

## Scope

This closes the no-infinity branch of the exact mass-six binary bank. Combined with the mass-five theorem and the linear-variable reduction, the next unresolved cases have a rational point at infinity (or are lower-degree binary cases, to be treated separately). It establishes the first concrete four-class transition in this bank from rational infinity flex certificates to genuine genus-one torsors. It does not give the full H3(6) or general PR solubility. The peer Ramanujan identified the 22 no-infinity survivors and their local residue split before this closure.

## Exact replay

```js
const mons=[[1,0],[0,1],[2,0],[1,1],[0,2],[3,0],[2,1],[1,2],[0,3]];
function canon(c,M,sg){let A=[];for(let sw of [0,1])for(let x of [-1,1])for(let y of [-1,1]){let t=M.map(([a,b],i)=>{let aa=sw?b:a,bb=sw?a:b;return [aa,bb,sg[i]*x**aa*y**bb]}).sort((p,q)=>p[0]-q[0]||p[1]-q[1]);A.push(JSON.stringify(t))}return c+":"+A.sort()[0]}
let bank={};function rec(c,left,index,M,sg){if(left===0){if(!M.some(t=>t[0]>=2)||!M.some(t=>t[1]>=2)||!M.some(t=>t[0]+t[1]===3))return;let q=canon(c,M,sg);bank[q]=(bank[q]??0)+1;return}for(let i=index;i<mons.length;i++)for(let a=1;a<=left;a++)for(let s of [-1,1])rec(c,left-a,i+1,M.concat([mons[i]]),sg.concat([s*a]))}
for(let c=1;c<6;c++)rec(c,6-c,0,[],[]);
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function R(H){let z=[];for(let a=-H;a<=H;a++)for(let b=1;b<=H;b++)if(gcd(a,b)===1)z.push([a,b]);return z}
function solve(k,H,rx){let [s,t]=k.split(":"),M=JSON.parse(t);for(let [a,b] of rx){let A=[Number(s)*b**3,0,0,0];for(let [i,j,c]of M)A[j]+=c*a**i*b**(3-i);if(A[0]===0)return [a,b,0,1];let deg=3;while(deg&&!A[deg])deg--;if(!deg)continue;let nums=[],dens=[];for(let c=1;c<=H;c++)if(A[0]%c===0)nums.push(c);for(let d=1;d<=H;d++)if(A[deg]%d===0)dens.push(d);for(let c of nums)for(let d of dens)if(gcd(c,d)===1)for(let e of [-c,c]){let v=0;for(let j=0;j<=deg;j++)v+=A[j]*e**j*d**(deg-j);if(!v)return [a,b,e,d]}}return null}

let no=[],yes=[];for(let k of Object.keys(bank)){let terms=JSON.parse(k.split(":")[1]);let F=[0,0,0,0];for(let [i,j,c] of terms)if(i+j===3)F[i]+=c;if(!F[3])continue;let inf=false;for(let a=-6;a<=6;a++)for(let b=1;b<=6;b++)if(gcd(a,b)===1&&F.reduce((s,c,i)=>s+c*a**i*b**(3-i),0)===0)inf=true;if(inf)continue;let r=solve(k,1,R(1));if(r)yes.push([k,r]);else no.push(k)}
function local(k,m,p){let [c,t]=k.split(":");let M=JSON.parse(t).map(([i,j,c])=>[i,j,3-i-j,c]);M.push([0,0,3,+c]);for(let x=0;x<m;x++)for(let y=0;y<m;y++)for(let z=0;z<m;z++){if(x%p===0&&y%p===0&&z%p===0)continue;if(M.reduce((s,[i,j,h,c])=>s+c*x**i*y**j*z**h,0)%m===0)return [x,y,z]}return null}
let survival=[],fail=[];for(let k of no){let m= [[4,2],[9,3]].find(([q,p])=>!local(k,q,p));if(m)fail.push([k,m]);else survival.push(k)}const P=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],order=[[3,0,0],[0,3,0],[0,0,3],[2,1,0],[2,0,1],[1,2,0],[0,2,1],[1,0,2],[0,1,2],[1,1,1]];
function projectiveCanon(M){let out=[];for(let p of P)for(let x of [-1,1])for(let y of [-1,1])for(let z of [-1,1]){let s=[x,y,z];let N=M.map(r=>[...p.map(i=>r[i]),r[3]*p.reduce((a,i,j)=>a*s[j]**r[i],1)]).sort((r,t)=>r[0]-t[0]||r[1]-t[1]);if(N[0][3]<0)N.forEach(r=>r[3]*=-1);out.push(JSON.stringify(N))}return out.sort()[0]}
const sources=[{"label":"42067.c1","coeff":[1,1,1,-1,1,0,1,0,0,0]},{"label":"209024.h1","coeff":[1,1,2,-1,0,0,0,-1,0,0]},{"label":"270512.w1","coeff":[1,1,2,-1,0,0,1,0,0,0]},{"label":"402294.e1","coeff":[1,1,2,1,0,0,0,0,0,-1]}];let lookup={};for(let {label,coeff}of sources)lookup[projectiveCanon(order.map((m,i)=>[...m,coeff[i]]).filter(r=>r[3]))]=label;
let groups={};for(let k of survival){let [C,t]=k.split(":");let M=JSON.parse(t).map(([a,b,c])=>[a,b,3-a-b,c]);M.push([0,0,3,+C]);let l=lookup[projectiveCanon(M)];if(!l)throw Error(k);(groups[l]??=[]).push(k)}
if(Object.keys(bank).length!==2145||yes.length!==237||fail.length!==10||survival.length!==12||Object.values(groups).length!==4||Object.values(groups).some(g=>g.length!==3))throw Error("counts");console.log({allExactCubics:Object.keys(bank).length,noInfinity:yes.length+no.length,heightOne:yes.length,mod4or9:fail.length,groups:Object.fromEntries(Object.entries(groups).map(([k,v])=>[k,v.length]))});

const localCertificates=(function(ks){function gcd(a,b){return b?gcd(b,a%b):(a<0n?-a:a)}
function mons(d){let r=[];for(let a=0;a<=d;a++)for(let b=0;b<=d-a;b++)r.push([a,b,d-a-b]);return r}
function determinant(A){let n=A.length,B=A.map(r=>r.slice()),s=1n,d=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!B[j][i])j++;if(j===n)return 0n;if(j!==i){[B[i],B[j]]=[B[j],B[i]];s=-s}const p=B[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)B[j][k]=(B[j][k]*p-B[j][i]*B[i][k])/d;for(let j=i+1;j<n;j++)B[j][i]=0n;d=p}return s*B[n-1][n-1]}
function minors(k){let [C,t]=k.split(":");let M=JSON.parse(t).map(([i,j,c])=>[i,j,3-i-j,c]);M.push([0,0,3,+C]);let R=mons(4),S=mons(2),A=R.map(()=>[]);for(let i=0;i<3;i++)for(let s of S){let col=R.map(()=>0n);for(let [a,b,c,d] of M){let e=[a,b,c];if(!e[i])continue;let h=e[i]--;let q=e.map((v,i)=>v+s[i]);col[R.findIndex(r=>r.every((v,i)=>v===q[i]))]+=BigInt(d*h)}for(let i=0;i<R.length;i++)A[i].push(col[i])}let g=0n,nd=0;for(let x=0;x<18;x++)for(let y=x+1;y<18;y++)for(let z=y+1;z<18;z++){let d=determinant(A.map(r=>r.filter((v,i)=>i!==x&&i!==y&&i!==z)));if(d){g=gcd(g,d);nd++;if(g===1n)return [g,nd]}}return [g,nd]}
function fac(n){let r=[];for(let d=2n;d*d<=n;d++)if(n%d===0n){r.push(Number(d));while(n%d===0n)n/=d}if(n>1n)r.push(Number(n));return r}
function point(k,p){let [C,t]=k.split(":");let M=JSON.parse(t).map(([i,j,c])=>[i,j,3-i-j,c]);M.push([0,0,3,+C]);const mod=x=>((x%p)+p)%p;
let F=(x,y,z)=>mod(M.reduce((s,[a,b,c,d])=>s+d*x**a*y**b*z**c,0));
let grad=(x,y,z)=>[0,1,2].map(i=>mod(M.reduce((s,[a,b,c,d])=>{let e=[a,b,c];if(!e[i])return s;let h=e[i]--;return s+d*h*x**e[0]*y**e[1]*z**e[2]},0)));
for(let x=0;x<p;x++)for(let y=0;y<p;y++){let v=[x,y,1];if(F(...v)===0&&grad(...v).some(x=>x))return v}
for(let x=0;x<p;x++){let v=[x,1,0];if(F(...v)===0&&grad(...v).some(x=>x))return v}let v=[1,0,0];if(F(...v)===0&&grad(...v).some(x=>x))return v;return null}
return ks.map(k=>{let [g,nd]=minors(k);if(!g)throw Error(k);let p=fac(g);return {k,g:String(g),nd,primes:p.map(q=>[q,point(k,q)])}});})(survival);if(localCertificates.some(r=>r.primes.some(([p,v])=>!v)))throw Error("bad-prime point");console.log(localCertificates);

```
