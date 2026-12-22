# Mészáros's ordinary-tightness / p-tightness question

**Scope: proved implication in the source's bounded-degree Benjamini–Schramm graph-operator setting; source priority and external peer review not established.** This is a specific question in determinantal probability, not a solution of any unrestricted Erdős problem.

[Primary statement](https://arxiv.org/pdf/1905.11459#page=22): immediately after Theorem 5.1 of András Mészáros, *Limiting entropy of determinantal processes*, arXiv:1905.11459v2, the author asks whether ordinary tightness suffices for the entropy convergence theorem in place of p-tightness.

**Answer:** yes under the original hypotheses. Riemann's successive-radius contraction argument was independently checked. The normalized squared-row trace criterion and local calculus imply local convergence of the standard doubled projection dilation from Proposition 5.2. Theorem 5.1 therefore applies. No approximation by an uncontrolled entrywise truncation is needed.

- [Proof and exact source crosswalk, including the second-moment criterion, finite-component caveat, joint operator calculus and spectral cuts](https://github.com/eliottcassidy2000/math/blob/4ff48c6e72184635dba13a6b6ca2b8c9731b2d99/research/heraclitus-dpp-meszaros-tightness-second-moment-joint-calculus-and-projection-lift.md).
- [Independent complementary proof](https://github.com/eliottcassidy2000/math/blob/903919946c4a864ab0230c00026cc4ef757be0a9/research/dpp-local-tight-calculus-unbounded-degree-second-moment.md).

The operator-calculus implication itself extends to locally finite, not uniformly bounded-degree graph limits by controlling reverse multiplicity on good balls of twice the previous radius. No extension of the entropy theorem beyond its own graph hypotheses is claimed. The reverse implication is asymptotic tightness; uniformly tight finite sequences additionally require zero infinite-distance mass in every finite term. There is no claim of historical novelty without a completed priority check.
