# Writing a Wireless Communications lesson

This course reuses the Challenge Academy engine. Read `math/challenge-academy/lessons/README.md`
first (file shape, answers, rules, checking). A finished lesson in the same engine:
`math/probability/lessons/lesson-01.js`. The physics conventions in
`physics/electricity/lessons/README.md` (units, tolerances, no scientific-notation input,
friendly units) apply here too. The catalog (titles, order, scope) is in `wl-setup.js`.

## Level and voice

- Lessons 1–4 are for about age 11–13, 5–8 about 13–15, 9–12 about 13–16 (real systems,
  more facts and design trade-offs, fewer heavy formulas). Explain from scratch, everyday
  pictures first (ripples, a jump rope, a stadium wave, a radio dial), then formulas, then traps.
- Real systems must be **factually correct** and current (as of 2026): band edges, channel
  widths, standard names (Wi-Fi 4/5/6/6E/7 = 802.11n/ac/ax/ax/be), Bluetooth (2.4 GHz ISM,
  79 × 1 MHz classic / 40 × 2 MHz LE channels, ~1600 hops/s), US AM 530–1700 kHz with 10 kHz
  spacing, US FM 88–108 MHz with 200 kHz spacing and ±75 kHz deviation, GPS L1 1575.42 MHz,
  geostationary altitude ≈ 35,786 km. When unsure of a fact, leave it out rather than guess.
  Round, realistic numbers in problems are fine if labeled "about".
- American spelling. Use c = 3 × 10⁸ m/s (300,000 km/s) unless the problem says otherwise.

## Answers and units

- Every answer has a unit. Prefer friendly units so answers fall in about 0.1–100,000:
  kHz, MHz, GHz, cm, m, km, ms, µs, Mbps, MB. The answer box does not accept scientific notation.
- `CA.num` accepts ±0.006 for non-integers; for non-round values use `CA.wl.ans(value, unit, rel)`
  (relative tolerance, default 1%) and say how to round. Data sizes: say whether 1 MB = 8 Mb and
  whether you use 1000 or 1024 (use 1000 unless teaching the difference).
- Use `CA.mc` for conceptual and real-system questions, with distractors that real
  misconceptions produce (e.g. "radio waves are sound waves", "higher frequency travels farther").

## Figures: `CA.wl` (in `wl-setup.js`)

```js
const WL = CA.wl;
WL.wave({ kind: 'sine', cycles: 3, marks: [{ x0: 0, x1: 1/3, text: 'λ' }], labels: { x: 'distance' } });
WL.wave({ kind: 'am', cycles: 14, m: 0.7, envelope: true });   // also 'fm', 'square', 'bits', 'ask', 'fsk', 'psk' (with bits: '1011')
WL.spectrum([{ f0: 2401, f1: 2423, label: 'ch 1' }, …], { unit: 'MHz', ticks: [2400, 2450, 2500] });
```

Draw anything else (antennas, towers, cells/hexagons, orbits, constellations, the spectrum chart,
the Earth and the ionosphere) with `CA.fig` (`F.svg`, `F.line`, `F.circle`, `F.poly`, `F.text`…), at most
about 300 px wide and 200 px high, or set `assignmentCols: 1`. Figures must match the problem exactly.

## Do not edit shared files

Do not change `wl-setup.js`, `ca-core.js` or the pages. Define any helper you need in your lesson.

## Check your work

```sh
node physics/wireless/tools/validate.mjs 5
node physics/wireless/tools/build-assignments.mjs 5 --no-pdf --set 1 --preview /some/scratch/dir
```
