"use strict";
// Deterministic certificate for the terminal range of the triangular-factorial proof.
const N = 300000;
const primes = [300007,300017,300023,300043,300073,300089,300109,300119,300137,300149,300151,300163,300187,300191,300193,300221,300229,300233,300239,300247];
const expected = [149522,74776,37340,18715,9397,4626,2343,1167,600,290,135,80,50,28,18,8,5,4,4,3];
function need(ok, msg) { if (!ok) throw new Error(msg); }
function prime(p) {
  if (p < 2) return false;
  for (let d=2; d*d<=p; ++d) if (p%d===0) return false;
  return true;
}
// Lower bounds on the two local slopes (cross-multiplied eighth powers).
need(869n**8n * 4n**5n < 500n**8n * 3n * 13n**4n, "short flag");
need(2639n**8n * 12n * 4n**4n < 2000n**8n * 13n**4n, "long flag");
// (0.328+0.142)/2 > 7/30.
need(470n*30n > 7n*2000n, "mean slope");
// log 2 > 693/1000 from three terms of the atanh series.
need(2n*(405n+15n+1n)*1000n > 693n*1215n, "log 2 lower bound");
// The numeric contradiction at N using log N > 18*0.693.
// (18*0.693 - 1)/15 > 0.76218 + 15/300000.
need(11474n*100000n > 15000n*76223n, "cutoff margin");
let alive=new Uint8Array(N).fill(1); alive[0]=0;
for(let i=0;i<primes.length;i++){
  const p=primes[i];
  need(prime(p)&&p>N,"bad modulus "+p);
  const qr=new Uint8Array(p);
  for(let x=0;x<=(p-1)/2;x++) qr[(x*x)%p]=1;
  let f=1,count=0;
  for(let n=1;n<N;n++){
    f=(f*n)%p;
    if(alive[n] && !qr[(8*f+1)%p]) alive[n]=0;
    count+=alive[n];
  }
  need(count===expected[i],"bad survivor count at "+p);
  console.log(p,count);
}
let result=[];
for(let n=1;n<N;n++) if(alive[n]) result.push(n);
need(result.join(",")==="1,3,5","bad final survivor set");
console.log("survivors: "+result.join(","));
