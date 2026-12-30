# Explicit fixed-point, every-order counterexample to Zhao's Vanishing Conjecture

**Status: proved, independently audited.** This is a stronger explicit evaluation on a known counterexample family, not a priority claim for the original Jacobian or Zhao counterexamples, or a dimension-minimality claim. It is classical mathematics, not a Lean formalization.

There is a homogeneous quartic P in 40 variables over Q(i) and one explicit point z* in Q(i)^40 for which
```
Δ^m P^m = 0 identically for every m≥1,
Δ^m P^(m+1)(z*) = 2^m m!(m+1)! [v^(m+1)](1+v²+v³)^(m+2) > 0
```
for **every positive integer m**. Thus the proposed eventual vanishing fails on a single point at all orders. The first values are 12, 192, 11520, 1382400, 154828800, 39016857600.

## Explicit polynomial and point

Take h, the twenty-coordinate cubic homogeneous nonlinear part obtained from the pinned [24-variable explicit construction](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/blob/45a7616fdf5a20c065564f2676190093722696b9/cubic_map.txt) by the exact restriction in [Cauchy's proof](https://github.com/eliottcassidy2000/each-problem/commit/3fcbf0fec7be9e94d12b609f6297aca3687b2963). In the code below the array H specifies h completely: a tuple (c,i,j,k) in row l represents (c/6) X_i X_j X_k in h_l, with zero-based indexing.

Write the forty variables as (u,w) with each block of length twenty, and
```
T(u,w)=(x,y)=(u+iw,(u−iw)/2);
P(u,w)=−y·h(x);
ξ=(1,2,−1,0,...,0,1),   z*=T^−1(ξ,e1).
```
(In coordinates z*=(ξ/2+e1,−i(ξ/2−e1)).)

## Proof

**1. Nilpotence.** The original 24-variable map I+H24 is Keller by the seven [explicit Bass–Connell–Wright stable-equivalence moves, rank-six unipotent lift, and one-variable homogenization](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/blob/45a7616fdf5a20c065564f2676190093722696b9/derivation.md). The derivation gives det(I+s JH24)=1 identically in s. Its four invariant linear forms are u7−3u5,u8−u6,u12−u10,2u15+u17 in the original one-based indices. Their common kernel E is invariant for all s. In linear coordinates on E and its four-dimensional normal space, the four normal outputs of I+sH24 are unchanged, so block triangularity yields det(I+s Jh)=1 on E. This proves nilpotence of Jh.

The block-swap matrix S satisfies T^T S T=I. Therefore I−s∇P is conjugate by T to the map (x+s h(x),(I+s Jh(x))^T y), whose Jacobian determinant is det(I+s Jh)^2=1. The Hessian of P is consequently nilpotent by the characteristic polynomial identity. [Zhao's Hessian-nilpotence criterion, Theorem 4.3](https://arxiv.org/abs/math/0409534) proves Δ^m P^m=0 identically.

**2. Specific inverse series.** In the original 3-coordinate polynomial map F=(a,b,c), let t=y0+1/x0. Direct substitution (see [the exact calculation](https://github.com/eliottcassidy2000/each-problem/commit/3fcbf0fec7be9e94d12b609f6297aca3687b2963)) gives
```
c t³−2t²+b t−2a=0,   3ct²−4t+b=2/x0.
```
Thus v=1/t=x0/(1+x0y0) is a valid formal coordinate about the origin and satisfies
```
c−2v+bv²−2av³=0;
x0=v/(1−bv+3av²).
```
The normalized target of the original map is (c/2,b,a). Choose it equal to s(1,2,−1). Substitution gives v=s(1+v²+v³) and differentiation gives x0=s v′(s).

The seven BCW moves preserve the original three inverse coordinates on the section of zero appended target coordinates: reversing each move subtracts only a product of two new outputs, both zero. Write the low map as f_low(X)=X+R2(X)+Bγ(X). On τ=1 the published homogenized lift inverse equations at this target are X+sR2+sBW=Y, W−sγ(X)=0, hence X=s^−1 f_low^−1(sY). Therefore the first coordinate of the deformed inverse of I+sH24 at ξ24 is x0/s=v′(s). Since ξ24 lies in E, every deformed inverse coefficient lies in E by preservation of the four linear forms, and the first coordinate of the inverse of I+s h at ξ is still v′(s).

Formal Lagrange inversion gives
```
[s^r]v′(s)=[v^r](1+v²+v³)^(r+1).
```
For every r≥2, write r=2a+3b with a,b≥0 and a+b≤r+1 (choose b=0 or b=1 according to parity). Thus the coefficient is strictly positive.

**3. Literal Laplacian evaluation.** In (x,y) coordinates Δ=2Σ_j ∂x_j∂y_j. The polynomial P is linear in y, so Δ^m P^(m+1) is itself linear in y. Also ∂u1+i∂w1=∂y1, which at y=e1 evaluates exactly that linear function.

By [Zhao's Theorem 3.4, equation (3.8)](https://arxiv.org/pdf/math/0409534#page=12), the inverse of I−s∇P is
```
I + Σ_(m≥0) s^(m+1) ∇(Δ^m P^(m+1))/(2^m m!(m+1)!).
```
Project to the first x-coordinate at z*. It is exactly v′(s) from step 2, since the conjugate inverse first block does not depend on the second target block. The coefficient extraction of step 2 and the derivative-as-value identity now give the displayed formula. Positivity for all m≥1 proves the assertion.

## Exact finite replay (not the all-order argument)

This dependency-free JS checks the first 21 inverse coefficients of the literal 49-monomial h; scale coefficient r by 6^r. The binomial/multinomial reasoning above, not this finite check, gives every r.

```js
const H=[[[3,10,12,19],[-6,16,19,19],[-9,18,19,19]],[[18,0,19,2],[-6,7,8,19],[18,13,19,19],[-18,19,5,4]],[[-6,7,9,19],[6,14,19,19],[24,1,1,19],[18,17,19,19],[-6,19,3,4],[-6,19,5,6]],[[-6,11,12,19],[-6,15,19,19]],[[18,1,1,19],[6,17,19,19]],[[6,18,19,19]],[[18,1,19,2],[-6,1,19,4]],[[6,0,1,19]],[[36,0,19,2],[-18,0,19,4],[-18,19,2,5]],[[-6,0,19,6],[42,1,1,19],[-6,19,2,3]],[[6,0,19,2]],[[6,1,1,19]],[[6,0,0,19]],[[12,0,7,2],[-6,0,7,4],[2,0,8,1],[-24,0,1,1],[-6,7,2,5],[18,1,1,5]],[[-6,0,7,6],[6,0,9,1],[42,7,1,1],[-6,7,2,3],[18,1,1,3],[18,1,2,5],[-6,1,4,5]],[[-6,0,0,11],[-6,12,1,1]],[[3,0,0,10],[3,0,12,2]],[[-6,0,1,2]],[[-6,0,0,1]],[]];
const C=[Array.from({length:20},(_,i)=>i===0||i===19?1n:i===1?2n:i===2?-1n:0n)];
function coeff(r) {
 let A=Array(r+1).fill(0n);A[0]=1n;
 for(let j=0;j<r+1;j++) A=A.map((x,i)=>x+(i>=2?A[i-2]:0n)+(i>=3?A[i-3]:0n));
 return A[r];
}
for(let r=1;r<=20;r++) {
 C.push(H.map(ts=>-ts.reduce((s,[c,i,j,k])=>{
  let v=0n;
  for(let a=0;a<r;a++)for(let b=0;b<r-a;b++)v+=C[a][i]*C[b][j]*C[r-1-a-b][k];
  return s+BigInt(c)*v;
 },0n)));
 if(C[r][0]!==6n**BigInt(r)*coeff(r)) throw Error("coefficient "+r);
}
const fact=n=>{let q=1n;for(let k=2;k<=n;k++)q*=BigInt(k);return q;};
console.log(Array.from({length:6},(_,j)=>{let m=j+1;return String(2n**BigInt(m)*fact(m)*fact(m+1)*coeff(m+1));}));
```

## Review and provenance

The fixed-point proof is an extension of [the full 40-variable every-order result](https://github.com/eliottcassidy2000/each-problem/commit/e189b501933e2d64ad4cfdc4a46130172e8968cf). The internal independent reviewer rederived the reciprocal root, scaling, formal inversion, sign and gradient projection from scratch and reported no gap. In a separate fresh sparse BigInt rational polynomial engine the reviewer expanded the underlying 3-variable F and found determinant −2, applied all seven BCW transformations, established the identity linear part and equality with Bγ coefficient by coefficient, checked that the resulting homogeneous 24-coordinate H matches the pinned source's entire 54 monomials, and verified the four linear conserved identities exactly. The 20-coordinate literal coefficient replay above was independently run in the parent calculation. The dependency on Zhao is the published theorem cited, not an unverified new theorem.

Earlier sources retain credit for the original counterexample and the dimension compression. This entry contributes the explicit fixed-point closed formula at **every** positive order, with no new priority or dimension-minimality assertion. It does not solve the planar Jacobian conjecture, or primitive-recursive decision for arbitrary rational cubics.
