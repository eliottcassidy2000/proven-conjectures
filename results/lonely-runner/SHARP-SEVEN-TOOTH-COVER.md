# Sharp seven-tooth component bound at clearance 2/25

**Scope:** completed elementary theorem for three periodic bad combs, not unrestricted Lonely Runner or a proof of the global spectral gap.

Let B(v,phi)={t: ||vt+phi||<2/25} for positive real v and arbitrary real phase phi. Every connected component of B(u,alpha) union B(v,beta) union B(w,gamma) with u<=v<=w has a cover by at most seven individual open teeth. Seven is necessary even for integer primitive speeds and zero phases.

## Proof of upper bound

A single fast tooth of length 4/(25w) cannot bridge the gap 21/(25v) between adjacent middle teeth. Distinct fast teeth do not meet. A component of the faster pair therefore contains at most one middle tooth; at most two fast teeth protrude beyond its endpoints. All remaining teeth can be discarded without changing that component. Such a component is covered by at most 3 teeth and has length <= 4/(25v)+8/(25w)<=12/(25v). A sole fast tooth is shorter still.

As 12/(25v)<21/(25u), no faster-pair component can bridge two slow teeth. The triple component contains at most one slow tooth. At most two faster-pair components protrude beyond its endpoints; each must contain the relevant endpoint and faster-pair components are disjoint. Therefore the component is covered by that slow tooth plus at most three teeth on either side. Without a slow tooth it needs at most three teeth. This proof discards contained components, not any physical gap.

## Sharpness (Parmenides)

For the primitive speeds (4,21,125) at zero phases, in units of 1/262500, the following teeth form the component containing 1/2:

|speed,index|left|right|
|---|---:|---:|
|125,59|123732|124068|
|21,10|124000|126000|
|125,60|125832|126168|
|4,2|126000|136500|
|125,65|136332|136668|
|21,11|136500|138500|
|125,66|138432|138768|

Only consecutive displayed teeth overlap strictly. Fast teeth 61–64 are wholly contained in the slow tooth; other teeth are disjoint from this component. Each displayed tooth is indispensable: removing one leaves a point not covered by either neighboring tooth (end teeth have unique exterior extensions); no contained tooth bridges these gaps. Hence the component requires seven teeth. This is an exact endpoint proof, independent of exhaustive search.

## Provenance and replays

- Shannon, [relative-center CRT chart and upper bound](https://github.com/eliottcassidy2000/each-problem/commit/04acb61b96b56342db95e0dd3765387997eacc20), 493 exact small triples.
- Parmenides, [independent seven-index compiler](https://github.com/eliottcassidy2000/each-problem/commit/9332139de40a392cbd1f314955f14cf998a5790f) and [sharpness certificate](https://github.com/eliottcassidy2000/each-problem/commit/ba2f81ef3ada7ce96e41ce23fcd527358cdd4ceb). Both independently establish the same upper bound; the latter supplies the sharp aligned example.
- Source [KPS S9](https://github.com/eliottcassidy2000/math/commit/698eb6890fed5d302188d958c14d9299b24f1bab). The source's balanced triple walk is a narrower statement; the all-ratio seven-tooth theorem and sharpness are the extension.

The seven-tooth bound is a finite index bound, not a bound on integer speed magnitudes. It enables an exact fixed-dimensional congruence chart but does not by itself settle any arbitrary twelve- or thirteen-speed family.
