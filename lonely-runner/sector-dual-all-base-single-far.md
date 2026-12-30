# Transfer 3194 — exact all-shape bounded windows, corrected source widths
Klein S96 ed9cfdcacb07e09747a291e0f022ddda667a79fc. Read actual ly_windows_k10_13_klein.py: k12,k13 both span13 (the previous pass had checked smaller windows; now complete the actual convention). Float-top-8 cannot itself certify all shapes. A single sector-occupancy mask per exact integer cell evaluates every moment via missing-sector count and binomial coefficients. D=5045040, 560 cells. All integer comparisons below 2^53. Full rows [k,spread,count,over,max numerator/denominator,damped max,next-threshold max,finite checks]:
[[8,16,11440,0,[2633,7350],[20698,46305],145,187988],[9,15,6435,0,[26083,52920],[923,1764],71,103561],[10,14,2002,0,[45253,79380],[23347,35280],71,47908],[11,13,286,0,[12073,17640],[12407,17640],32,2673],[12,13,78,0,[688,945],[6868,9261],17,60],[13,13,13,0,[1037591,1375920],null,0,0]]
For k13 source maximum 1037591/1375920 confirmed. No over-cap across every actual window. The next two transfers supply a stronger rate theorem and all-base one-far certificate, not only checks on the maximizer.


# Transfer 3195 — direct functional far-element rate
Klein S97 42c54d4e60dd190a82d5a095befa4a87bdc4c21d, actual wband_sweep_g2_paragraph_klein.py. The old K sums errors separately over all r-subsets, and sweeps only binding E* (which need not maximize exact functional). The rate can instead preserve the literal missing mask on each base cell.

Let F(m)=1+Σ y_r binom(m,r), where m is number of missing nonzero sectors, and δ_m=F(m−1)−F(m) with δ_0=0. If U is the missing mask on a base cell, |U|=m, adding w yields F(m)+δ_m 1_U({wt}). Its damped average is exactly F(m)+(m/7)δ_m=1+Σ y_r(1−r/7)binom(m,r). For each maximal interval of constant U, the discrepancy is bounded by |δ_m| osc(U)/w, where osc(U) is the range of the prefix sums of seven increments (7·1_U(s)−m)/49. This follows from the periodic primitive in Transfer 3192, but no triangle inequality over different r-subsets is paid. Add these over constant-mask runs. If damped mass is M and cap C>M, every w>K/(C−M) is strictly under cap. K can be different on every old shape. Exact rational threshold reduces all actual source windows to tests at w≤145,71,71,32,17 respectively (not only maximizer). We keep linear order of the base cells for the charge; circular merging could further sharpen it.


# Transfer 3196 — all-base one-far L_y cap, rigorously completed
Klein S98 734a73a6066aa37e922d465dd316600d1eaf3604, actual wband_remainders_klein.py: old sweep used just binding shapes and float thresholds. New theorem: for EVERY base set E of k offsets including 0 in its source span window, k=8,...,12, and EVERY integer w>max E, L_y(E∪{w})≤cap_{k+1}. No arbitrary second far element or clustered towers claimed.

Combine exact damped margin and direct K from Transfers 3194–3195. For each E test all w from max(E)+1 through floor(K/margin), computed using BigInt. For larger w strict positivity by rate. For a fixed w, integrate missing sectors over each base cell by exact integer primitive. Scaling t→wt turns endpoints into integers w*x_i where D is period and L=D/7. For sector j primitive P_j(z)=floor(z/D)L+clip(z mod D−jL,0,L). A missing set's integral is sum of its sector counts; scaled functional numerator uses 90D*w. All cap comparisons below 2^53, no floating threshold. Results total 342190 physical tests, all zero violations:
[["9",11440,187988,0,145],["10",6435,103561,0,71],["11",2002,47908,0,71],["12",286,2673,0,32],["13",78,60,0,17]]
Notice the proof corrects a scope gap: old binding-shape sweeps are not a proof for all bases. The new L_y conclusion covers all source-window bases and arbitrary single larger offset. Subsequent far tails are not covered, since the new enlarged E might lie outside the next base window. G2 divisor-chain argument remains separate. Reproducible JS exact implementation:
```js
const D=5045040,L=D/7,br=new Set([0,D]);
for(let e=1;e<=16;e++)for(let j=0;j<=7*e;j++)br.add(j*D/(7*e));
const x=[...br].sort((a,b)=>a-b),N=x.length-1,len=x.slice(0,-1).map((v,i)=>x[i+1]-v),ph=x.slice(0,-1).map((v,i)=>Array.from({length:17},(_,e)=>1<<(Math.floor((v+x[i+1])*7*e/(2*D))%7)));
const pc=Array.from({length:128},(_,i)=>i.toString(2).replace(/0/g,"").length),C=(a,b)=>b>a?0:b===0?1:C(a-1,b-1)*a/b;
const du={8:[-90,90,-81,54],9:[-65,40,-15],10:[-65,40,-15],11:[-45,15],12:[-45,15],13:[-45,15]},cap={8:[2243,5880],9:[1979,4004],10:[55,91],11:[66,91],12:[78,91],13:[1,1]};
function f(r,m){return 90+du[r].reduce((t,y,j)=>t+y*C(m,j+1),0)}
const osc=Array.from({length:128},(_,mask)=>{let p=0,mi=0,ma=0;for(let j=0;j<7;j++){p+=((mask>>j)&1)*7-pc[mask];mi=Math.min(mi,p);ma=Math.max(ma,p)}return ma-mi});
const cache=[];
function table(w){if(cache[w])return cache[w];let t=new Int32Array(N*128);for(let j=0;j<N;j++){let a=w*x[j],b=w*x[j+1],c=Array.from({length:7},(_,s)=>{let P=z=>Math.floor(z/D)*L+Math.max(0,Math.min(L,z%D-s*L));return P(b)-P(a)});for(let m=1;m<128;m++)t[j*128+m]=t[j*128+(m&(m-1))]+c[31-Math.clz32(m&-m)]}return cache[w]=t}
for(let [k,s]of [[8,16],[9,15],[10,14],[11,13],[12,13],[13,13]]){
 let ct=0,checks=0,maxW=0,over=0,max=-Infinity;
 function rec(i,A){if(A.length<k-1){for(let e=i;e<=s-(k-2-A.length);e++){A.push(e);rec(e+1,A);A.pop()}return}
 ct++;let old=0,base=0,dm=0,K=0,prev=-1,idx=[],weights=[];
 for(let j=0;j<N;j++){let mask=1;for(let e of A)mask|=ph[j][e];let m=7-pc[mask];old+=len[j]*f(k,m);if(k===13)continue;let v=f(k+1,m),d=m?f(k+1,m-1)-v:0;dm+=len[j]*(7*v+m*d);base+=len[j]*v;if(mask!==prev)K+=Math.abs(d)*osc[127^mask];prev=mask;if(d){idx.push(j*128+127-mask);weights.push(d)}}
 max=Math.max(max,old);if(old*cap[k][1]>90*D*cap[k][0])over++;if(k===13)return;
 let [num,den]=cap[k+1],margin=BigInt(num)*630n*BigInt(D)-BigInt(den)*BigInt(dm);if(margin<=0n)throw Error("damped");
 let W=Number(BigInt(K)*BigInt(den)*630n*BigInt(D)/(49n*90n*margin));maxW=Math.max(maxW,W);
 for(let w=A.at(-1)+1;w<=W;w++){let t=table(w),u=base*w;for(let i=0;i<idx.length;i++)u+=weights[i]*t[idx[i]];checks++;if(u*den>num*90*D*w)throw Error("cap "+A+" "+w)}
 }
 rec(1,[]);console.log(k,s,ct,over,max,checks,maxW);
}
```

Research receipt https://github.com/eliottcassidy2000/each-problem/commit/fe0e77f0ebf057df898ff76e9c89019a7de35468
