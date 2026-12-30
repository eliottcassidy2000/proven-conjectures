# All four third-excess families admit an actual four-summand death

Use the [reviewed two-lane clocks](https://github.com/eliottcassidy2000/proven-conjectures/commit/92b8568b714ca78de070f56a573786869c428e7f)
and the [third-excess exclusion lemma](https://github.com/eliottcassidy2000/each-problem/commit/006b854f2a3e07753285f4e0dacaabe393f5fa4b).
In the increasing merge $A_i=4i+1+2c$, $B_i=4i+2$ for $i\ge0$,
use **all distinct finite arities** at least two. This is the independent
attack model. A death here is called quartic if its target is the sum of
four earlier members of its pot and no smaller number suffices.

**Conclusion.** A completed play through $T_c(k)+3$ can have a quartic
death exactly for strict $c=0$, $k=4$ or $k\bmod27\in\{9,13\}$,
and handicap $c=1$, $k\bmod27\in\{19,23\}$. None can do so earlier.
Necessity is the cited exclusion: any play of this kind supplies a
disjoint matching with one higher-arity edge. The construction below
proves sufficiency for all nonnegative scales, including the extra
chronology check that a matching alone would not imply.

## Scope, provenance and checks

Here each stream entry must be put into a live pot; a pot boils and leaves play immediately if the new entry equals a sum of at least two distinct entries previously there. T is the minimum completion time without a prescribed death type. The theorem concerns existence by the third extra date and impossibility through the second, **not** the classification of later dates or of the shared-pool minimax game.

This combines [Gauss's exclusion](https://github.com/eliottcassidy2000/each-problem/commit/006b854f2a3e07753285f4e0dacaabe393f5fa4b) and [Lagrange's construction](https://github.com/eliottcassidy2000/each-problem/commit/23d82dae1234a79f1c26c3c79d7b7e8491854c79). The underlying all-k clock theorem is cited above. The lower calculation was independently checked against its square expansion, with all four integral minima and small cases recomputed. Heraclitus independently audited the protected-pot chronology, including the exceptional filler assignment and the four affine families. The reviewer also reported reconstructing exact subset-sum deaths for m=0,1,2,3,4,5,10,30,100 on all four rays (36 plays, 62,992 assignments). The argument for all m is the affine separation and the protected-pot inequality, not this sample. This is an internal mathematical review, not a proof-assistant formalization or an external priority claim.

## Why only these rays

Use e=N mod 2, σ=2c−1. The clock theorem gives the least N with
27N≥98k+σ(16−13e), except T₀(2)=7 and T₀(4)=15. Write p,q for the numbers of odd and even ingredients, t for the number of odd targets. A single witness with a odd and b even ingredients has target parity τ=a mod 2. Reduction modulo four gives floor(a/2)+b ≡ 1−τ mod 2. Thus 3a+2b−6−τ=4z with z=(a+b+floor(a/2)−3)/2 a nonnegative integer. Only AA, ABB, BBB have zero price, and every arity at least four costs at least one. Use z henceforth for the total price. Then 3p+2q=6k+t+4z.

Put v=(p,q,t,k−t), w=(39,26,7,20)/27 and L=(1/2,0,e−1/2,−e). Summing smallest ingredients against largest targets as in the clock theorem gives kN≥‖v‖²+σL·v. Because 27w·v=98k+52z, completing the square yields

    δ := 27N−98k−σ(16−13e)
       ≥ 104z+(27/k)(‖v−kw+σL/2‖²−(1+2e)/8).

At the first ordinary threshold δ≤39; two more dates increase δ by 54. Even adding 81/8 cannot reach 104, and at the exceptional strict k=2,4 the actual δ at T+2 is 50,70. Earlier packings persist to this prefix. At T+3 no z≥2 is affordable, since the next increment is at most 40. At k≥11 the error allowance after dropping the squared norm is less than one. The checker below lists all eight residues with δ≥104: four have 106 and give the candidate rays, four have 104 and fail integrality. Indeed at δ=104 we need ‖108(v−kw+σL/2)‖²≤1458(1+2e). Each of the first two coordinates must have magnitude ≤67, so the displayed p,q ranges suffice. The minima on these four residue classes are 27702,24786,27702,48114; each exceeds even 4374. Shifting k by 27 translates v by (39,26,7,20), preserving the norm and the z=1 equation. Finally the small enumeration uses capacities, parity, ingredient count and the uncompleted square inequality; only strict 4 and 9 survive.

Run both Python blocks with assertions enabled; the first ends without an assertion failure and the second prints the replay counts.

```python
def T(k,c):
 if c==0 and k in (2,4): return {2:7,4:15}[k]
 N=max(1,98*k//27-2)
 while 27*N<98*k+(2*c-1)*(16-13*(N%2)): N+=1
 return N
rows=[]
for c in range(2):
 for r in range(1,28):
  k=r+27;N=T(k,c)+3;e=N%2;s=2*c-1
  d=27*N-98*k-s*(16-13*e)
  if d>=104: rows.append((c,r,d,e))
assert rows==[(0,2,104,1),(0,9,106,0),(0,13,106,1),(0,25,104,0),(1,8,104,1),(1,12,104,0),(1,19,106,1),(1,23,106,0)]
for c,r,d,e in rows:
 if d!=104: continue
 k=r+27;s=2*c-1
 for p in range(39*k//27-2,39*k//27+4):
  for q in range(26*k//27-2,26*k//27+4):
   t=3*p+2*q-6*k-4
   Y=(108*p-156*k+27*s,108*q-104*k,108*t-28*k+27*s*(2*e-1),108*(k-t)-80*k-54*s*e)
   assert sum(y*y for y in Y)>1458*(1+2*e)
small=[]
for c in range(2):
 for k in range(1,11):
  N=T(k,c)+3;e=N%2;s=2*c-1;A=(N-s*e)//2;B=(N+s*e)//2
  for t in range(k+1):
   for p in range(A-t+1):
    for q in range(B-k+t+1):
     if p+q<2*k or (p-t)%2 or 3*p+2*q!=6*k+t+4: continue
     if 2*(p*p+q*q+t*t+(k-t)**2)<=4*(A*t+B*(k-t))-s*(p-t): small.append((c,k,p,q,t))
assert small==[(0,4,7,4,1),(0,9,14,9,2)]
```

## Packing and the two marked gaps

The four rows below give $c,r,N_0,b_0,y_0$, four pure length offsets,
a gap $g$, and a list of four triples of labels. With $m\ge0$ put
$k=27m+r$, $N=T_c(k)+3=98m+N_0$, $b=16m+b_0$, $y=7m+y_0$.
Denote the pure lengths by $D_i=m+$ offset. The $b$ are odd.

* Reserve $A_0,A_{b+1}$. Pair the $b$ slots starting at odd index
  1 with the $b$ starting at $b+y+2$ by the half rotation
  $i\mapsto(i+\lfloor b/2\rfloor)\bmod b$. The two pieces interlace
  in their sums, giving one consecutive even-target band of length $b$
  starting at $b+y+3+\lfloor b/2\rfloor+c$.
* In increasing order of labels $0,\ldots,6,13,20,\ldots,25$ lay down
  even input blocks starting from index zero. The labels in pure triple
  $i$ all get length $D_i$; labels 6 and 13 get length $y$. **Before**
  labels $g$ and 13 insert one singleton each. Write $S_j$ for the
  resulting block starts and $h_1,h_2$ for these singleton indices.
* Sum the two reserved odd and two singleton even sites. This targets
  $B_Z$, $Z=b+1+h_1+h_2+1+c$. The $y$ ordinary mixed witnesses use
  $A_{b+2+i}$ and even blocks 6 and 13 in opposite orders; the odd
  targets begin at $O=b+2+S_6+S_{13}+y$. Each pure triple uses offsets
  $i,D_j-1-i,i$, giving consecutive even targets starting at the sum
  of its three starts plus $D_j$.

There are $b+y+1+\sum D_i=k$ edges. In rows 9 and 23 the even target
order is pure 0, singleton, pure 1, binary, pure 2, pure 3. In rows
13 and 19 interchange the singleton and pure 1. All starts, lengths,
and endpoints are affine in $m$, including lane capacities. The checker
tests nonnegative initial values and slopes of each separation gap
in this fixed order, and the odd-lane gaps. Zero-length blocks cause
no problem. The larger-scale literal replays are supplementary.

## A necessary chronological repair

The four reserved ingredients, in the order odd, odd, even, even, are

| r | first | second | third | fourth |
|---|---:|---:|---:|---:|
| 9 | 1 | 64m+25 | 4m+2 | 52m+18 |
| 13 | 1 | 64m+33 | 8m+6 | 52m+26 |
| 19 | 3 | 64m+51 | 8m+2 | 52m+38 |
| 23 | 3 | 64m+59 | 4m+2 | 52m+46 |

Once sorted, each exceeds the sum of its predecessors, with **one
exception**: at strict $k=13$ the packing would kill its reserved pot
early because $1+6+26=33$. Use the separate literal patch in the
verifier, starting $1+5+10+50=66$, instead. This is why one must
check the four ingredients and not just the last sum.

Protect the reserved pot from all filler. Use the designated-witness
strategy on the others, placing discarded values and filler in any
other live pot until the reserved target. This is always possible:
the reserved target's stream date is $2Z+2-c$, respectively
$60m+24,62m+34,62m+47,60m+55$. These are below
$T_c(k-1)$, respectively $98m+29,98m+44,98m+66,98m+81$.
The repaired $k=13$ target still has date 34. If every other pot
were already gone, ignoring the reserved pot and its sites would
give $k-1$ disjoint witnesses earlier than their proved clock.
After the protected death use ordinary filler routing. All four
ingredients are positive, so no proper subset can produce the final
target. The high-arity death therefore occurs literally.

For strict $k=4$, use the exclusion note's four pots with targets
26, 30, 33, 34. Their ingredient lists are respectively
$(1,2,6,17),(5,25),(9,10,14),(13,21)$. Put the two filler values
18 and 22 into the second pot. The first stays protected until 26;
the second has no earlier sum within $5,18,22,25$. This completes
the exceptional case as well. The earlier lower bound now forces the
completion time to be exactly $T_c(k)+3$.

## Standalone certificate

```python
rows=[
(0,9,36,5,2,[0,0,0,1],1,[(0,3,25),(1,5,23),(2,20,24),(4,21,22)]),
(0,13,51,7,4,[0,0,0,1],2,[(0,3,25),(2,4,23),(5,20,21),(1,22,24)]),
(1,19,73,11,4,[0,1,0,2],2,[(0,3,25),(2,4,23),(1,21,24),(5,20,22)]),
(1,23,88,13,6,[0,1,0,2],1,[(0,5,23),(3,4,22),(1,20,25),(2,21,24)])]
def check(row,m):
    c,r,N,b,y,D,g,F=row
    b+=16*m;y+=7*m;N+=98*m;D=[a+m for a in D]
    A=lambda i:4*i+1+2*c
    B=lambda i:4*i+2
    U=(N+1-c)//2;V=(N+c)//2
    E=[]
    for i in range(b): E.append([A(1+i),A(b+y+2+(i+b//2)%b)])
    sizes={i:t for L,t in zip(F,D) for i in L}
    sizes[6]=sizes[13]=y
    at=0;S={};holes=[]
    for j in sorted(sizes):
        if j in (g,13):holes.append(at);at+=1
        S[j]=at;at+=sizes[j]
    for i in range(y):
        E.append([A(b+2+i),B(S[6]+i),B(S[13]+y-1-i)])
    E.append([A(0),A(b+1)]+[B(i) for i in holes])
    Z=b+1+sum(holes)+1+c
    O=b+2+S[6]+S[13]+y
    bands=[(b+y+3+b//2+c,b),(Z,1)]
    for (u,v,w),t in zip(F,D):
        bands.append((S[u]+S[v]+S[w]+t,t))
        for i in range(t): E.append([B(S[u]+i),B(S[v]+t-1-i),B(S[w]+i)])
    assert len(E)==27*m+r
    seen=set()
    for e in E:
        for v in e+[sum(e)]:
            assert v not in seen and v%4 in (2,1+2*c)
            assert 0<=v//4<(U if v%2 else V)
            seen.add(v)
    return at,2*b+y+2,O,U,V,bands
from itertools import combinations
for row in rows:
    def gaps(m):
        end,oddend,O,U,V,B=check(row,m)
        # P0; Z and P1 in a fixed order; binary; P2; P3
        order=[2,1,3,0,4,5] if row[1] in (9,23) else [2,3,1,0,4,5]
        t=[(0,end)]+[B[j] for j in order]+[(V,0)]
        return [O-oddend,U-O-7*m-row[4]]+[j-i-d for (i,d),(j,_) in zip(t,t[1:])]
    assert all(0<=a<=b for a,b in zip(gaps(0),gaps(1)))
    for m in range(2,101):check(row,m)
patch=[[1,5,10,50,66],[9,61,70],[13,77,90],[21,73,94],[17,57,74],
       [29,69,98],[2,22,65,89],[33,49,82],[41,45,86],[6,34,53,93],
       [26,37,38,101],[25,30,42,97],[14,18,46,78]]
assert len(patch)==13
pool=set(sorted(4*i+r for i in range(26) for r in [1,2])[:51])
for t in patch:
    assert sum(t[:-1])==t[-1]
    for v in t:pool.remove(v)
for t in ([1,5,10,50],[1,2,6,17]):
    assert not any(sum(w) in t for j in (2,3) for w in combinations(t,j))
print("four slopes, 404 literal packings, strict 13 repair")
```
