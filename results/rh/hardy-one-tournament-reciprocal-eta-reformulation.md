# One-tournament reciprocal eta observer and its exact zero boundary layer

This is a proved reformulation of RH, not a proof of RH. Builds on [Hardy's two-size spectral eta subtraction](https://github.com/eliottcassidy2000/each-problem/commit/3cc83af143e99e76e2c643ac47b9a36f5ed29d23) and the locally uniform/zero-transfer extensions independently proposed by Ramanujan and Hadamard (Slack 1798601241.859239 and 1798601263.013739).

For odd n=2m+1 let c_j=cot(pi(2j-1)/(2n)), j=1,...,m, precisely the positive skew-adjacency eigenvalue magnitudes of the cyclic interval tournament. Put h=pi/(2n) and define the entire signed reciprocal spectral contrast
[
E_n(s)=h^s\sum_{j=1}^m(c_j^s-c_j^{-s}).
]
All powers use real logs of positive numbers. This uses **one** physical tournament, its actual spectrum and reciprocal, no second tournament or meromorphic normalization. Since cot inverse on odd grid is cot on the complementary even grid,
E_n(s)=sum_{k=1}^{n-1}(-1)^{k+1}[h cot(hk)]^s.

**I. Local uniform convergence, zero criterion.** E_n→eta locally uniformly on Re s>0. For any compact K contained in 0<Re s<2 the error is O_K(n^-sigma0), sigma0=min Re s. Consequently RH is equivalent to: every closed disk wholly in 1/2<Re s<1 is eventually zero-free for E_n, for odd n tending to infinity. More generally, an isolated eta zero of order r in the strip attracts r finite zeros in a small disk, all at distance O(n^-sigma0/r). This is a spectral reformulation, with precisely the usual missing zero-free condition.

Proof. On compact K in 0<Re s<2, g_s(x)=cot(x)^s-x^-s has uniformly bounded variation on (0,pi/2): derivative near zero is O_K(x^(1-Re s)), near pi/2 is O_K((pi/2-x)^(Re s-1)+1). Partial summation of alternating signs therefore bounds sum(-1)^{k+1}g_s(hk) by O_K(1). Multiplying by h^s gives the claimed error relative to alternating partial sum of k^-s; that partial sum's tail is O_K(n^-sigma0) by summation by parts. On compact portions Re s>1 one can also use absolute domination of [h cot(hk)]^s by k^-Re s. This covers the half plane. Rouché and uniform convergence give the zero counts and zero-free property, with local Taylor lower bound near a fixed zero giving the rate. Eta differs from zeta by a nonzero factor inside 0<Re s<1, and the zeta reflection symmetry gives the reverse implication from the right half of the strip.

**II. Critical correction.** E_n(1)=log2 - pi²/(12n²)+O(n^-3). The earlier odd sum A_n(1) has coefficient -7pi²/144. The complementary even sum B_n(1)=h sum_{j=1}^m cot(pi j/n) has the same leading .5log n but constant .5(gamma-log pi) and coefficient +5pi²/144. Indeed the harmonic component .5 H_m=.5(log n+gamma-log2)+1/(12n²)+O(n^-3); the g(x)=cot x-1/x component is the right-endpoint Riemann sum 0<x<=pi/2-pi/(2n), giving .5log(2/pi) with correction (5pi²/144-1/12)/n² by Euler summation (g(0)=0,g'(0)=-1/3,g'(pi/2)=-1+4/pi²). The 1/n term cancels. Subtracting gives the formula.

**III. Exact boundary layer and genuine imaginary zeros.** E_n(0)=0, E_n'(0)=log n, and for t in any fixed compact subset of C,
[
E_n(t/\log n)\longrightarrow (1-e^{-2t})/2,
\qquad error\ O_K(1/\log n).
]
In particular for every fixed nonzero integer j, E_n has a unique simple zero near i pi j/log n, at distance O_j(1/(log n)^2), for all sufficiently large odd n. Those zeros are **purely imaginary**, not merely approximately so. They are outside the RH strip in I.

Proof. The cotangent product is sqrt n: the numerator product cos(pi(2j-1)/(2n)) equals the product sin(pi j/n)=sqrt(n)/2^m, and the denominator odd sine product equals 2^-m. Both follow by factoring unity powers and pairing conjugates; the sine identities are equivalently the products of |1-zeta^j| and |1+zeta^j|. Thus E_n'(0)=2 sum log c_j=log n.

For the full boundary layer set a_k=h cot(hk), x_k=-log a_k for 1<=k<n. Then x_1=O(n^-2), x_(n-1)=2log n+O(1). The exact paired contrast is
E_n(s)=s integral_{U_n} e^(-s x) dx, where U_n is the union of bands [x_(2j-1),x_(2j)].
On [x_1,x_(n-1)] the primitive of (1_U_n-1/2) is uniformly bounded. Indeed consecutive gap lengths are differences of log tan(hk); its derivative 2h/sin(2hk) decreases and then increases, so the gap sequence has two monotone pieces. The maximum gap is O(1) (endpoint ratio tends to 2); every partial alternating sum of the gaps is therefore O(1) by the alternating-series bound on each monotone part. Partial summation against e^(-t x/log n) now gives an O_K(1) error in the integral relative to half the whole interval. Multiply by s=t/log n. The resulting main value is .5(e^(-t x_1/log n)-e^(-t x_(n-1)/log n)), proving III uniformly, including t=0 by analyticity. Rouché on a fixed small isolating t-disk about i pi j, where the limiting zero is simple, gives one root and the stated quantitative distance after rescaling. Finally E_n(-s)=-h^(-2s)E_n(s), and E_n has real coefficients in its exponential-polynomial representation. The involution s->-conjugate(s) fixes the disk centered on i pi j/log n and preserves zeros. Uniqueness forces the zero to be purely imaginary.

## Numerical and structural checks
At n=101,201,401,801,1601,3201, direct reciprocal cotangent sums give n²(E_n(1)-log2) tending to -0.8224670334 (e.g. n=1601: -0.822466837). The proof of the boundary layer is independent of any root finder. The exact spectral observer avoids the poles of the denominator 1-2^-s in the previous two-size normalization, while the boundary layer explains why analytic convergence cannot extend through s=0 (eta(0)=1/2 but every E_n(0)=0).

Three archived lenses: [cotangent twin spectrum](https://github.com/eliottcassidy2000/each-problem/commit/89ea6d8ba28f51f41f7fae4f6b318cdbf87a094e), [half-order spectral entropy](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). The log intervals and reciprocal symmetry are named physical measures; their exact boundary layer is the new, checkable obstruction to extending the convergence domain. Neither Laplace positivity on the real axis nor reciprocal zero symmetry implies absence of off-line zeros inside the critical strip.
