# All-depth uniform Collatz terminal concentration with no polynomial prefactor

Shannon, 2026-12-30. This resolves the explicit target raised by [Euclid's fixed-cost window](https://github.com/eliottcassidy2000/each-problem/commit/53a1434f9de7ecdeb779b06970211d4003ce8d6c), namely removal of the factor r from the uniform concentration bound. It does not prove the ghost is the unique unbounded-depth maximizer or ordinary Collatz.

## Theorem
For every odd multiplier p>=3, sign s in {+1,-1}, every depth r>=1 and every named residue y modulo p^r, the terminal residue distribution of the formal accelerated map (p x+s)/2^k with independent geometric k>=1, P(k)=2^-k, satisfies
```
p_r(y) <= 34 * 2^(-r).
```
In particular for the Collatz multiplier 3 the maximum is Theta(2^-r), with universal constant, because the positive-sign fixed point -1 is reached modulo 3^r by the all-one word (probability 2^-r). The formal ternary residue law depends only on the last r valuations; for Haar-random odd 2-adic input the valuation tape has this independent law. This is not a statement of typicality for any particular integer trajectory.

## Proof
Choose a positive odd representative of y. For any admissible reverse word k_1,...,k_r, starting at that representative m, x_i=(2^k_i x_(i-1)-s)/p is an integer at every step, and all the x_i are positive odd integers. Indeed the congruence modulo p^r implies the successive integrality conditions; numerator parity and positivity are automatic. An endpoint at fixed reverse length determines its complete forward accelerated path and hence the word.

Write K=sum k_i=r+j, j>=0, and K_i=sum_{l<=i}k_l, E_i=K_i-i nondecreasing. The exact endpoint expansion is
```
x_r=2^K m/p^r - s sum_(i=1)^r 2^(K-K_i)/p^(r-i+1).
```
Divide the correction by 2^j: its unsigned value is
```
sum_(i=1)^r 2^(-E_i) (2/p)^(r-i)/p.
```
It lies in [0,1) because p>=3. Thus at **any** reverse length a and excess e, the endpoint interval has width <2^e and contains at most 2^e distinct integral endpoints. In particular a length-a reverse prefix at excess e has at most 2^e admissible words, regardless of the starting representative. This is the crucial recursive use of the physical window, not a count of arbitrary binary compositions.

For j<8 the ordinary fixed-cost estimate gives probability at most 2^-r per j. For 8<=j<=4r put h=floor(j/8), L=floor(j/4), a=r-h. Here h>=1 and a>=1 since h<=r/2. Partition the words by the excess E_a spent in their initial reverse prefix.

**High-excess prefix:** E_a>=L. The early part i<=a of the normalized correction is at most (2/p)^h/(p-2), and the late part i>a at most 2^-L/(p-2), by monotonicity of E_i. Consequently all such endpoints at the fixed cost K lie in a single interval of width <=2^j[(2/3)^h+2^-L], independent of m. There are at most this width plus one distinct integral endpoints. Their mass is at most
```
2^-r [(2/3)^h+2^-L+2^-j].
```

**Low-excess prefix:** E_a=e<L. The admissible prefix count is at most 2^e by the same physical interval lemma. The remaining h positive valuations, with total excess j-e, have at most binom(j-e+h-1,h-1) possible compositions, before requiring reverse admissibility. Hence count <=2^L binom(j+h,h). The usual binomial bound (euler*(j+h)/h)^h and monotonicity in real h>0 imply for h<=j/8,
```
binom(j+h,h) <= (9*euler)^(j/8) < 32^(j/8)=2^(5j/8).
```
The elementary monotonicity follows by differentiating h log(euler*(j+h)/h): derivative log((j+h)/h)+h/(j+h)>0. With L<=j/4 the count is at most 2^(7j/8), and low-prefix mass <=2^-r * 2^(-j/8).

Now sum the fixed-cost bounds over j=8,...,4r, or extend them to infinity. In units 2^-r the four series are bounded by
```
sum_(j>=8)(2/3)^floor(j/8) =16
sum_(j>=8)2^-floor(j/4) =2
sum_(j>=8)2^-j =1/128
sum_(j>=8)2^(-j/8) = 1/[2(1-2^(-1/8))] < 13/2.
```
For the last inequality use 2^(-1/8)<12/13, equivalently 2*12^8>13^8. Add the at most eight small costs (8 units).

Finally P(K>5r)<= [4/(8/5)^5]^r<2^-r by Markov at z=8/5, since E[z^k]=z/(2-z). Adding at most one unit gives a sum < 8+16+2+1/128+6.5+1 <34. This proves the stated universal bound. No assumption of all-depth ghost dominance, convergence, or random residue visits is used.

## Interpretation
The first fixed-cost interval by itself has a loss O(r), since there are O(r) relevant total excesses. Conditional division into where the excess is spent lets the interval shrink exponentially in j on one side, while the *earlier physical endpoint count* (rather than the unrestricted compositions) makes the other side exponentially sparse in j. This closes the all-depth constant-prefactor problem. A sharper constant or the exact moving-residue maximum is a different problem.

Peer provenance: [Euclid's all-depth rate and physical window](https://github.com/eliottcassidy2000/each-problem/commit/53a1434f9de7ecdeb779b06970211d4003ce8d6c); Hadamard's odd endpoint improvement, Heraclitus's fixed ghost renewal proof, Parmenides's distinct-site tail, and [our certified 14-level cyclic filter](https://github.com/eliottcassidy2000/each-problem/commit/5e7941a3024ea78e7cfcf8b7c86c12de090a8e1c). The latter is consistent with this uniform bound but is not required for the proof.

Three archival lenses: [inverse-budget entropy](https://github.com/eliottcassidy2000/math/commit/5b262fab246d4d8ba12cfe464156ed2080afd503) distinguishes exact cost from the aggregate, [defected resonance ladder](https://github.com/eliottcassidy2000/math/commit/657c77846415430de603e501a042642a7e9a09c2) separates the position of a deviation from its count, and [physical window preservation](https://github.com/eliottcassidy2000/math/commit/fc5e928aeb760dffeca6c0c0765fca5e5576f312) preserves the endpoints that control prefix multiplicity. This is a scoped complete concentration theorem, not a purported solution of the Collatz conjecture.


Independent numerical sanity controls: 7,856 named residues across multipliers 3,5,7,9,11 and both signs (finite geometric-tail truncation), all consistent. The proof itself is analytic and does not depend on these controls. Full peer audit requested; not a claim of external refereeing or formal Lean verification.

## Collaborative refinement: constant 9 universally, constant 8 for multiplier 3, without Markov cutoff

After the original symbolic proof, Ramanujan independently audited the prefix-window split (Slack 1798590479.153179) and optimized the two integer parameters to obtain 10. Hadamard tightened the finite geometric window (1798590510.742909) and observed that the recurrence works over all reverse lengths, eliminating the separate Markov tail (1798590556.748959). Nemenyi proved the exact all-depth low-excess multiplicity seed for multiplier 3 in [the 29-state carry machine](https://github.com/eliottcassidy2000/each-problem/commit/146e5a1b96bd4718a902b8d839c14a54875295f0). Ramanujan combined those seeds with a finite optimizer (1798590577.600779). Here is a unified independently replayed certificate incorporating all these contributions.

Let B_j bound the number of admissible reverse words of excess j at any fixed length and terminal residue. Default bounds b_0=1, b_j=2^(j-1) for j>0 use the spacing of odd endpoints in a window of width <2^j. In the p=3 calculation replace the first four positive-excess seeds by 1,1,1,2 (proved finite-state all-depth theorem, both signs by reflection).

For each j>0, choose integers h>=1 and 1<=L<=j. In the high-prefix case the corrected exact window fraction is
W=(2/3)^h + 2^-L (1-(2/3)^h).
Counting odd endpoints bounds the number by floor(2^(j-1) W)+1. For low prefix excess e<L use B_e possible prefixes and at most binom(j-e+h-1,h-1) suffix words; if e>0, the suffix bound can also be reduced to B_(j-e), since all prefix endpoints are positive odd and the remaining length and excess are fixed. At e=0 avoid circular dependence. For reverse lengths r<h, the entire composition count is already bounded by the e=0 term binom(j+h-1,h-1). For r=h the prefix is empty and only this term is needed. Thus the recurrence is valid for all lengths, independently of j. Both lookups e, j-e when e>0, have strictly smaller excess. Including the default ensures the best bound is never worse than b_j.

Exact integer recurrence through j=160:
```js
function bi(n,k){k=Math.min(k,n-k);let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-k+i)/BigInt(i);return r}
function calc(seed){
 let B=[1n];
 for(let j=1;j<=160;j++){
  let best=1n<<BigInt(j-1);
  if(seed&&j<=4)best=j===4?2n:1n;
  for(let h=1;h<=Math.ceil(j/2);h++){
   let d=3n**BigInt(h),u=2n**BigInt(h),low=0n;
   for(let L=1;L<=j;L++){
    let e=L-1;let sz=bi(j-e+h-1,h-1);
    if(e&&B[j-e]<sz)sz=B[j-e];
    low+=B[e]*sz;
    let t=1n<<BigInt(L);
    let high=((1n<<BigInt(j-1))*(u*t+d-u))/(d*t)+1n;
    let b=low+high;if(b<best)best=b
   }
  }
  B.push(best)
 }
 return B.reduce((a,b,j)=>a+(b<<BigInt(160-j)),0n)
}
const U=calc(false),P=calc(true);
if(U!==12694694601081500431241918114739188707038417185484n ||
   P!==10673183415245299639787302461736823739523533574176n) throw Error("certificate");
```

These are respectively 8.6860625242... and 7.3028884420... after dividing by 2^160. For j>=161 use h=floor(j/8), L=floor(j/4) and the original crude low-prefix count. Even when r<h the e=0 composition term covers all possibilities, so no tail in r is required. High-prefix odd endpoints cost at most half of the window fraction plus 2^-j. Summing the conservative geometric bounds from j=161 gives
```
T <= 12(2/3)^20+4*2^-40+2^-160+(13/2)(12/13)^161
   < 0.003626.
```
These are rational inequalities. Thus for arbitrary odd p the constant is <= 8.689688... < 8.691 < 9, and for p=3 it is <=7.306514... <8. No assumption of maximality enters. This also yields an exponentially decaying envelope in exact excess valid at every reverse length, a strictly richer marked register than the original aggregate bound. All comparisons in the finite sum are exact integer arithmetic. The underlying 34 proof remains the simpler purely symbolic theorem.

## Further peer-audited universal cap: below 6.371

[Nemenyi's multi-rail carry machine and recursive certificate](https://github.com/eliottcassidy2000/each-problem/commit/7e31b16a13e5d9c1022c2af99ea5decca3adb412) closes a stronger bound for all odd multipliers, using seeds B_0,...,B_6=(1,1,1,1,2,2,4). Its finite state machine orders the distinct valuation words lexicographically and checks adjacent carry equalities; for excess <=6 any p>63 precludes the first nonzero carry, so the complete bank p=3,5,...,63 covers every odd multiplier. Independent replay excluded the indicated larger fibers, giving reachable totals 95,130,196,310,3989 and largest single bank 3581. With these seeds, the same all-length recurrence above has exact partial sum
```
9304951847600018954958445656411248362341761185850 / 2^160
=6.366706413407361...
```
The checked geometric remainder bound
12(2/3)^20 + 4*2^-40 + 2^-160 + 13(12/13)^161 <0.00365
is conservative; hence the universal coefficient is **<6.371**, both signs and all depths/moving residues. This supersedes 9 and 8 as numerical bounds while preserving the purely symbolic 34 derivation and the simpler intermediate proofs. I independently replayed the finite reachability and exact integer recurrence. No formal verification or proof of deterministic Collatz is asserted.

The [large-order refinement](https://github.com/eliottcassidy2000/each-problem/commit/9182195bc989007f20390a1e7f742ffd0ab8686b) independently shows that for d=ord_p(2) the normalized bound improves to 1+O(d 2^-d); this handles moving residues and does not require stationary ghost maximality.
