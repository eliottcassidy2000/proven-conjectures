# Analytic three-speed measure gap: a cubic sign approximation and four explicit intervals

This replaces the finite resonance bank of the [reviewed three-speed threshold-1/4 theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/8afe12877e691073b486aed4406bd671e097a7f4) (95,826 cards) and the subsequent [degree-five improvement](https://app.slack.com/archives/C0CR5PHT4LR/p1798702149297919) (46 cards) by a hand-verifiable cubic approximation. The original theorem and prior authors retain credit. No assertion about unrestricted Lonely Runner or a different threshold is made.

**Theorem.** For three distinct positive integer speeds, divide out their common gcd. The simultaneous safe measure at threshold 1/4 is zero exactly for the primitive set {1,2,3}. All other primitive triples have measure at least 1/28, with equality exactly for {1,6,7}. The proof below avoids a computer-assisted finite residual census; it uses the earlier analytic additive-return formula, one cubic Fourier polynomial, and four explicitly checked intervals.

## 1. Elementary prior reductions

Set X(t)=2*1[||t||>=1/4]−1 = −sgn(cos(2pi t)), ignoring boundary points of measure zero. Write M=(1+P+T)/8, where P is the sum of its three pair correlations and T= integral X(at)X(bt)X(ct); each individual mean is zero. The pair formula for gcd-reduced speeds a',b' is chi4(a')chi4(b')/(a'b') if both odd and zero otherwise, by the odd Fourier coefficients −2 chi4(k)/(pi k) of X (chi4 is the mod-four character). For distinct speeds its absolute value is <=1/3.

If there are three odd speeds, the half-turn translation makes T=0. At most two pair correlations are negative, so M>=1/24. If there is just one odd speed, again T=0 and only the even-even pair can contribute, giving M>=1/12. All-even is impossible for a primitive triple. If any pair has gcd d>1, condition on its common phase dt. The third speed is coprime to d since the triple is primitive. Its d preimages run through an equally spaced half-circle test; its safe fraction is 1/2 a.e. for even d and at least (d−1)/(2d) for odd d. The safe pair has measure >=1/6, hence M>=1/12 for even d and >=1/18 for odd d>=3. These are all strict above 1/28.

The [analytic additive-return formula](https://github.com/eliottcassidy2000/proven-conjectures/commit/4e563fb1566e4f0b0ecd31b73da97aa57cb985f1), proved by the two triangle tents and periodic Bernoulli sampling, settles the additive case: the claimed unique zero and equality are attained there, with strict gap for all other additive triples.

We are left with a nonadditive, pairwise coprime triple of two odds and one even. If a ratio-three pair is present, its coprimality forces {1,3}. Their positive-measure safe interval is [5/12,7/12], length 1/6. The remaining even speed e is >=6 (2 and 4 are additive). For any interval of length L, the measure satisfying the e-speed half-circle is at least L/2−1/(4e): a primitive of its centered square sign has oscillation 1/(2e). Thus M>=1/12−1/(4e)>=1/24. We may now exclude ratio-three pairs. Write the odd speeds a<b and even e. Necessarily b>=5, e>=2, and the only potentially negative pair correlation is P=chi4(a)chi4(b)/(ab). Thus P>=−1/7, and P>=−1/11 except for the odd pair {1,7}.

## 2. The cubic, and a sharp error-overlap correction

Put
```
p(z) = (11/12)(2z−z³),
F(t) = −p(cos(2pi t)).
```
The polynomial is odd and positive on z∈(0,1]. Its maximum there occurs at sqrt(2/3) and has square 242/243<1. Hence |F|<=1 and it has the same sign as X(t). Write g(t)=1−X(t)F(t)=1−|F(t)|, so 0<=g<=1. Its mean is
```
mu = 1−22/(9pi) < 2/9
```
using pi<22/7 and the elementary means |cos|=2/pi, |cos|³=4/(3pi).

The critical gain over a naive one-sided L1 error is to retain TWO pair overlaps. Since g_a=g(at), etc,
```
|T − E F(at)F(bt)F(et)|
 <= E[1−(1−g_a)(1−g_b)(1−g_e)]
 <= 3mu − E[g_a g_b] − E[g_b g_e].
```
Indeed the third pair term dominates the triple term pointwise because 0<=g<=1. We do not assume independence or approximate phase mixing.

The cosine coefficients of p(cos(theta)) are C1=55/48 on cos(theta) and −C3=−11/48 on cos(3theta). Using convolution with the odd Fourier coefficients of X gives every nonconstant Fourier coefficient of the even-frequency error g exactly:
```
g_hat(2l)=(-1)^l beta_l,
beta_l = 11/(24pi) * [5/(4l²−1) + 3/(4l²−9)], l>=1.
```
All odd coefficients vanish. Derivation: in g=1−XF only frequencies k=±1,±3 of F contribute. Pairing +k and −k in the convolution gives 2k/(4l²−k²), and the mod-four character contributes the displayed alternating sign. The coefficients beta_l are positive and strictly decreasing: the bracket for l=1,2 is 16/15,16/21 respectively; thereafter both denominators are positive and increasing. They are O(l^-2), so the pair Fourier computations converge absolutely.

For coprime speeds u,v,
```
E[g(ut)g(vt)] = mu² + 2 sum_(k>=1) (-1)^((u+v)k) beta_(uk) beta_(vk).
```
If both odd, this is at least mu². If of opposite parity, the alternating series and monotonicity bound it below by mu²−2 beta_u beta_v. Therefore the two retained overlaps give
```
|T−T_F| <= 3mu−2mu² + 2 beta_b beta_e
         <= 46/81 + 2 beta_5 beta_2
         < 4/7.
```
All constants are elementary rational inequalities: beta_2=22/(63pi), beta_5=1034/(27027pi). Using pi>3, the last term is at most 2·22·1034/(189·81081), which is strictly smaller than 4/7−46/81=2/567 because 12,898,116<15,324,309. The function 3mu−2mu² is increasing over the relevant range. This is an exact overlap correction, not an approximate numerical optimization.

## 3. The signs of the remaining cubic resonances

The Fourier support of F is just ±1 and ±3, with coefficients −C1/2 at ±1 and +C3/2 at ±3. The smoothed triple T_F therefore sums only full-support odd relation vectors with magnitudes in {1,3}. Nonadditivity rules out all magnitudes one. All magnitudes three would reduce to that same forbidden additive relation.

A single primitive line of such relations has only its two signs in this box (because some coordinate has magnitude three). There are two cases:
- magnitudes (1,1,3) in some order: T_F=+C1² C3/4, explicitly NONNEGATIVE;
- magnitudes (1,3,3): T_F=−C1 C3²/4, whose magnitude is 6655/442368 <4/77.

If no relation exists, or the only line has type (1,1,3), the bound T>−4/7 gives M>1/28 even at the worst pair P=−1/7. If type (1,3,3) and P>=−1/11, the lower bound T>−4/7−4/77=−48/77 again gives M>1/28, since 1−1/11−48/77=2/7. In the exceptional pair {1,7}, a type (1,3,3) relation has its coefficient-one speed divisible by three, necessarily the even speed. Thus e=3|7±1| is 18 or 24.

It remains only to classify the possibility of two relation lines. This is a literal hand elimination:
- Two type-(1,3,3) relations with different coefficient-one speeds would force two speeds divisible by 3, contradicting pairwise coprimality. With the same coefficient-one speed any two signed possibilities are the sum and absolute difference of the other two, never equal for positive speeds. Hence at most one such line.
- Two type-(1,1,3) relations cannot have the same coefficient-three speed for the same sum/difference reason. If their coefficient-three speeds are u<v, the third w satisfies w=|3u±v|=|3v±u|. The latter must equal 3v−u (the plus case exceeds 3u+v). The only positive distinct solution is v=2u,w=5u, and coprimality gives {1,2,5}.
- For one relation of each type, the coefficient-one speed of the second is divisible by 3. If this differs from the coefficient-three speed of the first, reducing the first mod3 forces the remaining speed divisible by 3 too, impossible. If the marked speeds coincide, call that speed u. Then 3u is one of v+w,|v−w|, and u/3 is the other. Thus v+w=9|v−w|, giving v:w=5:4 up to exchange, u=3 times the common factor. Primitivity gives {3,4,5}.

Thus only FOUR literal triples require any further check, and we do not even need their full histograms.

## 4. Four explicit safe intervals

For each following triple the indicated closed interval lies wholly in its simultaneous safe set (check that each speed times the two endpoints stays in a single quarter-clear interval [k+1/4,k+3/4]):
```
{1,2,5}   [1/4,7/20]      length 1/10
{3,4,5}   [1/12,3/20]     length 1/15
{1,7,18}  [25/72,3/8]     length 1/36
{1,7,24}  [11/32,35/96]   length 1/48
```
For the last two also take their disjoint reflections under t→1−t, giving total lengths 1/18 and 1/24. All four certified masses are STRICTLY greater than 1/28.

Combining these analytic reductions with the additive-return tent theorem gives the complete claimed classification, with no broad finite cross-product sweep or numerical polynomial optimization. The earlier computer-assisted proof remains valid; this is an independent smaller analytic route to the same theorem. No new priority for the original formulation is claimed.
