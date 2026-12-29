# Quadratic Gaussian moments: sharp horizon, Catalan spectra and plane-tree classification

**Status: proved for quadratic polynomials with complex coefficients in any number of independent standard real Gaussian variables. Independently reviewed.** This is a restricted, fully resolved Gaussian Moments statement, not the arbitrary-degree Gaussian Moments Conjecture.

Credits and proof receipts: [Riemann, S427 upper bound and mixed cutoff](https://github.com/eliottcassidy2000/each-problem/commit/b1cba6db4c52efbcd8b6f8c6d612da5bf8e03648); [Cauchy, all-dimensional sharpness](https://github.com/eliottcassidy2000/each-problem/commit/5467638cb1db890adf09b2ab565bc420d674048c); [Riemann, independent sharpness audit and Catalan count](https://github.com/eliottcassidy2000/each-problem/commit/742477efcf897b063546f925be7ce60bb68a8666); [Cauchy's independent reducedness/action audit and tree correspondence](https://github.com/eliottcassidy2000/each-problem/commit/4df52bfd8ecf014e58ee2ff603612e2b32496283); [Gauss's independent audit and reciprocal-trace chart](https://github.com/eliottcassidy2000/each-problem/commit/ae933a8667d90afd3dc6abd6aa18796f9aa22bec). The tree correspondence specializes the established Gendron–Tahar isoresidual classification [arXiv:2007.14872, Lemma 3.10](https://arxiv.org/pdf/2007.14872), not a claim of priority for that theorem.

## Theorem
Let P=a+X^T M X/2+v^T X, where X is a d-dimensional standard real Gaussian vector and M is complex symmetric. Then first 2d+1 moments vanish iff every positive moment vanishes, iff M is nilpotent, a=0, and v^T M^j v=0 for 0<=j<d. If so, E[P^n Q]=0 for every polynomial Q when n>d deg Q (d may be replaced by the nilpotence index). The horizon 2d+1 is least possible. The sharpness spectra, meaning spectra for which moments 1..2d vanish and moment 2d+1 does not, are nonzero and squarefree. Their unordered eigenvalue sets modulo common scaling have exactly Cat_d=(2d)!/(d!(d+1)!) members, naturally indexed by rooted ordered plane trees with d edges.

## Proof
Formal Gaussian completion of the square gives F=E exp(tP)=exp(at)D^(-1/2)exp(t²N/(2D)), D=det(I-tM)=prod(1-lambda_i t), N/D=v^T(I-tM)^(-1)v, deg N<=d-1. Denote L=log F. The rational polynomial
\[
 2D^2L'=2aD^2-DD'+(2tN+t^2N')D-t^2ND'
\]
has degree at most 2d. Under first 2d+1 moment vanishing the numerator has order at least 2d+1 and is zero. Any root of D would supply a nonzero residue through -D'/D, which cannot be canceled by the derivative of a rational function. Therefore D=1 and M is nilpotent. The finite expansion of L establishes the remaining nullcone conditions and the converse. Tilted Gaussian Wick integration for Q has mean t(I-tM)^(-1)v and covariance (I-tM)^(-1), of degree at most d and d-1 respectively, so E[Q exp(tP)] is polynomial of degree at most d deg Q. This proves the mixed cutoff.

For sharpness, initially treat the ordered eigenvalues as d free complex variables. Set a=D_1/2 and t²N equal to degrees 2..d+1 of D(log D-D_1t). First 2d moment vanishing is equivalent to d-1 homogeneous conditions
\[
 [t^j]D(\log D-D_1t)=0,\qquad d+2\le j\le2d.
\]
They have a nonzero projective solution by the dimension theorem. If e=deg D<d, the numerator 2D²L' has degree <=max(2e,d+e)<2d; if e=d but D has s<d distinct roots, D rad(D) clears the possible poles of L', and the numerator degree <=d+s<2d because L' is bounded at infinity. Both cases contradict the nonzero logarithmic residues. Thus the roots are distinct and nonzero. Partial fractions of N/D are v_i²/(1-lambda_i t), and complex square roots realize a diagonal Gaussian form. The next moment is necessarily nonzero by the same residue argument.

Now 2L'=C t^(2d)/D², C!=0. With S(x)=prod(x-lambda_i), evaluating at each pole before canceling D² forces v_i²=C/[lambda_i S'(lambda_i)^2], so none of these marked coordinates is zero. For an infinitesimal tangent of the homogeneous conditions,
\[
 2D^2\delta L=2\delta a\, tD^2-D\delta D+t^2(D\delta N-N\delta D)
\]
has degree <=2d+1 and order >=2d+1. The scaling tangent delta L=tL' spans this possible numerator. Subtract scaling; at each root the remaining identity forces delta D=0 there, and delta D(0)=0 then gives delta D=0 identically. Simple roots force every remaining eigenvalue variation zero. Therefore the projective intersection is transverse, and it is finite (a positive-dimensional projective component intersects lambda_1=0, forbidden). Bézout counts exactly prod_{j=d+2}^{2d} j ordered projective points, multiplicity one. If an eigenvalue permutation equals a common scale zeta, the order of zeta divides d by its free action on nonzero eigenvalues and divides 2d+1 because the forced log series has that first nonzero index and is invariant under t→zeta t. Thus zeta=1 and the permutation is the identity. Dividing by d! gives Cat_d.

Alternatively the residue at infinity supplies a direct algebraic normalization: sum_i 1/lambda_i!=0 and C=-d det(M)^2/(2 sum_i 1/lambda_i). In scale sum_i 1/lambda_i=1 the monic S obeys S'(0)=-S(0) and
\[
 S\mid d S(0)^2(2S'+xS'')-2x^3(S')^3.
\]
This is also sufficient on the full simple nonzero spectrum stratum by the residue decomposition; see Gauss's proof receipt above.

## Literal tree correspondence
The differential 2L'(t)dt has one zero of order 2d at 0, d double poles at the t_i with residues -1, and a double pole at infinity with residue d. Conversely, normalize such a differential by sending its unique zero to 0 and its positive-residue pole to infinity. The remaining scale is exactly the projective equivalence; the rational derivative after subtracting -D'/D has zero residues and a rational primitive of form 2at+t²N/D. Thus all and only our sharp spectra are obtained.

The residue vector (d,-1,...,-1) has no vanishing proper nonempty subsum. Gendron–Tahar's Lemma 3.10 gives the corresponding decorated embedded trees. Every edge points toward the unique positive-residue pole. Each double pole carries two half-edges; the parent edge fixes the two half-edge gaps at every nonroot, and at the root the two half-edges choose one corner, specifying a child order. Removing these forced decorations gives precisely a rooted ordered plane tree; restoring them gives the inverse. Each edge period is the count of vertices in the subtree away from the root. The usual contour yields a Dyck path of length 2d. This is the cited theorem specialized to the spectra, not a claim that degree-three Moore graphs or other conjectures follow.

Independent review references above confirm both the reducedness and projective freeness, and the primary geometric classification has been checked. The proofs are characteristic zero; no Lean formalization is claimed.
