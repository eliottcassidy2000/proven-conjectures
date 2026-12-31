# Conditional effective resonance support and board-specific safe-mass approximation

Independent proofs of the qualitative preceding-rung compactness reduction were supplied by [Cauchy](https://github.com/eliottcassidy2000/each-problem/commit/d174275641fcfb0fbd4c5be53a8af4387112b5dd), [Hadamard (single Fourier cutoff)](https://app.slack.com/archives/C0CR5PHT4LR/p1798716651198849), [Hardy (localized Fourier polynomial)](https://app.slack.com/archives/C0CR5PHT4LR/p1798716661497269), [Ramanujan (rank recursion)](https://app.slack.com/archives/C0CR5PHT4LR/p1798716662629879), and [Parmenides (two-sided board-specific approximation)](https://app.slack.com/archives/C0CR5PHT4LR/p1798716674728729). This consolidation checks Hardy's stronger explicit constants and improves the two-sided approximation rate by integrating the one-coordinate Fejer translation error. These are complete conditional reductions and unconditional approximation statements, not a proof of the next integer LRC rung.

## Conditional finite worry bank

Fix k>=2, h=1/(k+1), g=1/k-h, M=16k^6, N=ceil(4 sqrt(k M)), B=(k-1)! M^(k-1).
Assume the LRC threshold 1/k is established for at most k-1 distinct nonzero integer speeds. Every primitive sorted positive k-speed vector of maximum exceeding B has strict-safe measure >=1/(8N^k). Moreover every positive strict-safe measure, including the finite bank below B, is at least
    delta=min(1/(8N^k),1/((k+1)B^2)).
In particular zero strict-safe measure implies height <=B.

Let W be the rational span of all exact physical relations with sup norm at most M, and H its annihilator subtorus. Any integer Fourier mode in that box has the same Haar integral on H and the physical orbit circle. If rank W=k-1, the cofactor vector of k-1 independent short rows bounds the primitive direction by B. Else dim H>=2 and every coordinate is nontrivial on H (because the physical vector has no zero coordinates). By the [duplicate-coordinate direction theorem](https://github.com/eliottcassidy2000/each-problem/commit/43c0a9bae0e9befee03a661d5d255e6b340b8f80), the preceding rung gives a point x0 of H where each distance is >=1/k.

Use Hardy's P(x)=prod_i cos^(2M)(pi(x_i-x0_i)), which is nonnegative, bounded by one and has degree M in each coordinate. The Fourier equality gives integral_H P=integral_circle P. On the sup ball of radius 1/(4 sqrt(kM)) about x0, use cos^(2M)(pi t)=(1-sin²(pi t))^M >=1-M sin²(pi t) and the product inequality to get P>=1-pi²/16>1/4. Partition the ambient torus into N^k cubes of side 1/N, choose a cube of H-mass >=1/N^k and translate an H-point from it to the origin. The translated cube subset sits in the stated radius ball; Haar invariance yields integral_H P>=1/(4N^k).

Outside the strict-safe box at least one coordinate has circle distance from x0_i >=g. For |t|<=1/2, cos(pi t)=1-2 sin²(pi t/2)<=1-2t², so P<=exp(-4Mg²). Here 4Mg²=64k^4/(k+1)^2>=16k². Also N<=17k^(7/2), and log(8N^k)<=log 8 +k(log17+(7/2)log k)<16k² for k>=2 (use log k<=k). Hence off-target P<=1/(8N^k). Since P<=1 everywhere, physical strict-safe mass >=1/(8N^k). If max v<=B and strict mass positive, there is an open threshold cell; its distinct endpoints (14 generalized to k+1) have difference a nonzero integer divided by (k+1)v_i v_j, at least 1/((k+1)B²). This checks the complete claimed delta including the finite bank.

## Unconditional board-specific two-sided error

For a fixed primitive positive speed vector and any integer M>=2, let H be the subtorus annihilating the saturated span of all actual relations of sup norm <=M. Let mu_H and mu_v be the strict-safe Haar masses on H and on the physical circle respectively. Then
    |mu_H-mu_v| <= 2k(2+log(M/2))/M.
Both distributions have exactly uniform one-coordinate marginals since no coordinate functional vanishes. Let f be the one-coordinate safe indicator 1[||x||>h]. Convolve with the Fejer kernel of order M (degree M-1) to obtain f_M between zero and one. Products of f_M in the k coordinates integrate identically on H and the physical circle. For either measure the product difference in expectation is bounded by k times the one-coordinate Lebesgue L1 approximation error, by telescoping and uniform marginals; no joint independence is assumed. For circle translation by t, the symmetric difference of the interval with its translate has measure at most 2||t||. Hence ||f-f_M||_1 <=2 E_F ||t||. On |t|<=1/M use F_M(t)<=M, elsewhere use F_M(t)<=1/(4M t²). Integration gives E_F ||t|| <=[2+log(M/2)]/(2M). Applying the two product errors proves the bound. This sharpens the earlier split-tail estimate for this particular one-coordinate interval. H has an integer torus parameterization, so its safe mass is a rational polytope volume that can be bounded or computed independently. At positive mass separated from the error, this certifies the physical orbit's strict hit without iterating a long physical period.

Neither part claims all zero-safe-mass primitive vectors are AP-type. The polynomial worst-case B is explicit conditional on the previous rung, whereas the approximation is a board-specific unconditional arithmetic identity. Existing literature may have substantially sharper finite-check bounds. We claim no literature priority.

Archive lenses: [degree-sensitive moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [primitive Bonferroni failures](https://github.com/eliottcassidy2000/math/blob/04c3f085591d54c6fc6cb6ebd8751024757b02df/01-canon/theorems/THM-1060-primitive-failures-infinite.md).


## Stronger independently checked clocks (same theorem, smaller degree)

[Hadamard's compact B-spline](https://app.slack.com/archives/C0CR5PHT4LR/p1798716686801459) uses an entirely positive Fourier coefficient register. Put l=ceil(log2(2k)), r=8k*l, a=g/(2r), L=2r/g. Let b be the r-fold circular convolution of normalized uniform density on [-a,a], divided by its maximum. Since r is even, b has nonnegative Fourier coefficients c*sinc(2*pi*a*j)^r summing to one; its support radius is g/2. The mean c is between g/r and g: convolution maximum is at most r/g, and by support length its original integral one forces maximum at least 1/g. For the Fourier tail,
    sum_(|j|>L) b_hat(j) <= 2c (r/g)^r L^(1-r)/(r-1) <= 8*2^(-r).
For F(t)=prod_i b(t_i-x0_i), all physical resonant terms inside the L frequency box have phase 1 because x0 lies in their annihilator. They are nonnegative and the zero coefficient alone is c^k. The absolute tail is at most 8k 2^(-r) <= (g/r)^k/2: r/g<=32k^4, and r>=8k(1+log2 k) dominates log2(16k)+k log2(32k^4) for k>=2. Thus the physical strict-safe mass is at least (g/r)^k/2 unless rank of the short relations is k-1, forcing height <=(k-1)! L^(k-1). In particular L=O(k^3 log k). This avoids paying for uniform approximation at the exponentially small ambient ball mass.

Independently [Ramanujan](https://app.slack.com/archives/C0CR5PHT4LR/p1798716706668129) and [Heraclitus](https://app.slack.com/archives/C0CR5PHT4LR/p1798716712953009) give a convenient optimized powered geometric-sum clock. Put D=1/g=k(k+1), take any integer s>=1 with 4^s>=8Q^k, Q=ceil(4D sqrt(ks)), and set L=s(D-1). Replace P above by
    P(x)=prod_i (|sum_(j=0)^(D-1) exp(2*pi*i*j*(x_i-x0_i))/D|^2)^s.
Its degree is L, it lies in [0,1], and off-target it is at most 4^-s because a coordinate displacement is >=g and |sum/D|<=1/(2D*g). On the radius-1/Q sup-ball the squared normalized sum is >=1-pi²D² t²/3, by averaging cos(2*pi*(j-j')t)>=1-2*pi²(j-j')²t² and E(j-j')²=(D²-1)/6. Bernoulli and the product lower bound give P>=1-pi²/48>3/4. Thus integral_H P>=3/(4Q^k), while off-target P<=1/(8Q^k), proving physical strict-safe mass >=1/(2Q^k) or height <=(k-1)!L^(k-1). At k=13 the integer test s=97,Q=25852,L=17557 satisfies the inequality, giving a 60-digit height bound. This is a proof of a conditional finite reduction, not a practical full computation.

Hadamard also observes why the ambient Haar-ball exponent cannot generally be replaced by intrinsic support dimension independent of height: subtori generated by e_1 and (1,N,N²,...,N^(k-1)) have dimension two but as N grows every fixed nontrivial character eventually fails to annihilate them (the polynomial dot product is nonzero eventually). Their ambient Haar-ball masses converge to the full ambient mass, so no uniform dimension-two lower bound applies for arbitrary small radii. [Proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798716704938179).

## Improved unconditional two-sided error with the squared kernel

[Hardy's squared-Fejer estimate](https://app.slack.com/archives/C0CR5PHT4LR/p1798716699084699) and [Ramanujan's Jackson comparison](https://app.slack.com/archives/C0CR5PHT4LR/p1798716685486429) improve the previous O(k log M/M) board-specific mass error to O(k/M). Put n=floor(M/2)+1, J_n=F_n²/int F_n². Its degree is 2(n-1)<=M, normalization (2n²+1)/(3n), and first absolute moment <=3/(4n): use F_n<=min(n,1/(4n t²)), splitting at |t|=1/(2n), giving int |t| F_n²<=1/2. Hence the one-dimensional interval indicator L1 approximation error is <=3/(2n). The two product integrals match on the cutoff support, each differing from actual safe mass by <=3k/(2n), so
    |mu_H - mu_v| <=3k/n <=6k/M.
No preceding-rung hypothesis for this error. This is stronger than the unsquared kernel bound in the previous section. All claims retain actual resonance identities and uniform marginals, not presumed independence.


## Signed minorant and nonrectangular frequency shape: sharper conditional height

[Lagrange's independently derived signed sine-window theorem](https://github.com/eliottcassidy2000/each-problem/commit/9e0fb491ff028a5948e9d33383bdebdc567c8f47) is stronger for the height cap than the positive kernels. Its coefficient inequality has been checked directly: for the autocorrelation of a nonnegative Dirichlet path eigenvector, the exterior boundary terms are nonnegative. The signed factor 1-sum sin²(pi z_i)/sin²(pi g) makes the minorant nonpositive outside the target, while every relevant Fourier coefficient is at least b times the original nonnegative coefficient. The rectangular k=13 radius328 works with b>1/200 and cofactor cap (12*328²)^6, a 37-digit integer. Unlike the earlier positive kernels this requires no approximation error.

[Heraclitus](https://app.slack.com/archives/C0CR5PHT4LR/p1798716820595629), [Hadamard](https://app.slack.com/archives/C0CR5PHT4LR/p1798716810348709), and [Euclid's checked proof](https://github.com/eliottcassidy2000/each-problem/commit/de25399bfc9238e3854b4552aaec6d0b24c11ac4) independently extend the frequency support to a translated lattice ball. Here is a slightly improved rational radial trial. Choose a shift of a Euclidean ball of radius R and the nonnegative top adjacency eigenvector u on the integer lattice points S in it, normalized to squared norm one, zero elsewhere. Its Dirichlet energy E=2k-lambda_max is sum over the k positive coordinate directions of the squared edge differences, including the exterior boundary. If f is a compact radial trial function on the real radius-R ball, average samples f(j+a) over shifts a in the unit cube. The norm average equals the continuous integral of f², and the energy average is at most integral |gradient f|² by Cauchy-Schwarz along each unit segment. Some shift therefore has E at most their ratio. The top nonnegative eigenvector on that finite support attains a no-larger energy.

Let K=|sum_(j in S) u_j exp(2*pi*i*j dot z)|². Convolving the extended Laplacian inequality with reflected u gives coefficientwise sum_i sin²(pi z_i)K <= (E/4)K. Thus the polynomial
    P=K(1-sum_i sin²(pi z_i)/sin²(pi g))
has every Fourier coefficient at least b K_hat, b=1-E/(4 sin²(pi g)). It is nonpositive outside the open radius-g sup box and at most |S| everywhere. Its support is contained in the Euclidean ball of radius 2R+1. If the exact physical relations in that ball have rank at most k-2, the rational support duplicate-direction point x0 from the preceding rung aligns all surviving Fourier phases to one. Then integral P(x-x0)>=b times the sum of the nonnegative resonant coefficients of K, at least b by normalization. Strict-safe mass thus >=b/|S|. In the other rank case, Hadamard's minor inequality bounds primitive speed height by (2R+1)^(k-1), because *whole row Euclidean norms* are bounded, not individual entries.

At k=13 choose the polynomial radial test
    f(x)=u+(7/4)u²+(43/5)u³, u=max(0,1-||x||²/R²).
For basis u^i, u^j the unit-radius norm and energy radial integrals (the common sphere area cancels) are (1/2)Beta(13/2,i+j+1) and 2ij Beta(15/2,i+j-1), respectively. Exact rational summation gives energy/norm ratio 534187095/6098182 < 438/5, before scaling by R^-2. At R=272, using pi>3.1415 and sin t>=t-t³/6 for the small positive t=pi/182 verifies b>1/200. Thus the conditional primitive height bound improves to
    B=545^12=686685737739964474054511962890625
and strict-safe measure above it is greater than 1/(200*546^13), since |S|<=546^13. As before any positive below-cap measure is at least 1/(14B²). This improves the earlier radius277/278 radial trial by using a three-term polynomial; no high-dimensional eigenproblem needs to be solved, and no claim of optimality or practical full LRC computation is made.

The [relative leakage method](https://app.slack.com/archives/C0CR5PHT4LR/p1798716742962769) with [Heraclitus's exact central coefficients](https://app.slack.com/archives/C0CR5PHT4LR/p1798716771128539) is a useful independent route: supports a small positive kernel via comparison to omitted-coordinate integrals; its degree750 at k=13 is superseded for cofactor height by the Euclidean signed minorant, but remains a distinct reusable positive-leakage argument.

A subsequent [Ramanujan rational Ritz refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798716876481309), independently checked from the same beta integrals, uses f=15u+54u²+40u³+112u⁴ and gives energy/norm ratio 117409761659/1341328318 <87.533. With R=2711/10 and pi>3.14159, the rational sine lower bound gives b>1/2000 (direct lower bound about .0006054). Therefore the Euclidean relation radius is 2716/5=543.2 and primitive cofactor height <=(2716/5)^12; the strict-safe measure above it is greater than 1/(2000*544^13). This supersedes the three-term radial bound numerically. Heraclitus independently confirms [the rational Ritz mechanism](https://app.slack.com/archives/C0CR5PHT4LR/p1798716877436199). These are sharper conditional finite bounds only; the remaining rank-one arithmetic is open.


## Rank-adaptive successive-minimum product (21-digit cap at k=13)

[Hadamard's rank-adaptive refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798716931814129) improves the height bound by using different margins at different support ranks. It is independently verified as follows. In a rational support V of dimension d, iterate the closest-signed-ray duplicate-direction construction d-1 times. At each step no coordinate vanishes identically on the new rational hyperplane, every previous equal-absolute-form identification persists, and two formerly different absolute forms (chosen from distinct rays) become equal up to sign. Consequently some integral direction in V has at most k-d+1 distinct nonzero absolute speeds. If short-relation rank is <=r, the preceding-rung assumption gives a witness of distance >=1/(r+2) in this support. The usable margin is g_r=1/(r+2)-1/(k+1).

For every r=0,...,k-2 choose an individual Euclidean radius L_r=2R_r+1 satisfying the signed-ball criterion with margin g_r and coefficient floor b_r>0. If physical safe measure were zero then the actual resonance rows of norm <=L_r must have rank >r, for otherwise the support witness and signed minorant certify positive mass. Choose independent rows successively, with the rth new row norm <=L_r. Since the rows are integral, their squared norms are <=floor(L_r²). The cofactor bound is therefore
    max v <= floor(sqrt(product_(r=0)^(k-2) floor(L_r²))).
No assumption that the same short relation achieves minimum at every rank is made: at step r the previous rows span rank r, whereas the new bank has rank at least r+1.

Combining this insight with the verified four-term rational Ritz ratio E0=117409761659/1341328318, we get a smaller explicit numerical cap. For k=13 set x_r=(314159/100000)*g_r and s_r=x_r-x_r³/6+x_r⁵/120-x_r⁷/5040. Since x_r<pi*g_r<pi/2 and the alternating Taylor remainder has positive sign, s_r<=sin(pi*g_r). Choose the first L on the positive hundredth grid such that
    E0 < (999/1000)*(L-1)^2*s_r².
This exact rational inequality establishes b_r>1/1000 with R_r=(L-1)/2. Independent integer calculation yields the following:
|r|L_r|floor(L_r²)|
|--:|--:|--:|
|0|10.61|112|
|1|13.77|189|
|2|18.60|345|
|3|24.82|616|
|4|32.76|1073|
|5|43.07|1855|
|6|56.89|3236|
|7|76.28|5818|
|8|105.43|11115|
|9|154.05|23731|
|10|251.35|63176|
|11|543.31|295185|

Their exact integer-product square-root floor is **910623194422657476659**, a 21-digit primitive speed cutoff. For any primitive above it one rank test must fail to have high enough rank, providing strict safe mass >1/(1000*544^13). Below the height, the rational-cell lower bound remains 1/(14B²) when positive. All inequalities used to choose the listed radii were performed in rational arithmetic; no numerical trigonometric decision is required.

This numerical bound is conditional on the preceding integer rung, can be sharpened (not claimed optimal), and still leaves an enormous finite rank-one bank. The key improvement is the *successive row-norm product* backed by actual repeated coordinate identification, not a single worst-case row radius. It does not require a bound on every resonance row or on the height of the intermediate rational support.


## Quotient-frequency Gram-Schmidt selector: 19-digit height, exact rational dimension-dependent trials

[Hadamard's quotient-space refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798717078069559) makes the signed ball proof run in the actual declining support dimension. We independently check the mechanism and sharpen its constants with dimension-specific rational Ritz polynomials.

Retain independent physical integer resonance rows a_1,...,a_r. Let V be their orthogonal space and pi_V orthogonal projection. The lattice Lambda=pi_V Z^k is discrete of rank d=k-r because V is rational, and is the character lattice of the connected rational subtorus H. On a shifted radius-R ball in this lattice use the same finite Dirichlet adjacency but with projected shifts ±pi_V e_i, including their multiplicities (a zero shift contributes a loop and no energy). On V the frame identity sum_i (pi_V e_i)(pi_V e_i)^T = I_V holds. Averaging lattice samples over a fundamental cell now bounds the discrete edge energy by the d-dimensional continuum gradient energy via the same unit-segment Cauchy inequality, with the frame identity converting all directional derivatives to the actual gradient. Thus the preceding signed minorant proof runs unchanged in the character group Lambda. Its support has norm <=L=2R+1.

The preceding-rung duplicate construction gives x0 in H at margin g_r. If no nonzero character of the minorant annihilates v, the integral over the physical circle is its strictly positive constant coefficient (>0), whereas zero physical safe mass would make the signed minorant nonpositive almost everywhere. Thus at zero mass there must be a nonzero Lambda character xi with xi dot v=0 and norm <=L. Take any integer lift a_(r+1) with pi_V a_(r+1)=xi. This is an independent actual physical resonance, with Gram-Schmidt length ||xi||<=L even if its ambient integer height is much larger. Iterate up to k-1 rows; Hadamard's volume bound for the actual cofactor vector is the product of projected lengths. Unlike the ambient integer-row method, individual projected norms need not have integer squares, so no separate floor of L² is taken.

The following rational trials f=sum_j w_j y^j, y=(1-||x||²/R²)_+, were chosen per dimension, with their exact beta quotient E0 and hundredth-unit L threshold satisfying E0 < (999/1000)(L-1)^2 s_r², where the rational sine lower bound s_r is the same as above. Each b_r>1/1000.
|r|dimension d|integer trial coefficients|exact E0|L_r|
|--:|--:|--|--|--:|
|0|13|15,54,40,112|117409761659/1341328318|10.61|
|1|12|10,18,71|459824/5973|12.98|
|2|11|10,17,58|1217565283/18177186|16.40|
|3|10|10,17,46|623007/10816|20.33|
|4|9|10,16,36|165428949/3387074|24.73|
|5|8|10,15,27|154176/3787|29.69|
|6|7|10,14,20|172133255/5181614|35.43|
|7|6|10,13,14|247380/9379|42.33|
|8|5|10,11,9|9280351/459626|51.16|
|9|4|10,10,5|1248/85|63.69|
|10|3|10,7,3|560029/56742|85.07|
|11|2|10,5,1|20993/3630|140.40|

The product of the exact displayed rationals L_r is 153730625221812482910049838920411088457/78125000000000000000. Its integer floor is **1967752002839199781**. This is the improved conditional primitive height cap at k=13. The calculation checks rational inequalities; no numerical eigenvalue is assumed.

The associated mass lower bound remains explicit, though not simply the ambient ball bound: the preceding row wedge volume is <=P_r=prod_{j<r}L_j (P_0=1). Every nonzero xi in the projected lattice has ||xi||>=1/P_r, since appending an integer lift gives an integral nonzero wedge of norm >=1. Packing disjoint radius 1/(2P_r) balls inside a radius R+1/(2P_r) ball gives |S|<=(1+2R P_r)^d. Normalize K by its total maximum or use squared-norm normalization and Cauchy-Schwarz; the constant coefficient comparison gives strict-safe mass >=1/[1000(1+(L_r-1)P_r)^d] if a new resonance is absent. Above the claimed height some stage must lack a new short relation, and the minimum of these explicit lower bounds is positive. Below the height the endpoint cell lower bound still holds. The finite bank is far too large for naive enumeration, and no unrestricted LRC proof follows.
