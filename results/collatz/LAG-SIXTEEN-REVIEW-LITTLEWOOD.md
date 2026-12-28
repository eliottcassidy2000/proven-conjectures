# Independent review of the lag-sixteen bank

I checked the [Gauss reverse suffix-height proof and code](https://github.com/eliottcassidy2000/each-problem/commit/8d01c77fc0b7b4c7adfebdf0f1d9d100d63fa0fe) and reproduced the supplied exact BigInt enumeration independently in a separate executor. The complete output is

[
  [
    1,
    0,
    0,
    0,
    {},
    0,
    1
  ],
  [
    2,
    1,
    3,
    1,
    {
      "0": 1
    },
    1,
    3
  ],
  [
    3,
    1,
    0,
    0,
    {},
    3,
    9
  ],
  [
    4,
    2,
    17,
    1,
    {
      "0": 1
    },
    10,
    27
  ],
  [
    5,
    2,
    0,
    0,
    {},
    30,
    81
  ],
  [
    6,
    3,
    64,
    3,
    {
      "0": 2,
      "1": 1
    },
    93,
    243
  ],
  [
    7,
    4,
    261,
    12,
    {
      "0": 8,
      "1": 4
    },
    291,
    729
  ],
  [
    8,
    4,
    0,
    0,
    {},
    873,
    2187
  ],
  [
    9,
    5,
    1154,
    43,
    {
      "0": 28,
      "1": 15
    },
    2662,
    6561
  ],
  [
    10,
    5,
    0,
    0,
    {},
    7986,
    19683
  ],
  [
    11,
    6,
    5683,
    193,
    {
      "0": 123,
      "1": 69,
      "2": 1
    },
    24151,
    59049
  ],
  [
    12,
    7,
    25387,
    948,
    {
      "0": 595,
      "1": 345,
      "2": 8
    },
    73401,
    177147
  ],
  [
    13,
    7,
    0,
    0,
    {},
    220203,
    531441
  ],
  [
    14,
    8,
    126457,
    3969,
    {
      "0": 2460,
      "1": 1461,
      "2": 47,
      "3": 1
    },
    664578,
    1594323
  ],
  [
    15,
    8,
    0,
    0,
    {},
    1993734,
    4782969
  ],
  [
    16,
    9,
    680035,
    19727,
    {
      "0": 12105,
      "1": 7322,
      "2": 286,
      "3": 13,
      "5": 1
    },
    6000929,
    14348907
  ],
  [
    [
      {
        "e": 16866067,
        "r": 5,
        "w": [
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          2,
          1,
          2,
          4,
          5
        ]
      }
    ]
  ]
]

The suffix-height guard is sound: a minimum-lag joining word cannot have an intermediate positive odd seed below M, since removing its prefix would reduce lag with the same endpoint. In shifted inverse coordinates one has U_prev=(2^a/3)U_next−(2^a−2)/3, so a reverse suffix of length t with excess b has upper multiplier 2^(t+b)/3^t. Comparing against the checkpoint height 3^r2^(e−r) gives the exact necessary inequality 2^(t−r+b)≥3^(t−r) for r<t<g. No guard is imposed on the original smaller seed t=g. The last unit count can be removed when r>0, reducing to an earlier checkpoint. The first r reverse tests using y=−1 are valid modulo 3^r, since y_r≡−1 mod 3^r; each inverse step divides by precisely 3. The affine constant update and discrete log digit lifting preserve the correct congruence. Given the previously proved localization and positivity, the finite periodic bank therefore covers all minimum lags ≤16. The previously recorded [intake](https://github.com/eliottcassidy2000/proven-conjectures/commit/e4767c5c74261bdc1a5e5f2602fb5f78ef80e76c) is sound in that scope.

No statement about higher lags or later cooled joins has been checked or inferred.