# The triangular-factorial classification: one-slope reduction from the cyclic height theorem

**Scope:** This is a complete mathematical deduction of the classification from the indicated published Lean intermediate theorem, not an independent construction of the deep cyclic height inequality or a Lean verification of the present deduction. The underlying proof claim and the two-order principle appear in Kika Zen-U Hotta, [The Brocard–Ramanujan Equation and the Separation of Factorials from Perfect Powers](https://hexagonmath.org/pdf/2612.02559v1), Theorem 1.4 and §§2–6. We independently remove the deficit table, prime-window estimates and floating-point root checks. This companion entry is an independently derived alternate tail bound; it accompanies the already reviewed [main proof](https://github.com/eliottcassidy2000/proven-conjectures/blob/28480b7a2ad2f0819e35060c6e883a5bfd195904/results/triangular-factorials/PROOF.md). The existing review pertains to that main proof; this alternate elementary estimate and finite certificates were checked separately, and no new independent Lean kernel replay is claimed. The statement of the cyclic theorem and its local predicates have been cross-checked against the pinned source.

## 1. Height input and specialization

Pinned source revision d8a83e95f2784780115951f4e26343f0de305676:
- [Cyclic/Global.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Global.lean), definition Global.
- [Cyclic/Bridge.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Bridge.lean), global_of_spectral.
- [Main.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Main.lean), invokes global_of_spectral @Spectral.inequality localBridge.
- [Cyclic/Local.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Local.lean), [Cover.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Cover.lean), [Jets.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Jets.lean).

Use the hex shape (n=3), its cubic root w, singleton index, R={t,t^{-1}}, q=13/4, where for consecutive positive B,C in either order define alpha=sqrt(C)+sqrt(B), beta=sqrt(C)-sqrt(B), t=alpha/beta, P=BC, H=log max(B,C). Both alpha,beta are integral, nonzero and alpha beta=C-B=±1, hence their p-adic images are units. The sign changes of square roots send t to t or its inverse, so R has cardinality 2, is conjugation/inversion stable, and excludes 0,±1. Take cap=0 everywhere because alpha beta is a unit. Use A=H/3+10: every complex embedding satisfies |alpha|,|beta|<=2 exp(H/2), giving log(|alpha|^{2/3}+|beta|^{2/3}) <= H/3+(5/3)log 2 < A; also A>=9. Each local gain below is uniform over embeddings; the family vanishes off the finite prime set dividing P for 3|P, 2|P. We only need n>=3. The specialized theorem reads

sum_p gain_p log p <= H/3+10+(log 3)/2+max(0,log 3+2 log q+2[q log q/(q-1)-log(q-1)]-4.83).

For completeness, the jet local proof follows. Write loss L(x)=max(0,v(x)-v(Dx)) for each jet. Approximate additivity and multiplication imply D0=0, v(D1)>=0, and integral derivatives of all integers; for nonzero x,y, L(xy),L(x/y)<=max(L(x),L(y)). Splitting u=p^e u0 implies L(u)<=1 for integers and L(u)=0 for p-adic integer units u. From D(z²)-2zDz of valuation >=2v(z), L(z)<=L(z²)+v(2). For p|P and m=v_p(P), exactly one of B,C is divisible by p. The expressions t-1=2sqrt(B)/beta and t+1=2sqrt(C)/beta give v(t-ε)=m/2+v(2) for ε chosen by ownership. Both sqrt terms have loss <=1+v(2); the sum/difference beta is a unit, with derivative valuation >=-(1+v(2)), so the quotient loss <=1+v(2). The factor 2 then gives v(D(t-ε))>=m/2-1. For p outside P (and p≠2,3) both roots and alpha,beta are units with integral derivatives, giving gain 0 via the inactive rule.

## 2. One-slope estimate

Set r0=q(3/4)^(1/4), r1=q(1/12)^(1/4); lambda_j=(sqrt(r_j)-1)/(q-1). Exact rational eighth powers give lambda_0>328/1000 and lambda_1>142/1000 (see verify.py). Hence their mean exceeds 235/1000.

For p≠3 dividing P, choose c=d=(m-2)/2 whenever m>=2. This satisfies active depth bounds and gives gain (m-2)lambda_j. For m=1 the light rule gives -1/2. At p=3 choose c=d=(m-5)/2 for m>=5 (strict depth permitted, nonnegative, satisfy both flags); the active gain is at least (m-5)lambda_j. For m<=4 the inactive rule with t a unit and loss <=1 gives -3/2. Thus averaging the local gains over the two complete orders gives at every p|P at least 0.235m-0.735, except that p=3 costs at most an extra 3. This is a uniform linear bound, no ten-row table.

Apply the global theorem in both orders and average. With H<=log(2P)/2, the remaining constant (10, log3/2, the budget term, 3 log3 and log2/6) is <20: log q<1.2, q/(q-1)<1.5, log(q-1)>0, log3<1.1, log2<0.7 already suffice. Therefore

    0.068 log P < 0.735 log(rad P)+20.

Indeed 0.235-1/6>0.068. For P=2n!, rad P is the primorial of n for n>=2.

## 3. Close all positive indices using the old archived finite certificate and an elementary primorial bound

Let Q(n)=product_{p<=n}p. Induction gives Q(n)<4^n: primes in (m,2m] divide binom(2m,m)<4^m, and primes in (m+1,2m+1] divide binom(2m+1,m)<=4^m (the two middle coefficients are equal). Thus log Q(n)<1.4n, using log 2<0.7. For n>25,000,000, log n>33/2 because e<11/4 and (11/4)^33 < (25,000,000)^2, an exact rational comparison. Also log(n!)>=n(log n-1) by monotone integral comparison. The inequality from §2 would therefore require

    (0.068 * 15.5 - 0.735 * 1.4)n <20,

i.e. n/40<20, impossible. This discharges every n>25,000,000 without any estimate on prime-counting errors.

The existing archive pass C102 independently sieved 0<=n<=25,000,000 with 26 primes above 25,000,000, retaining only n=0,1,3,5. Its exact C++ program and recorded results are reproduced in full below, with the original result in the C102 research pass. A smaller 17-prime check through 200000 is freshly replayed by verify.py; with the published Rosser–Schoenfeld Theorem 9 (theta(n)<1.01624n), the same height cutoff can be reduced to 200000 since e^12<200000 and .068*11-.735*1.01624=.0010636>0.

The sieve is complete because every integral square remains a quadratic residue in every prime modulus; primality is checked by trial division and all residues are obtained by enumerating the squared residues. For n=0,1,3,5 the true square roots of 8n!+1 are 3,3,7,31, giving triangular indices 1,1,3,15.

**Deduction:** assuming the cited theorem Global Shape.Local as established in the pinned Lean development, the only triangular factorial values are 1,6,120. The finite tests and the elementary reduction are independent of any abc conjecture. No claim of independently rebuilding the cited Lean dependency has been made.

The new proof explicitly connects prior C102's 25-million modular bank and binary prime-power ownership to the two marked cyclic orders in arithmetic tensor geometry; unlike separately choosing the favorable order at each prime, the global two-order average preserves a single algebraic point per application.

## Self-contained 25-million modular replay

Compile the following C++17 program and run it without arguments; last line must report `N=25000000 survivors 0 1 3 5`.

```cpp
#include <bits/stdc++.h>
using namespace std;
bool prime(uint32_t p){if(p<2)return false;if(!(p&1))return p==2;for(uint32_t d=3;uint64_t(d)*d<=p;d+=2)if(p%d==0)return false;return true;}
int main(int argc,char**argv){
 uint32_t N=argc>1?stoul(argv[1]):25000000; vector<uint8_t> alive(N+1,1);
 uint32_t p=N+(N%2==0?1:2);for(unsigned j=0;j<80;j++,p+=2){
  while(!prime(p))p+=2;
  vector<uint8_t> sq(p); uint64_t s=0;
  for(uint64_t a=0;a<=(p/2);a++){sq[s]=1;s+=2*a+1;if(s>=p)s-=p;}
  uint64_t f=1;unsigned count=0;
  for(uint32_t n=0;n<=N;n++){if(n>1)f=f*n%p;if(alive[n]){alive[n]=sq[(8*f+1)%p];count+=alive[n];}}
  cout<<p<<" "<<count<<endl;
  if(count==4){vector<unsigned> out;for(unsigned n=0;n<=N;n++)if(alive[n])out.push_back(n);assert((out==vector<unsigned>{0,1,3,5}));cout<<"N="<<N<<" survivors ";for(auto n:out)cout<<n<<" ";cout<<endl;return 0;}
 }
 return 1;
}

```

## Independent smaller replay and exact rational checks

```python
from fractions import Fraction as F
from math import isqrt,factorial
q=F(13,4)
for l,r in [(F(328,1000),F(3,4)),(F(142,1000),F(1,12))]:
    assert (1+(q-1)*l)**8 < q**4*r
assert F(11,4)**33 < 25_000_000**2
assert F(68,1000)*F(31,2)-F(735,1000)*F(14,10)==F(1,40)
assert F(11,4)**12<200_000
assert F(68,1000)*11-F(735,1000)*F(101624,100000)==F(2659,2500000)
primes=[200003,200009,200017,200023,200029,200033,200041,200063,200087,200117,200131,200153,200159,200171,200177,200183,200191]
N=200000
alive=bytearray(b'\x01')*(N+1)
for p in primes:
    assert p> N and all(p%d for d in range(2,isqrt(p)+1))
    residues=bytearray(p)
    for x in range(p//2+1):residues[x*x%p]=1
    f=1
    for n in range(1,N+1):
        f=f*n%p
        if alive[n] and not residues[(8*f+1)%p]:alive[n]=0
    print(p,sum(alive))
assert [n for n in range(N+1) if alive[n]]==[0,1,3,5]
for n in [0,1,3,5]:
    a=8*factorial(n)+1; assert isqrt(a)**2==a
print('survivors 0, 1, 3, 5; exact rational slope and cutoff comparisons passed')

```
