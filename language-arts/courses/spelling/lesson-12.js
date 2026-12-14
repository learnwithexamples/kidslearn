/* Spelling · Step 12 · Schwa, Greek & Latin Roots, and Tricky Words. */
(function () {
    'use strict';
    const b = LA.b;

    // ── Schwa words: [pattern with _ for the unclear vowel, missing letter, related word, how to say the related word] ──
    const SCHWA = [
        ['def_nite', 'i', 'define', 'de-FINE'], ['comp_tition', 'e', 'compete', 'com-PETE'], ['met_l', 'a', 'metallic', 'me-TAL-lic'],
        ['hist_ry', 'o', 'historical', 'his-TOR-i-cal'], ['pres_dent', 'i', 'preside', 'pre-SIDE'], ['gramm_r', 'a', 'grammatical', 'gram-MAT-i-cal'],
        ['fam_ly', 'i', 'familiar', 'fa-MIL-iar'], ['simil_r', 'a', 'similarity', 'sim-i-LAR-i-ty'], ['regul_r', 'a', 'regularity', 'reg-u-LAR-i-ty'],
        ['comp_sition', 'o', 'compose', 'com-POSE'], ['opp_site', 'o', 'oppose', 'op-POSE'], ['dem_crat', 'o', 'democracy', 'de-MOC-ra-cy'],
        ['leg_l', 'a', 'legality', 'le-GAL-i-ty'], ['hum_n', 'a', 'humanity', 'hu-MAN-i-ty'], ['popul_r', 'a', 'popularity', 'pop-u-LAR-i-ty'],
        ['loc_l', 'a', 'locality', 'lo-CAL-i-ty'], ['tot_l', 'a', 'totality', 'to-TAL-i-ty'], ['maj_r', 'o', 'majority', 'ma-JOR-i-ty'],
        ['auth_r', 'o', 'authority', 'au-THOR-i-ty'], ['insp_ration', 'i', 'inspire', 'in-SPIRE'], ['adm_ration', 'i', 'admire', 'ad-MIRE'],
        ['prep_ration', 'a', 'prepare', 'pre-PARE'], ['expl_nation', 'a', 'explain', 'ex-PLAIN'], ['inv_tation', 'i', 'invite', 'in-VITE'],
        ['rel_tive', 'a', 'relate', 're-LATE'], ['narr_tive', 'a', 'narrate', 'nar-RATE'], ['acad_my', 'e', 'academic', 'ac-a-DEM-ic'],
        ['emph_sis', 'a', 'emphatic', 'em-PHAT-ic'], ['phot_graph', 'o', 'photography', 'pho-TOG-ra-phy'], ['comp_ny', 'a', 'companion', 'com-PAN-ion'],
        ['lab_r', 'o', 'laborious', 'la-BOR-i-ous'], ['harm_ny', 'o', 'harmonious', 'har-MO-ni-ous'], ['mel_dy', 'o', 'melodious', 'me-LO-di-ous'],
        ['com_dy', 'e', 'comedian', 'co-ME-di-an'], ['hospit_l', 'a', 'hospitality', 'hos-pi-TAL-i-ty'], ['person_l', 'a', 'personality', 'per-son-AL-i-ty'],
        ['exc_llent', 'e', 'excel', 'ex-CEL'], ['conf_dent', 'i', 'confide', 'con-FIDE'], ['res_dent', 'i', 'reside', 're-SIDE'],
        ['at_m', 'o', 'atomic', 'a-TOM-ic'], ['hab_t', 'i', 'habitual', 'ha-BIT-u-al'], ['edit_r', 'o', 'editorial', 'ed-i-TOR-i-al'],
        ['vict_ry', 'o', 'victorious', 'vic-TOR-i-ous'], ['mem_ry', 'o', 'memorial', 'me-MOR-i-al'], ['symb_l', 'o', 'symbolic', 'sym-BOL-ic'],
        ['cel_brate', 'e', 'celebrity', 'ce-LEB-ri-ty'], ['geogr_phy', 'a', 'geographic', 'ge-o-GRAPH-ic'],
        ['prod_ct', 'u', 'productive', 'pro-DUC-tive'], ['norm_l', 'a', 'normality', 'nor-MAL-i-ty'], ['mor_l', 'a', 'morality', 'mo-RAL-i-ty'],
        ['comp_rable', 'a', 'compare', 'com-PARE'], ['rep_tition', 'e', 'repeat', 're-PEAT'], ['def_nition', 'i', 'define', 'de-FINE'],
        ['decl_ration', 'a', 'declare', 'de-CLARE'], ['dipl_mat', 'o', 'diplomacy', 'di-PLO-ma-cy'], ['mag_c', 'i', 'magician', 'ma-GI-cian'],
        ['publ_c', 'i', 'publicity', 'pub-LI-ci-ty'], ['electr_c', 'i', 'electricity', 'e-lec-TRI-ci-ty'], ['equ_l', 'a', 'equality', 'e-QUAL-i-ty'],
        ['fin_l', 'a', 'finality', 'fi-NAL-i-ty'], ['mol_cule', 'e', 'molecular', 'mo-LEC-u-lar'], ['ind_stry', 'u', 'industrial', 'in-DUS-tri-al'],
        ['conf_dence', 'i', 'confide', 'con-FIDE'], ['pol_tics', 'i', 'political', 'po-LIT-i-cal'],
    ].map(([pat, v, rel, say]) => ({ pat, v, rel, say, word: pat.replace('_', v) }));

    // ── Silent consonants you can hear in a relative ──
    const SILENT = [
        ['mus_le', 'c', 'muscular', 'mus-cu-lar'], ['si_n', 'g', 'signal', 'sig-nal'], ['desi_n', 'g', 'designate', 'des-ig-nate'],
        ['resi_n', 'g', 'resignation', 'res-ig-na-tion'], ['bom_', 'b', 'bombard', 'bom-bard'], ['crum_', 'b', 'crumble', 'crum-ble'],
        ['autum_', 'n', 'autumnal', 'au-tum-nal'], ['colum_', 'n', 'columnist', 'col-um-nist'], ['conde_n', 'm', 'condemnation', 'con-dem-na-tion'],
        ['hym_', 'n', 'hymnal', 'hym-nal'], ['solem_', 'n', 'solemnity', 'so-lem-ni-ty'], ['sof_en', 't', 'soft', 'soft'],
        ['mois_en', 't', 'moist', 'moist'], ['fas_en', 't', 'fast', 'fast'], ['de_t', 'b', 'debit', 'deb-it'], ['dou_t', 'b', 'dubious', 'du-bi-ous'],
        ['has_en', 't', 'haste', 'haste'], ['ve_icle', 'h', 'vehicular', 've-HIC-u-lar'], ['recei_t', 'p', 'reception', 're-cep-tion'],
        ['t_o', 'w', 'twin', 'twin'], ['rei_n', 'g', 'regal', 're-gal'], ['si_n', 'g', 'signature', 'sig-na-ture'],
        ['nes_le', 't', 'nest', 'nest'], ['shep_erd', 'h', 'herd', 'herd'],
    ].map(([pat, v, rel, say]) => ({ pat, v, rel, say, word: pat.replace('_', v) }));

    // ── Greek and Latin roots: [root, meaning, sense group, from, example words] ──
    const ROOTS = [
        ['tele', 'far', 'far', 'Greek', ['telephone', 'telescope', 'television', 'telegram']],
        ['photo', 'light', 'light', 'Greek', ['photograph', 'photocopy', 'photosynthesis']],
        ['graph', 'write or draw', 'write', 'Greek', ['autograph', 'paragraph', 'biography', 'graphic', 'photograph']],
        ['phon', 'sound', 'sound', 'Greek', ['microphone', 'symphony', 'telephone', 'phonics', 'headphones']],
        ['micro', 'small', 'small', 'Greek', ['microscope', 'microphone', 'microwave', 'microbe']],
        ['scope', 'look at', 'see', 'Greek', ['telescope', 'microscope', 'periscope', 'stethoscope']],
        ['bio', 'life', 'life', 'Greek', ['biology', 'biography', 'antibiotic', 'biome']],
        ['geo', 'earth', 'earth', 'Greek', ['geography', 'geology', 'geometry']],
        ['therm', 'heat', 'heat', 'Greek', ['thermometer', 'thermos', 'thermal', 'thermostat']],
        ['auto', 'self', 'self', 'Greek', ['autograph', 'automatic', 'automobile', 'autobiography']],
        ['meter', 'measure', 'measure', 'Greek', ['thermometer', 'speedometer', 'centimeter', 'perimeter']],
        ['logy', 'the study of', 'study', 'Greek', ['biology', 'geology', 'zoology', 'ecology']],
        ['cycl', 'circle or wheel', 'circle', 'Greek', ['bicycle', 'cyclone', 'recycle', 'tricycle']],
        ['chron', 'time', 'time', 'Greek', ['chronological', 'synchronize', 'chronicle']],
        ['hydr', 'water', 'water', 'Greek', ['hydrant', 'dehydrated', 'hydrogen', 'hydroplane']],
        ['port', 'carry', 'carry', 'Latin', ['transport', 'portable', 'import', 'export', 'airport']],
        ['rupt', 'break', 'break', 'Latin', ['interrupt', 'erupt', 'disrupt', 'rupture', 'bankrupt']],
        ['dict', 'say or speak', 'say', 'Latin', ['predict', 'dictionary', 'dictate', 'contradict', 'verdict']],
        ['scrib', 'write', 'write', 'Latin', ['describe', 'scribble', 'subscribe', 'inscribe']],
        ['script', 'write', 'write', 'Latin', ['manuscript', 'script', 'prescription', 'transcript']],
        ['spect', 'look', 'see', 'Latin', ['inspect', 'spectator', 'spectacles', 'respect']],
        ['struct', 'build', 'build', 'Latin', ['construct', 'structure', 'instruct', 'destruction']],
        ['aud', 'hear', 'sound', 'Latin', ['audience', 'audio', 'audible', 'auditorium', 'audition']],
        ['vis', 'see', 'see', 'Latin', ['vision', 'visible', 'invisible', 'visual']],
        ['tract', 'pull or drag', 'pull', 'Latin', ['tractor', 'attract', 'subtract', 'distract', 'extract']],
        ['ject', 'throw', 'throw', 'Latin', ['reject', 'project', 'eject', 'inject', 'object']],
        ['mit', 'send', 'send', 'Latin', ['transmit', 'submit', 'admit', 'permit', 'emit']],
        ['miss', 'send', 'send', 'Latin', ['mission', 'missile', 'dismiss', 'permission']],
        ['ped', 'foot', 'foot', 'Latin', ['pedal', 'pedestrian', 'centipede', 'pedestal']],
        ['aqua', 'water', 'water', 'Latin', ['aquarium', 'aquatic', 'aquamarine']],
        ['terr', 'earth or land', 'earth', 'Latin', ['territory', 'terrain', 'terrarium', 'terrace']],
        ['cent', 'hundred', 'hundred', 'Latin', ['century', 'percent', 'centipede', 'centimeter', 'centennial']],
        ['form', 'shape', 'shape', 'Latin', ['transform', 'uniform', 'reform', 'formation', 'conform']],
        ['duc', 'lead', 'lead', 'Latin', ['produce', 'introduce', 'reduce', 'conductor', 'educate']],
    ].map(([root, mean, sense, from, ex]) => ({ root, mean, sense, from, ex }));
    for (const r of ROOTS) for (const w of r.ex) if (!w.includes(r.root)) throw new Error(`lesson-12: ${w} does not contain ${r.root}`);

    // ── Words to build from roots: [word, meaning, parts [[part, meaning]…]] ──
    const BUILD = [
        ['telescope', 'a tool for looking at things that are far away', [['tele', 'far'], ['scope', 'look at']]],
        ['microscope', 'a tool for looking at very small things', [['micro', 'small'], ['scope', 'look at']]],
        ['telephone', 'a device for hearing a voice from far away', [['tele', 'far'], ['phone', 'sound']]],
        ['microphone', 'a device that picks up small sounds and makes them louder', [['micro', 'small'], ['phone', 'sound']]],
        ['photograph', 'a picture made with light', [['photo', 'light'], ['graph', 'write, draw']]],
        ['autograph', 'a person’s own signature', [['auto', 'self'], ['graph', 'write']]],
        ['biography', 'the written story of a person’s life', [['bio', 'life'], ['graphy', 'writing about']]],
        ['autobiography', 'the story of a person’s life, written by that same person', [['auto', 'self'], ['bio', 'life'], ['graphy', 'writing about']]],
        ['biology', 'the study of living things', [['bio', 'life'], ['logy', 'study of']]],
        ['geology', 'the study of rocks and the earth', [['geo', 'earth'], ['logy', 'study of']]],
        ['geography', 'the study of the earth’s lands, places and people', [['geo', 'earth'], ['graphy', 'writing about']]],
        ['thermometer', 'a tool that measures heat (temperature)', [['therm', 'heat'], ['ometer', 'measuring tool']]],
        ['speedometer', 'a tool in a car that measures speed', [['speed', 'how fast'], ['ometer', 'measuring tool']]],
        ['automatic', 'working by itself', [['auto', 'self'], ['matic', 'acting']]],
        ['bicycle', 'a vehicle with two wheels', [['bi', 'two'], ['cycle', 'wheel']]],
        ['tricycle', 'a vehicle with three wheels', [['tri', 'three'], ['cycle', 'wheel']]],
        ['chronological', 'in time order', [['chrono', 'time'], ['logical', 'in order']]],
        ['dehydrated', 'dried out; without enough water', [['de', 'remove'], ['hydr', 'water'], ['ated', 'made']]],
        ['transport', 'to carry from one place to another', [['trans', 'across'], ['port', 'carry']]],
        ['portable', 'easy to carry', [['port', 'carry'], ['able', 'can be']]],
        ['export', 'to send goods out of a country', [['ex', 'out'], ['port', 'carry']]],
        ['import', 'to bring goods into a country', [['im', 'in'], ['port', 'carry']]],
        ['interrupt', 'to break into someone’s talking', [['inter', 'between'], ['rupt', 'break']]],
        ['erupt', 'to break out suddenly, like a volcano', [['e', 'out'], ['rupt', 'break']]],
        ['predict', 'to say what will happen before it happens', [['pre', 'before'], ['dict', 'say']]],
        ['contradict', 'to say the opposite of what someone said', [['contra', 'against'], ['dict', 'say']]],
        ['describe', 'to tell or write what something is like', [['de', 'down'], ['scribe', 'write']]],
        ['manuscript', 'a book or paper written by hand, before it is printed', [['manu', 'hand'], ['script', 'written']]],
        ['prescription', 'a doctor’s written order for medicine', [['pre', 'before'], ['script', 'written'], ['ion', 'act of']]],
        ['inspect', 'to look at something closely', [['in', 'into'], ['spect', 'look']]],
        ['spectator', 'a person who watches an event', [['spect', 'look'], ['ator', 'one who']]],
        ['construct', 'to build', [['con', 'together'], ['struct', 'build']]],
        ['destruction', 'the act of tearing down or ruining something', [['de', 'down, undo'], ['struct', 'build'], ['ion', 'act of']]],
        ['audience', 'a group of people who listen to or watch a show', [['aud', 'hear'], ['ience', 'state of']]],
        ['audible', 'loud enough to be heard', [['aud', 'hear'], ['ible', 'can be']]],
        ['invisible', 'not able to be seen', [['in', 'not'], ['vis', 'see'], ['ible', 'can be']]],
        ['television', 'a device for seeing shows sent from far away', [['tele', 'far'], ['vis', 'see'], ['ion', 'act of']]],
        ['tractor', 'a strong machine that pulls farm equipment', [['tract', 'pull'], ['or', 'thing that']]],
        ['attract', 'to pull toward', [['at', 'toward'], ['tract', 'pull']]],
        ['subtract', 'to take away (pull away) a number', [['sub', 'under, away'], ['tract', 'pull']]],
        ['distract', 'to pull someone’s attention away', [['dis', 'away'], ['tract', 'pull']]],
        ['reject', 'to refuse; to throw back', [['re', 'back'], ['ject', 'throw']]],
        ['eject', 'to throw out', [['e', 'out'], ['ject', 'throw']]],
        ['transmit', 'to send across, like a radio signal', [['trans', 'across'], ['mit', 'send']]],
        ['submit', 'to send in or hand in work', [['sub', 'under'], ['mit', 'send']]],
        ['missile', 'an object sent flying through the air', [['miss', 'send'], ['ile', 'able to be']]],
        ['pedal', 'a lever you push with your foot', [['ped', 'foot'], ['al', 'having to do with']]],
        ['pedestrian', 'a person traveling on foot', [['ped', 'foot'], ['estrian', 'one who goes']]],
        ['centipede', 'a long creature with very many legs (said to be a hundred feet)', [['centi', 'hundred'], ['pede', 'foot']]],
        ['aquarium', 'a water tank for fish', [['aqua', 'water'], ['rium', 'a place for']]],
        ['aquatic', 'living or growing in water', [['aqua', 'water'], ['tic', 'having to do with']]],
        ['territory', 'an area of land', [['terr', 'land'], ['itory', 'a place']]],
        ['century', 'one hundred years', [['cent', 'hundred'], ['ury', 'group of']]],
        ['percent', 'out of every hundred', [['per', 'for each'], ['cent', 'hundred']]],
        ['transform', 'to change the shape or form of something', [['trans', 'across, change'], ['form', 'shape']]],
        ['uniform', 'clothes that are all the same form and style', [['uni', 'one'], ['form', 'shape']]],
        ['periscope', 'a tube with mirrors for looking around corners', [['peri', 'around'], ['scope', 'look at']]],
        ['symphony', 'a long piece of music where many instruments sound together', [['sym', 'together'], ['phon', 'sound'], ['y', 'a thing']]],
        ['structure', 'something that has been built', [['struct', 'build'], ['ure', 'result of']]],
        ['conductor', 'a person who leads an orchestra', [['con', 'together'], ['duct', 'lead'], ['or', 'one who']]],
        ['hydrant', 'a pipe on the street that firefighters get water from', [['hydr', 'water'], ['ant', 'thing that']]],
    ].map(([word, def, parts]) => ({ word, def, parts }));
    for (const w of BUILD) if (w.parts.map(p => p[0]).join('') !== w.word) throw new Error('lesson-12: parts do not spell ' + w.word);
    const rootsIn = w => ROOTS.filter(r => w.includes(r.root)).map(r => r.root);

    // ── Root twins: a Greek root and a Latin root with the same meaning, spelled differently.
    //    [meaning, Latin root, Latin words [word, blanked, clue], Greek root, Greek words [word, blanked, clue]] ──
    const TWINS = [
        ['water', 'aqua', [['aquarium', '___rium', 'a glass tank where fish live'], ['aquatic', '___tic', 'living or growing in water'], ['aquamarine', '___marine', 'a blue-green color, like clear sea water']],
            'hydr', [['hydrant', '___ant', 'a street pipe that firefighters get water from'], ['dehydrated', 'de___ated', 'dried out; without enough water'], ['hydrogen', '___ogen', 'the gas that makes up part of every drop of water'], ['hydroplane', '___oplane', 'a fast boat that skims over the water']]],
        ['earth, land', 'terr', [['territory', '___itory', 'an area of land that belongs to someone'], ['terrain', '___ain', 'the kind of land: rocky, flat, hilly…'], ['terrarium', '___arium', 'a glass box with soil and plants inside'], ['subterranean', 'sub___anean', 'under the ground']],
            'geo', [['geography', '___graphy', 'the study of the earth’s lands, places and people'], ['geology', '___logy', 'the study of rocks and the earth'], ['geometry', '___metry', 'the math of shapes (first used to measure land)']]],
        ['foot', 'ped', [['pedestrian', '___estrian', 'a person traveling on foot'], ['pedicure', '___icure', 'a treatment that cleans and shapes toenails']],
            'pod', [['tripod', 'tri___', 'a stand with three legs (feet) for a camera'], ['podium', '___ium', 'a small raised stand a speaker steps onto']]],
        ['write', 'scrib / script', [['scribble', '___ble', 'to write or draw quickly and messily'], ['manuscript', 'manu___', 'a book or paper written by hand']],
            'graph', [['autograph', 'auto___', 'a famous person’s own signature'], ['paragraph', 'para___', 'a group of sentences about one idea'], ['biography', 'bio___y', 'the written story of a person’s life']]],
        ['see, look', 'vis / spect', [['visible', '___ible', 'able to be seen'], ['spectator', '___ator', 'a person who watches a game or show']],
            'scop', [['telescope', 'tele___e', 'a tool for looking at faraway stars'], ['microscope', 'micro___e', 'a tool for looking at tiny things'], ['periscope', 'peri___e', 'a tube with mirrors for looking around corners']]],
        ['light', 'lumin', [['illuminate', 'il___ate', 'to light up'], ['luminous', '___ous', 'giving off light; glowing']],
            'photo', [['photograph', '___graph', 'a picture made with light and a camera'], ['photosynthesis', '___synthesis', 'how plants make food using light']]],
        ['life', 'viv / vit', [['survive', 'sur___e', 'to stay alive'], ['vitamin', '___amin', 'something in food your body needs to live and grow']],
            'bio', [['biology', '___logy', 'the study of living things'], ['biome', '___me', 'a large area with its own plants and animals, like a desert']]],
        ['star', 'stell', [['constellation', 'con___ation', 'a group of stars that makes a picture in the sky']],
            'astr', [['astronaut', '___onaut', 'a person who travels into space'], ['astronomy', '___onomy', 'the study of stars and planets']]],
        ['sound', 'son', [['supersonic', 'super___ic', 'faster than the speed of sound'], ['unison', 'uni___', 'singing or speaking all together, as one sound']],
            'phon', [['microphone', 'micro___e', 'a device that picks up sound'], ['symphony', 'sym___y', 'a long piece of music for a whole orchestra'], ['headphones', 'head___es', 'speakers you wear over your ears']]],
    ].map(([mean, lat, latW, gr, grW]) => ({ mean, lat, latW, gr, grW }));
    const lastRoot = r => r.split(' / ').pop();
    for (const t of TWINS) for (const [list, root] of [[t.latW, t.lat], [t.grW, t.gr]]) for (const [w, blank] of list) {
        const filled = root.split(' / ').some(r => blank.replace('___', r) === w);
        if (!filled) throw new Error(`lesson-12: twin blank ${blank} + ${root} does not spell ${w}`);
    }
    // Real (or nearly real) words that a wrong root would make: never offer such a root as a distractor.
    const TWIN_TRAPS = new Set(['astrain', 'astral', 'autophon', 'biograph', 'biometry', 'bioscopy', 'biosynthesis', 'biotic', 'geotic', 'graphium',
        'hydrator', 'hydriatrist', 'hydrous', 'luminal', 'luminant', 'luminator', 'parapod', 'pedant', 'pediatrist', 'phonal', 'photography',
        'photology', 'photometry', 'podal', 'scribal', 'scriptitory', 'sonant', 'televise', 'terral', 'terrible', 'trigraph', 'uniped', 'unipod',
        'vital', 'vitium', 'vivarium']);
    // One item per twin word: [word, blanked, clue, this twin's root, the other twin's root, twin entry]
    const TWIN_WORDS = TWINS.flatMap(t => [
        ...t.latW.map(([w, bl, clue]) => {
            const r = t.lat.split(' / ').find(x => bl.replace('___', x) === w);
            return { w, bl, clue, root: r, other: t.gr, t, from: 'Latin' };
        }),
        ...t.grW.map(([w, bl, clue]) => ({ w, bl, clue, root: t.gr, other: lastRoot(t.lat), t, from: 'Greek' })),
    ]);

    // ── Family or impostor? [root, meaning, real family members, impostors {word: where it really comes from}] ──
    const FAMILIES = [
        ['dent', 'tooth', ['dentist', 'dental', 'dentures', 'trident'],
            { student: 'comes from a Latin word meaning “to study”', accident: 'comes from a Latin word meaning “to fall” or “happen”', evident: 'comes from <i>vid</i>, “to see” (as in <i>video</i>)', president: 'comes from a Latin word meaning “to sit in front”' }],
        ['port', 'carry', ['portable', 'export', 'transport', 'import', 'report', 'support'],
            { portrait: 'comes from a word meaning “to draw out” a picture', portion: 'comes from a Latin word meaning “a share” or “part”' }],
        ['ped', 'foot', ['pedal', 'pedestrian', 'centipede', 'pedestal', 'pedicure', 'millipede'],
            { pediatrician: 'comes from a Greek root meaning “child” (a children’s doctor)', encyclopedia: 'comes from Greek words meaning “all-around teaching” (its <i>ped</i> is the Greek word for “child”)', torpedo: 'comes from a Latin word meaning “to be numb”', stampede: 'comes from a Spanish word meaning “a crash” or “an uproar”' }],
        ['cent', 'hundred', ['century', 'percent', 'centipede', 'centimeter', 'centennial'],
            { center: 'comes from a Greek word for the sharp point of a compass', recent: 'comes from a Latin word meaning “fresh” or “new”', decent: 'comes from a Latin word meaning “to be fitting”', innocent: 'comes from Latin words meaning “not harming”', accent: 'comes from Latin words meaning “to sing to”' }],
        ['geo', 'earth', ['geography', 'geology', 'geometry'],
            { pigeon: 'comes from a Latin word for a peeping baby bird', dungeon: 'comes from an old French word for a castle’s main tower', surgeon: 'comes from Greek words meaning “hand work”' }],
        ['mit', 'send', ['transmit', 'submit', 'admit', 'permit', 'emit', 'omit'],
            { mitten: 'comes from an old French word for a glove', limit: 'comes from a Latin word meaning “a boundary”', summit: 'comes from a Latin word meaning “highest”', hermit: 'comes from a Greek word meaning “a person of the desert”' }],
        ['terr', 'earth, land', ['territory', 'terrain', 'terrarium', 'terrace', 'subterranean'],
            { terrible: 'comes from a Latin word meaning “to frighten”', terrific: 'comes from a Latin word meaning “to frighten” (it once meant “scary”!)', terror: 'comes from a Latin word meaning “great fear”' }],
        ['aud', 'hear', ['audience', 'audio', 'audible', 'auditorium', 'audition'],
            { applaud: 'comes from a Latin word meaning “to clap”', fraud: 'comes from a Latin word meaning “a trick” or “cheating”' }],
        ['duc', 'lead', ['produce', 'introduce', 'reduce', 'conductor', 'educate'],
            { duck: 'is an old English word for the bird that “ducks” (dives) under water' }],
        ['form', 'shape', ['transform', 'uniform', 'reform', 'formation', 'conform'],
            { former: 'comes from an old English word meaning “first” or “earlier”', formidable: 'comes from a Latin word meaning “fear”' }],
        ['mar', 'sea', ['marine', 'submarine', 'maritime', 'mariner', 'aquamarine'],
            { market: 'comes from a Latin word meaning “to buy and sell”', marble: 'comes from a Greek word meaning “shining stone”', marvel: 'comes from a Latin word meaning “wonderful”' }],
        ['man', 'hand', ['manual', 'manuscript', 'manicure', 'manufacture'],
            { mango: 'comes from a word for the fruit in the Tamil language of India', mansion: 'comes from a Latin word meaning “to stay” or “live”', human: 'comes from a Latin word meaning “a person”' }],
        ['son', 'sound', ['sonic', 'unison', 'resonate', 'supersonic'],
            { season: 'comes from a Latin word meaning “planting time”', reason: 'comes from a Latin word meaning “thinking”', lesson: 'comes from a Latin word meaning “reading”', poison: 'comes from a Latin word meaning “a drink”' }],
        ['phon', 'sound', ['telephone', 'microphone', 'symphony', 'phonics', 'headphones', 'saxophone'],
            { siphon: 'comes from a Greek word meaning “a tube” or “pipe”' }],
    ].map(([root, mean, real, imp]) => ({ root, mean, real, imp }));
    for (const f of FAMILIES) for (const w of [...f.real, ...Object.keys(f.imp)]) if (!w.includes(f.root)) throw new Error(`lesson-12: ${w} does not contain ${f.root}`);

    // ── Spelling shifts inside a family: [base, family member, what to write, the shift, misspellings] ──
    const SHIFTS = [
        ['permit', 'permission', 'a noun ending in -ssion', 'mit → miss', ['permition', 'permitsion']],
        ['admit', 'admission', 'a noun ending in -ssion', 'mit → miss', ['admition', 'admitsion']],
        ['submit', 'submission', 'a noun ending in -ssion', 'mit → miss', ['submition', 'submitsion']],
        ['omit', 'omission', 'a noun ending in -ssion', 'mit → miss', ['omition', 'ommition']],
        ['transmit', 'transmission', 'a noun ending in -ssion', 'mit → miss', ['transmition', 'transmittion']],
        ['emit', 'emission', 'a noun ending in -ssion', 'mit → miss', ['emition', 'emmition']],
        ['describe', 'description', 'a noun ending in -tion', 'scribe → script', ['describtion', 'descripsion']],
        ['prescribe', 'prescription', 'a noun ending in -tion', 'scribe → script', ['prescribtion', 'prescripsion']],
        ['subscribe', 'subscription', 'a noun ending in -tion', 'scribe → script', ['subscribtion', 'subscripsion']],
        ['inscribe', 'inscription', 'a noun ending in -tion', 'scribe → script', ['inscribtion', 'inscripsion']],
        ['transcribe', 'transcription', 'a noun ending in -tion', 'scribe → script', ['transcribtion', 'transcripsion']],
        ['receive', 'reception', 'a noun ending in -tion', 'ceive → cept', ['receivtion', 'recepsion']],
        ['deceive', 'deception', 'a noun ending in -tion', 'ceive → cept', ['deceivtion', 'decepsion']],
        ['perceive', 'perception', 'a noun ending in -tion', 'ceive → cept', ['perceivtion', 'percepsion']],
        ['assume', 'assumption', 'a noun ending in -tion', 'sume → sump', ['assumtion', 'assumsion']],
        ['consume', 'consumption', 'a noun ending in -tion', 'sume → sump', ['consumtion', 'consumsion']],
        ['produce', 'production', 'a noun ending in -tion', 'duce → duct', ['producetion', 'producsion']],
        ['reduce', 'reduction', 'a noun ending in -tion', 'duce → duct', ['reducetion', 'reducsion']],
        ['introduce', 'introduction', 'a noun ending in -tion', 'duce → duct', ['introducetion', 'introducsion']],
        ['destroy', 'destruction', 'a noun ending in -tion', 'stroy → struct', ['destroytion', 'distruction']],
        ['absorb', 'absorption', 'a noun ending in -tion', 'b → p', ['absorbtion', 'absorbsion']],
        ['decide', 'decision', 'a noun ending in -sion', 'de → s', ['decidsion', 'decition']],
        ['divide', 'division', 'a noun ending in -sion', 'de → s', ['dividsion', 'divition']],
        ['explode', 'explosion', 'a noun ending in -sion', 'de → s', ['explodsion', 'explotion']],
        ['include', 'inclusion', 'a noun ending in -sion', 'de → s', ['includsion', 'inclution']],
        ['conclude', 'conclusion', 'a noun ending in -sion', 'de → s', ['concludsion', 'conclution']],
        ['erode', 'erosion', 'a noun ending in -sion', 'de → s', ['erodsion', 'erotion']],
        ['invade', 'invasion', 'a noun ending in -sion', 'de → s', ['invadsion', 'invation']],
        ['persuade', 'persuasion', 'a noun ending in -sion', 'de → s', ['persuadsion', 'persuation']],
        ['collide', 'collision', 'a noun ending in -sion', 'de → s', ['collidsion', 'collition']],
        ['convert', 'conversion', 'a noun ending in -sion', 'vert → vers', ['convertion', 'converssion']],
        ['divert', 'diversion', 'a noun ending in -sion', 'vert → vers', ['divertion', 'diverssion']],
        ['expel', 'expulsion', 'a noun ending in -sion', 'pel → puls', ['expelsion', 'expellsion']],
        ['propel', 'propulsion', 'a noun ending in -sion', 'pel → puls', ['propelsion', 'propellsion']],
        ['recede', 'recession', 'a noun ending in -ssion', 'cede → cess', ['recedsion', 'recesion']],
        ['concede', 'concession', 'a noun ending in -ssion', 'cede → cess', ['concedsion', 'concesion']],
        ['succeed', 'success', 'a noun ending in -ess', 'ceed → cess', ['succeess', 'sucess']],
        ['exceed', 'excess', 'a noun ending in -ess', 'ceed → cess', ['exceess', 'exess']],
        ['pronounce', 'pronunciation', 'a noun ending in -ation', 'nounce → nunci (the o drops out)', ['pronounciation', 'pronunceation']],
        ['explain', 'explanation', 'a noun ending in -ation', 'ai → a', ['explaination', 'explanaition']],
        ['exclaim', 'exclamation', 'a noun ending in -ation', 'ai → a', ['exclaimation', 'exclamaition']],
        ['proclaim', 'proclamation', 'a noun ending in -ation', 'ai → a', ['proclaimation', 'proclamaition']],
        ['maintain', 'maintenance', 'a noun ending in -ance', 'tain → ten', ['maintainance', 'maintenence']],
        ['repeat', 'repetition', 'a noun ending in -ition', 'peat → pet', ['repeatition', 'repitition']],
        ['enter', 'entrance', 'a noun ending in -ance', 'the e of -ter drops out', ['enterance', 'entrence']],
        ['hinder', 'hindrance', 'a noun ending in -ance', 'the e of -der drops out', ['hinderance', 'hindrence']],
        ['remember', 'remembrance', 'a noun ending in -ance', 'the e of -ber drops out', ['rememberance', 'remembrence']],
        ['disaster', 'disastrous', 'an adjective ending in -ous', 'the e of -ter drops out', ['disasterous', 'disastorous']],
        ['monster', 'monstrous', 'an adjective ending in -ous', 'the e of -ter drops out', ['monsterous', 'monstorous']],
        ['curious', 'curiosity', 'a noun ending in -ity', 'the u of -ous drops out', ['curiousity', 'curiosaty']],
        ['generous', 'generosity', 'a noun ending in -ity', 'the u of -ous drops out', ['generousity', 'generocity']],
        ['clear', 'clarity', 'a noun ending in -ity', 'ea → a', ['clearity', 'clarety']],
        ['able', 'ability', 'a noun ending in -ity', 'ble → bil', ['ableity', 'abilaty']],
        ['long', 'length', 'a noun ending in -th', 'o → e', ['longth', 'lenth']],
        ['strong', 'strength', 'a noun ending in -th', 'o → e', ['strongth', 'strenth']],
        ['speak', 'speech', 'the noun that names a talk given to an audience', 'ea → ee, k → ch', ['speach', 'speeche']],
    ].map(([base, word, want, shift, bad]) => ({ base, word, want, shift, bad }));
    const endSentence = t => (t.endsWith('”') ? t.slice(0, -1) + '.”' : t + '.');
    const shiftWhy = s => `<i>${s.base}</i> → <b>${s.word}</b>: the family changes its spelling (${s.shift}).`;

    // ── The most-misspelled words: [word, typical misspellings, trick] ──
    const TRICKY = [
        ['because', ['becuase', 'becaus', 'beacause'], '<b>B</b>ig <b>E</b>lephants <b>C</b>an <b>A</b>lways <b>U</b>nderstand <b>S</b>mall <b>E</b>lephants.'],
        ['beautiful', ['beautifull', 'beutiful', 'beatiful'], '<b>B</b>ig <b>E</b>ars <b>A</b>re <b>U</b>seful: b-e-a-u. And -ful has one l.'],
        ['separate', ['seperate', 'separete', 'seprate'], 'There is <b>a rat</b> in sep<b>arat</b>e.'],
        ['necessary', ['neccessary', 'necesary', 'neccesary'], 'One <b>c</b>ollar, two <b>s</b>leeves: one c, two s’s.'],
        ['definitely', ['definately', 'definitly', 'defenitely'], 'It has <b>finite</b> inside: de-<b>finite</b>-ly. Think of <i>define</i>.'],
        ['friend', ['freind', 'frend', 'freinde'], 'A <b>fri</b>end to the <b>end</b>; see your <b>fri</b>end on <b>Fri</b>day.'],
        ['Wednesday', ['Wensday', 'Wednsday', 'Wendesday'], 'Say it like a robot: <b>Wed-nes-day</b>.'],
        ['February', ['Febuary', 'Febraury', 'Feburary'], 'Say both r’s: Feb-<b>ru</b>-ar-y.'],
        ['library', ['libary', 'librery', 'liberry'], 'Two r’s: li-<b>br</b>a-<b>r</b>y.'],
        ['probably', ['probly', 'probally', 'probabley'], '<i>probable</i> + ly: prob-a-bly.'],
        ['government', ['goverment', 'govermint', 'governmant'], '<i>govern</i> + ment: don’t lose the n!'],
        ['environment', ['enviroment', 'envirnment', 'environmant'], 'There is <b>iron</b> in env<b>iron</b>ment.'],
        ['knowledge', ['knowlege', 'knowladge', 'nowledge'], '<i>know</i> + <i>ledge</i>: say “k-now-ledge.”'],
        ['vegetable', ['vegtable', 'vegetible', 'vegatable'], '<b>Get</b> your ve<b>get</b>ables.'],
        ['restaurant', ['restaraunt', 'resturant', 'restarant'], 'rest-<b>au</b>-rant: <b>au</b> in the middle.'],
        ['rhythm', ['rythm', 'rhythem', 'rhytm'], '<b>R</b>hythm <b>H</b>elps <b>Y</b>our <b>T</b>wo <b>H</b>ips <b>M</b>ove.'],
        ['embarrass', ['embarass', 'embarras', 'embaress'], 'Two <b>r</b>osy cheeks and two <b>s</b>weaty palms: rr, ss.'],
        ['occasion', ['occassion', 'ocasion', 'ocassion'], 'Two c’s, one s.'],
        ['occurred', ['occured', 'ocurred', 'occurd'], 'Double c, double r: oc-CUR → occu<b>rr</b>ed (stress on the last syllable).'],
        ['receive', ['recieve', 'receve', 'receeve'], 'i before e, except after <b>c</b>: rec<b>ei</b>ve.'],
        ['believe', ['beleive', 'beleave', 'beleve'], 'Never be<b>lie</b>ve a <b>lie</b>.'],
        ['piece', ['peice', 'piese', 'peece'], 'A <b>pie</b>ce of <b>pie</b>.'],
        ['weird', ['wierd', 'weerd', 'weard'], '<i>weird</i> is weird: it breaks the i-before-e rule.'],
        ['neighbor', ['nieghbor', 'neihbor', 'nayber'], '<b>eigh</b> like <i>eight</i> and <i>weigh</i>: n<b>eigh</b>bor.'],
        ['height', ['hieght', 'heigth', 'hight'], '<b>eight</b> is inside h<b>eight</b>, and the t comes last.'],
        ['straight', ['straigt', 'strate', 'staight'], 's-t-r-<b>aigh</b>-t: the <b>gh</b> is silent.'],
        ['tomorrow', ['tommorow', 'tomorow', 'tommorrow'], 'One m, two r’s: to-mor-<b>r</b>ow.'],
        ['until', ['untill', 'untile', 'intil'], '<i>until</i> has only one l.'],
        ['truly', ['truely', 'truley', 'truelly'], '<i>true</i> drops its e: tru-ly.'],
        ['argument', ['arguement', 'argumint', 'argumant'], '<i>argue</i> loses its e: argu-ment.'],
        ['calendar', ['calander', 'calandar', 'calindar'], 'Mark the calend<b>ar</b> with a st<b>ar</b>.'],
        ['committee', ['commitee', 'comittee', 'committe'], 'Double m, double t, double e.'],
        ['especially', ['expecially', 'especialy', 'espeshally'], '<i>e</i> + <i>special</i> + <i>ly</i>: no x!'],
        ['exercise', ['excercise', 'exersize', 'exercize'], 'No c after the x: ex-er-cise.'],
        ['favorite', ['favrite', 'faverite', 'favorit'], '<i>favor</i> + ite: fa-vor-ite.'],
        ['foreign', ['foriegn', 'forein', 'foreing'], 'A king’s <b>reign</b> is inside fo<b>reign</b>.'],
        ['guard', ['gaurd', 'gard', 'guared'], 'gu + ard: a <b>gu</b>ard is like a <b>gu</b>ide.'],
        ['immediately', ['imediately', 'immediatly', 'immediatley'], '<i>immediate</i> + ly: double m, keep the e.'],
        ['interesting', ['intresting', 'intersting', 'interisting'], 'Say every part: in-ter-est-ing.'],
        ['jewelry', ['jewlery', 'jewelery', 'jewelrey'], '<i>jewel</i> + ry.'],
        ['minute', ['minit', 'minut', 'minnute'], 'min-ute: it ends in silent e.'],
        ['mischievous', ['mischievious', 'mischevous', 'mischivous'], 'Only three syllables: mis-chie-vous (no “ious”).'],
        ['nickel', ['nickul', 'nickal', 'nikel'], 'nick-<b>el</b>: the coin ends in -el.'],
        ['ninety', ['ninty', 'ninetey', 'nintey'], '<i>nine</i> + ty: keep the e.'],
        ['ninth', ['nineth', 'ninthe', 'nienth'], '<i>ninth</i> drops the e of nine.'],
        ['forty', ['fourty', 'fortey', 'fortty'], '<i>forty</i> has no u (but <i>four</i> and <i>fourteen</i> do).'],
        ['twelfth', ['twelth', 'twelvth', 'tweflth'], 'Keep the f sound: twel-<b>f</b>-th.'],
        ['eighth', ['eigth', 'eightth', 'eith'], '<i>eight</i> + h: only one t.'],
        ['opportunity', ['oppertunity', 'oportunity', 'opportunaty'], 'op + <b>port</b> + unity.'],
        ['persuade', ['pursuade', 'perswade', 'persuaid'], 'per-<b>suade</b>: u after the s.'],
        ['recommend', ['reccomend', 'recomend', 'reccommend'], 're + com + mend: one c, two m’s.'],
        ['schedule', ['shedule', 'scedule', 'schedual'], '<b>sch</b> like <b>sch</b>ool.'],
        ['scissors', ['sissors', 'scisors', 'scissers'], 'sc + iss + ors.'],
        ['sincerely', ['sincerly', 'sincerelly', 'sinserely'], '<i>sincere</i> + ly: keep the e.'],
        ['success', ['sucess', 'succes', 'succsess'], 'Double c, double s.'],
        ['surprise', ['suprise', 'surprize', 'sirprise'], 's-u-<b>r</b>-p-<b>r</b>ise: two r’s.'],
        ['temperature', ['temperture', 'tempreture', 'temprature'], 'tem-per-a-ture: four parts.'],
        ['thought', ['thougt', 'thougth', 'thoght'], 'th + <b>ought</b>, like <i>bought</i> and <i>brought</i>.'],
        ['tongue', ['tounge', 'tonuge', 'tonge'], 't-o-n-g-<b>u</b>-e: the u comes after the g.'],
        ['across', ['accross', 'acros', 'acrross'], '<i>a</i> + <i>cross</i>: only one c.'],
        ['address', ['adress', 'addres', 'adresss'], '<i>add</i> + ress: double d, double s.'],
        ['already', ['allready', 'alredy', 'allredy'], '<i>al</i> + <i>ready</i>: one l.'],
        ['always', ['allways', 'alwase', 'alwayz'], '<i>al</i> + <i>ways</i>: one l.'],
        ['answer', ['anwser', 'answere', 'ansewr'], 'There is a silent w: ans-<b>w</b>-er.'],
        ['athlete', ['athelete', 'athleet', 'athlet'], 'Two syllables only: ath-lete.'],
        ['bicycle', ['bycicle', 'bicicle', 'bicycel'], '<b>bi</b> (two) + <b>cycle</b> (wheel).'],
        ['business', ['buisness', 'busness', 'bizness'], '<i>busy</i> → bus<b>i</b>ness: the y turns into i.'],
        ['caught', ['cought', 'caugt', 'cawt'], 'c-<b>augh</b>-t, like <i>taught</i> and <i>daughter</i>.'],
        ['different', ['diffrent', 'diferent', 'differant'], 'Say all three parts: dif-fer-ent.'],
        ['disappear', ['dissappear', 'disapear', 'dissapear'], '<i>dis</i> + <i>appear</i>: one s, two p’s.'],
        ['disappoint', ['dissappoint', 'disapoint', 'dissapoint'], '<i>dis</i> + <i>appoint</i>: one s, two p’s.'],
        ['enough', ['enuff', 'enogh', 'enouf'], 'e + n + <b>ough</b>, like <i>rough</i> and <i>tough</i>.'],
        ['grammar', ['grammer', 'gramar', 'grammor'], 'Don’t m<b>ar</b> your gramm<b>ar</b>.'],
        ['island', ['iland', 'islend', 'ieland'], 'An <b>is land</b> is land with water all around.'],
        ['often', ['offen', 'ofen', 'oftin'], '<i>oft</i> + en: the t is silent.'],
        ['once', ['wunce', 'onse', 'wonce'], '<i>one</i> → <i>once</i>.'],
        ['people', ['peple', 'poeple', 'peeple'], 'p-e-o-p-l-e: <b>eo</b> in the middle.'],
        ['sugar', ['shugar', 'suger', 'sugger'], 'sug-<b>ar</b>: ends in -ar.'],
        ['usually', ['usualy', 'usally', 'uselly'], '<i>usual</i> + ly: two l’s.'],
        ['build', ['biuld', 'bild', 'buld'], 'b-<b>u</b>-<b>i</b>-l-d: u before i.'],
        ['certain', ['certin', 'sertain', 'certan'], 'cert + <b>ain</b>, like <i>captain</i> and <i>mountain</i>.'],
        ['character', ['charactor', 'carachter', 'charecter'], '<b>ch</b> says /k/: char-ac-ter.'],
        ['experience', ['experiance', 'expirience', 'exsperience'], 'ex-<b>per</b>-i-<b>ence</b>.'],
        ['familiar', ['familar', 'famillar', 'familier'], '<i>family</i> → famil<b>i</b>ar: keep the i.'],
        ['instead', ['insted', 'instaed', 'instread'], '<i>in</i> + <i>stead</i> (ea, like <i>bread</i>).'],
        ['listen', ['lisen', 'listin', 'lissen'], 'Silent t: lis-<b>t</b>en.'],
        ['particular', ['perticular', 'particuler', 'partikular'], '<b>part</b> + ic + u + lar.'],
        ['recognize', ['reconize', 'recognice', 'reckognize'], 're-<b>cog</b>-nize: say the g.'],
        ['sentence', ['sentance', 'sentense', 'sentince'], 'There is a <b>ten</b> in sen<b>ten</b>ce.'],
        ['special', ['speshal', 'specail', 'speciel'], 'spe-<b>cial</b>, like <i>social</i>.'],
        ['laugh', ['laf', 'lauf', 'laff'], 'l + <b>augh</b>: the gh says /f/.'],
        ['said', ['sed', 'siad', 'sayed'], '<i>say</i> → <i>said</i>: the y turns into i.'],
        ['busy', ['bizzy', 'buisy', 'bisy'], '<b>bus</b> + y: a busy bus!'],
        ['rhyme', ['ryme', 'rhime', 'rhym'], '<b>rh</b>yme and <b>rh</b>ythm both start with rh.'],
        ['cough', ['couf', 'cogh', 'cauph'], 'c + <b>ough</b>: the gh says /f/.'],
        ['yacht', ['yaht', 'yatch', 'yaught'], 'y-a-c-h-t: the <b>ch</b> is silent.'],
        ['accommodate', ['accomodate', 'acommodate', 'accommadate'], 'Big enough to accommodate two c’s and two m’s.'],
        ['cemetery', ['cemetary', 'cemitery', 'semetery'], 'Three e’s, like a row of stones: c<b>e</b>m<b>e</b>t<b>e</b>ry.'],
        ['guarantee', ['garantee', 'guarentee', 'gaurantee'], '<b>gua</b>rantee starts like <b>gua</b>rd.'],
    ].map(([word, bad, trick]) => ({ word, bad, trick }));

    // ── Lookups ──
    const INFO = {};
    for (const s of SCHWA) INFO[s.word] = { kind: 'schwa', s };
    for (const s of SILENT) if (!INFO[s.word]) INFO[s.word] = { kind: 'silent', s };
    for (const t of TRICKY) INFO[t.word.toLowerCase()] = { kind: 'tricky', t };
    const vowelsBut = v => ['a', 'e', 'i', 'o'].filter(x => x !== v);
    const NOT_WORDS = new Set(['soled', 'origan', 'sin', 'morel', 'metol', 'resin', 'rein', 'to', 'has']);
    const misspell = w => {
        const I = INFO[w.toLowerCase()];
        if (I.kind === 'tricky') return I.t.bad;
        if (I.kind === 'silent') return [I.s.pat.replace('_', '')].filter(x => !NOT_WORDS.has(x));
        const { pat, v } = I.s;
        return vowelsBut(v).map(x => pat.replace('_', x)).filter(x => !NOT_WORDS.has(x));
    };
    const schwaWhy = s => `Say the relative <i>${s.rel}</i>: <b>${s.say}</b>. In it you can clearly hear the <b>${s.v}</b>, so write ${b(s.pat.replace('_', `<u>${s.v}</u>`))}.`;
    const silentWhy = s => `In <i>${s.rel}</i>${s.say === s.rel ? '' : ` (${s.say})`} you can hear the <b>${s.v}</b>, so it stays in ${b(s.pat.replace('_', `<u>${s.v}</u>`))}, even though it is silent there.`;
    const reason = w => {
        const I = INFO[w.toLowerCase()];
        return I.kind === 'tricky' ? I.t.trick : I.kind === 'schwa' ? schwaWhy(I.s) : silentWhy(I.s);
    };
    const why = w => (INFO[w.toLowerCase()].kind === 'tricky' ? `${b(w)}: ${reason(w)}` : reason(w));
    const hint = w => {
        const I = INFO[w.toLowerCase()];
        if (I.kind === 'schwa') return `Think of a related word: <i>${I.s.rel}</i>.`;
        if (I.kind === 'silent') return `Think of a related word: <i>${I.s.rel}</i>.`;
        return 'Say the word slowly in syllables, and think of its memory trick.';
    };

    // ── Sentences for proofreading: {word} marks the target word(s). ──
    const S = [
        'I can’t go out {because} it is raining.', 'What a {beautiful} sunset!', 'Keep the red and blue paints {separate}.',
        'Is it {necessary} to bring a coat?', 'I will {definitely} come to your party.', 'My best {friend} lives next door.',
        'We have art class every {Wednesday}.', 'My birthday is in {February}.', 'I borrowed three books from the {library}.',
        'It will {probably} rain tomorrow.', 'The {government} built a new road.', 'We should all take care of the {environment}.',
        'Reading builds your {knowledge}.', 'Eat a {vegetable} with every meal.', 'We ate pizza at an Italian {restaurant}.',
        'Clap your hands to the {rhythm}.', 'Please don’t {embarrass} me in front of my friends!', 'A birthday is a special {occasion}.',
        'The mix-up {occurred} on Monday.', 'Did you {receive} my letter?', 'I {believe} you can do it.', 'May I have a {piece} of cake?',
        'That was a {weird} dream.', 'Our new {neighbor} has a parrot.', 'What is the {height} of that tree?', 'Draw a {straight} line.',
        'See you {tomorrow}!', 'Wait {until} the bell rings.', 'I am {truly} sorry.', 'My brothers had an {argument} about the TV.',
        'Mark the date on the {calendar}.', 'The {committee} voted for a new playground.', 'I love fruit, {especially} mangoes.',
        'Daily {exercise} keeps you healthy.', 'Pizza is my {favorite} food.', 'She speaks a {foreign} language.', 'The {guard} stood at the gate.',
        'Come here {immediately}!', 'That was an {interesting} book.', 'She wore shiny {jewelry} to the party.', 'Wait a {minute}!',
        'The {mischievous} kitten knocked over the plant.', 'A {nickel} is worth five cents.', 'Great-Grandma turned {ninety} this year.',
        'I finished in {ninth} place.', 'There are {forty} kids in the band.', 'This is my {twelfth} birthday.', 'My sister is in {eighth} grade.',
        'This is a great {opportunity} to learn.', 'Can I {persuade} you to try the soup?', 'Can you {recommend} a good book?',
        'Look at the class {schedule}.', 'Be careful with those {scissors}.', 'I signed the letter “{Sincerely}, Ana.”',
        'Practice is the key to {success}.', 'We planned a {surprise} party.', 'The {temperature} dropped below freezing.',
        'I {thought} about it all night.', 'The frog caught a fly with its {tongue}.', 'We walked {across} the bridge.',
        'Write your {address} on the envelope.', 'I {already} finished my homework.', 'I {always} brush my teeth before bed.',
        'Do you know the {answer}?', 'The {athlete} trained every day.', 'I rode my {bicycle} to school.', 'Mom runs her own {business}.',
        'The dog {caught} the flying disc.', 'Every snowflake is {different}.', 'Watch the magician make the coin {disappear}.',
        'I don’t want to {disappoint} my coach.', 'Did you get {enough} sleep?', 'Good {grammar} makes writing clear.',
        'We took a boat to the {island}.', 'Your jokes make me {laugh}.', 'We {often} go to the park.', 'I have been on a plane only {once}.',
        'Many {people} came to the fair.', 'She {said} hello.', 'Too much {sugar} is bad for your teeth.', 'I {usually} walk to school.',
        'Let’s {build} a fort.', 'The store is {busy} on Saturdays.', 'I am {certain} that I locked the door.',
        'Who is your favorite {character} in the book?', 'Camp was a fun {experience}.', 'That song sounds {familiar}.',
        'Let’s play outside {instead}.', '{Listen} to the birds.', 'Use a {rhyme} in your poem.', 'Cover your mouth when you {cough}.',
        'Today is a {special} day.', 'Write a complete {sentence}.', 'Do you {recognize} this song?',
        'Our class {president} gave a speech.', 'Who won the spelling {competition}?', 'Is that bowl made of {metal}?',
        'We learned about the {history} of our town.', 'My {family} went camping.', 'Our two cats look {similar}.',
        'She wrote a {composition} about her summer.', 'Up is the {opposite} of down.', 'The {hospital} is next to the park.',
        'Your drawing is {excellent}!', 'I feel {confident} about the test.', 'An {atom} is far too small to see.',
        'Brushing your teeth is a good {habit}.', 'Our team celebrated the {victory}.', 'I have a happy {memory} of that day.',
        'A heart is a {symbol} of love.', 'The {comedy} made us laugh.', 'She hummed a sweet {melody}.',
        'We finally got a {definite} answer: yes!', 'Good {preparation} helps you succeed.', 'Can you give an {explanation}?',
        'The singers sang in perfect {harmony}.', 'Which {company} made your shoes?', 'The {editor} fixed the mistakes in the newspaper.',
        'We read a {narrative} about a lost dog.', 'An aunt is a {relative}.',
        'Our town has a {local} newspaper.', 'The bus came at its {regular} time.', 'The {author} signed my book.',
        'Let’s {celebrate} your birthday!', 'Be kind: that is the {moral} of the story.', 'It is {normal} to feel nervous.',
        'My {muscle} hurts after the race.', 'Leaves fall in the {autumn}.', 'Read the sign on the {column}.',
        'Please {fasten} your seat belt.', 'Butter will {soften} in the sun.', 'There is no {doubt} that she will win.',
        'I owe my sister a {debt} of five dollars.', 'The bird ate every {crumb}.', 'Let’s {design} a poster for the fair.',
        // two or more target words
        'My {friend} and I {definitely} want to come.', 'The {library} is open on {Wednesday}.', 'It is {necessary} to keep these {separate}.',
        'Our {neighbor} grew a huge {vegetable}.', 'I {believe} the {temperature} will drop tonight.', 'We had a {surprise} party in {February}.',
        'The {restaurant} was {especially} busy.', 'I {usually} {exercise} after school.', 'My {favorite} {character} is the dragon.',
        'The {athlete} had a great {opportunity}.', 'The {mischievous} puppy hid my {calendar}.', 'Did you {receive} the new {schedule}?',
        'I {thought} that {sentence} was {beautiful}.', 'The {president} gave an {excellent} speech.', 'My {family} went to the {hospital} to visit Grandma.',
        'Our {history} teacher told a {weird} story.', 'The {competition} was very {interesting}.', 'We {often} play {different} games.',
        'The {government} wants a cleaner {environment}.', 'Please don’t {embarrass} your {friend}.', 'This {piece} of {metal} is heavy.',
        'I {already} know the {answer}.', 'The {island} has a {beautiful} beach.', '{Listen} to the {rhythm} of the drums.',
        'I am {certain} that {tomorrow} is a holiday.', 'Their {business} was a big {success}.', 'The {melody} sounds {familiar}.',
        'We {always} {celebrate} with a picnic.', 'The {author} wrote a {comedy}.', 'Good {preparation} builds {confident} speakers.',
    ];
    const ALL = S.map(s => ({ s, words: [...s.matchAll(/\{([^}]+)\}/g)].map(m => m[1]) }));
    for (const x of ALL) for (const w of x.words) if (!INFO[w.toLowerCase()]) throw new Error('lesson-12: unknown sentence word ' + w);
    const ONE = ALL.filter(x => x.words.length === 1), MULTI = ALL.filter(x => x.words.length > 1);
    const fill = (x, fn) => { let i = 0; return x.s.replace(/\{([^}]+)\}/g, (_, w) => fn(i++, w)); };
    const keepCap = (src, w) => (/^[A-Z]/.test(src) ? LA.cap(w) : w);
    // Items carry topic 'w-<word>', so one sheet never asks about the same word twice (across all generators).
    const tag = w => 'w-' + w.toLowerCase();

    /** The longest run of letters shared by every word (so "audience, audio, audible" can be answered "audi"). */
    const common = ws => {
        const [first, ...rest] = ws;
        for (let len = first.length; len >= 2; len--) for (let i = 0; i + len <= first.length; i++) {
            const sub = first.slice(i, i + len);
            if (rest.every(w => w.includes(sub))) return sub;
        }
        return '';
    };
    const rootLine = r => `<b>${r.root}</b> (${r.from}) = “${r.mean}”`;

    LA.register({
        course: 'spelling',
        id: 12,
        goals: [
            'Hear the <b>schwa</b> (the lazy “uh” vowel) and spell it by thinking of a <b>related word</b>: <i>definite</i> ← <i>define</i>.',
            'Find hidden <b>silent letters</b> through their relatives: <i>muscle</i> ← <i>muscular</i>, <i>sign</i> ← <i>signal</i>.',
            'Know about 30 <b>Greek and Latin roots</b>, and use them to spell and understand long words.',
            'Master the <b>most-misspelled words</b> with memory tricks, and proofread for them.',
        ],
        reminder: 'Can’t hear the vowel? Say a RELATIVE where it is stressed: define → definite, compete → competition. Roots keep their spelling: tele (far) + scope (look at) = telescope. For tricky words, use the memory trick: a RAT in sepARATe.',
        tutorial: [
            {
                h: 'Meet the schwa: the lazy vowel',
                html: `<p>Say <i>pres-i-dent</i> at normal speed. The middle vowel is not a clear i; it sounds like a quick, lazy
                    “uh.” That sound is called the <b>schwa</b> (say “shwah”). It happens in syllables that are <b>not stressed</b>,
                    and <b>any</b> vowel can make it: a, e, i, o or u.</p>
                    <table><tr><th>Word</th><th>Said like…</th><th>Which letter makes the “uh”?</th></tr>
                    <tr><td>met<b>a</b>l</td><td>MET-uhl</td><td>a</td></tr>
                    <tr><td>comp<b>e</b>tition</td><td>com-puh-TI-tion</td><td>e</td></tr>
                    <tr><td>pres<b>i</b>dent</td><td>PREZ-uh-dent</td><td>i</td></tr>
                    <tr><td>hist<b>o</b>ry</td><td>HIS-tuh-ree</td><td>o</td></tr></table>
                    <div class="la-key">The schwa is the No. 1 reason long words are hard to spell. You can’t hear the letter, so
                    you need a <b>different clue</b>.</div>`,
            },
            {
                h: 'The trick: find a relative',
                html: `<p>Words in the same family often move the stress around. In a <b>related word</b>, the lazy vowel may be stressed,
                    and then you can hear it clearly!</p>
                    <table><tr><th>Can’t hear it</th><th>Related word (stress in CAPITALS)</th><th>So write…</th></tr>
                    <tr><td>def_nite</td><td>de-F<b>I</b>NE</td><td>def<b>i</b>nite</td></tr>
                    <tr><td>comp_tition</td><td>com-P<b>E</b>TE</td><td>comp<b>e</b>tition</td></tr>
                    <tr><td>met_l</td><td>me-T<b>A</b>L-lic</td><td>met<b>a</b>l</td></tr>
                    <tr><td>gramm_r</td><td>gram-M<b>A</b>T-i-cal</td><td>gramm<b>a</b>r</td></tr>
                    <tr><td>pres_dent</td><td>pre-S<b>I</b>DE</td><td>pres<b>i</b>dent</td></tr>
                    <tr><td>hist_ry</td><td>his-T<b>O</b>R-i-cal</td><td>hist<b>o</b>ry</td></tr>
                    <tr><td>prep_ration</td><td>pre-P<b>A</b>RE</td><td>prep<b>a</b>ration</td></tr></table>
                    <div class="la-tip"><b>Try it:</b> words ending in <b>-ity</b>, <b>-ical</b> or <b>-ious</b> often wake the vowel up:
                    <i>popular → popul<b>a</b>rity</i>, <i>harmony → harm<b>o</b>nious</i>, <i>human → hum<b>a</b>nity</i>.</div>
                    <div class="la-warn"><b>Common mistakes:</b> <i>definate</i>, <i>seperate</i>, <i>preperation</i>, <i>grammer</i>.
                    Each one is fixed by thinking of a relative (or, for <i>separate</i>, the trick “a rat”).</div>`,
            },
            {
                h: 'Silent letters that relatives reveal',
                html: `<p>The same trick works for some <b>silent consonants</b>. The letter is silent in one word but you can hear it in a relative.</p>
                    <table><tr><th>Silent letter</th><th>You can hear it in…</th></tr>
                    <tr><td>mus<b>c</b>le</td><td>mus<b>c</b>ular</td></tr>
                    <tr><td>si<b>g</b>n, desi<b>g</b>n</td><td>si<b>g</b>nal, si<b>g</b>nature, desi<b>g</b>nate</td></tr>
                    <tr><td>bom<b>b</b>, crum<b>b</b></td><td>bom<b>b</b>ard, crum<b>b</b>le</td></tr>
                    <tr><td>autum<b>n</b>, colum<b>n</b>, hym<b>n</b></td><td>autum<b>n</b>al, colum<b>n</b>ist, hym<b>n</b>al</td></tr>
                    <tr><td>sof<b>t</b>en, fas<b>t</b>en, mois<b>t</b>en, has<b>t</b>en</td><td>sof<b>t</b>, fas<b>t</b>, mois<b>t</b>, has<b>t</b>e</td></tr>
                    <tr><td>shep<b>h</b>erd, ve<b>h</b>icle</td><td><b>h</b>erd (a shepherd herds sheep), ve<b>h</b>icular</td></tr>
                    <tr><td>t<b>w</b>o, recei<b>p</b>t, rei<b>g</b>n</td><td><b>tw</b>in and <b>tw</b>ice, rece<b>p</b>tion, re<b>g</b>al (royal)</td></tr></table>
                    <div class="la-tip">When you learn a word with a silent letter, write its loud relative next to it in your word book.</div>`,
            },
            {
                h: 'Greek roots',
                html: `<p>Many long science and technology words are built from <b>Greek roots</b>. A root keeps its spelling in every
                    word it builds, so if you can spell the root, you can spell a whole family.</p>
                    <table><tr><th>Root</th><th>Means</th><th>Words</th></tr>
                    <tr><td>tele</td><td>far</td><td>telephone, telescope, television</td></tr>
                    <tr><td>photo</td><td>light</td><td>photograph, photosynthesis</td></tr>
                    <tr><td>graph</td><td>write, draw</td><td>autograph, paragraph, biography</td></tr>
                    <tr><td>phon</td><td>sound</td><td>microphone, symphony, phonics</td></tr>
                    <tr><td>micro</td><td>small</td><td>microscope, microwave, microbe</td></tr>
                    <tr><td>scope</td><td>look at</td><td>telescope, periscope</td></tr>
                    <tr><td>bio</td><td>life</td><td>biology, biography</td></tr>
                    <tr><td>geo</td><td>earth</td><td>geography, geology</td></tr>
                    <tr><td>therm</td><td>heat</td><td>thermometer, thermos</td></tr>
                    <tr><td>auto</td><td>self</td><td>autograph, automatic</td></tr>
                    <tr><td>meter</td><td>measure</td><td>thermometer, speedometer</td></tr>
                    <tr><td>-logy</td><td>study of</td><td>biology, zoology</td></tr>
                    <tr><td>cycl</td><td>circle, wheel</td><td>bicycle, cyclone, recycle</td></tr>
                    <tr><td>chron</td><td>time</td><td>chronological</td></tr>
                    <tr><td>hydr</td><td>water</td><td>hydrant, dehydrated</td></tr></table>
                    <div class="la-tip">Greek words often spell /f/ as <b>ph</b> (photo, phone, graph) and /k/ as <b>ch</b> (chronological).</div>`,
            },
            {
                h: 'Latin roots',
                html: `<table><tr><th>Root</th><th>Means</th><th>Words</th></tr>
                    <tr><td>port</td><td>carry</td><td>transport, portable, export</td></tr>
                    <tr><td>rupt</td><td>break</td><td>interrupt, erupt, disrupt</td></tr>
                    <tr><td>dict</td><td>say</td><td>predict, dictionary, contradict</td></tr>
                    <tr><td>scrib / script</td><td>write</td><td>describe, scribble, manuscript</td></tr>
                    <tr><td>spect</td><td>look</td><td>inspect, spectator, respect</td></tr>
                    <tr><td>struct</td><td>build</td><td>construct, structure, destruction</td></tr>
                    <tr><td>aud</td><td>hear</td><td>audience, audible, audition</td></tr>
                    <tr><td>vis</td><td>see</td><td>vision, visible, invisible</td></tr>
                    <tr><td>tract</td><td>pull</td><td>tractor, attract, subtract</td></tr>
                    <tr><td>ject</td><td>throw</td><td>reject, project, eject</td></tr>
                    <tr><td>mit / miss</td><td>send</td><td>transmit, submit, mission</td></tr>
                    <tr><td>ped</td><td>foot</td><td>pedal, pedestrian</td></tr>
                    <tr><td>aqua</td><td>water</td><td>aquarium, aquatic</td></tr>
                    <tr><td>terr</td><td>earth, land</td><td>territory, terrain</td></tr>
                    <tr><td>cent</td><td>hundred</td><td>century, percent</td></tr>
                    <tr><td>form</td><td>shape</td><td>transform, uniform</td></tr>
                    <tr><td>duc / duct</td><td>lead</td><td>produce, conductor</td></tr></table>
                    <div class="la-key">Word math: <b>prefix + root + suffix</b>. <i>in</i> (not) + <i>vis</i> (see) + <i>ible</i> (can be) =
                    <b>invisible</b>: “cannot be seen.” Spell each part, then join them.</div>`,
            },
            {
                h: 'Root twins and impostors',
                html: `<p>Greek and Latin often had <b>two different roots for the same idea</b>. English borrowed both, so the same
                    meaning can be spelled two ways. These are <b>root twins</b>. Each twin keeps its own spelling, so you must know
                    which twin a word uses.</p>
                    <table><tr><th>Meaning</th><th>Latin twin</th><th>Greek twin</th></tr>
                    <tr><td>water</td><td><b>aqua</b>: aquarium, aquatic</td><td><b>hydr</b>: hydrant, dehydrated</td></tr>
                    <tr><td>earth, land</td><td><b>terr</b>: territory, terrain</td><td><b>geo</b>: geography, geology</td></tr>
                    <tr><td>foot</td><td><b>ped</b>: pedal, pedestrian</td><td><b>pod</b>: tripod, podium</td></tr>
                    <tr><td>write</td><td><b>scrib / script</b>: scribble, manuscript</td><td><b>graph</b>: autograph, paragraph</td></tr>
                    <tr><td>see, look</td><td><b>vis / spect</b>: visible, spectator</td><td><b>scop</b>: telescope, microscope</td></tr>
                    <tr><td>light</td><td><b>lumin</b>: illuminate, luminous</td><td><b>photo</b>: photograph</td></tr>
                    <tr><td>life</td><td><b>viv / vit</b>: survive, vitamin</td><td><b>bio</b>: biology</td></tr>
                    <tr><td>star</td><td><b>stell</b>: constellation</td><td><b>astr</b>: astronaut, astronomy</td></tr>
                    <tr><td>sound</td><td><b>son</b>: supersonic, unison</td><td><b>phon</b>: microphone, symphony</td></tr></table>
                    <div class="la-tip"><b>Twins can’t swap places.</b> Each word was built with one twin, and it keeps it:
                    <i><b>hydr</b>ant</i>, never <s>aquant</s>; <i>tri<b>pod</b></i>, never <s>triped</s>; <i>geo<b>graph</b>y</i>, never <s>geoscripty</s>. When you learn a word, notice which twin it uses. Spelling it is then easy:
                    a root is spelled the same in every word it builds.</div>
                    <div class="la-warn"><b>Family or impostor?</b> The same letters do NOT always mean the same root. Check the meaning:
                    <ul><li><i>dentist, dental, dentures</i> are about teeth, but <i>stu<b>dent</b></i> comes from “study.”</li>
                    <li><i>portable, export, transport</i> are about carrying, but a <i><b>port</b>rait</i> is a drawn picture.</li>
                    <li><i>pedal, pedestrian, centipede</i> are about feet, but a <i><b>ped</b>iatrician</i> is a children’s doctor
                    (from a Greek word for “child”).</li>
                    <li><i>century, percent</i> are about a hundred, but <i>re<b>cent</b></i> and <i><b>cent</b>er</i> are not.</li></ul>
                    Ask: <b>does the meaning fit?</b> If not, the word is an impostor, and the root will not help you spell it.</div>`,
            },
            {
                h: 'Families that shift their spelling',
                html: `<p>Most roots keep their spelling, but some families <b>shift a letter or two</b> when the word changes. If you
                    know the shift, you will not glue the ending onto the whole word and get <s>permition</s> or <s>describtion</s>.</p>
                    <table><tr><th>Shift</th><th>Family</th></tr>
                    <tr><td>mit → <b>miss</b></td><td>permit → per<b>miss</b>ion, admit → ad<b>miss</b>ion, submit → sub<b>miss</b>ion</td></tr>
                    <tr><td>scribe → <b>script</b></td><td>describe → de<b>script</b>ion, prescribe → pre<b>script</b>ion</td></tr>
                    <tr><td>ceive → <b>cept</b></td><td>receive → re<b>cept</b>ion, deceive → de<b>cept</b>ion</td></tr>
                    <tr><td>duce → <b>duct</b></td><td>produce → pro<b>duct</b>ion, reduce → re<b>duct</b>ion</td></tr>
                    <tr><td>sume → <b>sump</b></td><td>assume → as<b>sump</b>tion, consume → con<b>sump</b>tion</td></tr>
                    <tr><td>-de → <b>-sion</b></td><td>divide → divi<b>s</b>ion, decide → deci<b>s</b>ion, explode → explo<b>s</b>ion</td></tr>
                    <tr><td>vert → <b>vers</b>, pel → <b>puls</b></td><td>convert → con<b>vers</b>ion, expel → ex<b>puls</b>ion</td></tr>
                    <tr><td>a letter drops out</td><td>enter → ent<b>r</b>ance, disaster → disast<b>r</b>ous, pronounce → pron<b>u</b>nciation,
                    explain → expl<b>a</b>nation, curious → curi<b>o</b>sity</td></tr>
                    <tr><td>the vowel changes</td><td>long → l<b>e</b>ngth, strong → str<b>e</b>ngth, speak → sp<b>ee</b>ch, clear → cl<b>a</b>rity</td></tr></table>
                    <div class="la-key">Say the new word slowly and <b>spell what you hear</b>: “pro-<b>nun</b>-ci-a-tion” has no “noun” in it, and
                    “en-<b>trance</b>” has only two syllables, so there is no e between t and r.</div>
                    <div class="la-tip"><b>-cede, -ceed or -sede?</b> The root <i>cede/cess</i> means “go.” Only <b>one</b> word ends in
                    -sede (<i>supersede</i>) and only <b>three</b> end in -ceed (<i>exceed, proceed, succeed</i>). All the others end in
                    -cede: <i>precede, recede, concede, intercede</i>. The family shifts to <b>cess</b>: succeed → suc<b>cess</b>,
                    exceed → ex<b>cess</b>, recede → re<b>cess</b>ion.</div>`,
            },
            {
                h: 'The most-misspelled words',
                html: `<p>Some everyday words break the patterns. Good spellers don’t guess. They use a <b>strategy</b>:</p>
                    <ul><li><b>Spelling voice:</b> say it the way it is spelled: <i>Wed-nes-day</i>, <i>Feb-ru-ar-y</i>, <i>k-now-ledge</i>.</li>
                    <li><b>Words inside words:</b> <i>a <b>rat</b> in sepa<b>rat</b>e</i>, <i><b>iron</b> in env<b>iron</b>ment</i>, <i><b>get</b> in ve<b>get</b>able</i>, <i><b>ten</b> in sen<b>ten</b>ce</i>.</li>
                    <li><b>Silly sentences:</b> <i>because</i> = <b>B</b>ig <b>E</b>lephants <b>C</b>an <b>A</b>lways <b>U</b>nderstand <b>S</b>mall <b>E</b>lephants.</li>
                    <li><b>Count the doubles:</b> <i>necessary</i> (one collar, two sleeves), <i>embarrass</i> (rr, ss), <i>success</i> (cc, ss).</li></ul>
                    <table><tr><th>✗ Often written</th><th>✓ Correct</th><th>Trick</th></tr>
                    <tr><td>freind</td><td>friend</td><td>a <b>fri</b>end on <b>Fri</b>day</td></tr>
                    <tr><td>definately</td><td>definitely</td><td>de<b>fini</b>te ← de<b>fine</b></td></tr>
                    <tr><td>recieve</td><td>receive</td><td>e before i after c</td></tr>
                    <tr><td>untill</td><td>until</td><td>only one l</td></tr>
                    <tr><td>truely</td><td>truly</td><td>true drops its e</td></tr>
                    <tr><td>fourty</td><td>forty</td><td>no u in forty</td></tr>
                    <tr><td>libary</td><td>library</td><td>say both r’s</td></tr></table>`,
            },
            {
                h: 'Putting it together',
                html: `<p>When a long word stumps you:</p>
                    <ol><li><b>Break it into syllables</b> and say each one in your “spelling voice.”</li>
                    <li><b>Look for a root</b> you know (<i>port, spect, graph…</i>) and spell it the way it always is.</li>
                    <li><b>Can’t hear a vowel?</b> Think of a relative where it is stressed (<i>compete → competition</i>).</li>
                    <li><b>Is it on the tricky list?</b> Use its memory trick.</li>
                    <li><b>Check it:</b> Look, Say, Cover, Write, Check.</li></ol>
                    <div class="la-tip"><b>Make your own tricks.</b> The silliest ones are the easiest to remember. Keep a page in your
                    word book for “My Demon Words,” each with its trick.</div>`,
            },
        ],
        summary: [
            { topic: 'Schwa', points: ['Unstressed vowels say “uh”', 'Find a relative where the vowel is stressed: define → definite'] },
            { topic: 'Silent letters', points: ['Relatives reveal them: muscle ← muscular, sign ← signal, autumn ← autumnal'] },
            { topic: 'Roots', points: ['Greek: tele, photo, graph, phon, micro, scope, bio, geo', 'Latin: port, rupt, dict, spect, struct, aud, vis, tract, ject', 'Twins: aqua/hydr, terr/geo, ped/pod, scrib/graph', 'Impostors: student is not a dent word: check the meaning'] },
            { topic: 'Spelling shifts', points: ['permit → permission, describe → description, receive → reception', 'divide → division; enter → entrance; long → length', 'Only supersede, exceed, proceed, succeed; all others -cede'] },
            { topic: 'Tricky words', points: ['Spelling voice: Wed-nes-day', 'Words inside: a rat in separate', 'Count the doubles: necessary, embarrass'] },
        ],
        examples: [
            { title: 'Find the schwa', q: 'Which vowel goes in the blank? <b>comp_tition</b>', steps: ['Say it: com-puh-TI-tion. The blank says a lazy “uh.”', 'Think of a relative: <i>compete</i> (com-PETE).', 'In <i>compete</i> you can clearly hear an <b>e</b>.'], answer: '<b>e</b>: competition' },
            { title: 'Silent letter', q: 'Which silent letter is missing? <b>mus_le</b>', steps: ['You can’t hear it in <i>muscle</i>.', 'Think of a relative: <i>muscular</i> (mus-cu-lar).', 'In <i>muscular</i> you hear a /k/ sound spelled <b>c</b>.'], answer: '<b>c</b>: muscle' },
            { title: 'Root meaning', q: 'What does the root <b>rupt</b> mean in <i>interrupt</i>, <i>erupt</i> and <i>disrupt</i>?', steps: ['A volcano <i>erupts</i>: the ground breaks open.', 'To <i>interrupt</i> is to break into someone’s talking.'], answer: '<b>break</b>' },
            { title: 'Build from roots', q: 'Write the word: <b>tele</b> (far) + <b>scope</b> (look at) = a tool for looking at faraway things.', steps: ['Spell each root exactly: tele + scope.', 'Join them; nothing changes.'], answer: '<b>telescope</b>' },
            { title: 'Use roots to find meaning', q: 'What does <b>aquatic</b> probably mean?', steps: ['Find the root: <b>aqua</b> = water (as in aquarium).', 'So <i>aquatic</i> has to do with water.'], answer: '<b>living or growing in water</b>' },
            { title: 'Root twins', q: 'Which root completes the word: <b>___rant</b> (a street pipe firefighters get water from)? <i>aqua</i> or <i>hydr</i>?', steps: ['Both roots mean “water.” They are twins.', 'Try each one: <i>aquarant</i> is not a word; <i>hydrant</i> is.', 'This word was built with the Greek twin, and it always keeps it.'], answer: '<b>hydr</b>: hydrant' },
            { title: 'Family or impostor?', q: '<b>cent</b> = “hundred.” Which word is the impostor: <i>century, percent, recent, centimeter</i>?', steps: ['All four words have the letters <b>cent</b>.', 'A century is 100 years; percent means “out of 100”; a centimeter is one hundredth of a meter.', '<i>recent</i> means “not long ago.” Nothing about a hundred!'], answer: '<b>recent</b> (it comes from a Latin word meaning “fresh, new”)' },
            { title: 'Spelling shift', q: 'Write the noun ending in -ssion: <b>permit</b> → ?', steps: ['Don’t just glue on the ending: <s>permition</s> is wrong.', 'In this family <b>mit</b> shifts to <b>miss</b>: admit → admission, submit → submission.', 'So permit → per<b>miss</b> + ion.'], answer: '<b>permission</b>' },
            { title: 'A tricky word', q: 'Which is correct: <i>seperate</i> or <i>separate</i>?', steps: ['The middle vowel is a schwa, so you can’t trust your ears.', 'Use the trick: there is <b>a rat</b> in sep<b>arat</b>e.'], answer: '<b>separate</b>' },
            { title: 'Proofread', q: 'Find and fix the mistakes: “Our histery teacher told a wierd story.”', steps: ['<i>histery</i>: think of <i>historical</i> (his-TOR-i-cal): the vowel is o → <b>history</b>.', '<i>wierd</i>: <i>weird</i> breaks the i-before-e rule → <b>weird</b>.'], answer: '<b>history, weird</b>' },
        ],
        practice: [
            {
                id: 'root-meaning', name: 'What does the root mean?', level: 1,
                directions: 'Read the root and the example words. Circle what the root means.',
                gen(rng) {
                    const r = rng.pick(ROOTS);
                    const ex = rng.sample(r.ex, 2);
                    const wrong = rng.sample([...new Set(ROOTS.filter(o => o.sense !== r.sense).map(o => o.mean))], 3);
                    return {
                        q: `<b>${r.root}</b>, as in <i>${ex[0]}</i> and <i>${ex[1]}</i>`,
                        ans: LA.mc(rng, r.mean, wrong, { inline: true }),
                        hint: `What do <i>${ex[0]}</i> and <i>${ex[1]}</i> have in common?`,
                        sol: `${rootLine(r)}. Other words: ${r.ex.join(', ')}.`,
                    };
                },
            },
            {
                id: 'find-root', name: 'Find the shared root', level: 1,
                directions: 'All three words share a root. Write the root.',
                gen(rng) {
                    const r = rng.pick(ROOTS.filter(o => o.ex.length >= 3));
                    const ex = rng.sample(r.ex, 3);
                    const c = common(ex);
                    return {
                        q: ex.map(w => `<i>${w}</i>`).join(', '),
                        ans: LA.text(r.root, [r.root, c].filter(Boolean)),
                        hint: 'Look for the same group of letters in all three words.',
                        sol: `They all contain ${rootLine(r)}.`,
                    };
                },
            },
            {
                id: 'odd-root', name: 'Which word is not in the family?', level: 1,
                directions: 'Three words share a root. Circle the word that does NOT have that root.',
                gen(rng) {
                    const r = rng.pick(ROOTS.filter(o => o.ex.length >= 3));
                    const ex = rng.sample(r.ex, 3);
                    const pool = ROOTS.filter(o => o.sense !== r.sense).flatMap(o => o.ex).filter(w => !w.includes(r.root) && !r.ex.includes(w));
                    const odd = rng.pick(pool);
                    return {
                        q: `The root <b>${r.root}</b> means “${r.mean}.” Which word does NOT have it?`,
                        ans: LA.mc(rng, odd, ex, { inline: true }),
                        hint: `Look for the letters <b>${r.root}</b> in each word.`,
                        sol: `<i>${odd}</i> does not contain <b>${r.root}</b>. ${ex.join(', ')} all do.`,
                    };
                },
            },
            {
                id: 'twin-root', name: 'Root twins', level: 1,
                directions: 'A Greek root and a Latin root can mean the same thing but be spelled differently. Circle the twin root.',
                gen(rng) {
                    const t = rng.pick(TWINS);
                    const greekSide = rng.bool();
                    const [from, root, words, to, twin] = greekSide ? ['Greek', t.gr, t.grW, 'Latin', t.lat] : ['Latin', t.lat, t.latW, 'Greek', t.gr];
                    const ex = rng.pick(words)[0];
                    const wrong = rng.sample(TWINS.filter(o => o !== t).map(o => (greekSide ? o.lat : o.gr)), 3);
                    return {
                        q: `<b>${root}</b> (${from}) means “${t.mean},” as in <i>${ex}</i>. Which ${to} root means the same?`,
                        ans: LA.mc(rng, twin, wrong, { inline: true }),
                        hint: `Think of words that have to do with “${t.mean}.” Which root do they share?`,
                        sol: `<b>${t.gr}</b> (Greek) and <b>${t.lat}</b> (Latin) both mean “${t.mean}”: ${t.grW.map(w => w[0]).join(', ')} · ${t.latW.map(w => w[0]).join(', ')}.`,
                        topic: 'twin-' + t.gr,
                    };
                },
            },
            {
                id: 'twin-fill', name: 'Which twin spells the word?', level: 2,
                directions: 'Read the meaning. Circle the root that correctly completes the word.',
                gen(rng) {
                    const x = rng.pick(TWIN_WORDS);
                    const ok = r => !TWIN_TRAPS.has(x.bl.replace('___', r));
                    const third = rng.pick(TWINS.filter(o => o !== x.t).flatMap(o => [lastRoot(o.lat), o.gr]).filter(ok));
                    if (!ok(x.other)) throw new Error('lesson-12: twin distractor makes a word: ' + x.w);
                    return {
                        q: `${b(x.bl)}: ${x.clue}`,
                        ans: LA.mc(rng, x.root, [x.other, third], { inline: true }),
                        hint: `Try each root in the blank. Which one makes a real word you know?`,
                        sol: `<b>${x.w}</b> uses the ${x.from} root <b>${x.root}</b> (“${x.t.mean}”). Its twin, <i>${x.from === 'Greek' ? x.t.lat : x.t.gr}</i>, means the same but makes other words.`,
                        topic: 'w-' + x.w,
                    };
                },
            },
            {
                id: 'impostor', name: 'Family or impostor?', level: 2,
                directions: 'Three words belong to the root family. One word only LOOKS like it belongs. Circle the impostor.',
                gen(rng) {
                    const f = rng.pick(FAMILIES);
                    const real = rng.sample(f.real, 3);
                    const imp = rng.pick(Object.keys(f.imp));
                    return {
                        q: `<b>${f.root}</b> = “${f.mean}”`,
                        ans: LA.mc(rng, imp, real, { inline: true }),
                        hint: `All four words have the letters <b>${f.root}</b>. Which word has nothing to do with “${f.mean}”?`,
                        sol: `<i>${imp}</i> has the letters <b>${f.root}</b>, but it ${endSentence(f.imp[imp])} ${real.map(w => `<i>${w}</i>`).join(', ')} all have to do with “${f.mean}.”`,
                        topic: 'fam-' + f.root,
                    };
                },
            },
            {
                id: 'relative-mc', name: 'Which relative helps?', level: 1,
                directions: 'Which related word helps you hear the missing vowel? Circle the letter.',
                gen(rng) {
                    const s = rng.pick(SCHWA);
                    const wrong = rng.sample(SCHWA.filter(o => o !== s && o.rel[0] !== s.rel[0]).map(o => o.rel), 2);
                    return {
                        q: b(s.pat),
                        ans: LA.mc(rng, s.rel, wrong, { inline: true }),
                        hint: 'Which word belongs to the same family, with a similar meaning?',
                        sol: schwaWhy(s),
                        topic: tag(s.word),
                    };
                },
            },
            {
                id: 'build-word', name: 'Build a word from roots', level: 2,
                directions: 'Join the word parts to make a word that matches the meaning. Write the word.',
                gen(rng) {
                    const w = rng.pick(BUILD);
                    return {
                        q: `${w.parts.map(([p, m]) => `<b>${p}</b> (${m})`).join(' + ')} = ${w.def}`,
                        ans: LA.text(w.word),
                        hint: 'Spell each part exactly as it is, then join them.',
                        sol: `<b>${w.word}</b> = ${w.parts.map(p => p[0]).join(' + ')}: ${w.def}.`,
                    };
                },
            },
            {
                id: 'schwa-fill', name: 'Fill the schwa', level: 2,
                directions: 'Say the related word in ( ). Write the missing vowel.',
                gen(rng) {
                    const s = rng.pick(SCHWA);
                    return { q: `${b(s.pat)} (${s.rel})`, ans: LA.text(s.v, [s.v, s.word]), hint: `Say <i>${s.rel}</i> out loud. Which syllable is loudest?`, sol: schwaWhy(s), topic: tag(s.word) };
                },
            },
            {
                id: 'silent', name: 'Find the silent letter', level: 2,
                directions: 'Say the related word in ( ). Write the silent letter that is missing.',
                gen(rng) {
                    const s = rng.pick(SILENT);
                    return { q: `${b(s.pat)} (${s.rel})`, ans: LA.text(s.v, [s.v, s.word]), hint: `Say <i>${s.rel}</i>. Which letter can you hear in it that you can’t hear in the short word?`, sol: silentWhy(s), topic: tag(s.word) };
                },
            },
            {
                id: 'tricky-choose', name: 'Choose the correct spelling', level: 2,
                directions: 'Circle the word that is spelled correctly.',
                gen(rng) {
                    const t = rng.pick(TRICKY);
                    return { q: 'Which spelling is correct?', ans: LA.mc(rng, t.word, rng.sample(t.bad, 2), { inline: true }), hint: 'Say each choice in your “spelling voice,” and think of a memory trick.', sol: why(t.word), topic: tag(t.word) };
                },
            },
            {
                id: 'tricky-fix', name: 'Fix the word', level: 2,
                directions: 'Each word is misspelled. Write it correctly.',
                gen(rng) {
                    const t = rng.pick(TRICKY);
                    const bad = rng.pick(t.bad);
                    return { q: `${b(bad)} →`, ans: LA.text(t.word), hint: 'Say it slowly in syllables. Which part looks wrong?', sol: `${b(bad)} → <b>${t.word}</b>. ${t.trick}`, topic: tag(t.word) };
                },
            },
            {
                id: 'shift-choose', name: 'Family spelling shifts', level: 2,
                directions: 'The word in bold has a relative whose spelling shifts a little. Circle the relative that is spelled correctly.',
                gen(rng) {
                    const s = rng.pick(SHIFTS);
                    return {
                        q: `${b(s.base)} → ${s.want}`,
                        ans: LA.mc(rng, s.word, s.bad, { inline: true }),
                        hint: 'Don’t just glue the ending onto the whole word. Families often change a letter or two.',
                        sol: shiftWhy(s),
                        topic: 'w-' + s.word,
                    };
                },
            },
            {
                id: 'dictation', name: 'Listen and spell (on screen only)', level: 2,
                gen(rng) {
                    // Leave out words with a sound-alike (piece/peace, build/billed, metal/medal…): hearing them is not enough.
                    const SOUND_ALIKE = new Set(['piece', 'build', 'rhyme', 'metal', 'symbol', 'muscle', 'hymn', 'two', 'reign', 'minute', 'principal']);
                    const w = rng.pick((rng.bool() ? TRICKY : SCHWA.concat(SILENT)).map(x => x.word).filter(x => !SOUND_ALIKE.has(x)));
                    return { q: '🔊 Press <b>Listen</b> and spell the word you hear.', say: w, ans: LA.text(w), hint: hint(w), sol: why(w) };
                },
            },
            {
                id: 'use-roots', name: 'Use roots to find the meaning', level: 3,
                directions: 'Use the roots you know to choose the best meaning of the word in bold.',
                gen(rng) {
                    const w = rng.pick(BUILD);
                    const mine = rootsIn(w.word);
                    const others = BUILD.filter(o => o !== w && !mine.some(r => o.word.includes(r)));
                    return {
                        q: `What does ${b(w.word)} mean?`,
                        ans: LA.mc(rng, w.def, rng.sample(others, 3).map(o => o.def)),
                        hint: `Find a root you know in <i>${w.word}</i>. What does it mean?`,
                        sol: `<b>${w.word}</b> = ${w.parts.map(([p, m]) => `${p} (${m})`).join(' + ')}: ${w.def}.`,
                    };
                },
            },
            {
                id: 'schwa-word', name: 'Spell the whole word', level: 3,
                directions: 'One vowel is missing. Write the whole word correctly. (Hint: think of a related word.)',
                gen(rng) {
                    const s = rng.pick(SCHWA);
                    return { q: `${b(s.pat)} →`, ans: LA.text(s.word), hint: `A related word is <i>${s.rel}</i>.`, sol: schwaWhy(s), topic: tag(s.word) };
                },
            },
            {
                id: 'shift-write', name: 'Write the family member', level: 3,
                directions: 'Write the word asked for. It belongs to the same family, but its spelling shifts.',
                gen(rng) {
                    const s = rng.pick(SHIFTS);
                    const fam = SHIFTS.filter(o => o !== s && o.shift === s.shift);
                    const model = fam.length ? rng.pick(fam) : null;
                    return {
                        q: `${b(s.base)} → ${s.want}`,
                        ans: LA.text(s.word),
                        hint: model ? `It shifts the same way as <i>${model.base}</i> → <i>${model.word}</i>.` : 'Say the new word slowly. Which letters of the base word do you really hear?',
                        sol: shiftWhy(s),
                        topic: 'w-' + s.word,
                    };
                },
            },
            {
                id: 'proofread', name: 'Proofread the sentence', level: 3,
                directions: 'One word in each sentence is misspelled. Find it and write it correctly.',
                gen(rng) {
                    const x = rng.pick(ONE);
                    const w = x.words[0];
                    const bad = keepCap(w, rng.pick(misspell(w)));
                    return { q: `“${fill(x, () => bad)}”`, ans: LA.text(w), hint: 'Look hard at the longest or trickiest word. Say it in syllables.', sol: `<b>${bad}</b> should be <b>${w}</b>. ${reason(w)}`, topic: tag(w) };
                },
            },
            {
                id: 'fix-two', name: 'Fix two mistakes', level: 3,
                directions: 'Two words in each sentence are misspelled. Write them correctly, in order, separated by a comma.',
                gen(rng) {
                    const x = rng.pick(MULTI);
                    const pick = rng.sample(x.words.map((_, i) => i), 2).sort((a, c) => a - c);
                    const bad = {};
                    for (const k of pick) bad[k] = keepCap(x.words[k], rng.pick(misspell(x.words[k])));
                    return {
                        q: `“${fill(x, (k, w) => (k in bad ? bad[k] : w))}”`,
                        ans: LA.seq(pick.map(k => x.words[k])),
                        hint: 'Check each long or tricky word. Can you think of a relative or a memory trick?',
                        sol: pick.map(k => `<b>${bad[k]}</b> → <b>${x.words[k]}</b>: ${reason(x.words[k])}`).join('<br>'),
                        topic: pick.map(k => tag(x.words[k])),
                    };
                },
            },
        ],
        assignment: [['root-meaning', 3], ['find-root', 2], ['odd-root', 2], ['twin-root', 2], ['relative-mc', 2], ['build-word', 4], ['twin-fill', 3], ['impostor', 3], ['schwa-fill', 2], ['silent', 2], ['tricky-choose', 3], ['tricky-fix', 3], ['shift-choose', 3], ['use-roots', 3], ['schwa-word', 2], ['shift-write', 3], ['proofread', 4], ['fix-two', 3]],
    });
})();
