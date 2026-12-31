# Prescribed-order half-turn walls: six sites suffice, and five do not

**Reviewed scoped theorem.** On a finite linearly ordered vertex set, give the winner of every coincidence or antipodal tie to the smaller label. Remaining arcs follow the shorter clockwise direction; positions on the circle are free. Realizability is equivalent to realizability of every induced ordered subboard of size at most six. The minimal forbidden masks number 10 at order four, 40 at five and 83 at six.

[Lagrange's complete argument, all 133 masks and switch replay](https://github.com/eliottcassidy2000/each-problem/commit/6b25259260da35c7ec69aed71fa0f39d931534f9) starts from the [free-order theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/c971853f7836f63ac910ca5f9793ba33a13b9e48). Two switched cyclic components force local ties by overlapping diamonds; one cyclic component reduces either to the parity equations on five odd-spaced runs or to the four-part transversal test. Together these reduce failure to at most seven sites. The finite end eliminates seven. This does not decide reachability for prescribed speeds.

## Second finite check, independent of the SCC algorithm

Instead of testing switches on a given tournament, generate all labeled charts. List vertices by folded position, sorting each tied block by the original label order. A composition specifies the blocks. Independent hemisphere signs up to global complement give all charts. Across blocks the earlier vertex wins precisely at equal signs. Inside blocks undo any backward orientation by setting the increasing-label bit. Every such output is realized by spacing its blocks evenly in an open half-turn and lifting. Conversely every geometric chart occurs. For absent masks check each ordered deletion by lookup.

The resulting admitted counts for orders 3–7 were 8, 54, 494, 5402, 69222. All minimal mask lists were compared in order with the first replay and coincide exactly. This is a computer-assisted proof, not a Lean formalization.

```cpp
// g++ -O3 -std=c++17 direct.cpp && ./a.out
#include <algorithm>
#include <vector>
#include <numeric>
#include <iostream>
using namespace std;
int main(){
 vector<char> prev;
 for(int n=2;n<=7;++n){
  int bit[8][8]={},b=1;
  for(int i=0;i<n;++i)for(int j=i+1;j<n;++j)bit[i][j]=bit[j][i]=b,b*=2;
  vector<char> hit(b);
  vector<int> p(n); iota(p.begin(),p.end(),0);
  int cnt=0;
  do{
   // Intra-block pairs always forward in the natural label order.
   // Each complementary pair of sign words gives the same orientations.
   for(int s=0;s<(1<<(n-1));++s){
    int open=0;
    for(int i=0;i<n;++i)for(int j=i+1;j<n;++j){
     if((p[i]<p[j])!=bool(((s>>i)^(s>>j))&1))open|=bit[p[i]][p[j]];

    }
    // cuts: bit j-1 set means p[j-1],p[j] in distinct blocks
    for(int cuts=0;cuts<(1<<(n-1));++cuts){
     int a=open,start=0;
     for(int j=1;j<n;++j){
      if(cuts>>(j-1)&1){start=j;continue;}
      if(p[j-1]>p[j]){a=-1;break;} // use sorted ties once
      for(int i=start;i<j;++i)a|=bit[p[i]][p[j]];
     }
     if(a>=0 && !hit[a]){hit[a]=1;++cnt;}
    }
   }
  }while(next_permutation(p.begin(),p.end()));
  cout<<n<<" admitted "<<cnt<<" minimal:";
  for(int a=0;a<b;++a)if(!hit[a]){
   bool all=true;
   for(int k=0;k<n&&all;++k){
    int c=0,l=1;
    for(int i=0;i<n;++i)if(i!=k)for(int j=i+1;j<n;++j)if(j!=k){
     if(a&bit[i][j])c|=l;
     l*=2;
    }
    if(!prev[c])all=false;
   }
   if(all)cout<<" "<<a;
  }
  cout<<endl;prev.swap(hit);
 }
}
```
