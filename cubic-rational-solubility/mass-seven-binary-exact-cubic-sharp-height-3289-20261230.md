# Exact mass-seven binary cubic height: 3289

**Theorem (binary exact-cubic shell).** Every soluble exact degree-three integer polynomial in two variables of coefficient mass at most seven has a rational affine zero of coordinatewise reduced height at most 3289. This bound is sharp, already at both
`2+(1-x)y²-3x³` and `3+(1-x)y²-2x³`.
Their least heights are 3289, witnessed by (291/316,3289/1580) and (316/291,3289/1455). Here height is max of the individual reduced numerators in absolute value and positive reduced denominators, *not* primitive homogeneous triple height.

This note closes the rational-infinity branch of the mass-seven binary exact-cubic shell. It combines with the separately completed [1256 no-infinity cases](https://github.com/eliottcassidy2000/proven-conjectures/commit/4a4e3a6374ecd7d337189b2e022ae6684fc7e4b4), sharp height 23 within that branch, and [mass <=6](https://github.com/eliottcassidy2000/proven-conjectures/commit/4e8f598eb54b073ba4a33d74e8f4d887eab87f44). The complete binary mass-seven exact-cubic shell is now decided; no claim here about higher arity or the remaining mass-seven quadratic shell.

## Reduction and exact count

Normalize the nonzero constant to positive by multiplying by -1, and identify sign flips and variable exchange. A zero constant gives the origin. A variable absent or occurring only linearly reduces to one lower-dimensional polynomial or the elementary linear-port compiler (a nonzero coefficient polynomial of degree <=2 has a nonzero evaluation on {0,±1}; solve the port, giving height <=7). Univariate cubic rational roots have numerator and denominator dividing the constant and leading coefficient, both <=7. Thus enumerate exact mass seven with each variable occurring quadratically or cubically in some term, and at least one cubic term. There are 7789 canonical classes. The rational infinity criterion is the rational-root theorem on the binary leading cubic, counting [1:0:0] separately.

Of the 6533 rational-infinity classes:
- 2944 have a height-one zero;
- 2131 additional ones have a zero of height <=15;
- 203 more have an explicit tangent exit of height <=88;
- 36 more have a rational-root-theorem search zero within height 88;
- 60 further classes have tangent exits of height <=2133;
- 13 further classes have explicitly verified witnesses of height <=3289;
- remaining 1146 charts are smooth, with a rational infinity point and 516 distinct minimal elliptic models. They have no affine rational point.

Total positive = 5387, negative = 1146. All counts are disjoint.

The tangent exit uses a rational infinity point P and any independent Q in its tangent line. For F(P+tQ), the constant and linear coefficients vanish. The third point is F(Q)P - (F(P+Q)-F(Q))Q. The code evaluates it, checks its affine coordinate, and reduces each affine fraction. For a rational point P at infinity, a smooth plane cubic is an elliptic curve with origin P (the flex property is not required).

## Exact rank-zero and torsion exclusion

For each of the 1146 remaining charts both the Aronhold invariants of the marked ternary cubic and independent binary-quartic invariants of the projection from its rational infinity point are computed. They agree up to the appropriate rational fourth/sixth powers, checking the actual Q-isomorphism rather than merely the j-invariant. The normalized integral model (a1,a2,a3 in {0,1},{-1,0,1},{0,1}) comes from c4,c6. Whenever both invariants can be divided by p^4,p^6 and an integral model still exists, do so; the finite normalization therefore gives minimal discriminant. Tate's algorithm computes the exact conductor, including its 2,3 branches. The code gives the full arithmetic replay.

Every one of the 516 models has positive L(E,1). Modular elliptic curve Fourier coefficients are determined by exact finite-field counts; p|Delta has local recurrence without the p term. Positivity is certified by integer intervals: bound pi by Machin alternating arctangent series, combine integer square-root bounds for sqrt(N), and bracket exp with alternating Taylor series. At q=exp(-2pi/sqrt(N)), the Fricke functional equation compares f(q²) and f(sqrt(q)); rigorous same-sign bounds (both positive or both negative) force root number +1. Then L(E,1)=2 sum a_n q^n/n. The tail uses |a_n|<=d(n)sqrt(n)<=2n and geometric sums, making every reported lower bound rigorous. The integer-interval assertion checks strict positivity, not just printed decimal values. Modularity and the analytic-rank-zero theorem of Gross-Zagier/Kolyvagin imply algebraic rank zero.

For a model of invariants c4,c6, the integral short model X³-27c4 X-54c6 is Q-isomorphic. Nagell-Lutz bounds all torsion candidates: Y=0 or Y² divides |4A³+27B²|, with A=-27c4,B=-54c6. It suffices to enumerate the possible square divisors and all integer roots of X³+AX+B-Y², by exact monotonic interval bisection. The divisors are enumerated from the minimal discriminant and fixed extra powers of 2,3. There are 35256 candidate ordinate values across the 516 models. The resulting upper bound on torsion cardinality is *exactly the number of known rational points at infinity* of every chart. Since rank zero, no affine rational point can remain. No external curve-database rank, BSD assumption or regulator estimate is used.

## Sharp coordinatewise lower bound

Write x=a/b reduced, b>0, in c+(1-x)y²-(5-c)x³=0, c=2,3. x=1 is not a solution. Then y²=((5-c)a³-cb³)/(b²(b-a)). A rational y exists iff D=((5-c)a³-cb³)(b-a) is a nonnegative integer square, and y=±sqrt(D)/(b(b-a)). The sharp.cpp replay exhausts all a,b of height <=3289 and reduces each y. It proves both minima 3289 and is independent of the upper-bound classification; all operations are exact integer comparisons, with floating square root used only as a seed followed by correction. The first explicit point also follows from the [15552r1 data](https://github.com/JohnCremona/ecdata/blob/master/allgens/allgens.10000-19999), but the point is verified directly, without assuming the database generator is primitive.

## Replay

Save each code block as the named file in an empty directory. Run:
```sh
node stage1.cjs
g++ -O3 -fopenmp solve.cpp -o solve
./solve 88 < in.txt > out88.txt
node stage2.cjs
g++ -O3 s7ap.cpp -o s7ap
python s7rank.py > ranklog.txt
g++ -O3 sharp.cpp -o sharp
./sharp
```
Expected stage1: 6533 2944 2131 203 1255.
Expected stage2: 60 13 1146 516 torsion ordinate bank 35256.
Rank script asserts all 516 same-sign Fricke checks and positive L-value. Expected sharp outputs: 3289 291/316 3289/1580 and 3289 316/291 3289/1455.

### stage1.cjs

```js
const fs=require('fs');
const mons=[[1,0],[0,1],[2,0],[1,1],[0,2],[3,0],[2,1],[1,2],[0,3]];
function canon(c,M,sg){let A=[];for(let sw of [0,1])for(let x of [-1,1])for(let y of [-1,1]){let t=M.map(([a,b],i)=>{let aa=sw?b:a,bb=sw?a:b;return [aa,bb,sg[i]*x**aa*y**bb]}).sort((p,q)=>p[0]-q[0]||p[1]-q[1]);A.push(JSON.stringify(t))}return c+":"+A.sort()[0]}
let bank={};function rec(c,left,index,M,sg){if(left===0){if(!M.some(t=>t[0]>=2)||!M.some(t=>t[1]>=2)||!M.some(t=>t[0]+t[1]===3))return;let q=canon(c,M,sg);bank[q]=(bank[q]??0)+1;return}for(let i=index;i<mons.length;i++)for(let a=1;a<=left;a++)for(let s of [-1,1])rec(c,left-a,i+1,M.concat([mons[i]]),sg.concat([s*a]))}
for(let c=1;c<7;c++)rec(c,7-c,0,[],[]);
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function R(H){let z=[];for(let a=-H;a<=H;a++)for(let b=1;b<=H;b++)if(gcd(a,b)===1)z.push([a,b]);return z}
function solve(k,H,rx){let [s,t]=k.split(":"),M=JSON.parse(t);for(let [a,b] of rx){let A=[Number(s)*b**3,0,0,0];for(let [i,j,c]of M)A[j]+=c*a**i*b**(3-i);if(A[0]===0)return [a,b,0,1];let deg=3;while(deg&&!A[deg])deg--;if(!deg)continue;let nums=[],dens=[];for(let c=1;c<=H;c++)if(A[0]%c===0)nums.push(c);for(let d=1;d<=H;d++)if(A[deg]%d===0)dens.push(d);for(let c of nums)for(let d of dens)if(gcd(c,d)===1)for(let e of [-c,c]){let v=0;for(let j=0;j<=deg;j++)v+=A[j]*e**j*d**(deg-j);if(!v)return [a,b,e,d]}}return null}

function hasinf(k){let F=[0,0,0,0];for(let [i,j,c] of JSON.parse(k.split(":")[1]))if(i+j===3)F[i]+=c;if(!F[3])return true;for(let a=-7;a<=7;a++)for(let b=1;b<=7;b++)if(gcd(a,b)===1&&F.reduce((s,c,i)=>s+c*a**i*b**(3-i),0)===0)return true;return false;}
let all=Object.keys(bank).filter(hasinf),h1=[],h15=[],left=[],r1=R(1),r15=R(15);for(let k of all){let p=solve(k,1,r1);if(p){h1.push(k);continue;}p=solve(k,15,r15);if(p)h15.push(k);else left.push(k);}
let tangent=new Function("ks","function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}function inf(terms){let F=[0,0,0,0];for(let [i,j,c] of terms)if(i+j===3)F[i]+=c;let out=[];if(!F[3])out.push([1,0]);for(let a=-7;a<=7;a++)for(let b=1;b<=7;b++)if(gcd(a,b)===1&&F.reduce((s,c,i)=>s+c*a**i*b**(3-i),0)===0)out.push([a,b]);return out}\nfunction polynomial(k){let [C,t]=k.split(\":\"),M=JSON.parse(t);M.push([0,0,Number(C)]);return M}\n\nfunction evalF(M,P){return M.reduce((s,[a,b,c])=>s+c*P[0]**a*P[1]**b*P[2]**(3-a-b),0)}\nfunction grad(M,P){return [0,1,2].map(i=>M.reduce((s,[a,b,c])=>{let e=[a,b,3-a-b],n=e[i]--;if(!n)return s;return s+c*n*e.reduce((v,k,j)=>v*P[j]**k,1)},0))}\nlet out=[];for(let k of ks){let M=polynomial(k),Ps=inf(M);let all=[];for(let [u,v]of Ps){let P=[u,v,0],[A,B,C]=grad(M,P);if(!(A||B)){all.push({P,singular:!C,infinityTangent:!!C});continue}let Q=A?[-C,0,A]:[0,-C,B];const fv=evalF(M,Q),plus=evalF(M,P.map((x,i)=>x+Q[i])),coef=plus-fv;let R=P.map((x,i)=>fv*x-coef*Q[i]);let g=gcd(gcd(R[0],R[1]),R[2]);if(g)R=R.map(x=>x/g);if(R[2]){if(evalF(M,R)!==0)throw Error(k);let h=Math.max(...R.slice(0,2).map(x=>Math.abs(x/gcd(x,R[2]))),...R.slice(0,2).map(x=>Math.abs(R[2]/gcd(x,R[2]))));all.push({P,R,h})}else all.push({P,Q,flex:!coef&&!!fv,line:!coef&&!fv})}out.push({k,all})}return out;")(left);let tpos=tangent.filter(o=>o.all.some(a=>a.h<=88)),ks=tangent.filter(o=>!o.all.some(a=>a.h<=88)).map(o=>o.k);if(Object.keys(bank).length!==7789||all.length!==6533||h1.length!==2944||h15.length!==2131||tpos.length!==203||ks.length!==1255)throw Error("stage1 counts");let txt=ks.map(k=>{let [c,j]=k.split(":"),v=Array(16).fill(0);v[0]=+c;for(let [i,l,b] of JSON.parse(j))v[4*l+i]=b;return v.join(" ")}).join("\n");fs.writeFileSync("in.txt",txt+"\n");fs.writeFileSync("state.json",JSON.stringify({ks,tangent}));console.log("stage1",all.length,h1.length,h15.length,tpos.length,ks.length);
```

### solve.cpp

```cpp
#include <bits/stdc++.h>
using namespace std; using I=long long; struct Rat{I a,b,a3,b3,a2b,ab2;int h;};int main(int argc,char**argv){int H=atoi(argv[1]);vector<Rat>rs;for(int a=-H;a<=H;a++)for(int b=1;b<=H;b++)if(gcd(abs(a),b)==1)rs.push_back({a,b,1LL*a*a*a,1LL*b*b*b,1LL*a*a*b,1LL*a*b*b,max(abs(a),b)});sort(rs.begin(),rs.end(),[](auto a,auto b){return a.h<b.h;});vector<array<I,16>>in;array<I,16> c;while(cin>>c[0]){for(int i=1;i<16;i++)cin>>c[i];in.push_back(c);}vector<array<I,4>>out(in.size()); 
#pragma omp parallel for schedule(dynamic)
for(int k=0;k<in.size();k++){auto C=in[k];auto &res=out[k];res={0,0,0,0};int best=H+1;for(auto [a,b,a3,b3,a2b,ab2,h]:rs){if(h>=best)break;I A=C[0]*b3+C[1]*ab2+C[2]*a2b+C[3]*a3,B=C[4]*b3+C[5]*ab2+C[6]*a2b,D=C[8]*b3+C[9]*ab2,E=C[12]*b3;if(!A){res={a,b,0,1};best=h;break;} I lead=E?E:D?D:B;if(!lead)continue;I g=gcd(gcd(abs(A),abs(B)),gcd(abs(D),abs(E)));A/=g;B/=g;D/=g;E/=g;lead/=g;
int ds[3000],nd=0;for(int v=1;v<best;v++)if(lead%v==0)ds[nd++]=v;for(int u=1;u<best;u++)if(A%u==0)for(int j=0;j<nd;j++){I v=ds[j];if(v>=best||gcd(I(u),v)>1)continue;I ev=A*v*v*v+D*u*u*v,od=B*u*v*v+E*u*u*u;if(ev==od||ev==-od){res={a,b,ev==od?-u:u,v};best=max({h,u,int(v)});}}} }
for(int i=0;i<in.size();i++)cout<<i<<" "<<out[i][0]<<" "<<out[i][1]<<" "<<out[i][2]<<" "<<out[i][3]<<"\n";
}
```

### stage2.cjs

```js
const fs=require("fs");const {ks,tangent}=JSON.parse(fs.readFileSync("state.json"));let rows=fs.readFileSync("out88.txt","utf8").trim().split("\n").map(x=>x.split(" ").map(Number));let left=[];for(let [i,a,b,e,f] of rows)if(!b)left.push(ks[i]);if(rows.length!==1255||left.length!==1219)throw Error("stage2 counts");
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function verify(k,x){let [c,t]=k.split(":"),[a,b,e,f]=x.map(BigInt);if(!b||!f)return false;return BigInt(c)*b**3n*f**3n+JSON.parse(t).reduce((s,[i,j,d])=>s+BigInt(d)*a**BigInt(i)*b**BigInt(3-i)*e**BigInt(j)*f**BigInt(3-j),0n)===0n}
for(let [i,a,b,e,f]of rows)if(b&&!verify(ks[i],[a,b,e,f]))throw Error("bad bounded witness");
let known=new Map([["1:[[0,1,-1],[0,2,-1],[0,3,-1],[2,1,-3]]",[-139,84,3,28]],["1:[[0,1,-1],[0,2,1],[0,3,1],[2,0,3]]",[139,9,-28,3]],["1:[[0,1,-1],[0,3,-2],[2,1,-3]]",[-116,441,27,49]],["2:[[0,2,1],[0,3,-1],[2,0,3]]",[116,243,49,27]],["1:[[0,1,-1],[0,3,-3],[2,1,-2]]",[-201,70,2,35]],["3:[[0,2,1],[0,3,-1],[2,0,2]]",[201,4,35,2]],["1:[[0,2,1],[0,3,-3],[2,0,2]]",[325,4,33,2]],["3:[[0,1,-1],[0,3,-1],[2,1,-2]]",[-325,66,2,33]],["1:[[0,2,3],[1,2,-1],[3,0,-2]]",[316,123,1075,123]],["2:[[0,2,1],[1,2,-3],[3,0,-1]]",[123,316,-1075,316]],["2:[[0,2,1],[1,2,-1],[3,0,-3]]",[291,316,3289,1580]],["3:[[0,2,1],[1,2,-1],[3,0,-2]]",[316,291,-3289,1455]],["3:[[0,3,-2],[3,0,-2]]",[19,78,89,78]]]);for(let [k,w] of known)if(!verify(k,w)||Math.max(...w.map(Math.abs))>3289)throw Error("bad supplied witness");
let tmap=new Map(tangent.map(o=>[o.k,o.all]));let tp=0,bank13=0,remain=[];
for(let k of left){let a=tmap.get(k).find(p=>p.h&&p.h<=3289);if(a){let [x,y,z]=a.R;if(!verify(k,[x,z,y,z]))throw Error("tangent");tp++;}else if(known.has(k))bank13++;else remain.push(k)}
if(tp!==60||bank13!==13||remain.length!==1146)throw Error("positive counts");
function inf(terms){let F=[0,0,0,0];for(let [i,j,c] of terms)if(i+j===3)F[i]+=c;let out=[];if(!F[3])out.push([1,0]);for(let a=-7;a<=7;a++)for(let b=1;b<=7;b++)if(gcd(a,b)===1&&F.reduce((s,c,i)=>s+c*a**i*b**(3-i),0)===0)out.push([a,b]);return out}
function polynomial(k){let [C,t]=k.split(":"),M=JSON.parse(t);M.push([0,0,Number(C)]);return M}
const bin=[[1],[1,1],[1,2,1],[1,3,3,1]];
function substitute(M,u,v){let r,s,found=false;for(let a=-7;a<=7&&!found;a++)for(let b=-6;b<=7;b++)if(u*b-v*a===1){r=a;s=b;found=true;break}if(!found)throw Error([u,v]);let A=Array.from({length:4},()=>Array(4).fill(0));for(let [i,j,c]of M)for(let a=0;a<=i;a++)for(let b=0;b<=j;b++)A[a+b][i+j-a-b]+=c*bin[i][a]*bin[j][b]*u**a*r**(i-a)*v**b*s**(j-b)
 if(A[3][0])throw Error("not infinity");let L=A[2].slice(0,2),Q=A[1].slice(0,3),C=A[0].slice(0,4);
 function mul(a,b){let c=Array(a.length+b.length-1).fill(0);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]+=x*y));return c}
 let LC=mul(L,C),W=mul(Q,Q).map((x,i)=>x-4*LC[i]);let [a,b,c,d,e]=W.map(BigInt);let I=12n*a*e-3n*b*d+c*c,J=72n*a*c*e+9n*b*c*d-27n*a*d*d-27n*b*b*e-2n*c*c*c;if(4n*I**3n===J*J)throw Error("singular");return [1296n*I,23328n*J]}
function inv(E){let [a1,a2,a3,a4,a6]=E.map(BigInt),b2=a1*a1+4n*a2,b4=a1*a3+2n*a4,b6=a3*a3+4n*a6;return [b2*b2-24n*b4,-(b2**3n)+36n*b2*b4-216n*b6]}
function bgcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function root(n,k){if(n<0n)return false;let l=0n,h=1n;while(h**BigInt(k)<n)h*=2n;while(h-l>1n){let m=(h+l)/2n;if(m**BigInt(k)<n)l=m;else h=m}return h**BigInt(k)===n||n===0n}
function ratioPower(num,den,k){if(!den||num*den<0n)return false;let g=bgcd(num,den);num/=g;den/=g;if(num<0n){num=-num;den=-den}return root(num,k)&&root(den,k)}
function iso(a,b,c,d){if(!a&&!c)return ratioPower(b,d,6);if(!b&&!d)return ratioPower(a,c,4);if(!a||!b||!c||!d)return false;if(b*c*a*d<0n)return false;return ratioPower(b*c,a*d,2)&&a**3n*d*d===c**3n*b*b&&a*c>0n}


function ternary(coeff){let [a,b,c,a2,a3,b1,b3,c1,c2,m]=coeff.map((v,i)=>v*(i<3?6:i===9?1:2));const S = (a*b*c*m-(b*c*a2*a3+c*a*b1*b3+a*b*c1*c2)
             - m*(a*b3*c2+b*c1*a3+c*a2*b1)
             + (a*b1*c2**2+a*c1*b3**2+b*a2*c1**2+b*c2*a3**2+c*b3*a2**2+c*a3*b1**2)
             - m**4+2*m**2*(b1*c1+c2*a2+a3*b3)
             - 3*m*(a2*b3*c1+a3*b1*c2)
             - (b1**2*c1**2+c2**2*a2**2+a3**2*b3**2)
             + (c2*a2*a3*b3+a3*b3*b1*c1+b1*c1*c2*a2));const T = (a**2*b**2*c**2-6*a*b*c*(a*b3*c2+b*c1*a3+c*a2*b1)
             - 20*a*b*c*m**3+12*a*b*c*m*(b1*c1+c2*a2+a3*b3)
             + 6*a*b*c*(a2*b3*c1+a3*b1*c2) +
             4*(a**2*b*c2**3+a**2*c*b3**3+b**2*c*a3**3 +
                b**2*a*c1**3+c**2*a*b1**3+c**2*b*a2**3)
             + 36*m**2*(b*c*a2*a3+c*a*b1*b3+a*b*c1*c2)
             - 24*m*(b*c*b1*a3**2+b*c*c1*a2**2+c*a*c2*b1**2+c*a*a2*b3**2+a*b*a3*c2**2 +
                     a*b*b3*c1**2)
             - 3*(a**2*b3**2*c2**2+b**2*c1**2*a3**2+c**2*a2**2*b1**2) +
             18*(b*c*b1*c1*a2*a3+c*a*c2*a2*b3*b1+a*b*a3*b3*c1*c2)
             - 12*(b*c*c2*a3*a2**2+b*c*b3*a2*a3**2+c*a*c1*b3*b1**2 +
                   c*a*a3*b1*b3**2+a*b*a2*c1*c2**2+a*b*b1*c2*c1**2)
             - 12*m**3*(a*b3*c2+b*c1*a3+c*a2*b1)
             + 12*m**2*(a*b1*c2**2+a*c1*b3**2+b*a2*c1**2 +
                        b*c2*a3**2+c*b3*a2**2+c*a3*b1**2)
             - 60*m*(a*b1*b3*c1*c2+b*c1*c2*a2*a3+c*a2*a3*b1*b3)
             + 12*m*(a*a2*b3*c2**2+a*a3*c2*b3**2+b*b3*c1*a3**2 +
                     b*b1*a3*c1**2+c*c1*a2*b1**2+c*c2*b1*a2**2)
             + 6*(a*b3*c2+b*c1*a3+c*a2*b1)*(a2*b3*c1+a3*b1*c2)
             + 24*(a*b1*b3**2*c1**2+a*c1*c2**2*b1**2+b*c2*c1**2*a2**2
                   + b*a2*a3**2*c2**2+c*a3*a2**2*b3**2+c*b3*b1**2*a3**2)
             - 12*(a*a2*b1*c2**3+a*a3*c1*b3**3+b*b3*c2*a3**3+b*b1*a2*c1**3
                   + c*c1*a3*b1**3+c*c2*b3*a2**3)
             - 8*m**6+24*m**4*(b1*c1+c2*a2+a3*b3)-36*m**3*(a2*b3*c1+a3*b1*c2)
             - 12*m**2*(b1*c1*c2*a2+c2*a2*a3*b3+a3*b3*b1*c1)
             - 24*m**2*(b1**2*c1**2+c2**2*a2**2+a3**2*b3**2)
             + 36*m*(a2*b3*c1+a3*b1*c2)*(b1*c1+c2*a2+a3*b3)
             + 8*(b1**3*c1**3+c2**3*a2**3+a3**3*b3**3)
             - 27*(a2**2*b3**2*c1**2+a3**2*b1**2*c2**2)-6*b1*c1*c2*a2*a3*b3
             - 12*(b1**2*c1**2*c2*a2+b1**2*c1**2*a3*b3+c2**2*a2**2*a3*b3 +
                   c2**2*a2**2*b1*c1+a3**2*b3**2*b1*c1+a3**2*b3**2*c2*a2));return [-S,T/8]}
function fact(n){n=n<0n?-n:n;let a=[];for(let p=2n;p*p<=n;p++)if(n%p===0n){a.push(p);while(n%p===0n)n/=p}if(n>1n)a.push(n);return a}
function bInv(E){let [a1,a2,a3,a4,a6]=E,b2=a1*a1+4n*a2,b4=a1*a3+2n*a4,b6=a3*a3+4n*a6,b8=a1*a1*a6+4n*a2*a6-a1*a3*a4+a2*a3*a3-a4*a4,c4=b2*b2-24n*b4,c6=-(b2**3n)+36n*b2*b4-216n*b6,D=(c4**3n-c6*c6)/1728n;return {b2,b4,b6,b8,c4,c6,D}}
function transform(E,r,s,t){let [a1,a2,a3,a4,a6]=E;return [a1+2n*s,a2-s*a1+3n*r-s*s,a3+r*a1+2n*t,a4-s*a3+2n*r*a2-(t+r*s)*a1+3n*r*r-2n*s*t,a6+r*a4+r*r*a2+r**3n-t*a3-r*t*a1-t*t]}
function tate(E,p){E=E.map(BigInt);p=BigInt(p);let {b2,b4,b6,b8,c4,c6,D}=bInv(E),val=x=>{if(!x)return 999;let n=0;while(x%p===0n){n++;x/=p}return n},mod=x=>(x%p+p)%p,H=val(D);if(!H)return [0,"I0"];if(mod(c4))return [1,"I"+H];if(p>=5n)return [2,"add"]; // models minimal
let [a1,a2,a3,a4,a6]=E;
const inv=x=>{for(let i=1n;i<p;i++)if(mod(i*x)===1n)return i;throw Error("inv")};const root=(x,e)=>{for(let i=0n;i<p;i++)if(mod(i**e-x)===0n)return i;throw Error("root")};let r,t,s;
if(p===2n){if(!mod(b2)){r=root(a4,2n);t=root(((r+a2)*r+a4)*r+a6,2n)}else{let z=inv(a1);r=z*a3;t=z*(a4+r*r)}}else{r=!mod(b2)?root(-b6,3n):-inv(b2)*b4;t=a1*r+a3}
E=transform(E,mod(r),0n,mod(t));[a1,a2,a3,a4,a6]=E;({b2,b4,b6,b8,c4,c6,D}=bInv(E));
if(mod(a3)||mod(a4)||mod(a6))throw Error("first");
if(val(a6)<2)return [H,"II"];if(val(b8)<3)return [H-1,"III"];if(val(b6)<3)return[H-2,"IV"];
if(p===2n){s=root(a2,2n);t=p*root(a6/(p*p),2n)}else{s=a1;t=a3}E=transform(E,0n,s,t);[a1,a2,a3,a4,a6]=E;
if(val(a1)<1||val(a2)<1||val(a3)<2||val(a4)<2||val(a6)<3)throw Error("second");
let b=mod(a2/p),c=mod(a4/(p*p)),d=mod(a6/(p**3n)),w=27n*d*d-b*b*c*c+4n*b**3n*d-18n*b*c*d+4n*c**3n,x=3n*c-b*b;
if(mod(w))return [H-4,"I0*"];
if(mod(x)){r=p*mod(p===2n?root(c,2n):c*inv(b));E=transform(E,r,0n,0n);[a1,a2,a3,a4,a6]=E;let ix=3,iy=3,mx=p*p,my=mx;while(true){let a2t=mod(a2/p),a3t=mod(a3/my),a4t=mod(a4/(p*mx)),a6t=mod(a6/(mx*my));if(mod(a3t*a3t+4n*a6t))break;t=my*(p===2n?root(a6t,2n):mod(-a3t*inv(2n)));E=transform(E,0n,0n,t);[a1,a2,a3,a4,a6]=E;my*=p;iy++;a2t=mod(a2/p);a3t=mod(a3/my);a4t=mod(a4/(p*mx));a6t=mod(a6/(mx*my));if(mod(a4t*a4t-4n*a6t*a2t))break;r=mx*(p===2n?root(a6t*inv(a2t),2n):mod(-a4t*inv(2n*a2t)));E=transform(E,r,0n,0n);[a1,a2,a3,a4,a6]=E;mx*=p;ix++;if(ix+iy>30)throw Error("loop")}return [H-ix-iy+1,"I"+(ix+iy-5)+"*"]}
r=p*mod(p===2n?b:root(-d,3n));E=transform(E,r,0n,0n);[a1,a2,a3,a4,a6]=E;if(val(a2)<2||val(a4)<3||val(a6)<4)throw Error("triple");
let a3t=mod(a3/(p*p)),a6t=mod(a6/(p**4n));if(mod(a3t*a3t+4n*a6t))return[H-6,"IV*"];t=p*p*(p===2n?-root(a6t,2n):mod(-a3t*inv(2n)));E=transform(E,0n,0n,t);[a1,a2,a3,a4,a6]=E;if(val(a4)<4)return[H-7,"III*"];if(val(a6)<6)return[H-8,"II*"];throw Error("nonminimal");
}
function conductor(E){let D=bInv(E.map(BigInt)).D,fp=fact(D).map(p=>[Number(p),...tate(E,p)]);return {N:fp.reduce((s,[p,e])=>s*p**e,1),fp}}
function model(a,b){for(let A1 of [0,1])for(let A2 of [-1,0,1])for(let A3 of [0,1]){let b2=A1*A1+4*A2,b4=(b2*b2-a)/24,b6=(-(b2**3)+36*b2*b4-b)/216,a4=(b4-A1*A3)/2,a6=(b6-A3*A3)/4;if([a4,a6].every(Number.isInteger))return [A1,A2,A3,a4,a6]}}
let models={};for(let k of remain){let M=polynomial(k),mp=new Map(M.map(([i,j,b])=>[i+","+j,b]));let co=[[3,0],[0,3],[0,0],[2,1],[2,0],[1,2],[0,2],[1,0],[0,1],[1,1]].map(([i,j])=>mp.get(i+","+j)||0);let [a,b]=ternary(co),delta=(a**3-b*b)/1728;if(!delta)throw Error("singular");for(let p of fact(BigInt(delta)).map(Number))while(a%(p**4)==0&&b%(p**6)==0&&model(a/(p**4),b/(p**6)))a/=p**4,b/=p**6;let E=model(a,b),D=Number(bInv(E.map(BigInt)).D),N=conductor(E).N;let P=inf(M),[c,d]=substitute(M,...P[0]);if(!iso(c,d,BigInt(a),BigInt(b)))throw Error("quartic cross-check");let key=[a,b].join();if(!models[key])models[key]={E,a,b,delta:D,N,inf:P.length,charts:0};if(models[key].inf!==P.length)throw Error("infinity count");models[key].charts++}
let vals=Object.values(models);if(vals.length!==516)throw Error("model count");let torsion=new Function("models","function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}\nfunction abs(x){return x<0n?-x:x}\nfunction isqrt(n){let lo=0n,hi=1n;while(hi*hi<=n)hi*=2n;while(hi-lo>1n){let m=(lo+hi)/2n;if(m*m<=n)lo=m;else hi=m}return lo}\nfunction minDisc(E){let [a1,a2,a3,a4,a6]=E.map(BigInt),b2=a1*a1+4n*a2,b4=a1*a3+2n*a4,b6=a3*a3+4n*a6,b8=a1*a1*a6+4n*a2*a6-a1*a3*a4+a2*a3*a3-a4*a4;return -b2*b2*b8-8n*b4**3n-27n*b6*b6+9n*b2*b4*b6}\nfunction factors(n){n=abs(n);let f={};for(let p=2n;p*p<=n;p++)while(n%p===0n){n/=p;f[p]=(f[p]??0)+1}if(n>1n)f[n]=(f[n]??0)+1;return f}\nfunction squareDivisorRoots(f){let R=[1n];for(let [p,e] of Object.entries(f)){let pp=BigInt(p),a=[];for(let j=0;j<=Math.floor(e/2);j++)for(let r of R)a.push(r*pp**BigInt(j));R=a}return R}\nfunction intRoots(A,C){let f=x=>x*x*x+A*x+C,M=1n+(abs(A)>abs(C)?abs(A):abs(C)),I=[],r=[];\n if(A>=0n)I.push([-M,M,1n]);else {let L=isqrt((-A)/3n);I.push([-M,-L-1n,1n],[-L,L,-1n],[L+1n,M,1n])}\n for(let [l,h,s]of I){if(l>h||s*f(l)>0n||s*f(h)<0n)continue;while(l<h){let m=l+(h-l)/2n;if(s*f(m)<0n)l=m+1n;else h=m}if(f(l)===0n)r.push(l)}\n return r}\nlet n=0;for(let m of models){let c4=BigInt(m.a),c6=BigInt(m.b),A=-27n*c4,B=-54n*c6,D=minDisc(m.E),f=factors(D);f[\"2\"]=(f[\"2\"]??0)+8;f[\"3\"]=(f[\"3\"]??0)+12;let ys=squareDivisorRoots(f);ys.push(0n);let count=1;for(let y of ys)for(let x of intRoots(A,B-y*y))count+=y===0n?1:2;if(count!==m.inf)throw Error(\"torsion\");n+=ys.length}return n;")(vals);fs.writeFileSync("s7models.json",JSON.stringify(vals));console.log("stage2",tp,bank13,remain.length,vals.length,"torsion ordinate bank",torsion);

```

### s7ap.cpp

```cpp
#include <bits/stdc++.h>
using namespace std;
int mod(long long x,int p){int r=x%p;return r<0?r+p:r;}
int ap(int p, vector<long long>&e){
 long long a=e[0],b=e[1],c=e[2],d=e[3],f=e[4];
 if(p==2){int n=1;for(int x=0;x<2;x++)for(int y=0;y<2;y++)if(mod(y*y+a*x*y+c*y-x*x*x-b*x*x-d*x-f,2)==0)n++;return 3-n;}
 vector<signed char>chi(p,-1);chi[0]=0;
 int q=1,dd=3%p;
 for(int x=1;x<=p/2;x++){chi[q]=1;q+=dd;if(q>=p)q-=p;dd+=2;if(dd>=p)dd-=p;}
 long long b2=a*a+4*b,b4=a*c+2*d,b6=c*c+4*f;
 int v=mod(b6,p),d1=mod(4+b2+2*b4,p),d2=mod(24+2*b2,p),d3=24%p,sum=0;
 for(int x=0;x<p;x++){sum+=chi[v];v+=d1;if(v>=p)v-=p;d1+=d2;if(d1>=p)d1-=p;d2+=d3;if(d2>=p)d2-=p;}
 return -sum;
}
int main(){int n,M;long long D;while(cin>>M>>D){vector<long long>E(5);for(auto &a:E)cin>>a;
 vector<int>spf(M+1),a(M+1);a[1]=1;vector<int>pr;
 for(int i=2;i<=M;i++){if(!spf[i]){spf[i]=i;pr.push_back(i);}for(int p:pr){if(p>spf[i]||1LL*p*i>M)break;spf[p*i]=p;}}
 for(int p:pr){int t=ap(p,E);a[p]=t;long long pp=1LL*p*p;int old=1,cur=t;while(pp<=M){int q=t*cur-(D%p?p*old:0);a[pp]=q;old=cur;cur=q;pp*=p;}}
 for(int i=2;i<=M;i++){int p=spf[i],r=i,t=1;while(r%p==0){r/=p;t*=p;}if(r>1)a[i]=a[r]*a[t];}
 for(int i=1;i<=M;i++){if(i>1)cout<<' ';cout<<a[i];}cout<<'\n';
}}

```

### s7rank.py

```python
import json, math, subprocess, fractions, concurrent.futures
from fractions import Fraction as F
models=json.load(open('s7models.json'))
D=10**35
def at(k):
    s=sum((F((-1)**i,(2*i+1)*k**(2*i+1)) for i in range(30)),F(0))
    return s,s+F(1,61*k**61)
a,b=at(5),at(239); pl,pu=16*a[0]-4*b[1],16*a[1]-4*b[0]
def ceil(x): return -((-x.numerator)//x.denominator)
def expbounds(x):
    s=term=F(1)
    for j in range(1,52):
        term*= -x/j
        s+=term
        if j==51:lo=s
    return lo,s+term*(-x/52)
def qb(N):
    t=math.isqrt(N*D*D);u=F(2*ceil(pu*D),t);l=F(2*((pl*D).numerator//(pl*D).denominator),t+1)
    x=expbounds(u)[0]*D;y=expbounds(l)[1]*D
    return x.numerator//x.denominator,ceil(y)
def cd(a,b):return -((-a)//b)
def lower(a,L,U):
    l=u=D;s=t=0
    for n,b in enumerate(a,1):
        l=l*L//D;u=cd(u*U,D)
        x=b*(l if b>=0 else u)
        s+=x;t+=x//n
    M=len(a);next=cd(u*U,D);d=D-U
    return s-cd(2*(M+1)*next*D*D,d*d),t-cd(2*next*D,d)
def upper(a,L,U):
    l=u=D;s=t=0
    for n,b in enumerate(a,1):
        l=l*L//D;u=cd(u*U,D)
        x=b*(u if b>=0 else l)
        s+=x;t+=cd(x,n)
    M=len(a);next=cd(u*U,D);d=D-U
    return s+cd(2*(M+1)*next*D*D,d*d),t+cd(2*next*D,d)
def run(m):
    N=m['N'];M=16*(math.isqrt(N)+1)
    inp=' '.join(map(str,[M,m['delta']]+m['E']))+'\n'
    a=list(map(int,subprocess.check_output(['./s7ap'],input=inp.encode()).split()))
    L,U=qb(N)
    q2=(L*L//D,cd(U*U,D));qh=(math.isqrt(L*D),math.isqrt(U*D)+1)
    f1=lower(a,*q2)[0],upper(a,*q2)[0]
    f2=lower(a,*qh)[0],upper(a,*qh)[0]
    v=lower(a,L,U)[1],upper(a,L,U)[1]
    assert ((f1[0]>0 and f2[0]>0) or (f1[1]<0 and f2[1]<0)) and v[0]>0,(m,f1,f2,v)
    f=(lambda a:[float(F(x,D)) for x in a])
    ans={'N':N,'E':m['E'],'M':M,'f1':f(f1),'f2':f(f2),'L2':f(v),'sign':1 if f1[0]*f2[0]>0 and (f1[0]>0 and f2[0]>0 or f1[1]<0 and f2[1]<0) else -1 if f1[0]>0 and f2[1]<0 or f1[1]<0 and f2[0]>0 else 0}
    print(json.dumps(ans),flush=True)
    return ans
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool: out=list(pool.map(run,models))
json.dump(out,open('s7rank.json','w'))

```

### sharp.cpp

```cpp
#include <bits/stdc++.h>
using namespace std; using I=long long;
int main(){const int H=3289;for(I c:{2,3}){I d=5-c,best=H+1,X=0,Z=0,Y=0,W=0;for(I b=1;b<=H;b++)for(I a=-H;a<=H;a++){if(max(abs(a),b)>=best||gcd(abs(a),b)!=1||a==b)continue;I D=(d*a*a*a-c*b*b*b)*(b-a);if(D<0)continue;I r=sqrtl(D);while(r*r>D)--r;while((r+1)*(r+1)<=D)++r;if(r*r!=D)continue;I v=b*(b-a);if(v<0)v=-v;I g=gcd(r,v);I u=r/g;v/=g;I h=max({abs(a),b,u,v});if(h<best)best=h,X=a,Z=b,Y=u,W=v;}cout<<c<<": "<<best<<" "<<X<<"/"<<Z<<" "<<Y<<"/"<<W<<"\n";assert(best==3289);}}

```
