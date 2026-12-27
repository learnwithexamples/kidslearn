# Writing an Electricity lesson

The Electricity course reuses the Challenge Academy engine. Read
`math/challenge-academy/lessons/README.md` first: the file shape, answers, rules and
checking steps are the same. For a finished lesson in the same engine, see
`math/probability/lessons/lesson-01.js`. This file adds what is special to physics.

One file per lesson: `lessons/lesson-NN.js`, calling `CA.register({ id: NN, … })`.
The catalog (titles, order, scope of each lesson) is in `el-setup.js`.

## Level and voice

- The course runs from beginner (lesson 1, about age 10) to advanced
  (lessons 12–15, high-school physics). Write each lesson for its place in the order:
  explain from scratch, use everyday pictures (water in pipes, hills, crowds) before formulas,
  then the formula, then the traps.
- American spelling and conventions: "ground" (not "earth") wire, 120 V / 60 Hz household
  mains in the US (mention 230 V / 50 Hz elsewhere), dollars and cents for electricity costs.
- Conventional current flows from + to −; electrons flow the other way. Say so where it matters.

## Numbers, units and answers

- Every answer carries its unit: `CA.num(6, 'Ω')`, `CA.num(2.5, 'A')`, `CA.num(1.2, 'kWh')`, `CA.num(0.36, '$')`.
- `CA.num` accepts answers within ±0.006 for non-integers. That is fine for values near 1–1000, but
  **wrong for small or huge values**. For anything not clean, use `CA.el.ans(value, unit, rel)`
  (relative tolerance, default 1%) and say in the question how to round ("to 3 significant figures").
- `CA.num` shows at most 4 decimal places. Prefer friendly units (mA, µC, kΩ, µF, ms) so answers
  are between about 0.1 and 10,000. The answer box does **not** accept scientific notation
  (3.2e-6 is rejected), so for tiny or huge quantities either ask in a friendly unit
  ("in µC", "in units of 10⁻¹⁹ C", "in kN") or use `CA.mc` with TeX choices like
  `\(3.2\times10^{-6}\ \text{C}\)` whose wrong options come from real mistakes (wrong power of ten, forgot to square r).
- Build problems backwards from nice answers. Use realistic values (a phone charger is 5 V,
  a kettle is about 1500 W, a household circuit breaker is 15 or 20 A).
- Unicode in plain text and SVG: Ω µ ² ³ ° → ₁ ₂. In your own `F.text` labels, wrap the string in `CA.el.subs(…)` so subscript digits render legibly (CA.el diagrams already do). Inside TeX use `\Omega`, `\mu`, `\text{A}` etc.
- Physical constants (when needed): e = 1.6 × 10⁻¹⁹ C, k = 8.99 × 10⁹ N·m²/C² (or 9.0 × 10⁹ if the
  question says so), electron mass 9.11 × 10⁻³¹ kg. State the value used in the question.

## Circuit diagrams: `CA.el` (in `el-setup.js`)

Use these instead of drawing your own, so every lesson looks the same. They return SVG strings
for `fig:` or for tutorials (`F.row(...)` to place side by side).

```js
const EL = CA.el;
// A single loop (series). Sides: top, right, bottom, left. Parts are type names or
// { t, label, across } — across (top side only) hangs a voltmeter over that part.
EL.loop({ top: [{ t: 'resistor', label: '4 Ω', across: 'V₁' }, { t: 'bulb', label: 'L' }],
          bottom: [{ t: 'battery', label: '12 V' }], right: ['ammeter'], left: ['switch'] },
        { current: 'I = 2 A' });       // current: arrow up the left wire (conventional, + on the left of a bottom battery)
// Parallel: source on the left rail, optional parts on the main (top) wire, then branches.
EL.ladder({ source: [{ t: 'battery', label: '9 V' }], main: [{ t: 'ammeter', label: 'A₁' }],
            branches: [[{ t: 'resistor', label: '6 Ω' }], [{ t: 'bulb', label: 'L₂' }, 'ammeter']] });
EL.legend(['cell', 'battery', 'bulb', 'switch', 'ammeter', 'voltmeter']);  // symbol chart for tutorials
EL.part('resistor', x, y, angle);    // one symbol (centered, 40 px long) inside your own F.svg
```

Part types: wire, resistor, variable, bulb, cell, battery, ac, switch (open), closed, ammeter,
voltmeter, motor, galvanometer, fuse, capacitor, diode, led, ldr, thermistor, gap (terminals).
Diodes point to +x (conventional current direction) when the angle is 0.

For anything else (field lines, magnets, graphs, transformers, waveforms, atoms) draw with
`CA.fig` (`F.svg`, `F.line`, `F.circle`, `F.path`, `F.text`…). Keep figures at most about 300 px
wide and 200 px high (two-column PDF), or set `assignmentCols: 1`. A figure must match the
problem exactly: labels, values and the circuit's structure.

## Do not edit shared files

Do not change `el-setup.js`, `ca-core.js` or the pages. If you need a helper, define it in your lesson.

## Check your work

```sh
node physics/electricity/tools/validate.mjs 7
node physics/electricity/tools/build-assignments.mjs 7 --no-pdf --set 1 --preview /some/scratch/dir
```

Look at the PNGs (lesson page and assignment). Check a sample of answers with an independent script.
