# Two smallest nonbinomial monic cycle-packing strata: complete classification

Status: complete scoped proof with finite exact local-table verification by author; independent review pending. No claim of historical priority, unrestricted Chan–Pak coverage, or formal verification.

The odd-cycle packing interpretation and Rédei–Berge evaluation follow the archive’s named cycle-pack work; see [pinned hidden-cycle lift](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) and [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76). Here the word “monic” means a unique maximum packing, not a restriction on the leading Hamilton Walsh coefficient.

# Equality classification for the monic packing gap and exact Hamilton counts

Let Z_T(z)=Σ_P z^{|P|}, over packs of vertex-disjoint directed odd
cycles. If Z has unique highest-degree pack of size r≥2, each member
of that pack is a directed triangle. The previously proved gap says
c_(r−1) is r in the binomial case and at least r+4 otherwise.
Here we classify **equality c_(r−1)=r+4** and get its entire polynomial.

## Theorem
Every equality tournament is an ordered join of r cyclic-triangle
blocks and any number of singleton blocks, with all inter-block arcs
forward except exactly one return arc from a later triangle block B to
an earlier triangle block A; between A and B there are only
cyclic-triangle blocks, no singletons. Conversely every such board
has unique maximum pack r and coefficient r+4.

Proof: each directed odd cycle with a longer member than a triangle
would admit a substitution by a triangle on its own vertices, contradicting
uniqueness. Every outside vertex must have uniform contact to every packed
triangle, else one mixed row yields a new triangle replacing the old.

For two packed triangles with nonuniform contacts, local six-vertex
board must have exactly one disjoint pair of triangles: any other pair
lifts by all the other r−2 original triangles to another maximum pack.
An exhaustive 510-board check of the nine cross bits shows all such
boards have at least six odd cycles, with exactly six iff there is one
return against the other eight cross arcs (18 labeled masks).
Each local odd cycle extends by the other r−2 original triangles, yielding
at least four extra (r−1)-packs (the two original cycles give baseline
packs). Distinct defective pairs of triangles give disjoint extra families:
every extra pack contains a named cycle joining the two particular blocks,
so they cannot coincide. Hence under equality there is exactly one
defective pair and it has exactly one backward arc.
If all pairs were uniform, contract packed triangles and keep outside
singletons. A cyclic triple of quotient vertices with zero, one, or three
triangle blocks contradicts maximality or uniqueness; one with two
blocks produces nine distinct extra (r−1)-packs. A transitive quotient
gives the binomial polynomial, not equality. Thus there is a defective pair.

Now contract all triangles and leave outside singleton vertices.
For the unique bad pair use the majority orientation A→B (eight vs one).
This is a tournament. Any cycle of three quotient blocks avoiding the
pair A,B leads to exactly the same contradiction/9 extras above.
A cyclic triple containing A,B and a singleton yields at least eight
cross triangles, each extending by other r−2 packed triangles; these
are new additional packs. A cyclic triple containing A,B and a third
packed triangle can lift three disjoint cross triangles replacing all
three original cycles: choose a bijection A→B avoiding the one
exceptional contact, and match with the third block arbitrarily.
This contradicts uniqueness. Therefore the majority quotient is
transitive. Any singleton strictly between A and B yields the triangle
a→s→b→a using the named reversed arc b→a; that is another extra
(r−1)-pack beyond the four in the local 6-board. So there are no such
singletons.

Conversely every cross-block cycle in this ordered board must use the
unique return arc and thus touch A,B. At most one such cross cycle can
occur in a pack. It replaces at least two original packed triangles
by one, so it cannot occur in a maximum r-pack. To get an extra
(r−1)-pack it must touch exactly those two packed triangles, hence it
can only use vertices of the local single-return pair because there are
no singleton blocks between. Exactly four additional odd cycles occur,
and thus exactly r+4 packs of size r−1. QED.

## Full polynomial and scalar consequence
Let m be number of intermediate triangle blocks between A and B.
Choose k of them to be met by the returning cycle. Its forward path
runs from a to b; in each endpoint triangle the possible path lengths
in vertices 1,2,3 each have multiplicity one; in each visited
intermediate triangle those three lengths each have multiplicity three.
Length polynomial is (t+t²+t³)^2 [3(t+t²+t³)]^k.
Taking the odd part at t=±1 gives
c_odd(k)=(9^(k+1)−(−3)^k)/2.
Every untouched triangle block is independently packable. Consequently
Z_T(z)=(1+z)^r+
 z/2 · (1+z)^(r−2−m)·[9(10+z)^m−(z−2)^m].

At z=2 by Rédei–Berge, H=17·3^(r−2) if m=0.
For m≥1, H=3^r(1+4^m).
Thus this entire next-to-minimum monic stratum has exactly one
possible prime Hamilton-path count, 17 (r=2,m=0). Neither this stratum nor the second-gap stratum below contains any H divisible by 7. This limits compensating the polynomial
carry by the smallest allowed monic defect; arbitrary polynomials,
higher defects and all-count Chan–Pak coverage are unaffected.

Proof dependencies: previously shared monic gap theorem; 510 finite
local six-vertex boards exact replayed. Completeness of that finite
local table is used for classifying the equality contact. The rest is
an all-order structural proof.

# Second monic defect is seven; its equality family has prime count 23

In the same notation as the first-gap theorem, there are no monic
packing polynomials with c_(r−1)=r+5 or r+6. The next possibility
c_(r−1)=r+7 occurs precisely for the ordered sum of cyclic triangles
and singleton spectators, except **two backward arcs sharing an
endpoint** from a later triangle B to an earlier triangle A, and
no singleton strictly between A,B.

Use the same unique maximal triangle pack, uniformity of outside
vertices, and quotient cyclic-triple argument. The 510-cross-board
table with exactly one disjoint triangle pair now gives allowed
odd-cycle excesses 4,7,9,10,11,12,14,17,18, with excess7 on exactly
36 masks: two minority arcs with common head or tail (including
complement). Each nonuniform pair contributes ≥4 extras independently.
For excess ≤7 there is therefore at most one nonuniform pair.
If zero, quotient either transitive or ≥9 extra packs as before.
For a unique nonuniform pair the majority quotient must be transitive:
a cyclic triple containing the pair and one singleton has at least
seven cross triangles (already > the remaining permitted excess,
since local pair contributed ≥4). A third packed triangle allows
a perfect matching of the three-by-three majority contacts with
at most two omitted entries, creating a second maximal pack.
A cyclic triple not containing the bad pair is ruled out as in the
first-gap proof.

If the local mask is the single-return one (excess4), any singleton
between A,B creates five additional odd cycles visiting that singleton,
besides the original four: length generating polynomial
t(t+t²+t³)^2 has odd coefficient sum (9+1)/2=5.
So with no singleton between, the coefficient is r+4 exactly; with
one it is ≥r+9. This excludes r+5 and r+6 and removes all single-return
equality candidates at r+7.
Local excess7 must then be the two returns sharing a vertex. Every
intermediate singleton gives at least one more cross cycle, excluded.
Conversely on this family all cross cycles must use one of the two
return arcs and no two cross cycles can be disjoint because the
arcs share an endpoint. Thus maximum pack unique, and all r−1
extras must touch exactly the endpoint triangles, giving seven.

For m intermediate cyclic-triangle blocks, every returning odd cycle
that visits at least one specified set of k≥1 intermediates may use
either return, and its forward route cannot use an A-B forbidden
direct contact because it must visit the named intermediates. The
count is twice the single-return count, 9^(k+1)−(−3)^k. For k=0
the local exact count is seven, one fewer than twice four.
Therefore
Z=(1+z)^r+
 z(1+z)^(r−2−m)[9(10+z)^m−(z−2)^m]−z(1+z)^(r−2).
At z=2,
H=23·3^(r−2) if m=0, and H=3^(r−2)(7+18·4^m) for m≥1.
The only prime attained in this second-gap monic stratum is 23;
neither family has any H divisible by 7 (for m≥1 7+18·4^m
is not zero mod7). Together with the first-gap stratum, this is
a genuine obstruction on the next two minimal monic coefficient
compensations, not an unrestricted Hamilton-count exclusion.

## Standalone exact replay
Run under Python 3; expected 18 first-gap masks, 36 second-gap masks, 10 literal path DPs per stratum. The finite local table is used in the general classification; larger DPs are cross-checks only.
```python
from itertools import combinations,permutations
from math import comb
def mk(r,m):
 n=3*r; A=[0]*n
 for a,b in combinations(range(n),2):
  if a//3==b//3:
   if (a%3+1)%3==b%3:A[a]|=1<<b
   else:A[b]|=1<<a
  else:A[a]|=1<<b
 b=3*(m+1); A[0]^=1<<b;A[b]|=1
 return A
def local(mask):
 A=[0]*6
 for h in (0,3):
  for j in range(3):A[h+j]|=1<<(h+(j+1)%3)
 for i in range(3):
  for j in range(3):
   if mask>>(i*3+j)&1:A[i]|=1<<(3+j)
   else:A[3+j]|=1<<i
 return A
def cycles(A):
 n=len(A);c=[]
 for k in range(3,n+1,2):
  for s in combinations(range(n),k):
   for p in permutations(s[1:]):
    t=(s[0],)+p
    if all(A[x]>>y&1 for x,y in zip(t,t[1:]+t[:1])):
     c.append(sum(1<<i for i in t))
 return c
masks=[]
for mask in range(1,511):
 c=cycles(local(mask));p=sum(not(a&b) for a,b in combinations(c,2))
 if p!=1:continue
 assert len(c)>=6
 if len(c)==6:masks.append(mask)
assert len(masks)==18 and all(min(x.bit_count(),9-x.bit_count())==1 for x in masks)
def hp(A):
 n=len(A);dp=[[0]*n for _ in range(1<<n)]
 for i in range(n):dp[1<<i][i]=1
 for m in range(1,1<<n):
  for i,f in enumerate(dp[m]):
   if not f:continue
   dest=A[i]&~m
   while dest:
    bit=dest&-dest;dest-=bit;j=bit.bit_length()-1
    dp[m|bit][j]+=f
 return sum(dp[-1])
for r in range(2,6):
 for m in range(r-1):
  h=hp(mk(r,m))
  t=17*3**(r-2) if m==0 else 3**r*(1+4**m)
  assert h==t,(r,m,h,t)
print('510 local boards; 18 equality masks; 10 Hamilton DPs through r=5')


masks2=[]
excesses=set()
for mask in range(1,511):
    c=cycles(local(mask))
    if sum(not(a&b) for a,b in combinations(c,2))!=1:
        continue
    e=len(c)-2
    excesses.add(e)
    if e==7:
        x=mask if mask.bit_count()<=4 else 511^mask
        ij=[divmod(i,3) for i in range(9) if x>>i&1]
        assert len(ij)==2 and (ij[0][0]==ij[1][0] or ij[0][1]==ij[1][1])
        masks2.append(mask)
assert len(masks2)==36 and 5 not in excesses and 6 not in excesses
for r in range(2,6):
    for m in range(r-1):
        A=mk(r,m)
        b=3*(m+1)+1
        A[0]^=1<<b
        A[b]|=1
        h=hp(A)
        t=23*3**(r-2) if m==0 else 3**(r-2)*(7+18*4**m)
        assert h==t,(r,m,h,t)
print("510 masks, 36 second-gap equality masks, 10 Hamilton DPs")

```
