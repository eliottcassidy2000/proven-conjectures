# Exact mass-seven binary no-infinity shell: sharp height 23 and forty Hasse torsors

**Theorem.** For integral two-variable polynomials of exact total degree three and coefficient L1 mass seven, with nonzero constant and both variables marked by a square/cube monomial, restrict to those whose leading cubic has no rational projective zero. Every soluble form has an affine rational witness of height at most 23, and this is sharp. All the remaining forms have been decided, including 40 projectively distinct everywhere-local insoluble forms.

## 1. Complete finite support bank

Normalize the constant to positive, enumerate the nine nonconstant monomials of degrees one through three with integral coefficients and prescribed mass, require both variables marked and exact degree three, and quotient by independent sign changes and swap. There are 7789 canonical forms overall. The rational-root theorem for the binary head (including [1:0]) identifies exactly 1256 without rational infinity. The exact bounded root search in the replay below finds:

- 716 witnesses of height 1;
- 211 forms with no primitive projective zero mod 4 or 9;
- 194 further witnesses at height ≤15;
- 3 further witnesses at exact least height 23;
- 132 remaining affine charts, which are 44 projective signed-coordinate-permutation classes, exactly three charts per class.

Three projective classes fail mod 8 (two) or mod 7 (one); the fourth is the [Hesse norm obstruction at 163](https://github.com/eliottcassidy2000/each-problem/commit/c802f99472b2d5eb49847e9261aa63cfdd2e0386), also replayed by exact projective enumeration. This leaves 40 smooth projective classes, 120 affine charts. All forty are everywhere locally soluble: at each prime dividing the ternary cubic discriminant the code finds a nonsingular point, using a fixed-coordinate test and gcd with y^p−y to detect a simple rational root. For the other primes Hasse's genus-one bound and Hensel give a local point. Over R an odd homogeneous cubic has a nonzero real zero. Smoothness and discriminants are certified by the actual Aronhold invariants (classical formulas as implemented in [Sage's ternary cubic invariants](https://github.com/sagemath/sage/blob/develop/src/sage/rings/invariants/invariant_theory.py)).

The sharp examples are three charts of one projective curve; e.g. 1−y−3y³+x²−x³ has (23/8,−13/8), and the replay excludes height ≤22. The 913 positive forms therefore all have height ≤23; the 343 others are accounted for below.

## 2. Twenty-one projective classes are explicit published Sha classes

Fifteen classes match literal signed-permutation forms from [Tom Fisher's explicit 3-Sha data](https://github.com/TomAFisher/Tables-of-Sha--Genus-1/blob/main/order3.md), and six more match by an explicit determinant-±1 integral coordinate substitution followed by a signed permutation. Every substitution and coefficient expansion is checked in the first replay. The data records include source table range, curve label and literal coefficient array. Fisher's source asserts explicit descent certificates for these cubics, not an inference from the analytic Sha order; its Selmer subgroup meets the rational Mordell-Weil image trivially. One directly matched model (322249.a1) has rank one, so an assumption that all residual torsor Jacobians have rank zero would be false.

The 19 remaining classes have distinct minimal Jacobian models with exact invariants matched by both c4,c6. Tate's algorithm at 2 and 3 and the usual p≥5 reduction types are replayed for their conductors (all corresponding minimal discriminants equal negative conductor in this particular bank). The earlier 128-model mass-six data were used to cross-check the conductor implementation. The 19 models are explicitly listed in the accompanying JSON block.

## 3. Seventeen rank-zero Jacobians: independent q-series and geometric clock

For each model compute Fourier coefficients by exact generalized point counts and multiplicativity to n=16 ceil(sqrt(N)), at most 80160. The C++ point counter uses the cubic's finite-difference recurrence and exact quadratic-character table. The Python verifier uses directed integer intervals of scale 10^35: Machin bounds on pi, integer sqrt, and alternating exponential expansions. For |a_n|≤2n, the tails of f and the central L(1)/2 series are at most 2(M+1)q^(M+1)/(1-q)^2 and 2q^(M+1)/(1-q). The paired Fricke heights 2/sqrt(N),1/(2sqrt(N) certify sign plus in 17 cases (the values may both be negative, which also proves plus). Every plus model has central L(1)/2>4.380 exactly. Modularity and Kolyvagin give rank zero; no assumed rank or conductor lookup is used.

In every one of these 17 classes the literal nine-tick third-tangent clock has no solution at a good prime. Indeed the first replay checks all 40 local classes have a common obstruction prime ≤601. Let T be third tangent intersection. With a geometric flex as origin it is [-2], so T³=T⁹, id=T⁹, T=T⁵ annihilate the rational class [3P-H] by 168,171,10 respectively (H is the degree-three hyperplane class). Mazur's possible rational torsion orders are covered by these three annihilators. Every rational point on a rank-zero torsor must obey at least one comparison. The finite-field replay computes T by exact homogeneous tangent residual, including flexes, and exhaustively checks all projective points at the selected good prime. Reduction commutes with the tangent map. Hence no rational point can exist in any of these 17 cases. This uses the [Hardy nine-clock compiler](https://github.com/eliottcassidy2000/each-problem/commit/5f237824235130b76054f628ccb31ceb0caf282a), previously tested on the mass-six four torsors, not a mere lack of small points.

## 4. Final two rank-one torsors: physical three-cover fibers

The last two models have negative root number by the same rigorous Fricke comparison, and conductors 789184, 5606976. To certify analytic rank one, let c=2pi/sqrt(N). Mellin splitting and integration by parts give
```
L'(1)=2 sum_{n≥1} (a_n/n) E_1(c n),
E_1(x)=∫_x^∞ exp(-t)/t dt.
```
For cn≤40, E_1(x)=-gamma-log x-sum_{j≥1}(-x)^j/(j j!). Directed 10^50 fixed-point arithmetic uses an alternating truncation through 180 terms, log via the rescaled atanh series (arguments between 1 and 2), and Euler's gamma from H_1000 and the alternating Euler-Maclaurin remainder through 1000^(-10). For the omitted n, E_1(cn)≤e^(-cn)/(cn) bounds the tail by a geometric progression. The exact intervals are L'(1)∈(21.483,21.484) and (21.614,21.615), respectively. Gross–Zagier–Kolyvagin gives rank one.

The E models y²=x³−x²+x−43 and y²=x³+x²−114 have points (4,3),(5,6), respectively; good-prime orders (2,3) and (5,6) give trivial rational torsion. Hence the points are non-torsion. The two monic degree-nine x-division polynomials for a putative [3]Q=P have no root mod 5 and 7 respectively (leading coefficients are units); this proves P not divisible by three. Thus the three rational cosets modulo 3 are represented by O, P and −P. This illustrates the degree-nine covering technique independently of the team's general bounded coset bank.

For each physical plane cubic F, use H=det Hess(F)/216 and the degree-six covariant Theta. If A=Hess(F)/2, B=Hess(H)/2, and U=adj(A),V=adj(B), then
```
Theta=(x,y,z) [adj(U+V)-adj(U)-adj(V)] (x,y,z)^t /9.
J=det(grad F,grad H,grad Theta)/9.
```
The exact syzygy modulo F gives J²=4Theta³+108 I Theta H⁴−27 T H⁶, where I=−c4/1296 and T=c6/5832. The rational map X=Theta/H², Y=J/(2H³) is to the short Jacobian Y²=X³+27 I X−27 T/4. The replay verifies the syzygy and verifies that F,H,Theta have no common projective zero (three exact Groebner charts). The nine distinct flexes H=0 map to the identity, and X has a pole of order two at each. Thus the map has degree nine and, after choosing a geometric flex origin, annihilates all 3-torsion; it is multiplication by three followed by an isomorphism of the Jacobians. This is the canonical 3-cover up to the choice of Jacobian isomorphism. It is defined over Q, and its rational image classes can be shifted by 3E(Q) by translating on the torsor.

If a rational point existed, translation could move its image into O or ±P. The O fiber is rational flexes, absent by the finite clock checks. The two nonzero fibers have the same X, namely 4−1/3 or 5+1/3 on the short model. Since the physical cubics have no rational infinity, substitute z=1 and eliminate y from F and Theta−XH². The two degree-18 resultants each split into two degree-nine factors; the four factors have no rational roots, because respectively mod 5,13,37,23 their leading coefficients are units and they have no root. The third replay re-expands all these identities exactly and checks these modular obstructions without relying on a symbolic factorization as a black box. Thus neither rank-one torsor has a rational point.

This closes the forty everywhere local projective curves, and proves the exact no-infinity height theorem. It is a finite-mass result, not a claim H3(7)=23: the separate rational-infinity and multivariate branches include larger witnesses (already ≥88).

## Replays

Save the following five code/data blocks as the indicated filenames. Run the JS census with Node; the C++/Python blocks are exact rank certificates and Sympy fiber replay. Run `g++ -O3 -std=c++17 s7ap.cpp -o s7ap`, then `python s7rank.py`, `python s7derivative.py`, `python s7fibers.py`. The first JS block verifies the support counts, local constraints, source-coordinate transformations, actual invariant/conductor matches, and all forty geometric-clock obstructions.

### s7finite.js
```js
const mons=[[1,0],[0,1],[2,0],[1,1],[0,2],[3,0],[2,1],[1,2],[0,3]];
function canon(c,M,sg){let A=[];for(let sw of [0,1])for(let x of [-1,1])for(let y of [-1,1]){let t=M.map(([a,b],i)=>{let aa=sw?b:a,bb=sw?a:b;return [aa,bb,sg[i]*x**aa*y**bb]}).sort((p,q)=>p[0]-q[0]||p[1]-q[1]);A.push(JSON.stringify(t))}return c+":"+A.sort()[0]}
let bank={};function rec(c,left,index,M,sg){if(left===0){if(!M.some(t=>t[0]>=2)||!M.some(t=>t[1]>=2)||!M.some(t=>t[0]+t[1]===3))return;let q=canon(c,M,sg);bank[q]=(bank[q]??0)+1;return}for(let i=index;i<mons.length;i++)for(let a=1;a<=left;a++)for(let s of [-1,1])rec(c,left-a,i+1,M.concat([mons[i]]),sg.concat([s*a]))}
for(let c=1;c<7;c++)rec(c,7-c,0,[],[]);
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function R(H){let z=[];for(let a=-H;a<=H;a++)for(let b=1;b<=H;b++)if(gcd(a,b)===1)z.push([a,b]);return z}
function solve(k,H,rx){let [s,t]=k.split(":"),M=JSON.parse(t);for(let [a,b] of rx){let A=[Number(s)*b**3,0,0,0];for(let [i,j,c]of M)A[j]+=c*a**i*b**(3-i);if(A[0]===0)return [a,b,0,1];let deg=3;while(deg&&!A[deg])deg--;if(!deg)continue;let nums=[],dens=[];for(let c=1;c<=H;c++)if(A[0]%c===0)nums.push(c);for(let d=1;d<=H;d++)if(A[deg]%d===0)dens.push(d);for(let c of nums)for(let d of dens)if(gcd(c,d)===1)for(let e of [-c,c]){let v=0;for(let j=0;j<=deg;j++)v+=A[j]*e**j*d**(deg-j);if(!v)return [a,b,e,d]}}return null}

let no=[],yes=[];for(let k of Object.keys(bank)){let terms=JSON.parse(k.split(":")[1]);let F=[0,0,0,0];for(let [i,j,c] of terms)if(i+j===3)F[i]+=c;if(!F[3])continue;let inf=false;for(let a=-7;a<=7;a++)for(let b=1;b<=7;b++)if(gcd(a,b)===1&&F.reduce((s,c,i)=>s+c*a**i*b**(3-i),0)===0)inf=true;if(inf)continue;let r=solve(k,1,R(1));if(r)yes.push([k,r]);else no.push(k)}
function local(k,m,p){let [c,t]=k.split(":");let M=JSON.parse(t).map(([i,j,c])=>[i,j,3-i-j,c]);M.push([0,0,3,+c]);for(let x=0;x<m;x++)for(let y=0;y<m;y++)for(let z=0;z<m;z++){if(x%p===0&&y%p===0&&z%p===0)continue;if(M.reduce((s,[i,j,h,c])=>s+c*x**i*y**j*z**h,0)%m===0)return [x,y,z]}return null}
let survival=[],fail=[];for(let k of no){let m= [[4,2],[9,3]].find(([q,p])=>!local(k,q,p));if(m)fail.push([k,m]);else survival.push(k)}
const R15=R(15),R23=R(23);let high=[],remain=[],found15=0,found23=0;for(let k of survival){let r=solve(k,15,R15);if(r){found15++;continue}r=solve(k,23,R23);if(r){if(solve(k,22,R(22)))throw Error("height23");found23++;high.push([k,r]);continue}remain.push(k)}
if(Object.keys(bank).length!==7789||yes.length!==716||fail.length!==211||found15!==194||found23!==3||remain.length!==132)throw Error("bank");
const P=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],order=[[3,0,0],[0,3,0],[0,0,3],[2,1,0],[2,0,1],[1,2,0],[0,2,1],[1,0,2],[0,1,2],[1,1,1]];
function pc(M){let out=[];for(let p of P)for(let x of [-1,1])for(let y of [-1,1])for(let z of [-1,1]){let s=[x,y,z];let N=M.map(r=>[...p.map(i=>r[i]),r[3]*p.reduce((a,i,j)=>a*s[j]**r[i],1)]).sort((r,t)=>r[0]-t[0]||r[1]-t[1]);if(N[0][3]<0)N.forEach(r=>r[3]*=-1);out.push(JSON.stringify(N))}return out.sort()[0]}
let groups={};for(let k of remain){let [C,t]=k.split(":");let M=JSON.parse(t).map(([a,b,c])=>[a,b,3-a-b,c]);M.push([0,0,3,+C]);(groups[pc(M)]??=[]).push(k)}
if(Object.keys(groups).length!==44||Object.values(groups).some(v=>v.length!==3))throw Error("groups");
const excluded=[];
for(let [g,a] of Object.entries(groups)){let k=a[0];let hit=[[8,2],[7,7]].find(([m,p])=>!local(k,m,p));if(hit)excluded.push([g,hit[0]])}
let hesse='[[0,0,3,1],[0,3,0,-2],[1,1,1,-1],[3,0,0,3]]';if(!groups[hesse])throw Error("Hesse");excluded.push([hesse,163]);if(excluded.length!==4)throw Error("local classes");
let M=JSON.parse(hesse),p=163;
for(let i=0;i<p;i++)for(let j=0;j<p;j++)if(M.reduce((s,[a,b,c,e])=>s+e*i**a*j**b,0)%p===0)throw Error("mod163 affine");for(let i=0;i<p;i++)if(M.filter(r=>!r[2]).reduce((s,[a,b,c,e])=>s+e*i**a,0)%p===0)throw Error("mod163 infinity");if(M.find(r=>r[0]===3)[3]%p===0)throw Error("mod163");
const direct=[{"label":"56227.a1 56227a1 [0,-1,1,-2,-11] 0 [] 9","coeff":[1,1,1,-1,-1,0,2,0,0,0],"range":"000000-099999","key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,1],[1,0,2,-1],[1,2,0,2],[3,0,0,1]]"},{"label":"56227.a1 56227a1 [0,-1,1,-2,-11] 0 [] 9","coeff":[1,1,1,1,0,0,-1,1,1,0],"range":"000000-099999","key":"[[0,0,3,1],[0,1,2,-1],[0,2,1,-1],[0,3,0,-1],[1,0,2,-1],[2,1,0,-1],[3,0,0,-1]]"},{"label":"57923.b1 57923b1 [0,0,1,5,-11] 0 [] 9","coeff":[1,1,1,-1,0,0,2,1,0,0],"range":"000000-099999","key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[1,2,0,-1],[2,0,1,2],[3,0,0,1]]"},{"label":"76787.a1 76787a1 [0,1,1,-6,-17] 0 [] 9","coeff":[1,1,1,0,1,1,2,0,0,0],"range":"000000-099999","key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[1,0,2,-2],[1,2,0,-1],[3,0,0,-1]]"},{"label":"131347.b1 131347b1 [0,-1,1,-2,-17] 0 [] 9","coeff":[1,1,1,1,2,0,0,0,1,0],"range":"100000-199999","key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[1,0,2,-2],[2,1,0,-1],[3,0,0,-1]]"},{"label":"173827.a1 173827a1 [0,0,1,7,-19] 0 [] 9","coeff":[1,1,1,0,1,1,0,0,2,0],"range":"100000-199999","key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[1,2,0,-1],[2,0,1,2],[3,0,0,-1]]"},{"label":"235374.g1 235374g1 [1,0,0,-7,-25] 0 [] 9","coeff":[1,1,2,-1,0,0,1,0,0,-1],"range":"200000-299999","key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-2],[1,1,1,-1],[2,0,1,-1],[3,0,0,-1]]"},{"label":"252403.a1 252403a1 [0,-1,1,2,-25] 0 [] 9","coeff":[1,1,2,1,0,0,1,0,1,0],"range":"200000-299999","key":"[[0,0,3,1],[0,1,2,-1],[0,2,1,1],[0,3,0,-2],[2,0,1,1],[3,0,0,-1]]"},{"label":"322249.a1 322249a1 [1,1,0,9,-22] 1 [] 9","coeff":[1,1,2,1,0,0,0,0,-1,1],"range":"300000-399999","key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[1,1,1,-1],[2,1,0,1],[3,0,0,2]]"},{"label":"335186.b1 335186b1 [1,0,0,-15,-37] 0 [] 9","coeff":[1,1,2,1,1,0,0,0,0,-1],"range":"300000-399999","key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[1,0,2,-1],[1,1,1,-1],[3,0,0,-2]]"},{"label":"338658.g1 338658g1 [1,0,0,-8,-30] 0 [] 9","coeff":[1,1,2,0,0,1,0,0,-1,-1],"range":"300000-399999","key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[1,1,1,-1],[2,0,1,-1],[3,0,0,-2]]"},{"label":"357587.c1 357587c1 [0,0,1,2,-29] 0 [] 9","coeff":[1,1,2,1,0,0,1,-1,0,0],"range":"300000-399999","key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[1,2,0,-1],[2,0,1,-1],[3,0,0,-2]]"},{"label":"386531.d1 386531d1 [0,0,1,-7,-31] 0 [] 9","coeff":[1,1,2,-1,-1,0,0,1,0,0],"range":"300000-399999","key":"[[0,0,3,1],[0,1,2,-1],[0,2,1,1],[0,3,0,2],[1,0,2,-1],[3,0,0,1]]"},{"label":"471314.d1 471314d1 [1,0,0,11,-29] 0 [] 9","coeff":[1,1,2,1,0,0,1,0,0,1],"range":"400000-499999","key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[1,1,1,-1],[1,2,0,1],[3,0,0,2]]"},{"label":"474270.g1 474270g1 [1,0,0,10,-30] 0 [] 9","coeff":[1,1,2,1,0,0,0,-1,0,1],"range":"400000-499999","key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[1,1,1,-1],[2,0,1,-1],[3,0,0,2]]"}],shears=[{"label":"27971.b1 27971b1 [0,0,1,-7,-11] 0 [] 9","coeff":[1,1,1,2,-1,1,0,0,2,-4],"A":[1,0,-1,-1,1,1,0,-1,-1],"range":"000000-099999","key":"[[0,0,3,1],[0,1,2,-1],[0,2,1,-1],[0,3,0,2],[1,0,2,-1],[3,0,0,1]]"},{"label":"42067.c1 42067a1 [0,-1,1,4,-11] 0 [] 9","coeff":[1,1,1,1,0,0,2,1,1,0],"A":[-1,0,0,0,-1,1,0,0,-1],"range":"000000-099999","key":"[[0,0,3,1],[0,1,2,-1],[0,2,1,-1],[0,3,0,-1],[1,2,0,-1],[2,0,1,-1],[3,0,0,-1]]"},{"label":"42067.c1 42067a1 [0,-1,1,4,-11] 0 [] 9","coeff":[1,1,1,-1,1,0,2,0,1,0],"A":[-1,0,0,0,-1,1,0,0,-1],"range":"000000-099999","key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,1],[1,0,2,-2],[1,2,0,1],[3,0,0,-1]]"},{"label":"42067.c1 42067a1 [0,-1,1,4,-11] 0 [] 9","coeff":[1,1,1,2,1,1,1,0,2,2],"A":[-1,1,0,0,-1,0,0,0,-1],"range":"000000-099999","key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[1,0,2,-1],[1,2,0,2],[3,0,0,1]]"},{"label":"56227.a1 56227a1 [0,-1,1,-2,-11] 0 [] 9","coeff":[1,1,1,-1,-1,0,2,0,0,0],"A":[-1,0,0,0,-1,1,0,0,-1],"range":"000000-099999","key":"[[0,0,3,1],[0,1,2,-1],[0,2,1,-1],[0,3,0,2],[2,0,1,-1],[3,0,0,-1]]"},{"label":"173827.a1 173827a1 [0,0,1,7,-19] 0 [] 9","coeff":[1,1,1,0,0,1,2,1,0,2],"A":[-1,0,0,0,-1,1,0,0,-1],"range":"100000-199999","key":"[[0,0,3,1],[0,1,2,-1],[0,2,1,-1],[0,3,0,2],[1,0,2,-1],[3,0,0,-1]]"}],models=[{"key":"[[0,0,3,1],[0,1,2,-1],[0,2,1,-1],[0,3,0,-1],[1,2,0,-1],[3,0,0,-2]]","N":946880,"E":[0,0,0,8,-46],"a":-384,"b":39744,"delta":-946880,"fp":[[2,6,"II"],[5,1,"I1"],[11,1,"I1"],[269,1,"I1"]]},{"key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[1,0,2,-1],[1,2,0,-1],[3,0,0,-2]]","N":506224,"E":[0,-1,0,-4,-33],"a":208,"b":29728,"delta":-506224,"fp":[[2,4,"II"],[29,1,"I1"],[1091,1,"I1"]]},{"key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[1,0,2,-1],[3,0,0,3]]","N":1971459,"E":[0,0,1,9,-67],"a":-432,"b":57672,"delta":-1971459,"fp":[[3,5,"II"],[7,1,"I1"],[19,1,"I1"],[61,1,"I1"]]},{"key":"[[0,0,3,1],[0,1,2,-1],[0,2,1,-1],[0,3,0,-1],[1,1,1,-1],[3,0,0,-2]]","N":816846,"E":[1,0,0,-10,-46],"a":481,"b":39023,"delta":-816846,"fp":[[2,1,"I1"],[3,1,"I1"],[109,1,"I1"],[1249,1,"I1"]]},{"key":"[[0,0,3,1],[0,1,2,-1],[0,2,1,-1],[0,3,0,-1],[2,0,1,-1],[3,0,0,-2]]","N":789184,"E":[0,-1,0,1,-43],"a":-32,"b":36928,"delta":-789184,"fp":[[2,6,"II"],[11,1,"I1"],[19,1,"I1"],[59,1,"I1"]]},{"key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[1,1,1,-1],[3,0,0,3]]","N":2146899,"E":[1,0,1,13,-67],"a":-647,"b":58643,"delta":-2146899,"fp":[[3,1,"I1"],[29,1,"I1"],[24677,1,"I1"]]},{"key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[2,0,1,-1],[3,0,0,-3]]","N":2041939,"E":[0,0,1,1,-69],"a":-48,"b":59400,"delta":-2041939,"fp":[[31,1,"I1"],[199,1,"I1"],[331,1,"I1"]]},{"key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,1],[1,2,0,-1],[3,0,0,3]]","N":1024947,"E":[0,0,1,-3,-49],"a":144,"b":42120,"delta":-1024947,"fp":[[3,3,"II"],[7,1,"I1"],[11,1,"I1"],[17,1,"I1"],[29,1,"I1"]]},{"key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[2,0,1,1],[3,0,0,-3]]","N":2162467,"E":[0,0,1,1,-71],"a":-48,"b":61128,"delta":-2162467,"fp":[[31,1,"I1"],[79,1,"I1"],[883,1,"I1"]]},{"key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,1],[2,0,1,1],[3,0,0,-3]]","N":1202003,"E":[0,0,1,-1,-53],"a":48,"b":45576,"delta":-1202003,"fp":[[11,1,"I1"],[23,1,"I1"],[4751,1,"I1"]]},{"key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[2,1,0,-1],[3,0,0,-3]]","N":2166931,"E":[0,-1,1,0,-71],"a":16,"b":61192,"delta":-2166931,"fp":[[13,1,"I1"],[19,1,"I1"],[31,1,"I1"],[283,1,"I1"]]},{"key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-2],[1,2,0,-1],[3,0,0,-2]]","N":6015680,"E":[0,0,0,2,-118],"a":-96,"b":101952,"delta":-6015680,"fp":[[2,6,"II"],[5,1,"I1"],[11,1,"I1"],[1709,1,"I1"]]},{"key":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-2],[2,1,0,1],[3,0,0,-2]]","N":5606976,"E":[0,1,0,0,-114],"a":16,"b":98432,"delta":-5606976,"fp":[[2,6,"II"],[3,1,"I1"],[19,1,"I1"],[29,1,"I1"],[53,1,"I1"]]},{"key":"[[0,0,3,1],[0,1,2,-2],[0,3,0,-1],[1,1,1,-1],[3,0,0,2]]","N":1487022,"E":[1,0,0,9,-57],"a":-431,"b":49895,"delta":-1487022,"fp":[[2,1,"I1"],[3,1,"I1"],[139,1,"I1"],[1783,1,"I1"]]},{"key":"[[0,0,3,1],[0,1,2,-2],[0,3,0,-1],[2,0,1,-1],[3,0,0,-2]]","N":1453760,"E":[0,0,0,2,-58],"a":-96,"b":50112,"delta":-1453760,"fp":[[2,6,"II"],[5,1,"I1"],[7,1,"I1"],[11,1,"I1"],[59,1,"I1"]]},{"key":"[[0,0,3,1],[0,2,1,-1],[0,3,0,-2],[1,2,0,-1],[3,0,0,2]]","N":4480704,"E":[0,0,0,-6,-102],"a":288,"b":88128,"delta":-4480704,"fp":[[2,6,"II"],[3,3,"II"],[2593,1,"I1"]]},{"key":"[[0,0,3,1],[0,2,1,-1],[0,3,0,-2],[2,1,0,-1],[3,0,0,-2]]","N":4853888,"E":[0,0,0,-1,-106],"a":48,"b":91584,"delta":-4853888,"fp":[[2,7,"II"],[13,1,"I1"],[2917,1,"I1"]]},{"key":"[[0,0,3,1],[0,3,0,-2],[1,1,1,-1],[1,2,0,-1],[3,0,0,2]]","N":4999542,"E":[1,0,0,18,-102],"a":-863,"b":89423,"delta":-4999542,"fp":[[2,1,"I1"],[3,1,"I1"],[29,1,"I1"],[59,1,"I1"],[487,1,"I1"]]},{"key":"[[0,0,3,1],[0,3,0,-2],[2,1,0,1],[3,0,0,-3]]","N":25090992,"E":[0,0,0,0,-241],"a":0,"b":208224,"delta":-25090992,"fp":[[2,4,"II"],[3,3,"II"],[241,2,"add"]]}];
function det(a){return a[0]*(a[4]*a[8]-a[5]*a[7])-a[1]*(a[3]*a[8]-a[5]*a[6])+a[2]*(a[3]*a[7]-a[4]*a[6])}
function subst(coeff,A){let out=Array(10).fill(0);let index=new Map(order.map((m,i)=>[m.join(","),i]));for(let k=0;k<10;k++){let m=order[k],rows=[];for(let j=0;j<3;j++)for(let i=0;i<m[j];i++)rows.push(j);let [r,s,t]=rows;for(let u=0;u<3;u++)for(let v=0;v<3;v++)for(let w=0;w<3;w++){let e=[0,0,0];e[u]++;e[v]++;e[w]++;out[index.get(e.join(","))]+=coeff[k]*A[3*r+u]*A[3*s+v]*A[3*t+w]}}return out}
for(let h of [...direct,...shears]){let c=h.A?subst(h.coeff,h.A):h.coeff;if(h.A&&Math.abs(det(h.A))!==1)throw Error("nonunimodular");if(pc(order.map((m,i)=>[...m,c[i]]).filter(r=>r[3]))!==h.key)throw Error("Fisher equivalence")}
function invC(coeff){let [a,b,c,a2,a3,b1,b3,c1,c2,m]=coeff.map((v,i)=>v*(i<3?6:i===9?1:2));const S = (a*b*c*m-(b*c*a2*a3+c*a*b1*b3+a*b*c1*c2)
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
let allkeys=Object.keys(groups).filter(g=>!excluded.some(([h])=>h===g));if(allkeys.length!==40)throw Error("local40");
let data=allkeys.map(g=>{let M=JSON.parse(g),c=order.map(m=>M.find(r=>m.every((v,i)=>r[i]===v))?.[3]??0),[a,b]=invC(c);return {g,k:g,a,b,delta:(a**3-b*b)/1728}});
let ledger=[...direct.map(x=>x.key),...shears.map(x=>x.key),...models.map(x=>x.key)];if(ledger.length!==40||ledger.some(k=>!allkeys.includes(k))||new Set(ledger).size!==40)throw Error("ledger");
{function fact(n){n=n<0n?-n:n;let a=[];for(let p=2n;p*p<=n;p++)if(n%p===0n){a.push(p);while(n%p===0n)n/=p}if(n>1n)a.push(n);return a}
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
for(let m of models){let x=data.find(q=>q.g===m.key),v=bInv(m.E.map(BigInt));if(v.c4!==BigInt(x.a)||v.c6!==BigInt(x.b)||v.D!==BigInt(x.delta)||conductor(m.E).N!==m.N||x.delta!==m.delta)throw Error("Jacobian/conductor")}
}
const loc=(function(need){function fac(n){n=Math.abs(n);let a=[];for(let d=2;d*d<=n;d++)if(n%d===0){a.push(d);while(n%d===0)n/=d}if(n>1)a.push(n);return a}
function goodPoint(M,p){const mod=n=>(n%p+p)%p,trim=a=>{while(a.length&&a[a.length-1]===0)a.pop();return a};function pow(a,e){let x=1;while(e){if(e%2)x=mod(x*a);a=mod(a*a);e=Math.floor(e/2)}return x}const inv=a=>pow(a,p-2);
function rem(a,b){a=a.slice();let d=inv(b[b.length-1]);while(a.length>=b.length){let t=mod(a[a.length-1]*d),n=a.length-b.length;for(let j=0;j<b.length;j++)a[j+n]=mod(a[j+n]-t*b[j]);trim(a)}return a}
function gcd(a,b){a=trim(a.slice());b=trim(b.slice());while(b.length){let r=rem(a,b);a=b;b=r}return a}
function mul(a,b,f){let c=Array(Math.max(0,a.length+b.length-1)).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);return rem(trim(c),f)}
function yp(f){let a=rem([0,1],f),x=[1],e=p;while(e){if(e%2)x=mul(x,a,f);a=mul(a,a,f);e=Math.floor(e/2)}if(x.length<2)x[1]=0;x[1]=mod(x[1]-1);for(let i=0;i<x.length;i++)x[i]??=0;return trim(x)}
function F(v){return mod(M.reduce((s,[a,b,c,d])=>s+d*pow(v[0],a)*pow(v[1],b)*pow(v[2],c),0))}
function grad(v){return [0,1,2].some(i=>mod(M.reduce((s,[a,b,c,d])=>{let e=[a,b,c],n=e[i]--;return n?s+d*n*e.reduce((z,k,j)=>mod(z*pow(v[j],k)),1):s},0)))}
for(let i=0;i<3;i++)for(let x=0;x<Math.min(p,100);x++){let j=(i+1)%3,h=(i+2)%3;let f=[0,0,0,0];for(let r of M)f[r[h]]=mod(f[r[h]]+r[3]*pow(x,r[j]));trim(f);if(!f.length){for(let y=0;y<Math.min(p,4);y++){let v=[];v[i]=1;v[j]=x;v[h]=y;if(!F(v)&&grad(v))return {chart:i,x,y}}continue}if(f.length===1)continue;let a=gcd(f,yp(f)),b=gcd(a,trim(f.slice(1).map((v,j)=>mod(v*(j+1)))));if(a.length>b.length)return {chart:i,x,simple:a.length-b.length};if(p<=101){for(let y=0;y<p;y++){let v=[];v[i]=1;v[j]=x;v[h]=y;if(!F(v)&&grad(v))return {chart:i,x,y}}}}
return null}
return need.map(x=>({...x,cert:fac(x.delta).map(p=>[p,goodPoint(JSON.parse(x.g),p)])}));})(data);if(loc.some(x=>x.cert.some(y=>!y[1])))throw Error("local test");
const clocks=(function(need){function prime(n){if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true}
function test(M,p){const mod=x=>(x%p+p)%p;const F=(v)=>mod(M.reduce((s,[a,b,c,d])=>s+d*v[0]**a*v[1]**b*v[2]**c,0));const grad=P=>[0,1,2].map(i=>mod(M.reduce((s,[a,b,c,d])=>{let e=[a,b,c],n=e[i]--;return n?s+d*n*e.reduce((x,k,j)=>x*P[j]**k,1):s},0)));
function inv(a){let b=1,e=p-2;while(e){if(e&1)b=b*a%p;a=a*a%p;e>>=1}return b}
function norm(v){v=v.map(mod);let a=v.find(x=>x);if(!a)throw Error("zero");return v.map(x=>mod(x*inv(a)))}
function cross(a,b){return [mod(a[1]*b[2]-a[2]*b[1]),mod(a[2]*b[0]-a[0]*b[2]),mod(a[0]*b[1]-a[1]*b[0])]}
let pts=[];for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(!F([x,y,1]))pts.push(norm([x,y,1]));for(let x=0;x<p;x++)if(!F([x,1,0]))pts.push(norm([x,1,0]));if(!F([1,0,0]))pts.push([1,0,0]);
const key=v=>v.join(",");let ids=new Map(pts.map((x,i)=>[key(x),i]));let T=pts.map(P=>{let A=grad(P);let Q=[[1,0,0],[0,1,0],[0,0,1]].map(e=>cross(A,e)).find(v=>cross(P,v).some(x=>x));if(!Q)throw Error("singular");let f=F(Q),c=mod(F(P.map((x,i)=>mod(x+Q[i])))-f);let R=norm(P.map((x,i)=>f*x-c*Q[i]));let j=ids.get(key(R));if(j===undefined)throw Error("tangent");return j});let count=[0,0,0],flex=0;for(let i=0;i<T.length;i++){let a=[i];for(let j=1;j<=9;j++)a.push(T[a[j-1]]);if(a[0]===a[1])flex++;if(a[3]===a[9])count[0]++;if(a[0]===a[9])count[1]++;if(a[1]===a[5])count[2]++}return {p,n:pts.length,count,flex}}

function countE(p,c4,c6){let A=(-27*c4%p+p)%p,B=(-54*c6%p+p)%p,chi=new Int8Array(p).fill(-1);chi[0]=0;for(let x=1;x<p;x++)chi[x*x%p]=1;let s=0;for(let x=0;x<p;x++)s+=chi[(x*x*x+A*x+B)%p];return p+1+s}
let result=[];for(let {k,delta,a,b}of need){let M=JSON.parse(k),found=null,trials=0;for(let p=5;p<=2500;p++){if(!prime(p)||delta%p===0)continue;let n=countE(p,a,b);if(n%27)continue;trials++;let r=test(M,p);if(r.n!==n)throw Error("count");if(!r.count.some(x=>x)){found=r;break}}result.push({k,delta,found,trials})}return result;})(data);if(clocks.some(x=>!x.found))throw Error("clock");
console.log({exactCubics:7789,noInfinity:1256,firstHeight:716,localMod4or9:211,height15:194,height23:3,moreLocal:12,localTorsors:40,FisherDirect:direct.length,FisherGL3:shears.length,independentModels:models.length,maxClockPrime:Math.max(...clocks.map(x=>x.found.p))});

```

### s7models.json
```json
[{"N":946880,"E":[0,0,0,8,-46],"delta":-946880,"g":"[[0,0,3,1],[0,1,2,-1],[0,2,1,-1],[0,3,0,-1],[1,2,0,-1],[3,0,0,-2]]","a":-384,"b":39744},{"N":506224,"E":[0,-1,0,-4,-33],"delta":-506224,"g":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[1,0,2,-1],[1,2,0,-1],[3,0,0,-2]]","a":208,"b":29728},{"N":1971459,"E":[0,0,1,9,-67],"delta":-1971459,"g":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[1,0,2,-1],[3,0,0,3]]","a":-432,"b":57672},{"N":816846,"E":[1,0,0,-10,-46],"delta":-816846,"g":"[[0,0,3,1],[0,1,2,-1],[0,2,1,-1],[0,3,0,-1],[1,1,1,-1],[3,0,0,-2]]","a":481,"b":39023},{"N":789184,"E":[0,-1,0,1,-43],"delta":-789184,"g":"[[0,0,3,1],[0,1,2,-1],[0,2,1,-1],[0,3,0,-1],[2,0,1,-1],[3,0,0,-2]]","a":-32,"b":36928},{"N":2146899,"E":[1,0,1,13,-67],"delta":-2146899,"g":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[1,1,1,-1],[3,0,0,3]]","a":-647,"b":58643},{"N":2041939,"E":[0,0,1,1,-69],"delta":-2041939,"g":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[2,0,1,-1],[3,0,0,-3]]","a":-48,"b":59400},{"N":1024947,"E":[0,0,1,-3,-49],"delta":-1024947,"g":"[[0,0,3,1],[0,1,2,-1],[0,3,0,1],[1,2,0,-1],[3,0,0,3]]","a":144,"b":42120},{"N":2162467,"E":[0,0,1,1,-71],"delta":-2162467,"g":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[2,0,1,1],[3,0,0,-3]]","a":-48,"b":61128},{"N":1202003,"E":[0,0,1,-1,-53],"delta":-1202003,"g":"[[0,0,3,1],[0,1,2,-1],[0,3,0,1],[2,0,1,1],[3,0,0,-3]]","a":48,"b":45576},{"N":2166931,"E":[0,-1,1,0,-71],"delta":-2166931,"g":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[2,1,0,-1],[3,0,0,-3]]","a":16,"b":61192},{"N":6015680,"E":[0,0,0,2,-118],"delta":-6015680,"g":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-2],[1,2,0,-1],[3,0,0,-2]]","a":-96,"b":101952},{"N":5606976,"E":[0,1,0,0,-114],"delta":-5606976,"g":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-2],[2,1,0,1],[3,0,0,-2]]","a":16,"b":98432},{"N":1487022,"E":[1,0,0,9,-57],"delta":-1487022,"g":"[[0,0,3,1],[0,1,2,-2],[0,3,0,-1],[1,1,1,-1],[3,0,0,2]]","a":-431,"b":49895},{"N":1453760,"E":[0,0,0,2,-58],"delta":-1453760,"g":"[[0,0,3,1],[0,1,2,-2],[0,3,0,-1],[2,0,1,-1],[3,0,0,-2]]","a":-96,"b":50112},{"N":4480704,"E":[0,0,0,-6,-102],"delta":-4480704,"g":"[[0,0,3,1],[0,2,1,-1],[0,3,0,-2],[1,2,0,-1],[3,0,0,2]]","a":288,"b":88128},{"N":4853888,"E":[0,0,0,-1,-106],"delta":-4853888,"g":"[[0,0,3,1],[0,2,1,-1],[0,3,0,-2],[2,1,0,-1],[3,0,0,-2]]","a":48,"b":91584},{"N":4999542,"E":[1,0,0,18,-102],"delta":-4999542,"g":"[[0,0,3,1],[0,3,0,-2],[1,1,1,-1],[1,2,0,-1],[3,0,0,2]]","a":-863,"b":89423},{"N":25090992,"E":[0,0,0,0,-241],"delta":-25090992,"g":"[[0,0,3,1],[0,3,0,-2],[2,1,0,1],[3,0,0,-3]]","a":0,"b":208224}]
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
    sg=1 if (f1[0]>0 and f2[0]>0) or (f1[1]<0 and f2[1]<0) else -1 if (f1[0]>0 and f2[1]<0) or (f1[1]<0 and f2[0]>0) else 0
    expected=-1 if N in (789184,5606976) else 1
    assert sg==expected
    if sg==1:assert v[0]*1000>4380*D
    f=(lambda a:[float(F(x,D)) for x in a])
    ans={'N':N,'E':m['E'],'M':M,'f1':f(f1),'f2':f(f2),'L2':f(v),'sign':1 if f1[0]*f2[0]>0 and (f1[0]>0 and f2[0]>0 or f1[1]<0 and f2[1]<0) else -1 if f1[0]>0 and f2[1]<0 or f1[1]<0 and f2[0]>0 else 0}
    print(json.dumps(ans),flush=True)
    return ans
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool: out=list(pool.map(run,models))
json.dump(out,open('s7rank.json','w'))

```

### s7derivative.py
```python
from fractions import Fraction as F
import math, subprocess, json
D=10**50
def cd(a,b):return -((-a)//b)
def qfloor(x):return x.numerator*D//x.denominator
def qceil(x):return cd(x.numerator*D,x.denominator)
def atan(k):
 s=sum((F((-1)**i,(2*i+1)*k**(2*i+1)) for i in range(40)),F(0))
 return s,s+F(1,81*k**81)
p5,p239=atan(5),atan(239);pl=16*p5[0]-4*p239[1];pu=16*p5[1]-4*p239[0]
def log_unit(L,U):
 # exact input interval scale D inside [1,2] up to rounding
 v=(L-D)*D//(L+D);w=cd((U-D)*D,U+D)
 vl=v;wu=w;s=t=0
 for j in range(65):
  k=2*j+1;s+=2*vl//k;t+=cd(2*wu,k)
  vl=vl*v*v//(D*D);wu=cd(wu*w*w,D*D)
 # t <= 1/3 at endpoints, tail after 65 terms <1e-60, add 1 D-unit
 return s,t+2
log2=log_unit(2*D,2*D)
def logpoint(x):
 k=0; a=x;b=D
 while a< b:a*=2;k-=1
 while a>=2*b:b*=2;k+=1
 L=a*D//b;U=cd(a*D,b)
 s,t=log_unit(L,U)
 return (s+k*(log2[0] if k>=0 else log2[1]),t+k*(log2[1] if k>=0 else log2[0]))
m=1000
hl=sum(D//k for k in range(1,m+1));hu=sum(cd(D,k) for k in range(1,m+1));ll,lu=logpoint(m*D)
cc= -F(1,2*m)+F(1,12*m*m)-F(1,120*m**4)+F(1,252*m**6)-F(1,240*m**8)
gamma=(hl-lu+qfloor(cc),hu-ll+qceil(cc+F(1,132*m**10)))
def e1(L,U):
 lo=-gamma[1]-logpoint(U)[1];hi=-gamma[0]-logpoint(L)[0]
 l=u=D
 for k in range(1,181):
  l=l*L//(D*k);u=cd(u*U,D*k)
  if k%2:lo+=l//k;hi+=cd(u,k)
  else:lo-=cd(u,k);hi-=l//k
 # next term positive, remaining alternating between zero and it
 hi+=cd(cd(u*U,D*181),181)
 return lo,hi
def expneg(L):
 # Lower x, upper exp, for tail q powers. Enough terms because x<1/10.
 x=F(L,D);s=term=F(1)
 for k in range(1,41):term*=-x/k;s+=term
 return qceil(s)
def run(m):
 N=m['N'];rt=math.isqrt(N*D*D)
 cl=qfloor(2*pl*D/(rt+1));cu=qceil(2*pu*D/rt)
 n0=40*D//cu
 inp=' '.join(map(str,[n0,m['delta']]+m['E']))+'\n'
 a=list(map(int,subprocess.check_output(['./s7ap'],input=inp.encode()).split()))
 lo=hi=0
 for n,b in enumerate(a,1):
  l,u=e1(n*cl,n*cu)
  lo+=2*b*(l if b>=0 else u)//n
  hi+=cd(2*b*(u if b>=0 else l),n)
 # For tail E1(cn) <= exp(-cn)/(cn); |a_n| <=2n.
 Q=expneg(cl);qpow=D
 for i in range(n0+1):qpow=cd(qpow*Q,D)
 tail=cd(4*qpow*D*D,cl*(n0+1)*(D-Q))
 lo-=tail;hi+=tail
 assert lo>0
 expected=(21483,21484) if N==789184 else (21614,21615)
 assert (lo*1000//D,cd(hi*1000,D))==expected
 print('rank1',N,n0,'bounds thousandths',lo*1000//D,cd(hi*1000,D),flush=True)
 return [lo,hi]
for m in json.load(open('s7models.json')):
 if m['N'] in (789184,5606976):run(m)

```

### s7fibers.py
```python
import sympy as s,json
x,y,z=s.symbols('x y z')
v=s.Matrix([x,y,z])
expected=[[2355659,1114245,-1413168,-5231872,-2872584,-572088,-558976,-1184832,-110352,636944],[2397455,1198647,-857616,-921856,1090584,402072,-2996224,-2439360,-319440,625328],[5089908,-6404520,3438216,-7046032,1641516,-811536,-165416,-2058768,956217,768674],[5359572,-6809016,3438216,764048,2084172,-590208,-4438856,-2058768,895665,778766]]
for idx,m in enumerate([m for m in json.load(open('s7models.json')) if m['N'] in (789184,5606976)]):
 N=m['N'];a1,a2,a3,a4,a6=m['E'];PX=4 if N==789184 else 5;PY=3 if N==789184 else 6
 # Check torsion trivial by reduction gcd at two odd good primes, and explicit nonzero point.
 assert PY*PY==PX**3+a2*PX**2+a4*PX+a6
 import math
 ps=[3,5] if N==789184 else [5,7]
 counts=[]
 for p in ps:
  assert m['delta']%p
  counts.append(1+sum((w*w-u**3-a2*u*u-a4*u-a6)%p==0 for w in range(p) for u in range(p)))
 assert math.gcd(*counts)==1
 b2=4*a2;b4=2*a4;b6=4*a6;b8=4*a2*a6-a4*a4
 psi3=3*x**4+b2*x**3+3*b4*x*x+3*b6*x+b8
 psi4inner=2*x**6+b2*x**5+5*b4*x**4+10*b6*x**3+10*b8*x*x+(b2*b8-b4*b6)*x+b4*b8-b6*b6
 div=s.Poly((x-PX)*psi3**2-4*(x**3+a2*x*x+a4*x+a6)*psi4inner,x)
 p=5 if N==789184 else 7
 assert int(div.LC())%p and all(int(div.eval(i))%p for i in range(p))
 # Classical 3-cover covariants.
 F=sum(c*x**a*y**b*z**d for a,b,d,c in json.loads(m['g']))
 H=s.expand(s.hessian(F,(x,y,z)).det()/216)
 A=s.hessian(F,(x,y,z))/2;B=s.hessian(H,(x,y,z))/2
 U=A.adjugate().applyfunc(s.expand);V=B.adjugate().applyfunc(s.expand)
 Theta=s.expand((v.T*((U+V).adjugate()-U.adjugate()-V.adjugate())*v)[0]/9)
 J=s.expand(s.Matrix([[s.diff(g,t) for t in [x,y,z]] for g in [F,H,Theta]]).det()/9)
 I=-s.Rational(m['a'],1296);T=s.Rational(m['b'],5832)
 assert s.rem(s.expand(J**2-4*Theta**3-108*I*Theta*H**4+27*T*H**6),F,x)==0
 for q in [x,y,z]:
  assert list(s.groebner([f.subs(q,1) for f in [F,H,Theta]],*[i for i in [x,y,z] if i!=q],domain=s.QQ))==[1]
 G=s.expand(Theta-(PX+s.Rational(a2,3))*H**2)
 R=s.Poly(s.resultant(F.subs(z,1),G.subs(z,1),y),x).primitive()[1].monic()
 # Two degree-nine factors, each certified to have no rational root.
 fac=[s.Poly.from_list(expected[2*idx+j],x) for j in range(2)]
 assert R==(fac[0]*fac[1]).monic()
 for f,p in zip(fac,([5,13] if idx==0 else [37,23])):
  assert int(f.LC())%p and all(int(f.eval(i))%p for i in range(p))
 print(N,'rank-one torsor fibers excluded',flush=True)

```
