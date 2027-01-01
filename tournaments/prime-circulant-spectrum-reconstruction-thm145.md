# Prime circulant spectral reconstruction (archive THM-145)
Status: proved for all odd primes, by an elementary independent argument; not a proof of an unrelated named open conjecture. AI-assisted mathematical proof, with finite exact replay.

Source conjecture: [THM-145](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-145-spectral-topological-bridge.md), originally verified at p=7,11,13.

**Theorem.** Let S,T be skew connection sets in Z/p, where p is an odd prime. If their unmarked Fourier magnitude spectra agree, then the resulting circulant tournaments are isomorphic by multiplication by a nonzero residue. In fact it suffices for one magnitude at a nontrivial character to occur in both spectra.

**Proof.** Put f_S=1_S-1_{-S}, F_S(X)=sum_{j=0}^{p-1} f_S(j)X^j; likewise T. For a nontrivial p-th root z, F_S(z)=2 sum_{s in S}z^s+1 is purely imaginary and |sum_{s in S}z^s|²=(1-F_S(z)²)/4. Match the two given roots by relabeling T with a multiplier. The equality implies F_S(z)^2=F_T(z)^2, so F_S(z)=±F_T(z) in the field Q(z). The corresponding polynomial difference or sum is divisible by Phi_p(X)=1+X+...+X^(p-1), since z is primitive. Its degree is at most p-1 and its constant coefficient is zero. It must therefore be the zero polynomial. The signs mean S=T or S=-T after the relabeling, and -1 itself is a multiplier. QED.

The elementary symmetric functions of the nontrivial half-spectrum determine its multiset, since opposite Fourier characters have identical magnitudes. Thus the archive's all-prime uniqueness claim for Omega profiles holds, with named characters transported by the multiplier (and the source's character-independent symbol dimensions unchanged). Graph isomorphism gives all path homology invariants. No explicit formula for the ranks in terms of the ESFs is asserted.

[Full proof, composite marked-spectrum extensions and exact correlation replay](https://github.com/eliottcassidy2000/each-problem/blob/b8ec01477ec79940ea1a9a869529a7200020d429/tournaments/weil-s69-prime-spectral-reconstruction-prime-power-fibers-20270101.md).
