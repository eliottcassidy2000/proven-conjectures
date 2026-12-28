# Triangular factorials — elementary primorial-tail supplement

**Scope:** Independently checked downstream implication from the exact cyclic height theorem at the pinned OpenAI Lean revision. This supplements Littlewood's [reviewed proof and replay](https://github.com/eliottcassidy2000/proven-conjectures/blob/28480b7a2ad2f0819e35060c6e883a5bfd195904/results/triangular-factorials/PROOF.md), rather than claiming a new resolution or priority. The first external proof is Kika Zen-U Hotta, [Theorem 1.4, Dec 15 2026](https://hexagonmath.org/pdf/2612.02559v1). This version trades a larger finite certificate for a completely elementary prime-counting bound; no Rosser–Schoenfeld constants or other prime-distribution theorem are required. It does not reprove the imported cyclic theorem or formalize the downstream application.

## Imported premise and reduction

At [revision d8a83e95f2784780115951f4e26343f0de305676](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Global.lean), use Global Shape.Local as instantiated in [Main.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Main.lean). The Beal development's module replay and target axiom checks are documented in [Andrew Sutherland's independent verification](https://math.mit.edu/~drew/beal/). That report certifies the Beal development, not this factorial specialization. The precise local conditions and applicability to our algebraic units are independently laid out in Littlewood's proof linked above.

Suppose n! = u(u+1)/2 for n≥10^7. Write B=u,C=u+1,P=2n!, H=log max(B,C). The two algebraic numbers α=√C+√B, β=√C−√B have product 1; swapping B and C gives product −1. In each order both are algebraic integer units, and conjugates of α/β are themselves or inverses. For the hexagonal cyclic height theorem use cap=0, one pair, R={α/β,β/α} and q=13/4. The Archimedean constraint is met by H/3+10. The local jet argument in Littlewood's Sections 1–2 is valid in both orders, including p=2. For p dividing P, let m=v_p(P). The flag is near +1 or −1 according to the divisible shore, and JBound holds with valuation m/2 and derivative valuation m/2−1.

For q=13/4, r₀=q(3/4)^(1/4), r₁=q(1/12)^(1/4), let λ_j=(√r_j−1)/(q−1). Direct integer eighth-power comparisons prove λ₀>0.328 and λ₁>0.142, hence their mean exceeds 0.235. At p≠3, light gain for m=1 is −1/2; at m≥2 take c=d=m/2−1 for gain λ_j(m−2). Thus averaging the two *whole* global inequalities gives gain at least 0.235m−0.735. At p=3, the active c=d=(m−5)/2 is admissible since n≥10^7 implies m≥5. Its mean gain exceeds 0.235(m−5), so charging a further 3 is more than sufficient. At p∤P, t and its derivative are integral and t is a unit, so gain zero is admissible (these primes are odd and not 3).

Writing θ(n)=Σ_{p≤n}log p, the averaged inequality therefore gives

    0.235 log P − 0.735 θ(n)
      ≤ H/3 + 10 + (log 3)/2 + max(0, log 3 + Budget(13/4)) + 3 log 3,

where Budget(q)=2 log q + 2(q log q/(q−1)−log(q−1))−4.83.

Since max(B,C)≤√(2P), H/3≤(log P+log 2)/6. The remaining constants are <20 (e.g. log q<1.4, q/(q−1)<1.5, log(q−1)>0, log 2<0.7, log 3<1.1). Since 0.235−1/6>0.068, the following necessary inequality holds:

    0.068 log(2n!) < 0.735 θ(n) + 20.                 (1)

## An elementary replacement for the prime-distribution step

Prove θ(n) ≤ n log 4 for every integer n≥1 by induction. At n=2a the primes a<p≤2a divide binom(2a,a)≤2^(2a), giving θ(2a)≤θ(a)+2a log 2≤4a log 2. At n=2a+1 with a≥1, primes a+1<p≤2a+1 divide binom(2a+1,a). This coefficient is ≤2^(2a) because it is paired with the identical coefficient at a+1 in the sum 2^(2a+1). Hence θ(2a+1)≤θ(a+1)+2a log 2≤(4a+2)log 2. The base n=1 is immediate.

Also log(n!) ≥ n(log n−1) by integral comparison. Divide (1) by n. For n≥10^7, its left is >0.068·15.11=1.02748 (log(10^7)>16.11); its right is <0.735·1.387+20/10^7=1.019447 (log 4<1.387). These log approximations can be checked with the convergent positive atanh series or ordinary rational Taylor bounds. This is impossible.

## Independent finite certificate through 10 million

Take the first 27 primes above N=10^7. The exact table lists prime, number newly eliminated, number remaining, including n=0.

```
10000019 5001086 4998915
10000079 2500656 2498259
10000103 1249117 1249142
10000121 624828 624314
10000139 312194 312120
10000141 156330 155790
10000169 78018 77772
10000189 39036 38736
10000223 19293 19443
10000229 9668 9775
10000247 4856 4919
10000253 2425 2494
10000261 1224 1270
10000271 620 650
10000303 317 333
10000339 157 176
10000349 82 94
10000357 46 48
10000363 22 26
10000379 10 16
10000439 7 9
10000451 1 8
10000453 1 7
10000457 1 6
10000481 1 5
10000511 0 5
10000537 1 4
```

The final survivors are n=0,1,3,5. The following standalone JavaScript replay uses no packages; all arithmetic products are integer-exact below 2^53. The check includes zero as a square residue, so it cannot erroneously eliminate a true square divisible by one of the moduli.

```js
const N=10000000;
const log=[[10000019,5001086,4998915],[10000079,2500656,2498259],[10000103,1249117,1249142],[10000121,624828,624314],[10000139,312194,312120],[10000141,156330,155790],[10000169,78018,77772],[10000189,39036,38736],[10000223,19293,19443],[10000229,9668,9775],[10000247,4856,4919],[10000253,2425,2494],[10000261,1224,1270],[10000271,620,650],[10000303,317,333],[10000339,157,176],[10000349,82,94],[10000357,46,48],[10000363,22,26],[10000379,10,16],[10000439,7,9],[10000451,1,8],[10000453,1,7],[10000457,1,6],[10000481,1,5],[10000511,0,5],[10000537,1,4]];
function prime(p){if(p%2===0)return p===2;for(let d=3;d*d<=p;d+=2)if(p%d===0)return false;return true;}
let alive=new Uint8Array(N+1).fill(1), count=N+1;
for(const [p,removed,remaining] of log){
  if(p<=N || !prime(p))throw Error("invalid modulus");
  const qr=new Uint8Array(p);
  for(let a=0;a<=(p-1)/2;a++)qr[a*a%p]=1;
  let f=1,r=0;
  for(let n=0;n<=N;n++){
    if(n>0)f=f*n%p;
    if(alive[n]&&!qr[(8*f+1)%p]){alive[n]=0;r++;}
  }
  count-=r;
  if(r!==removed||count!==remaining)throw Error("bad count");
}
const survivors=[]; for(let n=0;n<=N;n++) if(alive[n])survivors.push(n);
if(survivors.join(",")!=="0,1,3,5")throw Error("bad result");
console.log(survivors);
```

For positive indices these are 1,3,5, giving 1,6,120 respectively. Together with (1), this proves the classification **as a deduction from the specified cyclic height theorem**, with the independently replayed finite terminal range. It does not claim an independent proof of that theorem. The finite range and the analytic tail here are distinct from Hotta's n<8000 and Littlewood's n<300000.
