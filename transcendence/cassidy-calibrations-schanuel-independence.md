# Cassidy's calibrated constants and the Schanuel independence tower

**Unconditional:** every rational integer-turn Dottie calibration with at least seven sectors has a transcendental deficit. **Conditional on Schanuel's conjecture:** the full family of these deficits is algebraically independent, together with the period-12 Jacobi model's exact rho and tournament angle. This extends [Gauss's independent conditional two-constant result](https://github.com/eliottcassidy2000/each-problem/commit/1fce81935b4e9ada5f67f5e110eb547ea28db9fe). It is not an unconditional proof of Schanuel or of the original unrestricted coprime-triple series' transcendence.

## 1. Exact choices and distinct statuses

For each integer N≥7 let u_N be the fixed point on [0,1] of cos(2πu/N), and C_N=1−u_N. Banach gives uniqueness since 2π/N<1; the root lies strictly between 1/2 and 1 (cos(π/N)>1/2). As proposed by Hadamard, **Cassidy's constant C=C_80** = approximately 0.0030638153997653745227 is a natural intrinsic 80-sector deficit. The fixed-point geometric angle is (π/40)(1−C), affine in C.

For completeness the transcendence argument: if u_N is algebraic irrational, e^(2π i u_N/N)=(-1)^(2u_N/N) is transcendental by Gelfond–Schneider, but the quadratic equation z²−2u_N z+1=0 makes it algebraic. If u_N is rational, z is a root of unity and 2u_N is a rational algebraic integer, hence an integer, impossible in (1,2). Thus u_N and C_N are transcendental unconditionally.

The exact *period-12 Jacobi* angular model is instead the pinned [torus-Jacobi expression](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/torus-jacobi-tower.md). Its accepted exponents k are k≡1 mod6 or k≡3 mod12, excluding k=1. Define

rho = 1−e^(−2π) + 4e^(−π)[cosh(π/2)sin(√3π/2)/√3 + cosh(√3π/2)/3−π],
Theta=2π rho/arccos(rho).

The cited certified rho is 0.99693913955001466837...; 1−rho≈0.00306086044998533, Theta≈80.03886358885. The unrestricted coprime-triple flags in the conversation need not define the same entire function (same short decimal prefix is insufficient). The conditional theorem below concerns the exact model just defined.

For a literal multiplicative micro-unit near the desired deficit, use C_Theta=Theta/26149, since 26149 is the nearest integer to Theta/(1−rho). Then Theta=26149 C_Theta, exactly, and C_Theta≈0.00306087665. Or use the near-unit rescaling Θ/80. Their unconditional transcendence is not known here. We do not identify C_Theta with C_80.

The [December 19 independent verification report](https://math.mit.edu/~drew/schanuel/) prints exactly the classical complex statement used below and records that the corresponding Lean challenge passed its comparison and external-kernel checks. We keep this derivation explicitly scoped as an implication from that identified statement; it is not a re-verification of the underlying large formal proof.

## 2. The four starting exponential coordinates

Assume Schanuel's conjecture: for Q-linearly independent z_1,...,z_d, the transcendence degree over Q of the field of all z_j and e^(z_j) is at least d.

Set z_1=iπ,z_2=π/2,z_3=√3π/2,z_4=i√3π/2. They are Q-linearly independent by independence of 1,i,√3,i√3 over Q. Put U=e^(π/2), V=e^(√3π/2), W=e^(i√3π/2). Since e^(iπ)=−1 and each z_j is an algebraic multiple of π, Schanuel gives algebraic independence of π,U,V,W over the algebraic numbers. Let F=Qbar(π,U,V,W).

In F,

rho=1−U^(−4)+4U^(−2)[(U+U^(−1))(W−W^(−1))/(4i√3)+(V+V^(−1))/6−π].

In particular rho is not algebraic over Qbar(U,V,W) because its coefficient of π is nonzero.

Set z_5=2πi rho/Theta=i arccos(rho), so e^(z_5) is algebraic over F (it solves X²−2rho X+1=0). If z_5 were Q-linearly dependent over z_1,...,z_4, clearing denominators and exponentiating would make e^(z_5) algebraic over Qbar(U,V,W), hence also rho=(e^(z_5)+e^(−z_5))/2. Contradiction. By Schanuel on five exponents, trdeg(F(Theta))≥5, since all the exponents and exponentials are algebraic over F(Theta). Thus Theta is transcendental over F. In particular rho,Theta are algebraically independent; both exact parameters 1−rho,C_Theta are transcendental and algebraically independent.

## 3. Every distinct rational-turn calibration adds one independent degree

We prove by induction that for any distinct integers N_1,...,N_k≥7, the numbers

π,U,V,W,Theta,X_1,...,X_k, with X_j=exp(2π i u_(N_j)/N_j),

are algebraically independent under Schanuel. This simultaneously implies independence of rho,Theta,u_(N_1),...,u_(N_k), because each u=(X+X^(−1))/2 is a nonconstant rational function in its own independent variable, and rho is affine in π over Qbar(U,V,W).

Base k=0 is Section 2. Write z_(5+j)=2πi u_(N_j)/N_j. Suppose the result and Q-linear independence of all old exponents have been established, and add N distinct from them, with z=2πi u_N/N, X=e^z. If z is Q-linearly dependent on the previous exponents, dividing the relation by 2πi gives

u_N/N = β + q_5 rho/Theta + Σ_j q_j u_(N_j)/N_j,

with β an algebraic number, q_5,q_j rational.

Exponentiating that relation (after clearing denominators) shows X algebraic over Qbar(U,V,W,X_1,...,X_k,π): the exponential of z_5 is already algebraic over F. Hence u_N is algebraic over F(X_1,...,X_k). Since Theta is transcendental over this field by induction, q_5=0.

Now use algebraic independence of U,V,W,X_1,...,X_k in the remaining exponential relation. Choose a common positive denominator D of the rational coefficients; arbitrary D-th roots of these independent variables are still algebraically independent. The relation gives X as an algebraic root-of-unity factor ζ times a monomial T^v in those roots T, with integral exponent vector v. The rational linear relation above now becomes a Laurent-polynomial identity

ζ T^v+ζ^(−1)T^(−v) = 2Nβ + Σ_j (N q_j/N_j)(T_j^D+T_j^(−D)),

where T_j^D=X_j. Since u_N is unconditionally transcendental, v cannot be zero. The two distinct Laurent monomials on the left require exactly one nonzero q_j on the right, β=0, and v=±D times that variable's coordinate vector. In particular q_j=±1 and comparing the two coefficients forces ζ=ζ^(−1)=±1 and |N q_j/N_j|=1. Thus N=N_j, contrary to distinctness. No dependence exists.

Applying Schanuel to the 5+k+1 exponents gives transcendence degree at least 5+k+1, and all their exponents and exponentials are algebraic over F(Theta,X_1,...,X_k,X). This field is generated by exactly 5+k+1 numbers over Qbar, so they are algebraically independent, completing induction.

**Consequence.** Under Schanuel, the infinite calibrated family {C_N : N=7,8,...} contains no nonzero polynomial relation over the algebraic numbers, even if one adjoins the period-12 defect 1−rho and the exact angle micro-unit Theta/26149. In particular C_80 and the original angle cannot be silently identified by any algebraic scaling or additive relation. This is a rigorous conditional result about addition, multiplication and exponentiation in the dual angular registers, not a numerical argument.

The unconditional geometric area normalization at θ=(π/40)u_80 is A_spherical=2π(1−cosθ)=2π C, A_flat=πθ², A_hyperbolic=2π(coshθ−1), on the corresponding curvature +1,0,−1 models. The constant gives a legitimate shared scale but supplies no cancellation estimate for a discrete lattice count by itself.
