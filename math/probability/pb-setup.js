/* Probability course — reuses the Challenge Academy engine (../challenge-academy/ca-core.js)
 * with its own catalog.  Load this right after ca-core.js. */
(function (root) {
    'use strict';
    const CA = root.CA;
    CA.SERIES = 'Probability';
    CA.catalog = [
        { id: 1, book: 'A', slug: 'chance-and-outcomes', icon: '🎯', title: 'What Is Probability? Outcomes & the 0-to-1 Scale', blurb: 'Words of chance, sample spaces, equally likely outcomes, and P = favorable ÷ total.' },
        { id: 2, book: 'A', slug: 'complements-and-forms', icon: '🔁', title: 'Fractions, Decimals, Percents & the Complement', blurb: 'Write a probability three ways, use P(not A) = 1 − P(A), and fill in missing probabilities.' },
        { id: 3, book: 'A', slug: 'listing-outcomes', icon: '🌳', title: 'Listing Outcomes: Tables, Trees & the Counting Principle', blurb: 'Organized lists, the two-dice table, tree diagrams, and multiplying choices to count outcomes.' },
        { id: 4, book: 'A', slug: 'independent-events', icon: '🪙', title: 'Independent Events: The AND Rule', blurb: 'Coins, dice and spinners together: multiply probabilities when one result cannot affect the other.' },
        { id: 5, book: 'A', slug: 'addition-rule', icon: '⭕', title: 'Either-Or: The Addition Rule & Venn Diagrams', blurb: 'Mutually exclusive events, overlapping events, and why you subtract the overlap.' },
        { id: 6, book: 'A', slug: 'experimental-probability', icon: '🧪', title: 'Experiments, Simulations & Predictions', blurb: 'Relative frequency, expected counts, fair or unfair, and why more trials give better estimates.' },
        { id: 7, book: 'B', slug: 'without-replacement', icon: '🎒', title: 'Dependent Events: Drawing Without Replacement', blurb: 'When the bag changes after each draw: multiply along the branches of a changing tree.' },
        { id: 8, book: 'B', slug: 'conditional-probability', icon: '📋', title: 'Conditional Probability & Two-Way Tables', blurb: 'P(A given B): shrink the sample space, read two-way tables, and test for independence.' },
        { id: 9, book: 'B', slug: 'counting-probability', icon: '🔀', title: 'Counting with Permutations & Combinations', blurb: 'Committees, codes, hands of cards and line-ups: count favorable and total with nPr and nCr.' },
        { id: 10, book: 'B', slug: 'geometric-probability', icon: '🎡', title: 'Geometric Probability: Areas, Lengths & Spinners', blurb: 'Darts on targets, points on a segment, and spinners with unequal sections.' },
        { id: 11, book: 'B', slug: 'expected-value', icon: '💰', title: 'Expected Value, Odds & Fair Games', blurb: 'The long-run average of a game, odds for and against, and how to make a game fair.' },
        { id: 12, book: 'B', slug: 'challenge-problems', icon: '🏆', title: 'Challenge Problems: “At Least One” & Clever Tricks', blurb: 'Complementary counting, symmetry, the birthday surprise and contest-style mixed problems.' },
    ];
    CA.AVAILABLE = 12;
    CA.STRICT_REPEATS = true;   // a problem with only the names changed counts as a repeat
    CA.SHEET_NOTE = 'Show your working in the space under each problem. Give probabilities as fractions in lowest terms unless a problem asks for a decimal or percent.';
})(typeof window !== 'undefined' ? window : globalThis);
