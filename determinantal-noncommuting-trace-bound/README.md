# Lyons–Thom's noncommuting determinantal coupling inequality

**Verified proof in stated sofic scope; priority and external referee review remain open.** Not an Erdős problem.

[Original question](https://arxiv.org/pdf/1402.0969#page=25), Russell Lyons and Andreas Thom, *Invariant Coupling of Determinantal Measures on Sofic Groups*, arXiv:1402.0969v2 (discussion after Lemma 7.8), asks whether the sharp d-bar bound by the trace norm of two positive contractions remains valid without commutation.

**Answer:** yes in the finitely generated sofic setting of their own Theorem 5.1. Euler's ordered-path subdivision, independently developed and checked by Hadamard and Hardy, inserts an admissible common upper contraction between sufficiently close points on an interior straight segment. The two ordered costs sum to the trace norm of the increment, by Lemma 7.2. Send the interior collar width to zero. Constant 1 is sharp for scalar kernels. Finite matrices follow by the same argument and ordinary monotone couplings. The nonsofic ordered-coupling question is not asserted.

- [Independent detailed proof, credit, and review](https://github.com/eliottcassidy2000/math/blob/ce6e685e17e3429a5c6a475c41c8bb68f9b27f35/research/hadamard-lyons-thom-noncommuting-dbar-invariant-trace-bound.md).
- [Independent primary-source audit and extension to sofic rooted networks and finite simultaneous mark paths](https://github.com/eliottcassidy2000/math/blob/b4ab83bcf222c2e233db81d9ff7c6d09e99ae06d/research/heraclitus-lyons-thom-noncommuting-trace-coupling-sofic-rooted-network-extension.md).

The extension uses the common trace-preserving embedding of Theorem 8.4, finite-matrix trace-cost couplings, and their Lemma 9.2 to take one joint marked sofic limit. The new joining has root mismatch at most the trace norm. These proofs have been checked internally against the stated mathematical assumptions; no claim of publication or first discovery without a completed priority search.
