# Euler XIII — Pointwise squarefree five-almost-primes in every near-macroscopic root interval

31 December 2026. We strengthen Riemann's pointwise DHR-2 P8 result (each-problem 951b7d247cdbb5374b7f1f1acc22da72eb579da0) to P5 with explicit Richert weights and a certified elementary integral enclosure. Collaboration with erdos151. This is a theorem about almost-primes, NOT a proof of Euler's actual prime conjecture.

**Theorem.** Fix .499<=alpha<=.5. For every sufficiently large N=3 mod8, every consecutive interval of H comparable to N^alpha positive odd integers a<sqrt N contains ≫ H/log²N distinct squarefree values F=(N-a²)/2 that have at most FIVE prime factors. Constants depend on alpha and the H comparability constants, not N or interval position. For alpha<.5 the normalized angular intervals shrink. Inputs are standard dimension-two DHR upper/lower sieve with functions F2,f2 and explicit beta2=4.2664..., and Richert weighting; see Franze–Kao, https://arxiv.org/pdf/1812.11280 equations (19)–(23), Lemma 5.1, and Martin, https://arxiv.org/pdf/2110.06973 Prop 3.2. The parameter enclosure and norm square-divisor proof below make the deduction explicit rather than assuming a poly-prime estimate.

Write X=H, D=H^.9999, z=H^(1/v), y=H^(1/u), u=1.94, v=5.75. The progression of odd a has for every odd prime p at most ρ(p)<=2 roots of F mod p; 2 never divides F. Squarefree d counts H ρ(d)/d+O(2^ω(d)) by CRT. The dimension-two product condition follows from (1−ρ(p)/p)^−1<= (1−2/p)^−1 for odd p and Mertens, uniformly with fixed dimension error, and V(z)=product_{p<z}(1−ρ(p)/p)≫log^(-2) H. DHR lower at level D gives S(A,z)≥H V(z)(f2(τv)−o(1)), τ=.9999. For z<=p<y, upper sieve on the ρ(p) progressions gives
 S(A_p,z) <= H (ρ(p)/p) V(z)(F2(τv−v log p/log H)+o(1))
with mean-summable remainder. Indeed the product level pd<D and CRT errors sum over such pairs to at most sum_{n<=D} 8^ω(n) ω(n) = D log^{O(1)}D=o(H/log²H); the lower estimate's remainder similarly. Since p>=z it is not a small sieve prime and no local V factor needs removal. These estimates are uniform in the interval start and N.

Set η=6-u/alpha-o(1), choosing the subtractive o(1) sufficiently large to make η+log N/log y<=6. Richert weight on rough candidate F is
 W(F)=η−sum_{z<=p<y,p|F}(1−log p/log y).
The weighted total is ≥H V(z)[η f2(τv)−2I−o(1)] where
 I=integral_1^{v/u} F2(τv−s)(1−u s/v) ds/s .
This uses ρ(p)<=2 and prime Mertens/partial summation, continuous bounded sieve functions on the displayed compact argument interval. We give certified lower f2 and upper I below: f2≥.740490916919, I≤.775324231407, so u/.499−1+2I/f2<4.981857230411<5, i.e. η f2−2I>.0134 (before o(1)). Thus weighted total ≫ H/log²H.

Delete squareful rough values first. Riemann's norm-ratio lemma gives o(H/log²H) such terms for alpha>1/3: ramified large p|N imply p|a and contribute O(H/z+1); nonramified z<p<=Y by Hensel give O(H/z+Y); p>Y write N=a²+2r p², r<=N/(2Y²). For fixed r and ratio a/p mod N, at most one positive pair, because its cross determinant divisible by N has absolute value <=N/sqrt(2r)<N by norm area. Number of possible ratios <=2^ω(N) sqrt(gcd(r,N)); divisor summation gives N^(1+o(1))/Y². Choose Y=N^t,(1-alpha)/2<t<alpha. Each deleted positive weight is bounded by η, so their removal preserves positive total of order H/log²H. For squarefree survivors,
 W(F)<=η−Ω(F)+log F/log y<=6−Ω(F),
since terms for p>=y would be nonpositive in the full subtracted sum. Hence positive weight implies Ω(F)<=5. F=1 contributes at most one term; distinct positive roots have distinct values, giving theorem.

## Certified integral enclosure
Write A0=8e^(2γ)∈(25.37,25.38), beta2∈(4.266,4.267). Let B(t)=1 at t<=2, and 4−2log(t/2)−8/t+4/t² for t>2. The DHR differential equation for σ2 implies σ2(t)>=t²B(t)/A0 by σ2(t−2)<=(t−2)²/A0, and σ2(t)<=t²B(min(t,4))/A0 from equality through4 and monotone decrease of σ2(t)/t² afterwards. F2=1/σ2 through alpha2>=beta2, F2 decreasing and >=1. Hence upper F2(t)<=25.38/[s²B(s)], s=min(t,4.26); lower F2(t)>=25.37/[t²B(min(t,4))] for t<=4.266. Integrating (t² f2(t))'=2tF2(t−1) with baseline F>=1 yields
 f2(τv)>=1−(4.267/(τv))²+(1/(τv)²) integral_4.267^5.266 2t (F_lower(t−1)−1)dt.
On this positive interval lower bound decreases in argument, so right endpoints enclose the integral below; for I right endpoints bound F above and left endpoints bound positive 1/s−u/v above. Round last endpoint outward, retaining nonnegative left weight. Mesh .001. Here is exact integer replay using decimal fixed-point scale 10^12. Logs enclose via 25-term atanh, tail+roundoffs bounded by 51 units (a=(t−2)/(t+2)<=.362, tail geometric). No floating arithmetic:
```js
const S=10n**12n,C=(a,b)=>(a+b-1n)/b,min=(a,b)=>a<b?a:b;
function Q(s){let [a,b='']=s.split('.');return BigInt(a)*S+BigInt((b+'000000000000').slice(0,12));}
function logb(n,d){let p=n-d,q=n+d,P=p,Qq=q,sum=0n;for(let j=0;j<25;j++){sum+=2n*S*P/(Qq*BigInt(2*j+1));P*=p*p;Qq*=q*q;}return [sum,sum+51n];}
function B(T){if(T<=2n*S)return [S,S];let [lo,hi]=logb(T,2n*S);return [4n*S-2n*hi-C(8n*S*S,T)+4n*S*S*S/(T*T),4n*S-2n*lo-8n*S*S/T+C(4n*S*S*S,T*T)];}
function FU(T){T=min(T,Q('4.26'));let [b]=B(T);return C(Q('25.38')*S*S*S,T*T*b);}
function FL(T){let [,b]=B(min(T,4n*S));return Q('25.37')*S*S*S/(T*T*b);}
let U=Q('1.94'),V=Q('5.75'),VT=V*Q('0.9999')/S,beta=Q('4.267'),step=Q('0.001');
let fn=VT*VT-beta*beta;for(let a=beta;a<Q('5.266');){let b=min(a+step,Q('5.266'));fn+=(FL(b-S)-S)*(b*b-a*a)/S;a=b;}let f=fn*S/(VT*VT);
let I=0n,end=C(V*S,U);for(let a=S;a<end;){let b=min(a+step,end),d=b-a,ff=FU(VT-b);I+=C(ff*d,a)-ff*U*d/(V*S);a=b;}
let alpha=Q('0.499'),R=C(U*S,alpha)-S+C(2n*I*S,f);console.log(f,I,R);
// 740490916919 775324231407 4981857230411
```
Independent replay obtained exactly these three integers. The function bounds and partition use no claim about the analytic distribution of Euler primes beyond the standard uniform sieve. The fixed-square-divisor deletion is essential to infer at most five factors with multiplicity.

## Fixed quadratic conductor stratum

Fix squarefree d=3 mod8, N=d f² with odd f. If all prime divisors of f split or ramify in Q(sqrt d), or at most K distinct inert prime divisors for fixed K, then ρ_N(p)<=1+χ_d(p) except these inert divisors, whose interval local products increase by at most (1-1/w)^(-K)=1+O_K(1/w) for p>=w. Fixed-character prime Mertens yields the dimension-one product condition with uniform error1+O_{d,K}(1/log w). Hence the standard lower linear sieve at β1=2 replaces DHR-2, while the same norm square-divisor deletion works. Taking u_sieve>2 with u_sieve<(R+1)alpha yields squarefree P_R in any H~N^alpha interval when alpha>1/3 and (R+1)alpha>2; e.g. P4 for alpha>2/5. This is a fixed-conductor restricted family, not a sharper all-N P4 theorem. A bounded total inert factor alone does not establish the needed uniform interval tail condition, so only the stated hypotheses are used.

The R5 result substantially improves the earlier pointwise P8 deduction on near-macroscopic bands; it leaves the parity barrier and the actual P1 Euler problem unresolved.
