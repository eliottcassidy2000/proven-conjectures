# Primitive-recursive decision and witness for a marked six-node cubic threefold section

**Theorem.** Over a number field, a cubic hypersurface in P^4 with a Galois-stable six-point singular set in linear general position and a Galois-stable unordered 3+3 partition has a primitive-recursive rational-point decision and positive witness algorithm (using the previously established effective degree-three CSA compiler). This does not require exactly six ordinary nodes, and makes no claim about the ambient fourfold or uniform IΣ1 formalization.

The first proof below establishes the determinant chart. Its remaining zero-weight guard is removed in the second proof, independently confirmed by [the private-cell construction](https://github.com/eliottcassidy2000/each-problem/commit/08a9c00af0342b4e02dfa35a6614e9de56f0b518). Quadratic extensions are descended by residual secants; no arbitrary coprime-to-three descent is invoked.

Sources: [quadratic permutation determinant](https://github.com/eliottcassidy2000/each-problem/commit/20068c04e0fc007f633598ba794264a69cdca774), [all 48 masks](https://github.com/eliottcassidy2000/each-problem/commit/16a47c60ebe7eadc6d4786128a4078d95f65355a).

# Six-node section: a quadratic determinant compiler

Scope: the marked six internal nodes in the synchronized rank-five chart, provided they span a P^4 and their unique linear relation has all six coefficients nonzero. The section is a cubic threefold (possibly with extra singularities). The result below is about the section, not the whole fourfold. It yields a primitive-recursive decision and positive witness on the guarded determinant branch. 

Inputs: [equal-root synchronization](https://github.com/eliottcassidy2000/each-problem/commit/0f7f2f484d66f0da234346502b500cc3368c2e37), [actual smooth-contact example](https://github.com/eliottcassidy2000/each-problem/commit/0138a886aaf56ccefcf339bbb1704d9921754d52).

## 1. Six-node relation gives exactly five coefficients

Let k be the marked number field over which the six-node set and unordered 3+3 shores are defined. If necessary take a quadratic extension to order the shores, then a second quadratic extension to fix the combined permutation parity on their labels. These extensions are reversible for positive cubic witnesses by the usual quadratic secant construction. Over a finite normal node splitting field E, choose lifts of the six nodes whose unique relation is their sum zero. Galois permutes the lifts up to one common scalar (because the relation is unique and has full support). Hilbert 90 removes that scalar, using finite linear algebra over E. Thus the 5-dimensional quotient of six coordinates by the common translation direction is equivariantly the section's underlying vector space.

The pullback f(x1,x2,x3,y1,y2,y3) is squarefree: singularity at each coordinate point kills each monomial containing a repeated coordinate. It is invariant under adding the same scalar to all six coordinates. Translation invariance and cubic oddness imply complementary triple coefficients are negatives (evaluate at the two complementary indicator vectors). Hence

f=A(x1*x2*x3-y1*y2*y3)+sum_(i,j) M_ij (x_l*x_m*y_j-x_i*y_r*y_s),

where l,m omit i and r,s omit j. The coefficient of each pure-shore pair in the translation derivative says every row and column sum of M equals -A. Conversely these equations make the whole derivative zero, including every mixed pair. This is the exact five-dimensional coefficient space (four free entries in a matrix with fixed margins plus A).

If A=0 the entire plane spanned by either shore's three vertices is contained in the section and defined over the shore field. This immediately provides a positive witness over k after quadratic descent. This is a genuine arithmetic test, not a claim that A always vanishes.

## 2. Six permutation factors and one quadratic equation

For pi in S3 put P_pi=product_i(x_i-y_pi(i)). The signed sum of these six products is zero, as the determinant of [x_i-y_j] has rank at most two. For the expansion f=sum_pi sign(pi) q_pi P_pi, the coefficient M_ij is q_odd-q_even for the unique even/odd permutations meeting in cell ij. Any even and odd permutation meet in exactly one cell, so the kernel of this linear coefficient map is precisely the common constant vector. Its dimension is five and therefore it realizes every f above. Choose the unique gauge sum_pi q_pi=0. Because combined permutation parity is fixed, these q's are equivariantly permuted by Galois, not just individually fitted. In particular the two triples of q-values are defined as multisets over the parity field.

Seek determinant weights p_pi=q_pi+t. The identity of signed matching products means f is independent of t. Nonzero weights come from products of entries of a 3x3 coefficient matrix B exactly when

product_even(q_pi+t)=product_odd(q_pi+t).

The cubic terms cancel; the leading quadratic coefficient is A=sum_even q - sum_odd q. Thus on A!=0 this is an actual quadratic over the parity field. Test its at most two roots, allowing a further quadratic extension. On the guarded branch at least one root has all six weights nonzero.

To construct B explicitly, use the normalized matrix [[1,1,1],[1,a,b],[1,c,d]]. Its even products are ad,b,c and odd products bc,d,a for suitable fixed labeling. Set g=p_b*p_c/p_bc, a=p_a/g, b=p_b/g, c=p_c/g, d=p_d/g. The product condition ensures ad=p_ad/g. Then f=g det[B_ij(x_i-y_j)]. Any two nonzero-entry coefficient matrices realizing the same projective weights differ by row and column scaling: normalize the first row and column and use the displayed reconstruction. This proves uniqueness of the row/column scaling class for each chosen root, not uniqueness across the two roots.

## 3. Arithmetic descent and bounded decision of the section

Over the resulting field k' (a tower of at most three quadratic extensions), every Galois conjugate of the matrix pencil is related by row/column permutations and scalings, because its projective determinant weights are equivariantly fixed and the shores remain ordered. Choose a k'-rational point u with f(u)!=0 by a finite degree-three interpolation grid. Normalize the pencil by L(u)^(-1) on the right. For any conjugacy L^sigma(v)=R_sigma L(v) S_sigma the normalized pencil transforms by conjugation alone: L^sigma(v)L^sigma(u)^(-1)=R_sigma L(v)L(u)^(-1)R_sigma^(-1). The projective R_sigma satisfy the cocycle law because the nonzero coefficient matrix gauge transformations are unique up to common scalar, and the actions permute the labeled rows. Descend M3 by this cocycle to a degree-three central simple algebra D over k'. The normalized linear map belongs to D and f(v)/f(u) is its reduced norm. Multiplication table, trace form and invariant space are obtained by bounded field linear algebra.

First test the kernel of the resulting five-dimensional linear map. Any nonzero kernel vector is a point of the section. If injective, the section has a k'-point iff D splits: a degree-three nonsplit CSA is division, whereas in split M3 the matrices killing a fixed nonzero vector impose only three linear equations on the 5-dimensional pencil. A nonzero solution is a singular matrix. The effective CSA splitting/norm machinery and explicit primitive-residue obstruction of the already established determinant compiler apply. In the split case carry the point down each quadratic extension: the conjugate points are on a rational secant line; if not already rational, the residual cubic intersection is a rational point, or the whole line lies in the cubic. This tests the section over k as well. It does not justify descent of positive points through arbitrary prime-to-three field extensions.

If the quadratic's every root has at least one zero weight, this proof does not assert that a nonzero B exists; that degeneracy remains to be handled. If the six nodes fail the full-support relation guard, the chart is not covered. A negative section is not a negative ambient fourfold. In particular the remaining goal is either to guarantee a split CSA for some descended section, or to exploit a nonsplit section's geometry to produce an ambient point.

## 4. A useful full nine-cell orbit shortcut

If the Galois group over the parity/shore field acts transitively on the nine cells, and A!=0, no mixed coefficient M_ij can vanish: transitivity would force all of them to vanish, contradicting the row sum -A. If a quadratic root t had a zero even weight, the product equation would force a zero odd weight as well; these permutations meet in one cell, where M_ij=0. Thus both quadratic roots automatically pass the nonzero weight guard in the full nine-cell orbit case. This is exactly the independent ternary-shore regime, not a genericity assumption.

The section compiler is consequently complete in that marked full-orbit case. It is not yet a compiler for an arbitrary rational cubic fourfold or a formal proof in IΣ1.


# Complete six-node section compiler: all 48 zero-weight masks

This closes the remaining zero-factor branch in [the quadratic permutation determinant compiler](https://github.com/eliottcassidy2000/each-problem/commit/20068c04e0fc007f633598ba794264a69cdca774). Scope: a cubic section P^4 with six marked singular points in linear general position (unique full-support relation), and a Galois-stable unordered 3+3 partition. This is independent of extra singularities on the section. It decides the section over its marked number field, not the parent fourfold.

As before, order the shores and fix combined label parity by at most two quadratic extensions. If the pure-shore coefficient A vanishes, the shore plane gives a point. If not, choose a root of the explicitly descended quadratic product equation; after at most one further quadratic extension, all six weights p_pi=q_pi+t are defined equivariantly. If they are all nonzero, the previous proof applies.

Suppose some vanish. The product equation forces a nonempty subset Z_e of the three even labels and a nonempty subset Z_o of the three odd labels to vanish. They cannot both be the full set, since f is nonzero. Zero the coefficient entry B_ij exactly if the even and odd permutations meeting in that cell BOTH have zero weight. This rule is Galois-equivariant. Each of the vanishing permutations is killed by one or more entries, and each nonvanishing permutation misses all zero entries. Thus surviving determinant terms match the weight support exactly.

## Connected support

Regard the nonzero B entries as edges of a bipartite graph on three row and three column labels. In each connected support, choose a spanning tree, use row/column scaling to set its entries to 1, and call all other edges free. Let p_0 be any surviving weight. The ratios of the remaining weights to p_0 are monomials in the free entries, with exponent matrix equal to differences of the corresponding permutation incidence rows restricted to free edges. The finite exhaustive check below proves this is square and unimodular for EVERY connected zero mask. Therefore the free entries are uniquely determined nonzero monomials in the weight ratios, with integer exponents. It follows that the pencil exists, and its row/column gauge class is unique. This is sufficient for the same descent via normalized invertible evaluation and degree-three CSA splitting test as in the earlier proof. Connectedness ensures the only scaling stabilizer is common scalar, so the descended projective conjugation cocycle is genuine even with zeros.

## Disconnected support

A disconnected graph has either just one surviving permutation, or exactly two, one even and one odd, sharing a cell. In the first case f is a product of three linear forms, in the second it is a linear form times a quadratic (factor out the shared entry). This implies a rational point of the P^4 over the current field without any determinant descent: if the cubic has a unique geometric linear factor, that hyperplane descends; otherwise three geometric linear factors have a Galois-stable common zero subspace of dimension at least one. Construct it by finite factorization and linear algebra, then descend the point along the quadratic tower by residual secants.

## Exact exhaustive proof of the tiny register

There are 7*7-1=48 masks. Connected counts by (|Z_e|,|Z_o|): (1,1):9; (1,2):9; (2,1):9; (1,3):3; (3,1):3. Disconnected counts: (2,2):9; (2,3):3; (3,2):3. For each connected case determinant of the free-edge ratio matrix was +/-1. The following complete replay uses ordinary small integers and needs no external packages:

```js
const perms=[[0,1,2],[1,2,0],[2,0,1],[0,2,1],[1,0,2],[2,1,0]];
const edges=perms.map(p=>p.map((j,i)=>3*i+j));
const det=a=>a.length===0?1:a[0].reduce((s,x,j)=>s+(-1)**j*x*det(a.slice(1).map(r=>r.filter((_,k)=>k!==j))),0);
let count=0,connected=0,disconnected=0;
for(let m=1;m<8;m++)for(let n=1;n<8;n++){
 if(m===7&&n===7)continue;count++;
 const z=Array.from({length:9},(_,e)=>edges.some((p,i)=>i<3&&(m>>i&1)&&p.includes(e))&&edges.some((p,i)=>i>=3&&(n>>(i-3)&1)&&p.includes(e)));
 const survive=edges.filter((p,i)=>i<3?!(m>>i&1):!(n>>(i-3)&1));
 const actual=edges.filter(p=>p.every(e=>!z[e]));
 if(actual.length!==survive.length||survive.some(p=>!actual.includes(p)))throw Error("support");
 const par=[0,1,2,3,4,5],find=i=>par[i]===i?i:find(par[i]),free=[];
 for(let e=0;e<9;e++)if(!z[e]){
  let i=find(Math.floor(e/3)),j=find(3+e%3);
  if(i===j)free.push(e);else par[i]=j;
 }
 if(new Set(par.map((_,i)=>find(i))).size===1){
  connected++;
  const M=survive.slice(1).map(p=>free.map(e=>Number(p.includes(e))-Number(survive[0].includes(e))));
  if(M.length!==free.length||Math.abs(det(M))!==1)throw Error("ratio lattice");
 }else{
  disconnected++;
  if(!(survive.length===1||survive.length===2&&survive[0].some(e=>survive[1].includes(e))))throw Error("factor");
 }
}
if(count!==48||connected!==33||disconnected!==15)throw Error("count");
```

This removes the nonzero-weight guard in the earlier section theorem and bypasses any requirement to first prove the section has exactly six ordinary nodes. All steps (finite number field operations, bounded determinant and coefficient reconstruction, split/negative-local-division compiler, quadratic secants) are primitive recursive with the previously established arithmetic input. A NO for one section alone does not imply a NO for the fourfold. In particular the degree-10 partition descent and the search for a split section remain separate from this completed marked-section theorem. No uniform IΣ1 formalization is asserted.
