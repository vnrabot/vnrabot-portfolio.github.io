/* Juice helpers shared by the site: trauma screen shake, starbursts, layered wipe,
   ransom-note titles, and the once-per-session "all-out" intro. All code-drawn, no image assets.
   Animates transform/opacity (plus clip-path on the wipes) with the Web Animations API. */
(function () {
    /* ---------- Motion setting ----------
       Default is full motion for everyone. Visitors can switch to 'reduced' with the MOTION toggle (saved).
       Written to <html data-motion="full|reduced"> so CSS and script.js share one source of truth. */
    const MOTION_KEY = 'motion';
    function savedMotion() {
        try { return localStorage.getItem(MOTION_KEY); } catch (e) { return null; }
    }
    function applyMotion() {
        const s = savedMotion();
        document.documentElement.dataset.motion = s === 'reduced' ? 'reduced' : 'full';
        document.dispatchEvent(new Event('motionchange'));
    }
    function reduced() {
        return document.documentElement.dataset.motion === 'reduced';
    }
    function setMotion(full) {
        try { localStorage.setItem(MOTION_KEY, full ? 'full' : 'reduced'); } catch (e) { }
        applyMotion();
    }
    applyMotion();
    const rnd = (a, b) => a + Math.random() * (b - a);
    const wait = (ms) => new Promise(r => setTimeout(r, ms));
    const SVG = 'http://www.w3.org/2000/svg';

    /* ---------- Screen shake (Eiserloh "trauma" model) ----------
       Events add trauma (0..1). Offset = max * trauma^2 * random, so small hits stay subtle
       and repeated hits stack. Trauma decays linearly; the loop only runs while shaking. */
    const SHAKE = { maxX: 14, maxY: 10, maxRot: 1.5, decay: 2.2 };
    // Effects were tuned on a ~600px stage; scale them up on bigger screens so they read the same.
    const vpScale = () => Math.min(1.8, Math.max(1, Math.min(innerWidth, innerHeight) / 600));
    let trauma = 0, shakeEl = null, rafId = 0, last = 0;

    function shakeTick(t) {
        const dt = Math.min(0.05, (t - last) / 1000);
        last = t;
        trauma = Math.max(0, trauma - SHAKE.decay * dt);
        const s = trauma * trauma * vpScale();
        if (shakeEl) {
            shakeEl.style.transform = s > 0
                ? `translate(${(rnd(-1, 1) * SHAKE.maxX * s).toFixed(1)}px, ${(rnd(-1, 1) * SHAKE.maxY * s).toFixed(1)}px) rotate(${(rnd(-1, 1) * SHAKE.maxRot * s).toFixed(2)}deg)`
                : '';
        }
        rafId = trauma > 0 ? requestAnimationFrame(shakeTick) : 0;
    }

    function kick(amount, el) {
        if (reduced()) return;
        if (el && el !== shakeEl) {
            if (shakeEl) shakeEl.style.transform = '';
            shakeEl = el;
        }
        trauma = Math.min(1, trauma + amount);
        if (!rafId) {
            last = performance.now();
            rafId = requestAnimationFrame(shakeTick);
        }
    }

    /* ---------- Starburst + speed lines at a point ---------- */
    let fxLayer = null;
    function layer() {
        if (!fxLayer) {
            fxLayer = document.createElement('div');
            fxLayer.className = 'fx-layer';
            fxLayer.setAttribute('aria-hidden', 'true');
            document.body.appendChild(fxLayer);
        }
        return fxLayer;
    }

    function burst(x, y, size = 1, fill = '#fff', host) {
        if (reduced()) return;
        if (!host) { host = layer(); size *= vpScale(); }
        const sv = document.createElementNS(SVG, 'svg');
        sv.setAttribute('viewBox', '-50 -50 100 100');
        sv.setAttribute('class', 'fx-burst');
        sv.style.left = (x - 70) + 'px';
        sv.style.top = (y - 70) + 'px';
        const pts = [];
        for (let k = 0; k < 16; k++) {
            const a = k / 16 * Math.PI * 2, r = k % 2 ? rnd(14, 22) : rnd(38, 50);
            pts.push((Math.cos(a) * r).toFixed(1) + ',' + (Math.sin(a) * r).toFixed(1));
        }
        const pg = document.createElementNS(SVG, 'polygon');
        pg.setAttribute('points', pts.join(' '));
        pg.setAttribute('fill', fill);
        pg.setAttribute('stroke', '#000');
        pg.setAttribute('stroke-width', '3');
        sv.appendChild(pg);
        host.appendChild(sv);
        sv.animate([
            { transform: 'scale(0.2)', opacity: 1 },
            { transform: `scale(${size}) rotate(20deg)`, opacity: 1, offset: 0.5 },
            { transform: `scale(${size * 1.3}) rotate(30deg)`, opacity: 0 }
        ], { duration: 220, easing: 'steps(4, end)' }).onfinish = () => sv.remove();

        for (let k = 0; k < 8; k++) {
            const l = document.createElement('div'), a = k * 45 + rnd(-12, 12);
            l.className = 'fx-line';
            l.style.left = x + 'px';
            l.style.top = y + 'px';
            host.appendChild(l);
            l.animate([
                { transform: `rotate(${a}deg) translateX(22px) scaleX(0.3)`, opacity: 1 },
                { transform: `rotate(${a}deg) translateX(${95 * size}px) scaleX(1)`, opacity: 0 }
            ], { duration: 240, easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)' }).onfinish = () => l.remove();
        }
    }

    /* ---------- Layered wipe: black, red, white slabs ~40ms apart ---------- */
    const WIPE = [
        'polygon(-20% 0, -20% 0, -40% 100%, -40% 100%)',
        'polygon(-20% 0, 120% 0, 100% 100%, -40% 100%)',
        'polygon(120% 0, 120% 0, 100% 100%, 100% 100%)'
    ];
    function sweep(top) {
        if (reduced()) return;
        ['sweep-b', 'sweep', 'sweep-w'].forEach((id, n) => {
            const el = document.getElementById(id);
            if (!el) return;
            el.getAnimations().forEach(a => a.cancel());
            el.style.zIndex = top ? '45' : '';
            const anim = el.animate([{ clipPath: WIPE[0] }, { clipPath: WIPE[1], offset: 0.45 }, { clipPath: WIPE[2] }],
                { duration: 360, delay: n * 40, easing: 'cubic-bezier(0.7, 0, 0.3, 1)' });
            if (top) anim.onfinish = () => { el.style.zIndex = ''; };
        });
    }

    /* ---------- Jagged highlight shape (random each call) ---------- */
    function jag() {
        const p = [[rnd(0, 6), rnd(0, 25)], [rnd(93, 100), rnd(0, 12)], [rnd(95, 100), rnd(78, 100)], [rnd(0, 8), rnd(86, 100)]];
        return 'polygon(' + p.map(q => q[0].toFixed(1) + '% ' + q[1].toFixed(1) + '%').join(', ') + ')';
    }

    /* ---------- Ransom-note text: each letter its own box. Keeps an aria-label for screen readers. ---------- */
    const STYLES = [
        { bg: '#000', fg: '#fff', font: "'Anton', Impact, sans-serif" },
        { bg: '#fff', fg: '#000', font: "'Racing Sans One', 'Anton', sans-serif", border: '2px solid #000' },
        { bg: '#d30000', fg: '#fff', font: "'Anton', Impact, sans-serif" },
        { bg: '#fff', fg: '#d30000', font: "'Anton', Impact, sans-serif" }
    ];
    function ransom(el, opts = {}) {
        const text = el.textContent;
        const palette = opts.palette || [0, 1, 2];
        const minEm = opts.minEm || 0.85, maxEm = opts.maxEm || 1.15;
        el.setAttribute('aria-label', text);
        el.textContent = '';
        el.classList.add('ransom');
        const letters = [];
        let word = null;
        [...text].forEach((c, n) => {
            if (c === ' ') { word = null; const gap = document.createElement('span'); gap.className = 'rl-space'; gap.setAttribute('aria-hidden', 'true'); el.appendChild(gap); return; }
            if (!word) { word = document.createElement('span'); word.className = 'rl-word'; word.setAttribute('aria-hidden', 'true'); el.appendChild(word); }
            const sp = document.createElement('span');
            const s = STYLES[palette[opts.random ? Math.floor(Math.random() * palette.length) : (n * 5 + text.length) % palette.length]];
            const r = rnd(-9, 9).toFixed(1);
            sp.className = 'rl';
            sp.textContent = c;
            sp.style.background = s.bg;
            sp.style.color = s.fg;
            sp.style.fontFamily = s.font;
            sp.style.fontSize = rnd(minEm, maxEm).toFixed(2) + 'em';
            sp.style.border = s.border || '0';
            sp.style.rotate = r + 'deg';
            word.appendChild(sp);
            letters.push(sp);
        });
        return letters;
    }

    // Letters slam in one after another (scale only, so each letter keeps its own rotation).
    function slamLetters(letters, delay = 0, gap = 22) {
        if (reduced()) return;
        letters.forEach((sp, i) => sp.animate([{ scale: '2.4', opacity: 0 }, { scale: '1', opacity: 1 }],
            { duration: 120, delay: delay + i * gap, easing: 'steps(3, end)', fill: 'backwards' }));
    }

    /* ---------- All-out intro (original sequence, ~1.8s, once per session, skippable) ---------- */
    const INTRO_KEY = 'introSeen';
    const STAMP_WORD = 'GAME ON';

    function shouldPlayIntro() {
        if (reduced()) return false;
        try { return sessionStorage.getItem(INTRO_KEY) !== '1'; } catch (e) { return true; }
    }

    function el(tag, cls, parent) {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (parent) parent.appendChild(e);
        return e;
    }

    function buildIntro() {
        const root = el('div', 'aoa');
        root.setAttribute('aria-hidden', 'true');
        const shk = el('div', 'aoa-shk', root);
        const red = el('div', 'aoa-red aoa-ht', shk);
        const spd = document.createElementNS(SVG, 'svg');
        spd.setAttribute('class', 'aoa-layer aoa-spd');
        spd.setAttribute('viewBox', '-50 -50 100 100');
        spd.setAttribute('preserveAspectRatio', 'xMidYMid slice');
        for (let k = 0; k < 28; k++) {
            const a = k / 28 * Math.PI * 2, w = rnd(0.02, 0.06), inner = rnd(16, 30);
            const p = document.createElementNS(SVG, 'polygon');
            p.setAttribute('points', [[Math.cos(a - w) * 90, Math.sin(a - w) * 90], [Math.cos(a) * inner, Math.sin(a) * inner], [Math.cos(a + w) * 90, Math.sin(a + w) * 90]]
                .map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' '));
            p.setAttribute('fill', '#000');
            spd.appendChild(p);
        }
        shk.appendChild(spd);
        const dust = el('div', 'aoa-layer', shk);
        const fx = el('div', 'aoa-layer', shk);

        const pans = el('div', 'aoa-layer aoa-hide', shk);
        const SHARDS = [
            ['#000', 'polygon(0 0, 46% 0, 38% 52%, 0 40%)', [20, 20]],
            ['ht', 'polygon(46% 0, 100% 0, 100% 34%, 58% 46%, 38% 52%)', [70, 20]],
            ['htw', 'polygon(0 40%, 38% 52%, 30% 100%, 0 100%)', [18, 75]],
            ['#000', 'polygon(38% 52%, 58% 46%, 100% 34%, 100% 72%, 66% 100%, 30% 100%)', [62, 70]],
            ['ht', 'polygon(100% 72%, 100% 100%, 66% 100%)', [90, 92]]
        ];
        const shards = SHARDS.map(([fill, clip, c]) => {
            const d = el('div', 'aoa-layer' + (fill === 'ht' ? ' aoa-ht' : fill === 'htw' ? ' aoa-htw' : ''), pans);
            if (fill[0] === '#') d.style.background = fill;
            d.style.clipPath = clip;
            d.dataset.cx = c[0];
            d.dataset.cy = c[1];
            return d;
        });
        const crk = document.createElementNS(SVG, 'svg');
        crk.setAttribute('class', 'aoa-layer');
        crk.setAttribute('viewBox', '0 0 100 100');
        crk.setAttribute('preserveAspectRatio', 'none');
        ['46,0 38,52 30,100', '0,40 38,52 58,46 100,34', '100,72 66,100'].forEach(pts => {
            const l = document.createElementNS(SVG, 'polyline');
            l.setAttribute('points', pts);
            l.setAttribute('fill', 'none');
            l.setAttribute('stroke', '#fff');
            l.setAttribute('stroke-width', '7');
            l.setAttribute('vector-effect', 'non-scaling-stroke');
            l.setAttribute('stroke-dasharray', '400');
            l.setAttribute('stroke-dashoffset', '400');
            crk.appendChild(l);
        });
        pans.appendChild(crk);

        const spl = el('div', 'aoa-layer aoa-ht aoa-hide', shk);
        el('div', 'aoa-tag', spl).textContent = 'GAME DEVELOPER';
        const nm = el('div', 'aoa-name', spl);
        const l1 = el('div', 'aoa-line', nm);
        const l2 = el('div', 'aoa-line aoa-line2', nm);
        l1.textContent = 'VINCENT';
        l2.textContent = 'RABOT';
        const stamp = el('div', 'aoa-stamp', spl);
        stamp.textContent = STAMP_WORD;
        const flash = el('div', 'aoa-layer aoa-flash', shk);

        document.body.appendChild(root);
        return { root, shk, red, spd, dust, fx, pans, shards, crk, spl, l1, l2, stamp, flash };
    }

    function playIntro() {
        try { sessionStorage.setItem(INTRO_KEY, '1'); } catch (e) { }
        const R = buildIntro();
        const W = innerWidth, H = innerHeight;
        let done = false, resolveDone;
        const finished = new Promise(r => { resolveDone = r; });
        const alive = () => !done;

        // Cover with the wipe, drop the intro layer, hand back to the site's own slam-in.
        async function finish() {
            if (done) return;
            done = true;
            removeEventListener('pointerdown', skip, true);
            removeEventListener('keydown', skip, true);
            sweep(true);
            await wait(200);
            R.root.remove();
            resolveDone();
        }
        function skip(e) {
            e.preventDefault();
            e.stopPropagation();
            finish();
        }
        addEventListener('pointerdown', skip, true);
        addEventListener('keydown', skip, true);

        (async () => {
            // 1. Black, then a white impact frame.
            R.flash.style.background = '#000';
            await wait(60); if (!alive()) return;
            R.flash.style.background = '#fff';
            kick(0.5, R.shk);
            await wait(50); if (!alive()) return;
            R.flash.style.background = 'transparent';

            // 2. Red floods in, then the brawl: dust cloud, slashes, bursts, spinning speed lines.
            R.red.animate([{ clipPath: 'polygon(0 0, 0 0, -30% 100%, -30% 100%)' }, { clipPath: 'polygon(0 0, 130% 0, 100% 100%, -30% 100%)' }],
                { duration: 90, easing: 'steps(3, end)', fill: 'forwards' });
            await wait(90); if (!alive()) return;
            R.spd.style.opacity = '1';
            const blobs = [];
            for (let k = 0; k < 11; k++) {
                const b = el('div', 'aoa-blob', R.dust), s = rnd(0.09, 0.17) * Math.min(W, H * 1.4);
                b.style.width = b.style.height = s + 'px';
                b.dataset.s = s;
                blobs.push(b);
            }
            ['★', '✦', '★', '✦', '★'].forEach(c => { const s = el('div', 'aoa-sym', R.dust); s.textContent = c; blobs.push(s); });
            kick(0.7, R.shk);
            const end = performance.now() + 700;
            const spread = Math.min(W, H) * 0.16;
            for (let n = 0; performance.now() < end; n++) {
                if (!alive()) return;
                blobs.forEach(b => {
                    const s = +b.dataset.s || 30, sym = !b.dataset.s, r = (sym ? rnd(1, 1.8) : rnd(0.1, 1)) * spread, a = rnd(0, Math.PI * 2);
                    b.style.transform = `translate(${(Math.cos(a) * r * 1.5 - s / 2).toFixed(0)}px, ${(Math.sin(a) * r - s / 2).toFixed(0)}px) scale(${rnd(0.85, 1.15).toFixed(2)}) rotate(${rnd(-30, 30).toFixed(0)}deg)`;
                });
                R.spd.style.transform = `rotate(${n * 7}deg) scale(${1 + (n % 2) * 0.04})`;
                slash(R.fx);
                if (n % 2 === 0) slash(R.fx);
                if (n % 3 === 0) {
                    burst(rnd(0.05, 0.95) * W, rnd(0.05, 0.95) * H, rnd(0.8, 1.4), Math.random() < 0.5 ? '#fff' : '#d30000', R.fx);
                    kick(0.25, R.shk);
                }
                await wait(50);
            }
            if (!alive()) return;

            // 3. The screen cracks into comic panels that fly apart.
            R.pans.classList.remove('aoa-hide');
            kick(0.6, R.shk);
            R.flash.style.background = '#fff';
            await wait(40); if (!alive()) return;
            R.flash.style.background = 'transparent';
            R.crk.querySelectorAll('polyline').forEach(l => l.animate([{ strokeDashoffset: 400 }, { strokeDashoffset: 0 }], { duration: 90, easing: 'steps(3, end)', fill: 'forwards' }));
            await wait(150); if (!alive()) return;
            R.crk.style.display = 'none';
            R.shards.forEach(p => {
                const dx = (p.dataset.cx - 50) * W / 70, dy = (p.dataset.cy - 50) * H / 45;
                p.animate([{ transform: 'none' }, { transform: `translate(${dx}px, ${dy}px) rotate(${rnd(-40, 40).toFixed(0)}deg) scale(1.1)` }],
                    { duration: 200, easing: 'cubic-bezier(0.5, 0, 0.9, 0.5)', fill: 'forwards' });
            });

            // 4. Name splash: ransom letters, then the stamp lands with a burst.
            R.spl.classList.remove('aoa-hide');
            R.pans.style.zIndex = '1';
            await wait(60); if (!alive()) return;
            const letters = [...ransom(R.l1, { palette: [0, 1, 3], minEm: 0.9, maxEm: 1.2 }), ...ransom(R.l2, { palette: [0, 1, 3], minEm: 0.9, maxEm: 1.2 })];
            slamLetters(letters, 0, 28);
            const stampAt = letters.length * 28 + 40;
            R.stamp.animate([{ scale: '3.2', opacity: 0 }, { scale: '0.9', opacity: 1, offset: 0.75 }, { scale: '1', opacity: 1 }],
                { duration: 140, delay: stampAt, easing: 'steps(4, end)', fill: 'backwards' });
            await wait(stampAt + 110); if (!alive()) return;
            R.pans.classList.add('aoa-hide');
            kick(0.75, R.shk);
            const sr = R.stamp.getBoundingClientRect();
            burst(sr.left + sr.width / 2, sr.top + sr.height / 2, 1.6, '#fff', R.fx);
            await wait(320); if (!alive()) return;
            finish();
        })();

        return finished;
    }

    function slash(host) {
        const d = el('div', 'aoa-slash', host), a = rnd(-70, 70) + (Math.random() < 0.5 ? 0 : 180);
        d.style.background = Math.random() < 0.7 ? '#000' : '#fff';
        d.style.transform = `translate(${rnd(-0.18, 0.18) * innerWidth | 0}px, ${rnd(-0.18, 0.18) * innerHeight | 0}px) rotate(${a | 0}deg)`;
        d.animate([
            { clipPath: 'polygon(0 50%, 0 50%, 0 50%)' },
            { clipPath: 'polygon(0 50%, 100% 0, 100% 100%)', offset: 0.35 },
            { clipPath: 'polygon(100% 50%, 100% 0, 100% 100%)' }
        ], { duration: 150, easing: 'steps(5, end)' }).onfinish = () => d.remove();
    }

    window.Juice = { reduced, setMotion, kick, burst, sweep, jag, ransom, slamLetters, shouldPlayIntro, playIntro };
})();
