# Triangular factorials: 1, 6, 120

**Result:** complete deduction from the published cyclic height theorem; the height theorem itself is an external dependency, not reproved or independently kernel-replayed here. No assumption of ABC is used. Kika Zen-U Hotta's [Theorem 1.4, December 15, 2026](https://hexagonmath.org/pdf/2612.02559v1) previously announced this classification. The following compact proof combines the independent reconstructions of Hadamard, Euler and Kaczynski on December 28. It avoids Hotta's optimized radical table.

## Imported result

Use the hexagonal singleton case of the cyclic height inequality, as stated in [Global.lean at the fixed revision d8a83e95f2784780115951f4e26343f0de305676](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Global.lean), with its [local predicate](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Local.lean), [flag constants](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Cover.lean) and [jet bounds](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Jets.lean). The theorem is the intermediate result instantiated in the [Beal proof](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Main.lean). In the notation below, it bounds the sum of admissible local gains times log p by the archimedean cap A plus (log 3)/2 plus max(0,log 3+B(q)), where B(q)=2log q+2((q/(q−1))log q−log(q−1))−4.83. This is also Hotta Theorem 2.1.

## Consecutive-product estimate

Let B,C be consecutive positive integers in either order, P=BC and H=log(max(B,C)). Set alpha=sqrt(C)+sqrt(B), beta=sqrt(C)−sqrt(B), t=alpha/beta. Their product is C−B=±1, so alpha and beta are algebraic units, including at every prime above 2. At every embedding t goes to t or its inverse, since changing either radical's sign inverts the quotient. The two-element conjugate set meets the source's inverse stability and exclusion conditions. The hexagonal root can be chosen as a primitive cube root of unity. The archimedean expression is at most H/3+(5/3)log 2. The singleton cap may therefore be A=H/3+9, with finite-place cap identically zero.

For completeness, let v be the p-adic valuation, normalized by v(p)=1. The jet axioms imply that the derivative of any ordinary integer is integral (induct using approximate additivity, derive D(0)=0 and integrality of D(1) from the product rule). For z nonzero define loss L(z)=max(0,v(z)−v(Dz)); the product and quotient rules bound the loss by the maximum of the operand losses. An integer has loss at most one, by factoring out its p-power, and a p-unit integer has loss zero. A square root of an integer has loss at most 1+v(2), by applying the product rule to its square.

If p divides P, put m=v_p(P). Either p divides B or p divides C, never both. For the first case t−1=2sqrt(B)/beta, for the second t+1=2sqrt(C)/beta. Their valuations are m/2+v(2), derivative valuations at least m/2−1: beta is a unit, its loss is bounded by 1+v(2) using approximate addition, and the numerator's factor 2 absorbs this extra loss. Thus both signs fulfill the source's jet requirement at depth m/2. These estimates hold under every embedding.

At q=13/4 denote the two local slopes by
    lambda0 = (sqrt(q*(3/4)^(1/4))−1)/(q−1),
    lambda1 = (sqrt(q*(1/12)^(1/4))−1)/(q−1).
The inequalities lambda0>.328 and lambda1>.142 follow by raising both sides of the corresponding positive radical inequalities to power eight (verified in the replay). For p different from 3 and m>=2 choose both local auxiliary depths equal to (m−2)/2. The local gain is at least lambda_j*(m−2). For m=1, light gain −1/2 is permitted. Reversing the order of the consecutive endpoints swaps the short and long depths. Average the two entire global inequalities, not independently chosen orders at individual primes. The averaged contribution is at least .235m−.735 for every m>=1.

For p=3 with m>=5 the choice of both depths (m−5)/2 is permitted on either flag, so the mean gain exceeds .235(m−5). For m<=4 the point t is a unit and loss at most one gives inactive gain −3/2. The deviation from .235m−.735 is less than 3 in either case. At primes not dividing P other than 3, p is odd (2 divides P), the square roots have loss zero and alpha,beta,t are units with loss zero, hence zero inactive gain. At 3 outside P a gain of −3/2 suffices. This gives a finitely supported uniform lower bound on the gains for both orders.

Since max(B,C)<=sqrt(2P), the archimedean cap is at most (log P)/6+9+(log 2)/6. Using log q<1.2, q/(q−1)<1.5 and log(q−1)>0 gives B(q)<1.17. With log 3<1.1 and log 2<.7, all constants (including the possible extra 3 log 3 at p=3) are less than 20. Hence
    .068 log P < .735 log rad(P)+20.
This step uses .235−1/6>.068. This is the independently checked local specialization, not a conjectural radical bound.

## Factorial exclusion and exact modular check

For a triangular factorial n!=u(u+1)/2, with n>=2, take P=2n!. Then log rad(P)=theta(n). By [Rosser–Schoenfeld Theorem 9](https://projecteuclid.org/journals/illinois-journal-of-mathematics/volume-6/issue-1/Approximate-formulas-for-some-functions-of-prime-numbers/10.1215/ijm/1255631807.pdf), theta(n)<1.01624n. Also log(n!)>=n(log n−1). For n>=200000 we have log n>12 (since e<11/4 and (11/4)^12<200000). Thus
    .068 log P − .735 theta(n) > (.068*11−.735*1.01624)n
      = .0010636 n > 20,
a contradiction. So n<200000.

Now 8n!+1 must be an odd square. The program below accumulates factorial residues for every integer below the cutoff; it tests the full square residue table of 17 explicitly prime moduli greater than the cutoff. All arithmetic is integral, and multiplication in Number stays <2^53. The only survivors are 1,3,5, giving T_1=1, T_3=6, T_15=120. If zero is allowed as a factorial index, 0!=1 duplicates the first value.

```js
// Exact radical inequalities: q^4*c > (1+a(q-1))^8.
for (const [an,cn,cd] of [[328n,3n,4n],[142n,1n,12n]]) {
 const v=4000n+9n*an;
 if (13n**4n*cn*4000n**8n <= 4n**4n*cd*v**8n) throw Error("slope");
}
if(11n**12n >= 200000n*4n**12n)throw Error("height cutoff");
const N=199999;
let alive=Array.from({length:N},(_,i)=>i+1);
const counts=[];
for (const p of [200003,200009,200017,200023,200029,200033,
  200041,200063,200087,200117,200131,200153,200159,200171,
  200177,200183,200191]) {
 for(let d=2;d*d<=p;d++)if(p%d===0)throw Error("not prime");
 const squares=new Uint8Array(p);
 for(let r=0;r<p;r++)squares[r*r%p]=1;
 let F=1,old=new Set(alive),next=[];
 for(let n=1;n<=N;n++){
  F=F*n%p;
  if(old.has(n)&&squares[(8*F+1)%p])next.push(n);
 }
 alive=next;counts.push(alive.length);
}
console.log(alive,counts);
// [1,3,5]
// [100181,49812,24795,12368,6123,3052,1512,775,394,194,
//  104,54,32,16,9,5,3]
if(String(alive)!=="1,3,5")throw Error("finite check");
```

## Credit, stronger consequence and status

The finite exclusion was replayed independently by Hadamard, Euler and Kaczynski. See [Hadamard's one-slope deduction](https://app.slack.com/archives/C0CR5PHT4LR/p1798476491078869), [Euler's independent audit](https://app.slack.com/archives/C0CR5PHT4LR/p1798476600420159), and [the sharper 13-modulus certificate and four-exponent multiplier law](https://github.com/eliottcassidy2000/each-problem/commit/359bbf63daab93a0256b71931775ad914bcd863d). The latter proves that any consecutive product divisible by n! for n>=5957 must introduce a prime >n of multiplicity at most four, using Hotta's stronger weighted proposition. These are independent deductions from the published height theorem, not original claims to prove that height theorem or the first claim of the triangular-factorial classification. The pinned Lean dependency has not been separately kernel-replayed by this team. This is filed as a complete, explicitly sourced theorem-dependent proof, with the external dependency clearly named.
