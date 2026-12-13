/* Homework: Periodic Table — science/chemistry/periodic-table.html
   Symbols and names, atomic number = protons = electrons, mass number and neutrons, period and group,
   metal / metalloid / nonmetal, state at 25 °C, families, electron shells of the first 20 elements. */
(function () {
    'use strict';

    // Element data copied from the page: [number, symbol, name, mass, category, grid row, grid column, state at 25 °C].
    // Category and state are the page's own fields; the page shows alkali/alkaline/transition/post-transition as "Metal",
    // halogens and noble gases as "Nonmetal", lanthanides as "Rare Earth Metal" and actinides as "Actinide Metal".
    const RAW = [
        [1,"H","Hydrogen","1.008","nonmetal",1,1,"gas"],
        [2,"He","Helium","4.003","noble-gas",1,18,"gas"],
        [3,"Li","Lithium","6.941","alkali-metal",2,1,"solid"],
        [4,"Be","Beryllium","9.012","alkaline-earth",2,2,"solid"],
        [5,"B","Boron","10.81","metalloid",2,13,"solid"],
        [6,"C","Carbon","12.011","nonmetal",2,14,"solid"],
        [7,"N","Nitrogen","14.007","nonmetal",2,15,"gas"],
        [8,"O","Oxygen","15.999","nonmetal",2,16,"gas"],
        [9,"F","Fluorine","18.998","halogen",2,17,"gas"],
        [10,"Ne","Neon","20.180","noble-gas",2,18,"gas"],
        [11,"Na","Sodium","22.990","alkali-metal",3,1,"solid"],
        [12,"Mg","Magnesium","24.305","alkaline-earth",3,2,"solid"],
        [13,"Al","Aluminum","26.982","post-trans",3,13,"solid"],
        [14,"Si","Silicon","28.086","metalloid",3,14,"solid"],
        [15,"P","Phosphorus","30.974","nonmetal",3,15,"solid"],
        [16,"S","Sulfur","32.06","nonmetal",3,16,"solid"],
        [17,"Cl","Chlorine","35.45","halogen",3,17,"gas"],
        [18,"Ar","Argon","39.948","noble-gas",3,18,"gas"],
        [19,"K","Potassium","39.098","alkali-metal",4,1,"solid"],
        [20,"Ca","Calcium","40.078","alkaline-earth",4,2,"solid"],
        [21,"Sc","Scandium","44.956","transition",4,3,"solid"],
        [22,"Ti","Titanium","47.867","transition",4,4,"solid"],
        [23,"V","Vanadium","50.942","transition",4,5,"solid"],
        [24,"Cr","Chromium","51.996","transition",4,6,"solid"],
        [25,"Mn","Manganese","54.938","transition",4,7,"solid"],
        [26,"Fe","Iron","55.845","transition",4,8,"solid"],
        [27,"Co","Cobalt","58.933","transition",4,9,"solid"],
        [28,"Ni","Nickel","58.693","transition",4,10,"solid"],
        [29,"Cu","Copper","63.546","transition",4,11,"solid"],
        [30,"Zn","Zinc","65.38","transition",4,12,"solid"],
        [31,"Ga","Gallium","69.723","post-trans",4,13,"solid"],
        [32,"Ge","Germanium","72.630","metalloid",4,14,"solid"],
        [33,"As","Arsenic","74.922","metalloid",4,15,"solid"],
        [34,"Se","Selenium","78.971","nonmetal",4,16,"solid"],
        [35,"Br","Bromine","79.904","halogen",4,17,"liquid"],
        [36,"Kr","Krypton","83.798","noble-gas",4,18,"gas"],
        [37,"Rb","Rubidium","85.468","alkali-metal",5,1,"solid"],
        [38,"Sr","Strontium","87.62","alkaline-earth",5,2,"solid"],
        [39,"Y","Yttrium","88.906","transition",5,3,"solid"],
        [40,"Zr","Zirconium","91.224","transition",5,4,"solid"],
        [41,"Nb","Niobium","92.906","transition",5,5,"solid"],
        [42,"Mo","Molybdenum","95.96","transition",5,6,"solid"],
        [43,"Tc","Technetium","(98)","transition",5,7,"solid"],
        [44,"Ru","Ruthenium","101.07","transition",5,8,"solid"],
        [45,"Rh","Rhodium","102.906","transition",5,9,"solid"],
        [46,"Pd","Palladium","106.42","transition",5,10,"solid"],
        [47,"Ag","Silver","107.868","transition",5,11,"solid"],
        [48,"Cd","Cadmium","112.411","transition",5,12,"solid"],
        [49,"In","Indium","114.818","post-trans",5,13,"solid"],
        [50,"Sn","Tin","118.710","post-trans",5,14,"solid"],
        [51,"Sb","Antimony","121.760","metalloid",5,15,"solid"],
        [52,"Te","Tellurium","127.60","metalloid",5,16,"solid"],
        [53,"I","Iodine","126.904","halogen",5,17,"solid"],
        [54,"Xe","Xenon","131.293","noble-gas",5,18,"gas"],
        [55,"Cs","Cesium","132.905","alkali-metal",6,1,"solid"],
        [56,"Ba","Barium","137.327","alkaline-earth",6,2,"solid"],
        [72,"Hf","Hafnium","178.49","transition",6,4,"solid"],
        [73,"Ta","Tantalum","180.948","transition",6,5,"solid"],
        [74,"W","Tungsten","183.84","transition",6,6,"solid"],
        [75,"Re","Rhenium","186.207","transition",6,7,"solid"],
        [76,"Os","Osmium","190.23","transition",6,8,"solid"],
        [77,"Ir","Iridium","192.217","transition",6,9,"solid"],
        [78,"Pt","Platinum","195.084","transition",6,10,"solid"],
        [79,"Au","Gold","196.967","transition",6,11,"solid"],
        [80,"Hg","Mercury","200.592","transition",6,12,"liquid"],
        [81,"Tl","Thallium","204.38","post-trans",6,13,"solid"],
        [82,"Pb","Lead","207.2","post-trans",6,14,"solid"],
        [83,"Bi","Bismuth","208.980","post-trans",6,15,"solid"],
        [84,"Po","Polonium","(209)","metalloid",6,16,"solid"],
        [85,"At","Astatine","(210)","halogen",6,17,"solid"],
        [86,"Rn","Radon","(222)","noble-gas",6,18,"gas"],
        [87,"Fr","Francium","(223)","alkali-metal",7,1,"solid"],
        [88,"Ra","Radium","(226)","alkaline-earth",7,2,"solid"],
        [104,"Rf","Rutherfordium","(267)","transition",7,4,"solid"],
        [105,"Db","Dubnium","(268)","transition",7,5,"unknown"],
        [106,"Sg","Seaborgium","(271)","transition",7,6,"unknown"],
        [107,"Bh","Bohrium","(272)","transition",7,7,"unknown"],
        [108,"Hs","Hassium","(277)","transition",7,8,"unknown"],
        [109,"Mt","Meitnerium","(276)","unknown",7,9,"unknown"],
        [110,"Ds","Darmstadtium","(281)","unknown",7,10,"unknown"],
        [111,"Rg","Roentgenium","(282)","unknown",7,11,"unknown"],
        [112,"Cn","Copernicium","(285)","unknown",7,12,"unknown"],
        [113,"Nh","Nihonium","(286)","post-trans",7,13,"unknown"],
        [114,"Fl","Flerovium","(289)","post-trans",7,14,"unknown"],
        [115,"Mc","Moscovium","(290)","post-trans",7,15,"unknown"],
        [116,"Lv","Livermorium","(293)","post-trans",7,16,"unknown"],
        [117,"Ts","Tennessine","(294)","halogen",7,17,"unknown"],
        [118,"Og","Oganesson","(294)","noble-gas",7,18,"unknown"],
        [57,"La","Lanthanum","138.905","lanthanide",9,3,"solid"],
        [58,"Ce","Cerium","140.116","lanthanide",9,4,"solid"],
        [59,"Pr","Praseodymium","140.908","lanthanide",9,5,"solid"],
        [60,"Nd","Neodymium","144.242","lanthanide",9,6,"solid"],
        [61,"Pm","Promethium","(145)","lanthanide",9,7,"solid"],
        [62,"Sm","Samarium","150.36","lanthanide",9,8,"solid"],
        [63,"Eu","Europium","151.964","lanthanide",9,9,"solid"],
        [64,"Gd","Gadolinium","157.25","lanthanide",9,10,"solid"],
        [65,"Tb","Terbium","158.925","lanthanide",9,11,"solid"],
        [66,"Dy","Dysprosium","162.500","lanthanide",9,12,"solid"],
        [67,"Ho","Holmium","164.930","lanthanide",9,13,"solid"],
        [68,"Er","Erbium","167.259","lanthanide",9,14,"solid"],
        [69,"Tm","Thulium","168.934","lanthanide",9,15,"solid"],
        [70,"Yb","Ytterbium","173.045","lanthanide",9,16,"solid"],
        [71,"Lu","Lutetium","174.967","lanthanide",9,17,"solid"],
        [89,"Ac","Actinium","(227)","actinide",10,3,"solid"],
        [90,"Th","Thorium","232.038","actinide",10,4,"solid"],
        [91,"Pa","Protactinium","231.036","actinide",10,5,"solid"],
        [92,"U","Uranium","238.029","actinide",10,6,"solid"],
        [93,"Np","Neptunium","(237)","actinide",10,7,"solid"],
        [94,"Pu","Plutonium","(244)","actinide",10,8,"solid"],
        [95,"Am","Americium","(243)","actinide",10,9,"solid"],
        [96,"Cm","Curium","(247)","actinide",10,10,"solid"],
        [97,"Bk","Berkelium","(247)","actinide",10,11,"solid"],
        [98,"Cf","Californium","(251)","actinide",10,12,"solid"],
        [99,"Es","Einsteinium","(252)","actinide",10,13,"solid"],
        [100,"Fm","Fermium","(257)","actinide",10,14,"unknown"],
        [101,"Md","Mendelevium","(258)","actinide",10,15,"unknown"],
        [102,"No","Nobelium","(259)","actinide",10,16,"unknown"],
        [103,"Lr","Lawrencium","(266)","actinide",10,17,"unknown"],
    ];
    const E = RAW.map(([num, sym, name, mass, cat, row, col, state]) => ({ num, sym, name, mass, cat, row, col, state, period: row <= 7 ? row : row === 9 ? 6 : 7, group: row <= 7 ? col : null }));
    const byNum = n => E.find(e => e.num === n);
    const SIMPLE = { 'alkali-metal': 'Metal', 'alkaline-earth': 'Metal', transition: 'Metal', 'post-trans': 'Metal', metalloid: 'Metalloid', nonmetal: 'Nonmetal', halogen: 'Nonmetal', 'noble-gas': 'Nonmetal' };
    const simpleCat = e => SIMPLE[e.cat] || null;         // null for lanthanides, actinides and unknown
    const FAMILY = { 'alkali-metal': 'alkali metals', 'alkaline-earth': 'alkaline earth metals', transition: 'transition metals', halogen: 'halogens', 'noble-gas': 'noble gases' };
    const FAMILY_NAMES = Object.values(FAMILY);
    const familyOf = e => (e.num === 1 ? null : FAMILY[e.cat] || null);

    // Elements pupils are expected to know by name and symbol.
    const COMMON_NUMS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22, 24, 25, 26, 27, 28, 29, 30, 33, 35, 36, 38, 47, 50, 53, 54, 56, 74, 78, 79, 80, 82, 86, 88, 92];
    const COMMON = COMMON_NUMS.map(byNum);
    // Symbols that do not come from the English name.
    const ORIGIN = { Na: 'natrium (Latin)', K: 'kalium (Latin)', Fe: 'ferrum (Latin)', Cu: 'cuprum (Latin)', Ag: 'argentum (Latin)', Sn: 'stannum (Latin)', Au: 'aurum (Latin)', Hg: 'hydrargyrum (Latin)', Pb: 'plumbum (Latin)', W: 'wolfram, an older name for tungsten', Sb: 'stibium (Latin)' };
    const LATIN = new Set(Object.keys(ORIGIN));
    const origin = e => `${e.sym} comes from ${ORIGIN[e.sym]}`;
    const MAIN = E.filter(e => e.group !== null && e.num <= 86);       // periods 1–6 of the main table
    const POOL = MAIN.filter(e => e.num <= 54 || COMMON_NUMS.includes(e.num));   // the elements used for look-up questions
    const KNOWN_STATE = E.filter(e => e.state !== 'unknown');
    const ALT_NAMES = { Aluminum: ['aluminium'], Sulfur: ['sulphur'], Cesium: ['caesium'] };
    const nameAccept = e => [e.name, ...(ALT_NAMES[e.name] || [])];

    // Real isotopes: [symbol, mass number]
    const ISOTOPES = [['H', 1], ['H', 2], ['He', 4], ['Li', 7], ['Be', 9], ['B', 11], ['C', 12], ['C', 13], ['C', 14], ['N', 14], ['N', 15], ['O', 16], ['O', 18], ['F', 19], ['Ne', 20], ['Ne', 22], ['Na', 23], ['Mg', 24], ['Mg', 26], ['Al', 27], ['Si', 28], ['P', 31], ['S', 32], ['S', 34], ['Cl', 35], ['Cl', 37], ['Ar', 40], ['K', 39], ['K', 41], ['Ca', 40], ['Ca', 44], ['Sc', 45], ['Ti', 48], ['V', 51], ['Cr', 52], ['Mn', 55], ['Fe', 56], ['Fe', 54], ['Co', 59], ['Ni', 58], ['Cu', 63], ['Cu', 65], ['Zn', 64], ['Zn', 66], ['Ga', 69], ['Ge', 74], ['As', 75], ['Se', 80], ['Br', 79], ['Br', 81], ['Kr', 84], ['Rb', 85], ['Sr', 88], ['Zr', 90], ['Ag', 107], ['Ag', 109], ['Sn', 120], ['I', 127], ['Xe', 132], ['Cs', 133], ['Ba', 138], ['W', 184], ['Pt', 195], ['Au', 197], ['Hg', 202], ['Pb', 206], ['Pb', 208], ['Rn', 222], ['Ra', 226], ['U', 235], ['U', 238]];
    const bySym = s => E.find(e => e.sym === s);

    /** Electron shells of the first 20 elements: 2, 8, 8, 2 filling. */
    const shells = z => { const out = []; let left = z; for (const cap of [2, 8, 8, 2]) { if (left <= 0) break; out.push(Math.min(cap, left)); left -= cap; } return out; };
    const FIRST20 = E.filter(e => e.num <= 20);

    const cell = e => `<span style="display:inline-block;border:1.5px solid #555;border-radius:5px;padding:4px 10px;text-align:center;line-height:1.15;min-width:62px;margin:2px 6px 2px 0"><span style="font-size:9pt">${e.num}</span><br><b style="font-size:16pt">${e.sym}</b><br><span style="font-size:8.5pt">${e.name}</span><br><span style="font-size:8.5pt">${e.mass}</span></span>`;
    const others = (rng, pool, e, n, key = x => x.num) => rng.sample(pool.filter(x => key(x) !== key(e)), n);
    const num = (display, extra = []) => HW.text(String(display), [String(display), ...extra]);
    const TF = v => HW.choice2(v ? 'True' : 'False', ['True', 'False']);
    const STATES = ['solid', 'liquid', 'gas'];

    HW.register({
        id: 'science/periodic-table',
        subject: 'Chemistry', icon: '🧩', title: 'Periodic Table of Elements',
        page: 'science/chemistry/periodic-table.html',
        color: '#1971c2',
        reminder: 'Atomic number = number of protons = number of electrons in a neutral atom. Mass number = protons + neutrons. Period = row; group = column. Groups 1 (except H) alkali metals, 2 alkaline earth metals, 17 halogens, 18 noble gases.',
        practice: [
            {
                id: 'symbol-to-name', name: 'Symbol → name', level: 1,
                directions: 'Give the name of the element with this symbol.',
                gen(rng) {
                    const e = rng.pick(COMMON);
                    if (LATIN.has(e.sym) || rng.bool(0.4)) return { q: `Which element has the symbol <b>${e.sym}</b>?`, topic: 'el-' + e.num, ans: HW.mc(rng, e.name, others(rng, COMMON, e, 3).map(x => x.name), { inline: true }), sol: LATIN.has(e.sym) ? `${origin(e)}; it is ${e.name} (atomic number ${e.num}).` : `${e.sym} is ${e.name}, atomic number ${e.num}.` };
                    return { q: `Write the name of the element <b>${e.sym}</b>.`, topic: 'el-' + e.num, ans: HW.text(e.name, nameAccept(e)), sol: `${e.sym} = ${e.name}, atomic number ${e.num}.` };
                },
            },
            {
                id: 'name-to-symbol', name: 'Name → symbol', level: 1,
                directions: 'Write the chemical symbol. Symbols start with a capital letter; a second letter is lower-case.',
                gen(rng) {
                    const e = rng.pick(COMMON);
                    if (rng.bool(0.45)) {
                        // Tempting wrong symbols: the first letter alone, the first two letters, and real symbols with the same first letter.
                        const first = e.name[0], two = e.name.slice(0, 2);
                        const cands = [...new Set([first, two, ...E.filter(x => x.sym[0] === first && x !== e).map(x => x.sym), ...others(rng, COMMON, e, 4).map(x => x.sym)])].filter(c => c !== e.sym);
                        return { q: `Which is the symbol for <b>${e.name}</b>?`, topic: 'el-' + e.num, ans: HW.mc(rng, e.sym, rng.sample(cands.slice(0, 5), 3), { inline: true }), sol: LATIN.has(e.sym) ? `${e.name} is ${e.sym} — ${origin(e)}.` : `${e.name} is ${e.sym}.` };
                    }
                    return { q: `<b>${e.name}</b>`, topic: 'el-' + e.num, ans: HW.text(e.sym, [e.sym], { exact: true, lines: 1 }), sol: LATIN.has(e.sym) ? `${origin(e)}.` : `The symbol of ${e.name} is ${e.sym}.` };
                },
            },
            {
                id: 'atomic-number', name: 'Atomic numbers', level: 1,
                directions: 'Use the periodic table.',
                gen(rng) {
                    const e = rng.pick(COMMON);
                    const t = rng.int(0, 2);
                    if (t === 0) return { q: `What is the atomic number of <b>${e.name}</b> (${e.sym})?`, topic: 'el-' + e.num, ans: num(e.num), sol: `${e.name} is element number ${e.num}: it has ${e.num} protons.` };
                    if (t === 1) return { q: `Which element has atomic number <b>${e.num}</b>?`, topic: 'el-' + e.num, ans: HW.mc(rng, e.name, others(rng, COMMON, e, 3).map(x => x.name), { inline: true }), sol: `Element ${e.num} is ${e.name} (${e.sym}).` };
                    const nice = x => x && (x.num <= 36 || COMMON_NUMS.includes(x.num));
                    const f = [byNum(e.num + 1), byNum(e.num - 1)].filter(nice)[0];
                    if (!f) return this.gen(rng);
                    const after = f.num > e.num;
                    return { q: `Which element comes right ${after ? 'after' : 'before'} <b>${e.name}</b> (number ${e.num}) in the periodic table?`, topic: 'el-' + e.num, ans: HW.text(f.name, nameAccept(f)), sol: `The elements are in order of atomic number: ${after ? `${e.num} then ${f.num}` : `${f.num} then ${e.num}`}, so it is ${f.name} (${f.sym}).` };
                },
            },
            {
                id: 'tf-facts', name: 'True or false?', level: 1,
                directions: 'Check the periodic table and decide.',
                gen(rng) {
                    const e = rng.pick(POOL.filter(x => simpleCat(x)));
                    const t = rng.int(0, 4);
                    const lie = rng.bool();
                    if (t === 0) { const cat = lie ? rng.pick(['Metal', 'Metalloid', 'Nonmetal'].filter(c => c !== simpleCat(e))) : simpleCat(e); return { q: `${e.name} is a ${cat.toLowerCase()}.`, topic: 'el-' + e.num, ans: TF(!lie), sol: `${e.name} is a ${simpleCat(e).toLowerCase()} on the table.` }; }
                    if (t === 1) { const st = lie ? rng.pick(STATES.filter(s => s !== e.state)) : e.state; if (e.state === 'unknown') return this.gen(rng); return { q: `${e.name} is a ${st} at 25 °C.`, topic: 'el-' + e.num, ans: TF(!lie), sol: `At 25 °C ${e.name} is a ${e.state}.` }; }
                    if (t === 2) { const p = lie ? rng.pick([1, 2, 3, 4, 5, 6].filter(x => x !== e.period)) : e.period; return { q: `${e.name} is in period ${p}.`, topic: 'el-' + e.num, ans: TF(!lie), sol: `${e.name} is in row (period) ${e.period}.` }; }
                    if (t === 3) { const g = lie ? rng.pick([1, 2, 13, 14, 15, 16, 17, 18, 8, 11].filter(x => x !== e.group)) : e.group; return { q: `${e.name} is in group ${g}.`, topic: 'el-' + e.num, ans: TF(!lie), sol: `${e.name} is in column (group) ${e.group}.` }; }
                    const sym = lie ? rng.pick(POOL.filter(x => x !== e && x.sym[0] === e.sym[0]).concat(others(rng, POOL, e, 2))).sym : e.sym;
                    return { q: `The symbol for ${e.name} is ${sym}.`, topic: 'el-' + e.num, ans: TF(!lie), sol: lie ? `${sym} is ${bySym(sym).name}; ${e.name} is ${e.sym}.` : `${e.name} is ${e.sym}.` };
                },
            },
            {
                id: 'read-cell', name: 'Read the table cell', level: 2,
                directions: 'Each cell shows the atomic number (top), the symbol, the name and the atomic mass (bottom). Use the cell to answer.',
                gen(rng) {
                    const e = rng.pick(POOL.filter(x => !/\(/.test(x.mass)));
                    const t = rng.int(0, 3);
                    const q = cell(e);
                    if (t === 0) return { q: `${q} What is the atomic mass of this element?`, topic: 'el-' + e.num, ans: HW.text(e.mass, [e.mass, e.mass + ' u']), sol: `The number at the bottom of the cell is the atomic mass: ${e.mass} u.` };
                    if (t === 1) return { q: `${q} What is the atomic number of this element?`, topic: 'el-' + e.num, ans: num(e.num), sol: `The number at the top of the cell is the atomic number: ${e.num}.` };
                    if (t === 2) return { q: `${q} How many protons does one atom of this element have?`, topic: 'el-' + e.num, ans: num(e.num), sol: `The atomic number ${e.num} is the number of protons.` };
                    return { q: `${q} How many electrons does a neutral atom of this element have?`, topic: 'el-' + e.num, ans: num(e.num), sol: `A neutral atom has as many electrons as protons: ${e.num}.` };
                },
            },
            {
                id: 'protons-electrons', name: 'Protons and electrons', level: 2,
                directions: 'Atomic number = protons; a neutral atom has the same number of electrons.',
                gen(rng) {
                    const e = rng.pick(POOL);
                    const t = rng.int(0, 3);
                    if (t === 0) return { q: `How many protons are in an atom of <b>${e.name}</b>?`, topic: 'el-' + e.num, ans: num(e.num), sol: `${e.name} has atomic number ${e.num}, so ${e.num} protons.` };
                    if (t === 1) return { q: `How many electrons does a neutral atom of <b>${e.sym}</b> have?`, topic: 'el-' + e.num, ans: num(e.num), sol: `${e.sym} (${e.name}) has ${e.num} protons, so a neutral atom has ${e.num} electrons.` };
                    if (t === 2) return { q: `An atom has <b>${e.num} protons</b>. Which element is it?`, topic: 'el-' + e.num, ans: HW.mc(rng, e.name, [byNum(e.num + 1), byNum(e.num - 1), byNum(e.num + 2) || byNum(e.num - 2)].filter(Boolean).map(x => x.name), { inline: true }), sol: `The number of protons is the atomic number, and element ${e.num} is ${e.name}.` };
                    return { q: `A neutral atom has <b>${e.num} electrons</b>. Write the symbol of the element.`, topic: 'el-' + e.num, ans: HW.text(e.sym, [e.sym], { exact: true, lines: 1 }), sol: `${e.num} electrons means ${e.num} protons: atomic number ${e.num} is ${e.name}, ${e.sym}.` };
                },
            },
            {
                id: 'neutrons', name: 'Mass number and neutrons', level: 2,
                directions: 'Mass number = protons + neutrons. Use the atomic number from the table.',
                gen(rng) {
                    const [sym, A] = rng.pick(ISOTOPES);
                    const e = bySym(sym), N = A - e.num;
                    const t = rng.int(0, 2);
                    if (t === 0) return { q: `An atom of <b>${e.name}</b> has a mass number of ${A}. How many neutrons does it have?`, topic: 'el-' + e.num, ans: num(N), sol: `Neutrons = mass number − protons = ${A} − ${e.num} = ${N}.` };
                    if (t === 1) return { q: `<b>${e.name}-${A}</b> (${sym}) has ${e.num} protons. How many neutrons?`, topic: 'el-' + e.num, ans: num(N), sol: `${A} − ${e.num} = ${N} neutrons.` };
                    return { q: `An atom has <b>${e.num} protons and ${N} neutrons</b>. What is its mass number, and which element is it?`, topic: 'el-' + e.num, ans: HW.set([String(A), e.name]), sol: `Mass number = ${e.num} + ${N} = ${A}; ${e.num} protons means ${e.name}.` };
                },
            },
            {
                id: 'group-period', name: 'Periods and groups', level: 2,
                directions: 'Periods are the rows (1–7); groups are the columns (1–18).',
                gen(rng) {
                    const e = rng.pick(POOL);
                    const t = rng.int(0, 3);
                    if (t === 0) return { q: `In which <b>period</b> (row) is <b>${e.name}</b>?`, topic: 'el-' + e.num, ans: num(e.period, ['period ' + e.period]), sol: `${e.name} sits in row ${e.period} of the table.` };
                    if (t === 1) return { q: `In which <b>group</b> (column) is <b>${e.name}</b>?`, topic: 'el-' + e.num, ans: num(e.group, ['group ' + e.group]), sol: `${e.name} sits in column ${e.group}.` };
                    if (t === 2) return { q: `Which element is in <b>period ${e.period}, group ${e.group}</b>?`, topic: 'el-' + e.num, ans: HW.mc(rng, e.name, others(rng, POOL, e, 3).map(x => x.name), { inline: true }), sol: `Row ${e.period}, column ${e.group} is ${e.name} (${e.sym}).` };
                    const same = POOL.filter(x => x !== e && x.group === e.group);
                    const f = rng.pick(same);
                    return { q: `Which element is in the <b>same group</b> as <b>${e.name}</b>?`, topic: 'el-' + e.num, ans: HW.mc(rng, f.name, others(rng, POOL.filter(x => x.group !== e.group), e, 3).map(x => x.name), { inline: true }), sol: `${e.name} and ${f.name} are both in group ${e.group}.` };
                },
            },
            {
                id: 'category', name: 'Metal, metalloid or nonmetal?', level: 2,
                directions: 'Use the colour key of the table: metal, metalloid or nonmetal.',
                gen(rng) {
                    const pool = POOL.filter(x => simpleCat(x));
                    if (rng.bool(0.3)) {
                        const cat = rng.pick(['Metal', 'Metalloid', 'Nonmetal']);
                        const e = rng.pick(pool.filter(x => simpleCat(x) === cat));
                        const wrong = rng.sample(pool.filter(x => simpleCat(x) !== cat), 3);
                        return { q: `Which of these elements is a <b>${cat.toLowerCase()}</b>?`, topic: 'el-' + e.num, ans: HW.mc(rng, `${e.name} (${e.sym})`, wrong.map(x => `${x.name} (${x.sym})`), { inline: true }), sol: `${e.name} is a ${cat.toLowerCase()}; ${wrong.map(x => `${x.name} is a ${simpleCat(x).toLowerCase()}`).join(', ')}.` };
                    }
                    const e = rng.pick(pool);
                    const c = simpleCat(e);
                    return { q: `<b>${e.name}</b> (${e.sym})`, topic: 'el-' + e.num, ans: HW.mc(rng, c, ['Metal', 'Metalloid', 'Nonmetal'], { keepOrder: true, inline: true }), sol: c === 'Metalloid' ? `${e.name} lies on the staircase between metals and nonmetals, so it is a metalloid.` : c === 'Metal' ? `${e.name} is on the left/middle side of the table: a metal.` : `${e.name} is on the right side of the table: a nonmetal.` };
                },
            },
            {
                id: 'state', name: 'State at 25 °C', level: 2,
                directions: 'Solid, liquid or gas at room temperature (25 °C)?',
                gen(rng) {
                    const pool = POOL.filter(x => x.state !== 'unknown');
                    const t = rng.int(0, 2);
                    if (t === 0) {
                        const st = rng.pick(['solid', 'solid', 'gas', 'gas', 'liquid']);
                        const e = rng.pick(pool.filter(x => x.state === st));
                        return { q: `<b>${e.name}</b> (${e.sym})`, topic: 'el-' + e.num, ans: HW.mc(rng, e.state, STATES, { keepOrder: true, inline: true }), sol: e.state === 'liquid' ? `${e.name} is one of only two elements that are liquid at 25 °C (bromine and mercury).` : e.state === 'gas' ? `${e.name} is a gas at room temperature.` : `${e.name} is a solid at room temperature, like most elements.` };
                    }
                    if (t === 1) {
                        const st = rng.pick(['gas', 'liquid']);
                        const e = rng.pick(pool.filter(x => x.state === st));
                        const wrong = rng.sample(pool.filter(x => x.state === 'solid'), 3);
                        return { q: `Which of these elements is a <b>${st}</b> at 25 °C?`, topic: 'el-' + e.num, ans: HW.mc(rng, `${e.name} (${e.sym})`, wrong.map(x => `${x.name} (${x.sym})`), { inline: true }), sol: `${e.name} is a ${st}; the others are solids.` };
                    }
                    return { q: `Name the <b>two</b> elements that are liquids at 25 °C.`, topic: 'liquids', ans: HW.set(['Bromine', 'Mercury']), sol: 'Bromine (Br) and mercury (Hg) are the only two elements that are liquid at room temperature.' };
                },
            },
            {
                id: 'family', name: 'Element families', level: 3,
                directions: 'Group 1 (except hydrogen): alkali metals. Group 2: alkaline earth metals. Groups 3–12: transition metals. Group 17: halogens. Group 18: noble gases.',
                gen(rng) {
                    const pool = POOL.filter(x => familyOf(x));
                    const e = rng.pick(pool);
                    const fam = familyOf(e);
                    const t = rng.int(0, 2);
                    if (t === 0) return { q: `Which family does <b>${e.name}</b> (group ${e.group}) belong to?`, topic: 'el-' + e.num, ans: HW.mc(rng, fam, FAMILY_NAMES, { keepOrder: true, inline: true }), sol: `Group ${e.group} elements are the ${fam}.` };
                    if (t === 1) { const wrong = rng.sample(pool.filter(x => familyOf(x) !== fam), 3); return { q: `Which of these is ${HW.an(fam)} <b>${fam.replace(/s$/, '').replace(/gase$/, 'gas')}</b>?`, topic: 'el-' + e.num, ans: HW.mc(rng, `${e.name} (${e.sym})`, wrong.map(x => `${x.name} (${x.sym})`), { inline: true }), sol: `${e.name} is in group ${e.group}, the ${fam}; ${wrong.map(x => `${x.name} is one of the ${familyOf(x)}`).join(', ')}.` }; }
                    const same = pool.filter(x => x !== e && familyOf(x) === fam);
                    const f = rng.pick(same);
                    return { q: `<b>${e.name}</b> and <b>${f.name}</b> are both in the same family. Which family?`, topic: 'el-' + e.num, ans: HW.mc(rng, fam, FAMILY_NAMES, { keepOrder: true, inline: true }), sol: `Both are in group ${e.group}${e.group !== f.group ? `/${f.group}` : ''}: the ${fam}.` };
                },
            },
            {
                id: 'shells', name: 'Electron shells (elements 1–20)', level: 3,
                directions: 'The first shell holds 2 electrons, the second 8, the third 8 (for the first 20 elements). Write arrangements like 2,8,1.',
                gen(rng) {
                    const e = rng.pick(FIRST20);
                    const sh = shells(e.num);
                    const t = rng.int(0, 3);
                    if (t === 0) return { q: `Write the electron arrangement of <b>${e.name}</b> (${e.num} electrons).`, topic: 'el-' + e.num, ans: HW.seq(sh.map(String)), sol: `${e.num} electrons fill the shells 2, 8, 8, 2 in order: ${sh.join(',')}.` };
                    if (t === 1) return { q: `How many electrons are in the <b>outer shell</b> of <b>${e.name}</b>?`, topic: 'el-' + e.num, ans: num(sh.at(-1)), sol: `${e.name}: ${sh.join(',')} — the last number is the outer shell, ${sh.at(-1)}.` };
                    if (t === 2) return { q: `How many <b>occupied electron shells</b> does an atom of <b>${e.name}</b> have?`, topic: 'el-' + e.num, ans: num(sh.length), sol: `${e.name}: ${sh.join(',')} uses ${sh.length} shell${sh.length > 1 ? 's' : ''} (the same as its period number, ${e.period}).` };
                    const wrong = others(rng, FIRST20, e, 3);
                    return { q: `Which element has the electron arrangement <b>${sh.join(',')}</b>?`, topic: 'el-' + e.num, ans: HW.mc(rng, e.name, wrong.map(x => x.name), { inline: true }), sol: `${sh.join(',')} adds up to ${e.num} electrons, so the element is number ${e.num}, ${e.name}.` };
                },
            },
            {
                id: 'compare', name: 'Compare elements', level: 3,
                directions: 'Use atomic numbers to compare.',
                gen(rng) {
                    const [a, b] = rng.sample(COMMON, 2);
                    const t = rng.int(0, 2);
                    if (t === 0) return { q: `Which has more protons: <b>${a.name}</b> or <b>${b.name}</b>?`, topic: ['el-' + a.num, 'el-' + b.num], ans: HW.choice2(a.num > b.num ? a.name : b.name, [a.name, b.name]), sol: `${a.name} has ${a.num} protons and ${b.name} has ${b.num}.` };
                    if (t === 1) { const [hi, lo] = a.num > b.num ? [a, b] : [b, a]; return { q: `How many more protons does <b>${hi.name}</b> have than <b>${lo.name}</b>?`, topic: ['el-' + a.num, 'el-' + b.num], ans: num(hi.num - lo.num), sol: `${hi.num} − ${lo.num} = ${hi.num - lo.num}.` }; }
                    const c = rng.pick(COMMON.filter(x => x !== a && x !== b));
                    const trio = [a, b, c].sort((x, y) => x.num - y.num);
                    return { q: `Put these in order of atomic number, smallest first: <b>${rng.shuffle(trio).map(x => x.sym).join(', ')}</b>`, topic: trio.map(x => 'el-' + x.num), ans: HW.seq(trio.map(x => x.sym)), sol: trio.map(x => `${x.sym} = ${x.num}`).join(', ') + '.' };
                },
            },
            {
                id: 'describe', name: 'Describe an atom', level: 3,
                directions: 'Write a short description using the table.',
                gen(rng) {
                    const e = rng.pick(FIRST20.filter(x => x.num >= 3));
                    const sh = shells(e.num);
                    return { q: `Describe an atom of <b>${e.name}</b>: its symbol, number of protons and electrons, its electron arrangement, and whether it is a metal, metalloid or nonmetal.`, topic: 'el-' + e.num, ans: HW.open(`${e.name} (${e.sym}) has ${e.num} protons and ${e.num} electrons, arranged ${sh.join(',')}. It is a ${simpleCat(e).toLowerCase()} in period ${e.period}, group ${e.group}.`, ['Correct symbol', `${e.num} protons and ${e.num} electrons`, `Arrangement ${sh.join(',')}`, `${simpleCat(e)}`], { lines: 3 }) };
                },
            },
        ],
        assignment: [['symbol-to-name', 4], ['name-to-symbol', 4], ['atomic-number', 4], ['tf-facts', 3], ['read-cell', 3], ['protons-electrons', 4], ['neutrons', 5], ['group-period', 5], ['category', 4], ['state', 4], ['family', 3], ['shells', 4], ['compare', 2], ['describe', 1]],
    });
})();
