# Same-radius opposite-curvature Cassidy tower

**Status:** implication from the classical complex Schanuel statement ([independent verification report](https://math.mit.edu/~drew/schanuel/)). Extends [the joint spherical/Jacobi exponential tower](https://github.com/eliottcassidy2000/proven-conjectures/commit/e43bab85f908c08a1689fd45f21e8917847de1b9) and Euler's [finite hyperbolic bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798508189359429). The result compares actual geodesic disks at identical radii, not just their separately calibrated roots. No Hardy pointwise bound is inferred.

Let rho, Theta, C=Theta/80 be the exact period-12 Jacobi parameters. For distinct spherical orders N_i>=7 define u_i=cos(k_i u_i), k_i=2pi/N_i, D_i=1-u_i, r_i=k_i u_i. For distinct hyperbolic orders M_j>=20, k'_j=2pi/M_j, define y_j=cosh(k'_j y_j) as the near-one root, E_j=y_j-1, s_j=k'_j y_j. Existence and uniqueness in [1,3/2] follows from contraction: k'<=pi/10<1/3, k' y<1/2, cosh(1/2)<3/2, and k' sinh(1/2)<1. Spherical and hyperbolic bank orders need not be mutually disjoint.

Write R_+(t)=2(1-cos t)/t² and R_-(t)=2(cosh t-1)/t². These are area divided by flat-disk area at the *same geodesic radius t* for curvatures +1 and -1.

**Theorem.** Under Schanuel, the following are jointly algebraically independent over Qbar:
* pi,rho,C,D_i,E_j and the cross-curvature values R_-(r_i), R_+(s_j);
* log pi, log rho, log C, log D_i, log E_j, and both real logs log R_+(t), log R_-(t) at every named radius t in {r_i,s_j};
* exp of every distinct finite monomial having a positive power of C, arbitrary nonnegative powers of D_i,E_j, and arbitrary nonnegative powers of the listed logarithms.

The values R_+(r_i) themselves and R_-(s_j) themselves cannot be appended to the first line as independent variables, since they are rational expressions in pi and their named deficits. This is the precise distinction between independent area logs and independent area values.

**Proof.** Use the old bank and notation of the prior theorem: F=Qbar(pi,U,V,W), U=e^(pi/2), V=e^(sqrt(3)pi/2), W=e^(i sqrt(3)pi/2). The old arguments i pi,pi/2,sqrt(3)pi/2,i sqrt(3)pi/2,i alpha,i r_i (alpha=arccos rho) are Q-linearly independent and pi,U,V,W,Theta,X_i=e^(i r_i) algebraically independent. Z=e^(i alpha) is algebraic over F.

Append real arguments s_j one by one. If s_j were rationally dependent on the earlier arguments, take real parts, divide by 2pi, and obtain
 y_j/M_j = beta + sum_h q_h y_h/M_h
for beta in Q(sqrt(3)), q_h rational. Exponentiation shows Y_j=e^(s_j) is a monomial in common roots of U,V,Y_h, up to algebraic factors. Since y_h=(Y_h+Y_h^-1)/2, the relation is a Laurent identity over algebraic constants in these independent variables by induction. If the monomial is nonconstant, its inverse pair must match exactly one earlier Y_h's inverse pair; then q_h=±1 and coefficient comparison forces M_j=M_h. Otherwise Y_j is algebraic and y_j algebraic, impossible: for algebraic positive y_j, Y_j=(-1)^(-2i y_j/M_j) is transcendental by Gelfond-Schneider. Thus no rational relation, and Schanuel gives independence of all new Y_j over the old field by transcendence-degree counting. This provides an inductive alternative to Euler's simultaneous-basis proof.

Now append all arguments r_i (real) and i s_j (imaginary), whose exponentials are P_i=e^(r_i) and Q_j=e^(i s_j). A rational relation among the enlarged arguments, on taking real and imaginary parts separately, would give rational linear relations among pi, sqrt(3)pi, pi*u_i, pi*y_j, alpha in their respective parts. Divide by pi. Algebraic independence of Theta,X_i,Y_j over F implies that alpha/pi=2rho/Theta, all u_i, all y_j are independent over F. Comparing the coefficients of these independent variables (or their separate rational functions) rules out any relation except zero; the old pi and sqrt(3)pi coefficients vanish by irrationality of sqrt(3). This works even when the spherical order equals a hyperbolic order. The new arguments already belong to the previous field. Another Schanuel dimension count makes the P_i,Q_j independent over it.

Let K=F(Theta,Z,X_i,Y_j,P_i,Q_j). All old and new calibration arguments and exponentials lie in K. Every variable beyond F except Z is independently transcendental. The four area expressions are
 R_+(r_i)=2D_i/r_i², R_-(r_i)=(P_i-1)²/(P_i r_i²);
 R_-(s_j)=2E_j/s_j², R_+(s_j)=-(Q_j-1)²/(Q_j s_j²).
In particular the cross-curvature values give one new algebraically independent value for every P or Q; each is a nonconstant rational function of its own new variable with denominator in the earlier field. rho is affine nonconstant in pi over Qbar(U,V,W), so pi and rho together are algebraically independent over Qbar (the independent V term already makes rho transcendental over Qbar(pi,U,W)). Thus the first line of the theorem is independent.

For the log bank, suppose a rational combination of those logs and all calibration arguments were zero. Exponentiate after clearing denominators. The right side is a Laurent monomial in U,V,W,Z,X_i,Y_j,P_i,Q_j up to a root of unity. The left side is a product of integer powers of the positive quantities whose logs were listed. Compare discrete valuations:
1. P_i=1 and Q_j=1 kill each cross-curvature area exponent, since all other quantities and all RHS factors are units there.
2. X_i=i and Y_j=i give u_i=0 or y_j=0. At each corresponding position the own-curvature area ratio has a double pole, while D_i or E_j is a unit. Having killed cross ratios, these valuations kill own-curvature area exponents.
3. X_i=1 and Y_j=1 kill D_i,E_j exponents, because the corresponding deficits have a double zero. 
4. Theta=0 kills C; rho=0 (the affine prime in pi) kills rho; pi=0 kills pi. At the last two valuations choose any extension to F(Z), where Z and its inverse are integral units; independent variables remain units.
Thus all log coefficients vanish; the underlying argument bank is independent. Schanuel implies the complete log bank is algebraically independent over K.

Finally a positive-C-power monomial as specified is a polynomial in the independent Theta,D_i,E_j and logs, with strictly positive Theta degree. All calibration arguments use only Theta degree zero or negative (alpha=2pi rho/Theta). The log arguments have Theta degree zero in the independent-variable field. Distinct monomials are linearly independent over F, and cannot cancel the previous arguments. Each new exponent is in the augmented field, so Schanuel makes its exponential contribute one new degree. QED.

## Exact relation and scale separation

The ratio values in the first line differ from the separate log basis; including simultaneously the real log (physical radius), log (deficit) and own curvature log area introduces the exact relation
 log R_+(r_i)+2 log r_i-log D_i=log 2,
and identically for R_-(s_j),E_j. It is the physical radius mark, not a new independent curvature variable, on the right.
For t tending to zero, paired curvatures have
 R_-(t)-R_+(t)=t²/6+O(t^6),
 R_-(t)+R_+(t)-2=t⁴/180+O(t^8).
These follow from Taylor series and demonstrate the distinction between algebraic independence and very small metric cancellation. In particular the paired average has a quartic error, not quadratic. It provides no estimate of the oscillatory arithmetic lattice boundary.

The historical [Dickson odd-polygon trace compiler](https://github.com/eliottcassidy2000/math/blob/697e8e214e9541b372c79178c46ca30d21e59675/05-knowledge/results/odd_polygon_golden_trace_compiler_20261208/README.md) explains the inverse-pair trace map X+X^-1 used here. The [first chord row decoder](https://github.com/eliottcassidy2000/math/blob/697e8e214e9541b372c79178c46ca30d21e59675/research/cauchy-first-chord-row-finite-modulus-and-unfolded-fault-delay.md) keeps a physical page distinct from its auxiliary observer. The [hyperbolic reciprocal-bound interface](https://github.com/eliottcassidy2000/math/blob/697e8e214e9541b372c79178c46ca30d21e59675/05-knowledge/hypotheses/HYP-3058-lrc14-fermat-catalan-hyperbolic-reciprocal-bound.md) is a curvature-sign test, not a proof of an arithmetic inequality; our theorem likewise cannot remove this distinction.
