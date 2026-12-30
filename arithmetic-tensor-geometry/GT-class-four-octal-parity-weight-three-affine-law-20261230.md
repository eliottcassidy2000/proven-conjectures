# GT class-four composition is a weight-three affine law with an exact octal parity correction

Extend the [reviewed class-four five-site register](https://github.com/eliottcassidy2000/proven-conjectures/commit/86f7cd4051f701efa552f3801fcacc5b92c08b3b). For an existing GT pair (λ,f), write t=[x,y], u=[x,t], v=[y,t], f≡t^c u^a v^a mod γ₄, c=(λ²−1)/24, and A_{λ,f}(x)=x^λ, A_{λ,f}(y)=f⁻¹y^λf. All coefficients lie in Zhat.

**Theorem.** The named class-four action has an injective representation into the group of pairs (λ,B) with λ∈Zhat^×, B∈Zhat and
   B ≡ (λ²−1)/24 (mod 2),
under the affine composition law
   (λ,B)·(μ,C)=(λμ,B+λ³C),
where B=2a+c. The parity condition is exactly the quadratic octal character: B odd iff λ≡3 or5 mod8. The image of actual GT pairs need not exhaust this parity subgroup.

Proof. In class three, powers collect as
   [x^r,y^s]=t^(rs)u^(s·binom(r,2))v^(r·binom(s,2)).
Both signs are positive with our convention: induct in each argument using conjugate commutator products; u,v are central. Extend integer exponents continuously to Zhat. Since Aλ(y) differs from y^λ only in degree≥3, it does not affect Aλ(t) modulo γ₄. Thus
   Aλ(t)=t^(λ²)u^(λ²(λ−1)/2)v^(λ²(λ−1)/2),
   Aλ(u)=u^(λ³), Aλ(v)=v^(λ³).
Composition Aλ,f∘Aμ,g has conjugating word f Aλ(g); multiplication in class three on γ₂ is commutative. Consequently
   c_comp=cλ+λ²cμ=(λ²μ²−1)/24,
   a_comp=aλ+λ³aμ+λ²(λ−1)cμ/2.
Doubling the second equation and adding the first yields B_comp=Bλ+λ³Bμ. This is exactly the semidirect product law of weight3 translations.

By the five-site theorem λ,a determine the entire named class-four action injectively. Given λ, B determines a because 2 is not a zero divisor in Zhat; a exists iff B≡c mod2. Finally c=(λ²−1)/24 mod2 is (λ²−1)/8 mod2 since 3 is a unit modulo2. This is odd precisely for λ=3,5 mod8, the sign of the supplementary quadratic character of 2. The condition is closed under multiplication and inversion because this quadratic character is multiplicative and λ³ is odd. It describes the containing affine group, not the exact attainable GT image.

This is an exact finite-order bridge between the user's mod8 multiplication-table/Bott data, Mac Lane pentagon coherence, and earlier affine Collatz conductors: the cubic-weight action is genuinely affine only after a parity-corrected shift. No inference about Collatz convergence, full GT or arbitrary nontrivial parameter realization follows. Both two/three-cycle input and named action are explicit; the pentagon may constrain the image.

Independent audit confirms positive collection signs, composition order, parity subgroup and injection, with no surjectivity claim.
