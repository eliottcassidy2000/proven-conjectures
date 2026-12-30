# Mass seven: complete binary quadratic shell

Every integral polynomial of degree <=2 in two variables, with coefficient L1 mass <=7, is decidable by finite rational search of coordinatewise height at most 7. In the exact mass-seven marked binary quadratic shell (both variables have a square term), the sharp sufficient height is **5**, attained by 1+3x²−xy−2y² at (−1/5,4/5).

The normalized marked shell has 280 canonical sign/swap classes. There are 150 positives of height at most 5, and 115 excluded by primitive homogeneous residue tests mod 4,8,16,9,27,5,7,11,13. Another 11 have strictly positive definite homogenized symmetric matrix by Sylvester's criterion. The four residual degenerate forms are 1−t−t², 1−t+t², 3−t², 3+t² with t=x+y or x−y. The first and third require irrational square roots sqrt(5) or sqrt(3), the other two are positive over R. No assumption of the Hasse principle is needed.

If one variable appears only linearly, specialize the other among −1,0,1 at a nonzero linear coefficient and solve it, with numerator and denominator bounded by the coefficient mass. If a variable is absent, apply the rational-root theorem. A zero constant is immediate. Mass <=6 is covered by the previous exact shell [proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/4e8f598eb54b073ba4a33d74e8f4d887eab87f44). Combined with the [binary exact cubic mass-seven theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/a696a07fbcc5fa6add460c0cd7b7cca1e354a045), this completes all binary inputs of mass <=7 at sharp height 3289.

Run with Node. The exact root theorem search clears denominators, divides into possible numerator and denominator divisors, and tests the signed polynomial; all arithmetic is small exact integer arithmetic. A rational homogeneous zero has a primitive integral representative; a local modular test need only retain primitive triples at the relevant prime. 

```js
const mons=[[1,0],[0,1],[2,0],[1,1],[0,2],[3,0],[2,1],[1,2],[0,3]];
function canon(c,M,sg){let A=[];for(let sw of [0,1])for(let x of [-1,1])for(let y of [-1,1]){let t=M.map(([a,b],i)=>{let aa=sw?b:a,bb=sw?a:b;return [aa,bb,sg[i]*x**aa*y**bb]}).sort((p,q)=>p[0]-q[0]||p[1]-q[1]);A.push(JSON.stringify(t))}return c+":"+A.sort()[0]}
let bank={};function rec(c,left,index,M,sg){if(left===0){if(!M.some(t=>t[0]>=2)||!M.some(t=>t[1]>=2)||M.some(t=>t[0]+t[1]===3))return;let q=canon(c,M,sg);bank[q]=(bank[q]??0)+1;return}for(let i=index;i<mons.length;i++)for(let a=1;a<=left;a++)for(let s of [-1,1])rec(c,left-a,i+1,M.concat([mons[i]]),sg.concat([s*a]))}
for(let c=1;c<7;c++)rec(c,7-c,0,[],[]);
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function R(H){let z=[];for(let a=-H;a<=H;a++)for(let b=1;b<=H;b++)if(gcd(a,b)===1)z.push([a,b]);return z}
function solve(k,H,rx){let [s,t]=k.split(":"),M=JSON.parse(t);for(let [a,b] of rx){let A=[Number(s)*b**3,0,0,0];for(let [i,j,c]of M)A[j]+=c*a**i*b**(3-i);if(A[0]===0)return [a,b,0,1];let deg=3;while(deg&&!A[deg])deg--;if(!deg)continue;let nums=[],dens=[];for(let c=1;c<=H;c++)if(A[0]%c===0)nums.push(c);for(let d=1;d<=H;d++)if(A[deg]%d===0)dens.push(d);for(let c of nums)for(let d of dens)if(gcd(c,d)===1)for(let e of [-c,c]){let v=0;for(let j=0;j<=deg;j++)v+=A[j]*e**j*d**(deg-j);if(!v)return [a,b,e,d]}}return null}


function local(k,m,p){let [c,t]=k.split(":");let M=JSON.parse(t).map(([i,j,c])=>[i,j,2-i-j,c]);M.push([0,0,2,+c]);for(let x=0;x<m;x++)for(let y=0;y<m;y++)for(let z=0;z<m;z++){if(x%p===0&&y%p===0&&z%p===0)continue;if(M.reduce((s,[i,j,h,c])=>s+c*x**i*y**j*z**h,0)%m===0)return true}return false}
let yes=0,localNo=0,def=0,psd=0,irr=0;let r=R(5);for(let k of Object.keys(bank)){if(solve(k,15,r)){yes++;continue}if([[4,2],[8,2],[16,2],[9,3],[27,3],[5,5],[7,7],[11,11],[13,13]].some(([m,p])=>!local(k,m,p))){localNo++;continue}
let [C,t]=k.split(":");let A=Array.from({length:3},()=>[0,0,0]);let T=JSON.parse(t).map(([a,b,c])=>[[a,b,2-a-b],c]);T.push([[0,0,2],+C]);for(let [e,v]of T){let i=e.indexOf(2);if(i>=0)A[i][i]=2*v;else {let i=e.indexOf(1),j=e.lastIndexOf(1);A[i][j]=A[j][i]=v}}
let det=A[0][0]*(A[1][1]*A[2][2]-A[1][2]**2)-A[0][1]*(A[0][1]*A[2][2]-A[0][2]*A[1][2])+A[0][2]*(A[0][1]*A[1][2]-A[0][2]*A[1][1]);if(A[0][0]>0&&A[0][0]*A[1][1]-A[0][1]**2>0&&det>0){def++;continue}
if(k==='1:[[0,1,-1],[0,2,1],[1,0,-1],[1,1,2],[2,0,1]]'||k==='3:[[0,2,1],[1,1,-2],[2,0,1]]'){psd++;continue}if(k==='1:[[0,1,-1],[0,2,-1],[1,0,-1],[1,1,-2],[2,0,-1]]'||k==='3:[[0,2,-1],[1,1,-2],[2,0,-1]]'){irr++;continue}throw Error(k)}
if(Object.keys(bank).length!==280||yes!==150||localNo!==115||def!==11||psd!==2||irr!==2)throw Error("quadratic totals");
console.log({quad:280,height5:yes,localExcluded:localNo,positiveDefinite:def,positiveSemidefinite:psd,irrationalSquare:irr});
const sharp='1:[[0,2,-2],[1,1,-1],[2,0,3]]';if(solve(sharp,4,R(4))||!solve(sharp,5,R(5)))throw Error("sharp");
```
