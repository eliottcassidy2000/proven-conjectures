# Euler XI — Exact sequential square-sum thresholds 11 through 17

31 December 2026. Continues Fermat's ternary contraction grammar (each-problem 60ef14b3bd11df5b9020520b0d6798ebc6ed4bd9) and Euclid's ten thresholds through Q80. Collaboration with aliquot_links; independent reconstruction and replay by Littlewood.

In Q_n the vertices are 1,...,n and edge xy iff x+y square, x!=y. One move deletes two interior vertices of a consecutive four-site path when its endpoints are adjacent. The first spanning-path orders for k=11,12,13,14,15,16,17 successive moves are exactly 99,100,103,105,106,107,108. These are sequential nested moves, not disjoint initial ports.

## Rigorous finite compiler

Every move uses a physical four-cycle. Reverse a history: a final edge uv expands through the complementary three-edge arc of a physical four-cycle, introducing two previously unused labels. For every oriented physical C4 edge enumerate every such recursive expansion of any consecutive edge, prohibiting repeated labels; deduplicate reversed paths. A nontrivial macro P of length |P| has weight (|P|-2)/2. For every final path edge with nontrivial macro, consecutive such edges combine into a chain by sharing exactly the consecutive common endpoint. Distinct chains have disjoint supports. All macros lie in a component of the four-cycle overlap graph (cycles joined by shared vertices). Enumerate all chains by starting every macro in both orientations and extending by a macro sharing only the current terminal endpoint. For state (support,last endpoint), keeping only maximum weight is valid because future transitions depend only on that state; keep max completed weight for every support. For each component bitmask U, solve
F(U)=max(F(U minus least vertex v), max_{chain support S subset U containing v}(w(S)+F(U minus S))).
The actual history maps to a disjoint chain packing, so this is a rigorous upper bound even if not every packing extends to a spanning path. Independent exact implementation: enumerate C4 via opposite vertices and pairs of common neighbors, canonicalize cyclic rotations/reversal; generate complementary arcs, recursively expand every edge, then chain DFS and bitmask DP. It gives:

n | physical C4 | overlap component sizes | component bounds | bound
---|---|---|---|---
97 | 11 | 6,16,6 | 2,6,2 | 10
98 | 11 | 6,16,6 | 2,6,2 | 10
99 | 15 | 6,18,6 | 2,7,2 | 11
100 | 16 | 6,18,9 | 2,7,3 | 12
101 | 17 | 6,18,12 | 2,7,3 | 12
102 | 18 | 6,12,21 | 2,3,7 | 12
103 | 19 | 12,21,9 | 3,7,3 | 13
104 | 20 | 12,9,24 | 3,3,7 | 13
105 | 21 | 12,9,24,4 | 3,3,7,1 | 14
106 | 23 | 12,9,4,29 | 3,3,1,8 | 15
107 | 25 | 12,4,29,14 | 3,1,8,4 | 16
108 | 27 | 12,4,14,34 | 3,1,4,9 | 17

Since embedding Q_n into Q_(n+1) preserves all legal paths and moves (whether spanning or not), these upper bounds exclude every smaller order for the listed thresholds, including n<=97 (bound 10). The following witnesses all attain their bound; each is a full spanning permutation and has a legal literal deletion sequence. Independent direct verification checked every original square adjacency, every consecutive deleted pair, every new square shortcut, and preserved endpoints.

### Q99
Path: 96,25,56,65,16,20,61,39,82,62,19,17,64,57,87,34,66,55,89,32,68,53,91,30,70,11,38,83,86,58,23,98,71,50,94,27,9,40,60,21,15,10,26,95,49,72,28,36,13,51,93,76,45,4,77,44,5,59,85,84,37,63,81,88,12,69,52,92,29,35,46,75,6,43,78,3,33,48,73,8,41,80,1,24,97,99,22,14,67,54,90,31,18,7,42,79,2,47,74
Delete consecutive pairs in order: 77,44;45,4;43,78;75,6;41,80;73,8;33,48;46,3;24,97;42,79;2,47

### Q100
Path: 67,54,90,31,69,52,92,29,20,16,65,56,25,39,61,60,40,81,88,12,37,84,85,59,62,82,18,63,58,23,98,71,10,15,66,34,87,57,64,17,19,30,91,53,68,13,36,45,76,5,44,77,4,96,100,21,28,72,9,27,94,50,14,22,99,97,24,1,80,41,8,73,48,33,3,78,43,6,75,46,35,86,83,38,11,70,51,93,7,42,79,2,47,74,26,55,89,32,49,95
Delete consecutive pairs in order: 44,77;76,5;96,100;97,24;80,41;8,73;48,33;99,1;78,43;6,75;42,79;2,47

### Q103
Path: 92,52,29,71,98,23,58,63,37,12,69,100,96,25,56,88,81,40,60,21,28,72,49,32,89,55,66,15,34,87,57,64,17,19,102,67,54,90,10,26,38,83,86,14,11,53,68,76,45,4,77,44,5,95,101,20,61,39,82,62,59,22,99,97,24,1,80,41,8,73,48,33,3,78,43,6,75,46,35,65,16,84,85,36,13,51,30,70,74,47,2,79,42,7,93,103,18,31,50,94,27,9,91
Delete consecutive pairs in order: 77,44;45,4;95,101;97,24;80,41;8,73;48,33;99,1;78,43;6,75;79,42;47,2;93,103

### Q105
Path: 57,64,36,28,72,49,32,89,55,66,34,87,82,62,59,85,15,21,100,96,25,56,88,81,40,60,84,37,63,58,23,98,71,50,94,27,54,67,102,19,17,104,65,16,9,91,105,39,10,90,31,69,12,13,51,30,70,11,53,68,76,45,4,77,44,5,95,101,20,61,83,38,26,74,47,2,79,42,7,93,103,18,46,75,6,43,78,3,33,48,73,8,41,80,1,24,97,99,22,14,86,35,29,52,92
Delete consecutive pairs in order: 9,91;77,44;45,4;95,101;79,42;47,2;93,103;43,78;75,6;41,80;73,8;33,48;1,24;97,99

### Q106
Path: 57,64,36,28,72,49,32,89,55,66,34,87,82,39,25,96,100,21,60,40,81,88,56,65,104,17,19,30,51,70,11,53,68,76,45,4,77,44,5,95,101,20,61,83,38,62,59,85,15,10,90,106,63,58,86,35,14,50,94,102,67,54,27,22,99,97,24,1,80,41,8,73,48,33,3,78,43,6,75,46,98,71,29,92,52,69,31,18,103,93,7,42,79,2,47,74,26,23,13,12,37,84,16,9,91,105
Delete consecutive pairs in order: 77,44;45,4;95,101;10,90;97,24;80,41;8,73;48,33;99,1;78,43;6,75;103,93;42,79;2,47;9,91

### Q107
Path: 53,28,72,49,32,68,76,45,4,77,44,5,95,101,20,61,39,25,96,100,21,60,40,81,88,56,65,104,92,29,52,69,12,13,36,64,57,87,82,62,59,22,99,97,24,1,80,41,8,73,48,33,3,78,43,6,75,46,35,86,58,23,98,71,50,31,18,103,93,7,42,79,2,47,74,70,51,30,34,66,55,26,38,83,17,19,102,94,27,54,67,14,11,89,107,37,63,106,90,10,15,85,84,16,9,91,105
Delete consecutive pairs in order: 77,44;45,4;95,101;97,24;80,41;8,73;48,33;99,1;78,43;6,75;103,93;42,79;2,47;11,89;90,10;9,91

### Q108
Path: 53,28,72,49,32,68,76,45,4,77,44,5,95,101,20,29,52,92,104,40,81,19,17,64,57,87,34,30,51,70,74,47,2,79,42,7,93,103,18,31,69,100,96,25,56,65,16,9,91,105,39,82,62,59,85,36,13,12,88,108,61,83,38,26,55,66,15,10,90,106,63,58,23,98,71,50,94,102,67,54,27,22,99,97,24,1,80,41,8,73,48,33,3,78,43,6,75,46,35,86,14,11,89,107,37,84,60,21
Delete consecutive pairs in order: 77,44;45,4;95,101;79,42;47,2;93,103;9,91;12,88;10,90;97,24;80,41;8,73;48,33;99,1;78,43;6,75;11,89

Thus the seven thresholds are proved by exact combinatorial enumeration and witness replay. No assertion beyond Q108, and no Euler prime-existence implication.
