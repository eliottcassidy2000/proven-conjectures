# Complete exclusion of nontrivial mechanical 10/110 Collatz cycles
Status: complete elementary proof of the restricted mechanical-block target; author algebra audit and exact finite replay; independent review pending. Not a proof of ordinary Collatz, nor a historical-priority claim.

Provenance: based on the repository's existing adjacent-swap and repetition-factor mechanism, [October 20 pinned prior result](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/collatz_one_swap_exclusion_20261020/REPETITION_FACTOR_OBSTRUCTION.md). The scope here is mechanical words on the two **blocks** 10 and 110, not mechanical coding on individual bits; it settles the all-length divisibility question for that specified family. The finite replay tests the swapping identity, not unrestricted cycle exclusion.

Let T be shortcut Collatz: odd x↦(3x+1)/2, even x↦x/2.
A=10 gives A(x)=(3x+1)/4; B=110 gives B(x)=(9x+5)/8.
A mechanical cyclic word of length N in blocks A,B has slope c/N,
0≤c≤N, at phase i is defined by marking A on step k precisely when
(i+kc mod N)≥N−c. Otherwise B. It realizes c short A blocks.
If gcd(c,N)>1, the word is repetitions of the primitive word at
N/g,c/g; each affine repeat has the same unique fixed point, since
positive multiplier unequal to 1 (powers 2 and 3). Reduce to primitive.
The constant-word cases c=0 or N are iterations of one map;
B has fixed point −5 (not positive), A has fixed point 1.

Assume 0<c<N, gcd(c,N)=1. Every phase i is a cyclic shift, so an
actual integral cycle realizes an integer fixed point x_i for every
phase. The composed map has common multiplier P/Q, with
P=3^(2N−c), Q=2^(3N−c). Set D=Q−P>0 for a positive fixed point
(all constants positive). Each phase has form (P x+C_i)/Q;
hence D divides every C_i.

Consecutive phases i=N−c−1 and i+1=N−c differ in exactly the first
two block letters: BA versus AB. At k=0 the old residue is N−c−1
and the new is N−c, at k=1 old is N−1 and new wraps to 0.
Every later step has identical classification because multiplication
by c permutes the N residues. The denominators for these first two
blocks are both 32, and their numerator slopes both 27. Directly
A∘B=(27x+23)/32, B∘A=(27x+29)/32. Appending the common suffix
multiplies the numerator-constant difference by a pure power of 3.
Therefore C_(i+1)−C_i=±6·3^j, where j denotes the sum of odd steps
in the common suffix. Since D is coprime to 6, D must be 1.
But Q=2^(3N−c), P=3^(2N−c), so Q−P=1 implies Q≡0 mod8 when
3N−c≥3 and P≡−1 mod8, impossible: 3^b is 1 or 3 modulo 8.
For all mixed words N≥2, 3N−c≥5. Thus no positive integral
mixed mechanical cycle exists at any length, whether or not c is
the nearest-above carry count. Constant A yields the usual 1↔2
shortcut cycle (ordinary 1→4→2→1); constant B negative fixed
point −5 for its block, not a positive cycle.

Structural connection: adjacent circle-cut phase exchanges are
commutators of two affine maps with pure 2/3 units. The all-phase
divisibility makes the carry denominator divide this unit, rather
than its massive numerator. This is a literal positive-integer
Collatz obstruction for mechanical block words, distinct from
general peak-three nonmechanical cycles and the full conjecture.

## Separated swap obstruction
Suppose two rotations of any A/B cyclic block word, not assumed
mechanical, differ only by a single transposition, written
B V A W vs A V B W, where V and W are common words. Let V's affine
map be (R x+C)/S. Composing the swapped segments gives
A∘V∘B = (27R x+15R+24C+8S)/(32S)
B∘V∘A = (27R x+9R+36C+20S)/(32S).
After the common W the difference is 6(R−2C−2S) times a power of 3.
Therefore every genuinely integral cycle needs D=Q−P to divide
R−2C−2S. Empty V gives −1, as above. One intervening block A gives
−7, B gives −17. As D>0 and Q divisible by 8, D≡5 or7 mod8, so
D=17 is impossible and D=7 is the only possibility for V=A.
Then 3^O≡1 mod8 requires O even; mod3 gives E even. Factor
(2^(E/2)−3^(O/2))(2^(E/2)+3^(O/2))=7,
so E=4,O=2. A mixed block word with two swapped positions separated
by an intervening block has length at least3, E≥7, impossible.
Thus single-swap rotational witnesses with ≤one intervening block
exclude every mixed positive cycle, no mechanical hypothesis.

For arbitrary V this gives a concrete divisibility ledger, not
merely an estimate. If R−2C−2S=0 no exclusion follows from that
swap by itself. In this A/B alphabet that value is actually never 0:
R odd, 2C+2S even. Hence D≤|R−2C−2S| necessarily. Since for k blocks,
R≤9^k, S≤8^k and C=O(9^k) (per-step constants bounded, see direct
product estimate), this is an exponential lower bound on separating
word length in terms of log D. The exact factor remains more useful.


## Exact replay (Python 3)
```python
from math import gcd
from itertools import product
def comp(word):
    P=Q=1; C=0
    for letter in word:
        p,q,b=(3,4,1) if letter=="A" else (9,8,5)
        C=p*C+b*Q
        P*=p
        Q*=q
    return P,Q,C
count=0
for n in range(2,101):
    for c in range(1,n):
        if gcd(n,c)!=1: continue
        def word(i):
            return "".join("A" if (i+k*c)%n>=n-c else "B" for k in range(n))
        w=word(n-c-1); z=word(n-c)
        assert w[:2]=="BA" and z[:2]=="AB" and w[2:]==z[2:]
        p,q,x=comp(w); p2,q2,y=comp(z)
        assert (p,q)==(p2,q2) and abs(x-y)==6*comp(w[2:])[0]
        assert gcd(q-p,6)==1
        count+=1
print("primitive slopes:",count)
for n in range(7):
    for V in product("AB",repeat=n):
        R,S,C=comp(V)
        a=comp(("B",)+V+("A",)); b=comp(("A",)+V+("B",))
        assert a[:2]==b[:2] and a[2]-b[2]==6*(R-2*C-2*S)
print("middle words:",127)
```

Expected output: 3043 primitive slopes and 127 middle words. Falsification check: a differing suffix, a nonunit adjacent-swap carry difference, or a mixed positive integral mechanical block cycle would contradict the proof. No finite search is used in the all-length argument.
