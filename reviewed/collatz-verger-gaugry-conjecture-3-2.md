# Conjecture 3.2 of Verger-Gaugry: finite wave-prime alphabet is impossible on a divergent Collatz orbit

2026-12-28. Complete short deduction from classical Størmer finiteness. Source and formulation: Jean-Louis Verger-Gaugry, [Divergent Trajectories in the 3x+1 Problem and a S-units Equation, arXiv:2611.14569v1](https://arxiv.org/html/2611.14569v1#S3), Conjecture 3.2. No priority claim; the paper itself proves the bounded-wave-height case.

## Proof
Use the paper's shortcut map T(x)=x/2 for even x and (3x+1)/2 for odd x. A wave begins at an odd local minimum μ, has at least two successive odd-source steps, and ends at its first even value. Its prime alphabet includes the factors of μ+1, of T(μ) and every subsequent value through the peak, and 3.

Let S be a finite set of primes. Suppose a wave has alphabet contained in S. Put y=T(μ)=(3μ+1)/2. By the definition all prime factors of y belong to S. But y+1=3(μ+1)/2, so all prime factors of y+1 also belong to S. The two are consecutive positive S-smooth integers. Størmer's 1897 theorem states that only finitely many such pairs exist for a fixed finite S; see D. H. Lehmer, [On a problem of Størmer, Illinois J. Math. 8 (1964), 57–79](https://projecteuclid.org/journals/illinois-journal-of-mathematics/volume-8/issue-1/On-a-problem-of-St%C3%B8rmer/10.1215/ijm/1256067456.full). The map μ↦y is injective. Thus there are only finitely many possible μ, uniformly in all wave heights.

Every divergent orbit has infinitely many wave minima (the source's Theorem 1.2(ii); directly, after a last wave every odd-start ripple and its following halvings strictly decreases the odd local minima above one). No state repeats in a divergent orbit, since the map is deterministic and a repetition would make the tail periodic and bounded. Hence the wave minima are distinct, contradicting the finite set above if the union of their alphabets is finite. This proves Conjecture 3.2.

## Stronger observations
The proof uses only the factors of μ+1 and the first successor, plus 3, not those of the full excursion. For any set of distinct odd inputs μ (whether or not they are wave-minima, or even occur in one orbit), a uniform finite bank of primes supporting both μ+1 and T(μ) is impossible.

The same argument at the terminal peak W works: write μ+1=2^k u, u odd, k=v₂(μ+1). The first even value is W=3^k u−1, so W and W+1 are supported by the wave alphabet. For any finite S, all but finitely many waves of a divergent orbit have both their first-successor pair and peak pair outside the S-smooth consecutive-pair bank. This does not say which of the two numbers has a prime beyond S.

There is a quantitative version without any upper bound on wave height. For a finite union S of size s and largest prime Q>3, Lehmer's explicit count bound is (Q+1)(2^s−1)/2 for distinct consecutive S-smooth pairs. Thus N distinct wave minima whose combined alphabets lie in S satisfy N≤(Q+1)(2^s−1)/2. For Q≤3, the same bound with the larger bank {2,3,5} suffices. This is an effective cardinality restriction; the Pell procedure of Størmer/Lehmer gives an actual finite list.

## Scope
The result excludes finite prime alphabets, as conjectured in 3.2. It does not establish positive density of the generated prime set (an infinite set can have zero density), so does not establish Conjecture 3.1 or general Collatz convergence. It also does not exclude nontrivial periodic trajectories. The fixed finite-bank condition is much stronger than a sparsity condition. Independent review passed: see the [review of the original wave definition and Lehmer count bound](https://github.com/eliottcassidy2000/proven-conjectures/commit/b3d5cf5554e3c69e9f547955cb865fe519acd3c7). The restricted conjecture is proved as stated.
