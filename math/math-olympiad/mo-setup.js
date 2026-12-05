/* Math Olympiad — reuses the Challenge Academy engine (../challenge-academy/ca-core.js)
 * with its own catalog.  Load this right after ca-core.js. */
(function (root) {
    'use strict';
    const CA = (typeof module !== 'undefined' && module.exports && root.CA) ? root.CA : root.CA;
    CA.SERIES = 'Math Olympiad';
    CA.catalog = [
        { id: 1, book: 'A', slug: 'simpler-problem-sums', icon: '🪜', title: 'Solve a Simpler Problem: Sums & Patterns', blurb: 'Pair numbers like Gauss, sum odd and even numbers, and find the pattern in small cases first.' },
        { id: 2, book: 'A', slug: 'arithmetic-sequences', icon: '🔢', title: 'Counting by Steps: Arithmetic Sequences', blurb: 'The Nth term, how many terms, and sums of lists that grow by the same step.' },
        { id: 3, book: 'A', slug: 'guess-and-check', icon: '🎯', title: 'Guess & Check: Sum-and-Difference and Two-Kind Problems', blurb: 'Boys and girls, coins, legs and heads — guess smartly, check, and adjust.' },
        { id: 4, book: 'A', slug: 'working-backwards', icon: '⏪', title: 'Work Backwards & Before-and-After', blurb: 'Undo each step from the end, and track what changes when things are given away.' },
        { id: 5, book: 'A', slug: 'counting-figures', icon: '🔲', title: 'Counting Figures Systematically', blurb: 'Squares and rectangles in grids, triangles in figures, handshakes and lines — count without missing any.' },
        { id: 6, book: 'A', slug: 'rates-motion-work', icon: '🚆', title: 'Rates, Distance & Work', blurb: 'Trains apart and together, robots filling orders, and the snail that climbs and slips.' },
        { id: 7, book: 'A', slug: 'fractions-and-parts', icon: '🍰', title: 'Fractions of Quantities & Parts', blurb: 'Fractions of fractions, "times as many" parts, and sharing with something left over.' },
        { id: 8, book: 'A', slug: 'clever-computation', icon: '⚡', title: 'Clever Computation', blurb: 'The distributive property, canceling before multiplying, and pairing terms in long sums.' },
        { id: 9, book: 'A', slug: 'divisibility', icon: '➗', title: 'Divisibility Rules & Missing Digits', blurb: 'Tests for 2, 3, 4, 5, 6, 8, 9, 10 and 11 — and finding the missing digit.' },
        { id: 10, book: 'B', slug: 'factors-multiples', icon: '🧮', title: 'Factors, Multiples, GCF & LCM', blurb: 'Common multiples in a range, how many factors, and remainder puzzles.' },
        { id: 11, book: 'B', slug: 'clocks-calendars', icon: '🗓️', title: 'Clocks, Calendars & Cycles', blurb: 'What day or time it will be — and the most and fewest Mondays — using remainders.' },
        { id: 12, book: 'B', slug: 'digits-place-value', icon: '🔟', title: 'Digits & Place Value', blurb: 'Digit sums, how many digits to number the pages, and building the largest or smallest number.' },
        { id: 13, book: 'B', slug: 'consecutive-averages', icon: '📊', title: 'Consecutive Numbers & Averages', blurb: 'The middle number trick, averages, and what happens when a score is added.' },
        { id: 14, book: 'B', slug: 'area-perimeter', icon: '📐', title: 'Area, Perimeter & Tiling', blurb: 'Cut-out shapes, tiles that come in boxes, and rectangles with the same area or perimeter.' },
        { id: 15, book: 'B', slug: 'cubes-surfaces', icon: '🧊', title: 'Cubes, Volume & Painted Surfaces', blurb: 'Stacks and pyramids of cubes, how much is painted, and how many cubes have paint on them.' },
        { id: 16, book: 'B', slug: 'logic-number-puzzles', icon: '🧩', title: 'Logic & Number Puzzles', blurb: 'Magic triangles, number-cube products and sums, and hidden rules in number boxes.' },
        { id: 17, book: 'B', slug: 'probability', icon: '🎲', title: 'Probability & Counting Outcomes', blurb: 'Coins and number cubes: list the outcomes, count the favorable ones, write the fraction.' },
        { id: 18, book: 'B', slug: 'contest-review', icon: '🏅', title: 'Contest Practice: Mixed Review', blurb: 'Full contest-style sets mixing every strategy — choose the right tool for each problem.' },
    ];
    CA.AVAILABLE = 18;
    CA.STRICT_REPEATS = true;   // a problem with only the names changed counts as a repeat
    // Printed under the title of every assignment sheet (contest rules: no calculator, exact answers).
    CA.SHEET_NOTE = 'No calculator. Show your working in the space under each problem. If an answer is not a whole number, write it as a common fraction in simplest form.';
    // Lesson files that exist are published; the hub shows the rest as "coming soon".
})(typeof window !== 'undefined' ? window : globalThis);
