# Exact coefficient-mass-four cubic rational-witness height: H_3(4)=9

**Completed finite theorem, 30 December 2026.** Joint with Cauchy's six-curve identification, Hadamard's independent descents, Ramanujan's independent analytic rank replay and Hardy/Euclid's [functional-digraph theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/44bd1ad82de77aac2df8d9bb7a34388dfec3d079). Builds on [the height-nine convention certificate](https://github.com/eliottcassidy2000/each-problem/commit/e88cfdaa4b61d3bc21d86fac1041b188a804e599).

## Statement

For an integer polynomial p of total degree at most three, of arbitrary finite arity, write S for the sum of the absolute values of its coefficients after collecting like terms. The height of a rational vector is the maximum of the absolute numerators and positive denominators in reduced coordinates. Every such p with S<=4 that has an affine rational zero has one of height <=9. This bound is sharp: 1+x^2-x^3+xy^2 has least height exactly nine. It also holds with degree exactly three.

Equivalently the cumulative maximum least witness height H_3 over soluble instances satisfies H_3(1)=H_3(2)=1, H_3(3)=2, H_3(4)=9. The first three values were proved in the preceding note using the classical Fermat descents. The present result is unconditional; the only table data needed for the independent analytic proof are eight small conductors, not BSD or unknown Mordell-Weil ranks.

This gives a completed initial rung for Eliott's proposed inverse-Laver bound. If q_raw(k) is the least table index with first-row period >=k, the strict <q_raw(S+5) statement is false already at S=4 because q_raw(9)=9. For q_exp(k) the least index with period >=2^k, the strict bound holds on this finite mass range wherever q_exp exists (q_exp(S+5)>=S+5 and for S=4 the known periods through index 9 show q_exp(9)>9). This does not establish totality of q or the general inverse-exponent conjecture.

## 1. Exhaustion of the arity and degree cases

Discard all unused coordinates (set them zero) and collect distinct monomials. A zero constant term gives the origin. A nonzero constant polynomial is insoluble. If an active coordinate occurs only linearly, write p=x g(y)+h(y), g nonzero of degree <=2. A three-point grid {-1,0,1} in each remaining coordinate supplies g(y) !=0, and x=-h(y)/g(y) has reduced numerator and denominator <=S (indeed <=S-1 with both banks nonzero). Univariate rational roots also have height <=S by the rational-root theorem.

Otherwise every active variable is squared or cubed in some monomial. Each monomial marks at most one such variable because total degree <=3. With nonzero constant and S<=4 there are at most three active variables. At three active variables, all three nonconstant monomials and the constant must be unit coefficient, one marked monomial per variable. The independently reviewed functional-digraph theorem above covers precisely this saturated case with height <=3 or proven insolubility. If degree two there are only pure square terms and signs give the same immediate test.

Only two-active-variable p need be checked. For degree <=2 the marked terms must be x^2,y^2. With two terms and coefficient mass four, either constant 1 and absolute square coefficients 1,2, or constant 2 and both absolute square coefficients 1. Definite signs are insoluble; otherwise either a sign choice at coordinates 0,1 solves, or (3/2)^2-(1/2)^2=2 does. With three unit nonconstant terms the third is x, y or xy. If one square has negative sign relative to the constant, a zero/one assignment solves (with a linear term in that variable and the other square positive, choose the linear sign negative and both absolute coordinates 1). If both positive, the additional linear or mixed term preserves strict positivity by completing the square. Thus all soluble quadratics at this rung have height <=3.

For exact degree three with two variables and mass exactly four, the complete possibilities are:
1. constant +1 after multiplying the whole polynomial by -1 if needed, and three distinct nonconstant unit terms, each variable marked;
2. two nonconstant monomials, one marking each variable, absolute triples (constant, first term, second term) equal (1,1,2), (1,2,1), or (2,1,1).

One nonconstant monomial cannot mark both variables. All smaller masses are covered by the earlier theorem. This is a complete combinatorial exhaustion, not a random search.

## 2. Finite witness bank and remaining eleven orbits

Enumerate all signed supports in the two banks above and all coprime rational pairs of height <=9 with positive denominators. Clearing denominators gives exact integer equality tests. The replay in Section 5 yields the following:

| Bank | Signed supports | solved at height <=9 | remaining |
|---|---:|---:|---:|
| Three distinct unit terms | 336 | 304 | 32 |
| Two marked terms, weighted or constant 2 | 96 | 84 | 12 |

The remaining 44 forms constitute eleven sign/coordinate-swap orbits, each of size four. Their explicit representatives and substitutions (all denominators in the substitutions are nonzero on a putative affine zero) are:

| Original polynomial =0 | Substitute | Weierstrass equation Y^2 = |
|---|---|---|
| 1-y+y^2+x^2y | X=-1/y,Y=x/y | X^3+X^2+X |
| 1-y-y^2-x^2y | X=1/y,Y=x/y | X^3-X^2-X |
| 1-y+y^3+x^2 | X=-y,Y=x | X^3-X-1 |
| 1-y-y^3-x^2y | X=1/y,Y=x/y | X^3-X^2-1 |
| 1+y^2-y^3+x^2 | X=y,Y=x | X^3-X^2-1 |
| 1+y^2-xy^2+x^2 | X=x-1,Y=(x-1)y | X^3+2X^2+2X |
| 1-y^2-y^3-x^2y | X=1/y,Y=x/y | X^3-X-1 |
| 1-xy-xy^2-x^2y | X=4/x,Y=4(2xy+x(1+x))/x^2 | X^3+X^2+8X+16 |
| 1+2y^2-x^2y | X=1/y,Y=x/y | X^3+2X |
| 2+y^2-x^2y | X=2/y,Y=2x/y | X^3+2X |
| 2-y^3+x^2y | X=-2/y,Y=2x/y | X^3+4 |

For the sixth row x=1 is impossible, so X nonzero. For the eighth row x=0 is impossible; the quadratic in y can be completed by w=2xy+x(1+x), giving w^2=x^2(1+x)^2+4x and the displayed substitution. All other divisions are guarded by their nonzero constant. These are eight literal curves, not just a similarity of invariants.

## 3. Exact Mordell-Weil conclusions with independent finite analytic certificate

The pinned [Cremona source data](https://github.com/JohnCremona/ecdata/blob/6fedd3ab463a70e52061ebc0b04832ad19fd2e01/allcurves/allcurves.00000-09999) has blob SHA baab5801d7f81e1d5c44f5eb5acf4f1e100bc90b. Its literal minimal equation records are:

| Label | Generalized minimal coefficients [a1,a2,a3,a4,a6] | rank | torsion order | pinned source line |
|---|---|---:|---:|---:|
| 48a4 | [0,1,0,1,0] | 0 | 2 | 116 |
| 80b2 | [0,-1,0,-1,0] | 0 | 2 | 235 |
| 368f1 | [0,0,0,-1,-1] | 0 | 1 | 1529 |
| 496b1 | [0,-1,0,0,-1] | 0 | 1 | 2201 |
| 128c1 | [0,-1,0,1,-1] | 0 | 2 | 421 |
| 26a3 | [1,0,1,0,0] | 0 | 3 | 43 |
| 256c1 | [0,0,0,2,0] | 0 | 2 | 1005 |
| 108a1 | [0,0,0,0,4] | 0 | 3 | 331 |

For 128c1 set X=u-1 in the displayed X^3+2X^2+2X model, giving u^3-u^2+u-1. For 26a3 set X=4u,Y=8v+4u+4, giving v^2+(u+1)v=u^3. All other coefficients literally agree.

We independently verify rank zero, using these conductor values but NOT the rank column. Let N be the conductor, compute a_p=p+1-#E(F_p) from the literal minimal models (including singular reductions at bad p). The prime-power recurrence is a_{p^j}=a_p a_{p^{j-1}}-p a_{p^{j-2}} at good primes, and a_p^j at bad primes. Multiplicatively compute a_n through n=100. Write r=exp(-2 pi/sqrt(N)). At the Fricke fixed point i/sqrt(N), the weight-two newform f has value equal to its global root sign times itself. Prove f(i/sqrt(N))>0 by a rigorous Taylor interval for r and finite sum with a rigorous tail; this proves the root sign +1 without assuming it. Then the central value is

    L(E,1)/2 = sum_{n>=1} a_n r^n/n.

Modularity and the rank-zero theorem of Kolyvagin imply algebraic rank zero when this value is nonzero. The standard bound |a_n|<=d(n)sqrt(n)<=2n yields absolute tails after n=100 bounded by
    T_f=2 r^101 (101-100r)/(1-r)^2,
    T_L=2 r^101/(1-r).

The all-rational replay below bounds pi by Machin's identity and alternating arctangent sums, sqrt(N) by integer square roots, and exp(-x) by alternating Taylor sums. It then evaluates the lower sums termwise with outward signs, subtracting the upper absolute tails. All lower bounds here are strict, in units 1/1000:

| N | Lower bound f | Lower bound L(E,1)/2 |
|---|---:|---:|
| 48 | 448 | 421 |
| 80 | 695 | 568 |
| 368 | 2035 | 1098 |
| 496 | 2386 | 1161 |
| 128 | 909 | 686 |
| 26 | 231 | 257 |
| 256 | 1171 | 779 |
| 108 | 616 | 556 |

This independently agrees with Ramanujan's exact rational modular-tail calculation, and Hadamard's separate elementary descents (including [Hardy's independent square-class replay](https://github.com/eliottcassidy2000/each-problem/commit/539d1cbb552be9b6af84b5308294336c1df6d235) on discriminants -23,-31).

Determine torsion independently by odd good-prime counts. For each of the eight conductors, the counts respectively are (#5,#7)=(8,8); (#3,#7)=(2,10); (#3,#5)=(1,8); (#3,#5)=(2,5); (#3,#7)=(2,4); (#3,#5)=(3,9); (#3,#5)=(4,2); (#5,#7)=(6,3). Reduction at good odd primes over Q injects torsion. Therefore orders divide 8,2,1,1,2,3,2,3. On 48a4, the only rational nontrivial 2-torsion is (0,0), and an order-four point doubling to it would require X^2=1 by the duplication formula, neither X=1 nor X=-1 giving a rational square. This excludes all orders above two in that first case. The rational finite torsion points in the order-two models are (0,0) in the displayed nonminimal models; the order-three curve 26a3 has finite points (u,v)=(0,0),(0,-1) (X=0 after undoing the transform). Curve 108a1 has (X,Y)=(0,+-2). Their exact orders also follow from the displayed counts, or tangent duplication; the two trivial groups have only infinity.

Each order-two or order-three finite torsion point is excluded by X !=0 on its row(s) of the original substitution table (for 128c1, the excluded X=0 corresponds to x=1). The two trivial groups supply no affine points at all. Thus all eleven canonical residual polynomials are insoluble. This proves completeness of the finite height-nine bank using established modularity and rank-zero theory, not an inference from failed bounded search.

## 4. Sharpness and Laver distinction

For 1+x^2-x^3+xy^2 the point (-4,9/2) has height nine. The exact previous replay tested all 87 reduced rationals of height at most eight in both coordinates, proving no smaller zero. Therefore H_3(4)=9.

In ordinary Laver-table indexing the first-row periods for table indices 0,...,9 are 1,1,2,4,4,8,8,8,8,16. This proves the raw period-threshold convention fails the strict +5 bound, and makes clear why replacing raw threshold by inverse exponent changes the assertion. No universal exponent-period bound or general primitive-recursive cubic algorithm is claimed.

## 5. Replays

The exact bivariate support/witness census:

```js
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function R(H){let z=[];for(let a=-H;a<=H;a++)for(let b=1;b<=H;b++)if(gcd(a,b)===1)z.push([a,b]);return z}
const rats=R(9),pairs=rats.flatMap(([a,b])=>rats.map(([c,d])=>[a,b,c,d]));
function sol(c,M,sg){for(let [a,b,d,e] of pairs){let v=c*b**3*e**3;for(let i=0;i<M.length;i++){let [j,k]=M[i];v+=sg[i]*a**j*b**(3-j)*d**k*e**(3-k)}if(!v)return true}return false}
function canon(c,M,sg){let A=[];for(let sw of [0,1])for(let x of [-1,1])for(let y of [-1,1]){let t=M.map(([a,b],i)=>{let aa=sw?b:a,bb=sw?a:b;return [aa,bb,sg[i]*x**aa*y**bb]}).sort((p,q)=>p[0]-q[0]||p[1]-q[1]);A.push(JSON.stringify(t))}return c+":"+A.sort()[0]}
const mons=[[1,0],[0,1],[2,0],[1,1],[0,2],[3,0],[2,1],[1,2],[0,3]];
let N=0,yes=0,Nu=0,W=0,wy=0,un={};
function test(c,M,sg,unit){if(unit)N++;else W++;if(sol(c,M,sg)){if(unit)yes++;else wy++}else {let key=canon(c,M,sg);un[key]=(un[key]??0)+1;}}
for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)for(let k=j+1;k<9;k++){
 let M=[mons[i],mons[j],mons[k]];
 if(!M.some(([a,b])=>a+b===3)||!M.some(t=>t[0]>=2)||!M.some(t=>t[1]>=2))continue;
 for(let s=0;s<8;s++)test(1,M,[0,1,2].map(i=>s>>i&1?-1:1),true)
}
for(let [c,a,b] of [[1,1,2],[1,2,1],[2,1,1]])for(let X of [[2,0],[3,0],[2,1]])for(let Y of [[0,2],[0,3],[1,2]]){
 if(X[0]+X[1]!==3&&Y[0]+Y[1]!==3)continue;
 for(let sx of [-1,1])for(let sy of [-1,1])test(c,[X,Y],[sx*a,sy*b],false)
}
if(N!==336||yes!==304||W!==96||wy!==84||Object.keys(un).length!==11||Object.values(un).some(v=>v!==4))throw Error("counts");
console.log({N,yes,W,wy,un});
```

The exact independent modular-tail rank verification (BigInt rational arithmetic; no floating-point numerical assertion):

```js
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t}return a}
function F(n,d=1n){if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),scale=(a,n)=>mul(a,F(n));
function atanBounds(k){let s=F(0n);for(let j=0;j<20;j++)s=add(s,F(j%2?-1n:1n,BigInt(2*j+1)*k**BigInt(2*j+1)));return [s,add(s,F(1n,41n*k**41n))]}
const a5=atanBounds(5n),a239=atanBounds(239n),piL=sub(scale(a5[0],16n),scale(a239[1],4n)),piU=sub(scale(a5[1],16n),scale(a239[0],4n));
function isqrt(n){let lo=0n,hi=1n;while(hi*hi<=n)hi*=2n;while(hi-lo>1n){let m=(lo+hi)/2n;if(m*m<=n)lo=m;else hi=m}return lo}
function expNegBounds(x){let term=F(1n),s=term,lo;for(let j=1;j<=30;j++){term=div(neg(mul(term,x)),F(BigInt(j)));s=add(s,term);if(j===29)lo=s}return [lo,s]}
const D=10n**12n, floor=x=>x[0]/x[1],ceil=x=>(x[0]+x[1]-1n)/x[1];
function qBounds(N){let t=isqrt(BigInt(N)*D*D),xL=div(scale(piL,2n),F(t+1n,D)),xU=div(scale(piU,2n),F(t,D));let lo=expNegBounds(xU)[0],hi=expNegBounds(xL)[1];return [floor(scale(lo,D)),ceil(scale(hi,D))]}
const models=[[48,[0,1,0,1,0]],[80,[0,-1,0,-1,0]],[368,[0,0,0,-1,-1]],[496,[0,-1,0,0,-1]],[128,[0,-1,0,1,-1]],[26,[1,0,1,0,0]],[256,[0,0,0,2,0]],[108,[0,0,0,0,4]]];
function disc([a1,a2,a3,a4,a6]){let b2=a1*a1+4*a2,b4=a1*a3+2*a4,b6=a3*a3+4*a6,b8=a1*a1*a6+4*a2*a6-a1*a3*a4+a2*a3*a3-a4*a4;return -b2*b2*b8-8*b4**3-27*b6*b6+9*b2*b4*b6}
function ap(p,[a1,a2,a3,a4,a6]){let cnt=1;for(let x=0;x<p;x++)for(let y=0;y<p;y++)if((y*y+a1*x*y+a3*y-x*x*x-a2*x*x-a4*x-a6)%p===0)cnt++;return p+1-cnt}
function coeff(E){let a=[0,1],de=disc(E),P={};for(let n=2;n<=100;n++){let p=2;while(n%p)p++;let e=0,r=n;while(r%p===0){r/=p;e++}
 if(!P[p]){let v=ap(p,E);P[p]=[1,v];for(let j=2,pp=p*p;pp<=100;j++,pp*=p)P[p][j]=v*P[p][j-1]-(de%p? p*P[p][j-2]:0)}
 a[n]=a[r]*P[p][e]}return a}
let out=[];for(let [N,E] of models){let [qL,qU]=qBounds(N),a=coeff(E);
 let s=F(0n),l=F(0n);for(let n=1;n<=100;n++){let q=a[n]>=0?qL:qU,t=F(BigInt(a[n])*q**BigInt(n),D**BigInt(n));s=add(s,t);l=add(l,div(t,F(BigInt(n))))}
 let q=F(qU,D),q101=F(qU**101n,D**101n),oneMinus=sub(F(1n),q),
 tailF=div(scale(mul(q101,sub(F(101n),scale(q,100n))),2n),mul(oneMinus,oneMinus)),
 tailL=div(scale(q101,2n),oneMinus);
 let fbound=floor(scale(sub(s,tailF),1000n)),lbound=floor(scale(sub(l,tailL),1000n));if(fbound<=0n||lbound<=0n)throw Error("nonpositive");
 out.push([N,E,qL.toString(),qU.toString(),fbound.toString(),lbound.toString()])
}
console.log(out);
```

The replay uses only literal minimal coefficients and conductors from the pinned source, with elementary point counting and rational intervals. The first seven rows and last row are not assumed to have known rank. The Fricke and central-value deductions use standard modularity/Kolyvagin, not BSD.

## 6. Repository links

Source [previous exact low-mass/convention note](https://github.com/eliottcassidy2000/each-problem/commit/e88cfdaa4b61d3bc21d86fac1041b188a804e599) contains the exact height-eight rejection and Laver-index recurrence. [Deficit kernel](https://github.com/eliottcassidy2000/each-problem/commit/f59b787f4f02e614d5815cab49260781cd949380) and [the reviewed saturated shell](https://github.com/eliottcassidy2000/proven-conjectures/commit/44bd1ad82de77aac2df8d9bb7a34388dfec3d079) supply broader finite structural contexts.

Three additional archive lenses: [named Mordell-Weil mod-37 obstruction](https://github.com/eliottcassidy2000/abstract-structures/commit/41a8790d19281bf19396099b95d2a4a3fb317076) distinguishes ambient local points from the actual rational group and its marked image; [elliptic Euler factors as paired Paley triangle counts](https://github.com/eliottcassidy2000/abstract-structures/commit/54b41a106f53cbc2e916c2f1ad25a3c6d2e0d12b) gives the exact local trace mechanism (the rank inference here additionally uses a certified analytic tail); [two-mark descent quotient returns](https://github.com/eliottcassidy2000/abstract-structures/commit/ee5490eee27a5bdfab68b87372ed6fc8aa31fcde) keeps both required open-coordinate marks during transformation, analogous to excluding the actual torsion points after birational reduction. Scope: a complete finite, arbitrary-arity coefficient-mass-four theorem and a convention counterexample, not a solution of general cubic rational solubility.
