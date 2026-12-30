/* Wireless Communications course — reuses the Challenge Academy engine (../../math/challenge-academy/ca-core.js)
 * with its own catalog, and adds waveform/spectrum figure helpers (CA.wl) shared by every lesson.
 * Load this right after ca-core.js. Must not touch the DOM (it also runs in Node). */
(function (root) {
    'use strict';
    const CA = root.CA;
    CA.SERIES = 'Wireless Communications';
    CA.catalog = [
        { id: 1, book: 'A', slug: 'waves-basics', icon: '🌊', title: 'Waves: Frequency, Wavelength & Speed', blurb: 'What a wave carries, amplitude, period and frequency, wavelength, and the wave equation v = fλ.' },
        { id: 2, book: 'A', slug: 'electromagnetic-spectrum', icon: '🌈', title: 'The Electromagnetic Spectrum & Radio Waves', blurb: 'Light and radio are the same kind of wave: c = fλ, the bands from radio to gamma rays, and kHz, MHz and GHz.' },
        { id: 3, book: 'A', slug: 'antennas-propagation', icon: '📡', title: 'Antennas & How Radio Waves Travel', blurb: 'How an antenna sends and catches waves, antenna length, ground waves, sky waves, line of sight and the horizon.' },
        { id: 4, book: 'A', slug: 'signals-information', icon: '🔢', title: 'Signals, Information & Bandwidth', blurb: 'Analog and digital signals, sampling, bits and bit rate, file sizes and download times, and what bandwidth means.' },
        { id: 5, book: 'B', slug: 'am-radio', icon: '📻', title: 'AM Radio: Amplitude Modulation', blurb: 'Carrier waves, putting sound on a carrier, sidebands and bandwidth, the AM band, and tuning with an LC circuit.' },
        { id: 6, book: 'B', slug: 'fm-radio', icon: '🎶', title: 'FM Radio: Frequency Modulation', blurb: 'Changing the frequency instead of the height, deviation, Carson’s rule, the FM band, and why FM sounds clearer.' },
        { id: 7, book: 'B', slug: 'digital-modulation', icon: '💻', title: 'Digital Modulation: Sending Bits by Radio', blurb: 'ASK, FSK and PSK, QAM constellations, bits per symbol, symbol rate and data rate, and error checking.' },
        { id: 8, book: 'B', slug: 'decibels-signal-strength', icon: '📉', title: 'Decibels, Noise & Signal Strength', blurb: 'The decibel scale, dBm, the inverse-square law, path loss, signal-to-noise ratio, Shannon’s limit and link budgets.' },
        { id: 9, book: 'C', slug: 'wifi', icon: '📶', title: 'Wi-Fi: Wireless Networks at Home', blurb: '2.4, 5 and 6 GHz bands, channels and overlap, Wi-Fi generations, routers, walls, interference and real speeds.' },
        { id: 10, book: 'C', slug: 'bluetooth-short-range', icon: '🎧', title: 'Bluetooth, NFC & Short-Range Wireless', blurb: 'Frequency hopping, Bluetooth classes and Low Energy, battery life, NFC, RFID tags and smart-home radios.' },
        { id: 11, book: 'C', slug: 'cellular', icon: '📱', title: 'Cellular Networks: From 1G to 5G', blurb: 'Cells and towers, frequency reuse, handoff, how a call reaches you, and what changed in each generation up to 5G.' },
        { id: 12, book: 'C', slug: 'satellites-gps', icon: '🛰️', title: 'Satellites & GPS', blurb: 'Orbits, geostationary satellites, signal delay, satellite TV and internet, and how GPS finds you with timing.' },
    ];
    CA.AVAILABLE = 12;
    CA.STRICT_REPEATS = true;
    CA.SHEET_NOTE = 'Show your working in the space under each problem. Write the formula, substitute with units, and give units with every answer. Use c = 300,000,000 m/s (3 × 10⁸ m/s) for the speed of radio waves unless a problem says otherwise.';

    // ── Waveform and spectrum figures ────────────────────────────────────
    const F = CA.fig, INK = F.colors.INK, ACCENT = F.colors.ACCENT, DARK = F.colors.DARK;
    const WL = CA.wl = {};
    // Unicode subscripts (₁₂₃) are tiny in most SVG fonts: draw every SVG label's subscript digits as lowered,
    // slightly smaller digits. This file is loaded only by Wireless pages and tools, so other courses are unaffected.
    const SUB = '₀₁₂₃₄₅₆₇₈₉';
    WL.subs = t => String(t).replace(/[₀-₉]+/g, run => `<tspan font-size="9" dy="3">${[...run].map(c => SUB.indexOf(c)).join('')}</tspan><tspan dy="-3">\u200b</tspan>`);
    if (!F.text.wlSubs) { const baseText = F.text; F.text = (x, y, s, opt) => baseText(x, y, WL.subs(s), opt); F.text.wlSubs = true; }
    const r2 = x => Math.round(x * 100) / 100;
    const pathOf = pts => 'M' + pts.map(([x, y]) => `${r2(x)} ${r2(y)}`).join(' L');

    /**
     * A signal drawn as a curve. opt:
     *   kind: 'sine' (default) | 'square' | 'bits' | 'am' | 'fm' | 'ask' | 'fsk' | 'psk'
     *   w, h (px, default 280 × 110), cycles (carrier cycles across the width, default 3),
     *   amp (0–1 of half-height), bits: '1011…' (for bits / ask / fsk / psk), m: AM depth (0–1),
     *   msgCycles: message cycles for am / fm (default 1), dev: FM deviation (0–1, default 0.6),
     *   axis: true draws the time axis, labels: { x: 'time', y: 'voltage' }, envelope: true (am) dashes the message,
     *   marks: [{ x0, x1, text }] in fractions of the width — a measured span (one period, one wavelength).
     */
    WL.wave = function (opt = {}) {
        const w = opt.w || 280, h = opt.h || 110, pad = 14, x0 = opt.labels ? 26 : 8, x1 = w - 8, yc = h / 2, A = (h / 2 - pad) * (opt.amp == null ? 1 : opt.amp);
        const kind = opt.kind || 'sine', cyc = opt.cycles || 3, N = 600, bits = String(opt.bits || '1011');
        const msgC = opt.msgCycles || 1, m = opt.m == null ? 0.6 : opt.m, dev = opt.dev == null ? 0.6 : opt.dev;
        const pts = [];
        let phase = 0;
        for (let i = 0; i <= N; i++) {
            const t = i / N, x = x0 + (x1 - x0) * t;
            const bit = bits[Math.min(bits.length - 1, Math.floor(t * bits.length))] === '1';
            let y;
            if (kind === 'sine') y = Math.sin(2 * Math.PI * cyc * t);
            else if (kind === 'square') y = Math.sin(2 * Math.PI * cyc * t) >= 0 ? 1 : -1;
            else if (kind === 'bits') y = bit ? 1 : -1;
            else if (kind === 'am') y = (1 + m * Math.sin(2 * Math.PI * msgC * t)) / (1 + m) * Math.sin(2 * Math.PI * cyc * t);
            else if (kind === 'fm') { phase += 2 * Math.PI * cyc * (1 + dev * Math.sin(2 * Math.PI * msgC * t)) / N; y = Math.sin(phase); }
            else if (kind === 'ask') y = (bit ? 1 : 0.25) * Math.sin(2 * Math.PI * cyc * t);
            else if (kind === 'fsk') { phase += 2 * Math.PI * cyc * (bit ? 1.6 : 0.8) / N; y = Math.sin(phase); }
            else if (kind === 'psk') y = Math.sin(2 * Math.PI * cyc * t + (bit ? 0 : Math.PI));
            else throw new Error(`CA.wl.wave: unknown kind ${kind}`);
            pts.push([x, yc - A * y]);
        }
        let body = '';
        if (opt.axis !== false) body += F.line(x0, yc, x1, yc, { stroke: '#a0aec0', width: 1 });
        if (opt.labels) {
            body += F.line(x0, pad - 6, x0, h - pad + 6, { stroke: '#a0aec0', width: 1 });
            if (opt.labels.x) body += F.text(x1, yc + 14, opt.labels.x, { anchor: 'end', size: 10, fill: '#4a5568' });
            if (opt.labels.y) body += F.text(x0 - 4, pad - 2, opt.labels.y, { anchor: 'start', size: 10, fill: '#4a5568' });
        }
        if (kind === 'am' && opt.envelope) {
            const env = s => Array.from({ length: 121 }, (_, i) => { const t = i / 120; return [x0 + (x1 - x0) * t, yc - s * A * (1 + m * Math.sin(2 * Math.PI * msgC * t)) / (1 + m)]; });
            body += F.path(pathOf(env(1)), { stroke: ACCENT, dash: '4 3', width: 1.2 }) + F.path(pathOf(env(-1)), { stroke: ACCENT, dash: '4 3', width: 1.2 });
        }
        if (['bits', 'ask', 'fsk', 'psk'].includes(kind) && opt.showBits !== false) {
            for (let k = 0; k < bits.length; k++) {
                const xa = x0 + (x1 - x0) * k / bits.length, xb = x0 + (x1 - x0) * (k + 1) / bits.length;
                if (k) body += F.line(xa, 4, xa, h - 4, { stroke: '#cbd5e0', width: 1, dash: '3 3' });
                body += F.text((xa + xb) / 2, 11, bits[k], { anchor: 'middle', size: 11, fill: ACCENT, bold: true });
            }
        }
        body += F.path(pathOf(pts), { stroke: opt.color || DARK, width: 2 });
        (opt.marks || []).forEach(mk => {
            const xa = x0 + (x1 - x0) * mk.x0, xb = x0 + (x1 - x0) * mk.x1, y = h - 5;
            body += F.line(xa, y, xb, y, { stroke: ACCENT, width: 1.4 }) + F.line(xa, y - 4, xa, y + 4, { stroke: ACCENT }) + F.line(xb, y - 4, xb, y + 4, { stroke: ACCENT });
            if (mk.text) body += F.text((xa + xb) / 2, y - 5, mk.text, { anchor: 'middle', size: 11, fill: ACCENT });
        });
        return F.svg(w, h, body, { label: opt.label || `${kind} wave` });
    };

    /**
     * A frequency axis with labelled blocks (channels, bands, sidebands).
     * blocks: [{ f0, f1, label, fill }] in any unit; opt: { min, max, unit: 'MHz', w, ticks: [values] }.
     */
    WL.spectrum = function (blocks, opt = {}) {
        const w = opt.w || 290, h = opt.h || 98, x0 = 14, x1 = w - 14, yb = h - 36;
        const lo = opt.min != null ? opt.min : Math.min(...blocks.map(b => b.f0)), hi = opt.max != null ? opt.max : Math.max(...blocks.map(b => b.f1));
        const X = f => x0 + (x1 - x0) * (f - lo) / (hi - lo);
        let body = F.line(x0, yb, x1, yb, { stroke: INK });
        blocks.forEach((b, i) => {
            const hh = b.h || 34, y = yb - hh - (b.lift || 0);
            body += F.rect(X(b.f0), y, Math.max(2, X(b.f1) - X(b.f0)), hh, { fill: b.fill || ['#c3dafe', '#fbd38d', '#c6f6d5', '#fed7e2'][i % 4], stroke: INK, width: 1 });
            if (b.label) body += F.text((X(b.f0) + X(b.f1)) / 2, y + hh / 2 + 4, b.label, { anchor: 'middle', size: 10 });
        });
        (opt.ticks || [lo, hi]).forEach(t => { body += F.line(X(t), yb, X(t), yb + 4, { stroke: INK }) + F.text(X(t), yb + 15, String(t), { anchor: 'middle', size: 10 }); });
        if (opt.unit) body += F.text((x0 + x1) / 2, yb + 30, `frequency (${opt.unit})`, { anchor: 'middle', size: 10, fill: '#4a5568' });
        return F.svg(w, h, body, { label: opt.label || 'frequency spectrum' });
    };

    /** Answer with a relative tolerance (default 1%) for values that are not round: CA.wl.ans(3.41, 'm'). */
    WL.ans = (value, unit = '', rel = 0.01, opts = {}) => CA.num(value, unit, { tol: Math.max(Math.abs(value) * rel, 1e-12), ...opts });
    WL.C = 3e8;
})(typeof window !== 'undefined' ? window : globalThis);
