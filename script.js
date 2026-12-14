const infoData = {
    skills: {
        title: "DEVELOPER SKILLS & TOOLS",
        categories: [
            { name: "Game Engines", techs: ["Unity (URP/HDRP)", "Unreal Engine"] },
            { name: "Programming", techs: ["C#", "C++", "JavaScript", "TypeScript", "HTML5", "CSS3"] },
            { name: "Core Expertise", techs: ["AI Programming", "AI Workflows", "Gameplay Systems", "Physics", "Animation Systems", "UI Dev"] },
            { name: "Optimization", techs: ["Memory Profiling", "Object Pooling", "Garbage Collection Management", "Draw Call Reduction"] },
            { name: "DevOps & Version Control", techs: ["Git", "Perforce", "Fork", "Bitbucket", "GitHub Desktop", "CLI", "Steam Deployment"] },
            { name: "Project Tools", techs: ["Jira", "Notion", "ClickUp", "HackNPlan"] },
            { name: "AI Models", techs: ["Claude", "Gemini", "ChatGPT"] }
        ]
    },
    contact: {
        email: "vincentgabriel.rabot@gmail.com",
        linkedin: "https://www.linkedin.com/in/vgvrabs/",
        github: "https://github.com/vnrabot",
        // Google Calendar appointment schedule link (Calendar > booking page > Share > Copy link).
        // Leave empty to hide the BOOK A CALL row.
        booking: "https://calendar.app.google/AbVF4GqjrS4bCfNA9"
    }
};

// Add `highlights` (what YOU built) and `url` (store/Steam page) to any project.
const projectData = {
    gow: {
        title: "God of War: Sons of Sparta",
        video: "https://www.youtube-nocookie.com/embed/eFhOo6NTt70",
        desc: "2D Metroidvania prequel developed with Mega Cat Studios. Explores the Agoge training of Kratos and Deimos in Laconia. First Greek-era entry since 2013, bridging the gap before 'Ascension'",
        platform: "PS5",
        role: "Gameplay Engineer",
        stack: ["C#", "Unity"],
        highlights: [
            "Built the Settings and Accessibility systems.",
            "Implemented gameplay features, including Campfire Events.",
            "Developed workflow and pipeline improvements for the team."
        ],
        url: "https://www.playstation.com/en-us/games/god-of-war-sons-of-sparta/",
        store: "PLAYSTATION STORE"
    },
    fnaf: {
        title: "Five Nights at Freddy's: Into the Pit",
        video: "https://www.youtube-nocookie.com/embed/2pTYUVB6-zM",
        desc: "Chronological stealth-horror. Solve temporal puzzles across multiple eras while evading a persistent, evolving threat. High-stakes survival mechanics where player choices impact secondary character outcomes.",
        platform: "PC",
        role: "Platform Engineer",
        stack: ["DevOps", "Unity", "C#"],
        highlights: [
            "Handled platform engineering for the Steam Deck release.",
            "Playtested builds to catch and report issues.",
            "Implemented workflow and pipeline improvements."
        ],
        url: "https://store.steampowered.com/app/2638370/Five_Nights_at_Freddys_Into_the_Pit/",
        store: "STEAM"
    },
    wq: {
        title: "WrestleQuest",
        video: "https://www.youtube-nocookie.com/embed/nA2G7ClUyG8",
        desc: "TAG TEAM WITH DESTINY! Pro wrestling and RPG fantasy collide in the ultimate pixel powered adventure. “Macho Man” Randy Savage and tons of other icons offer guidance as you powerbomb your way to glory beyond the ring. This hero’s journey ain’t just an epic quest, it’s WRESTLEQUEST!",
        platform: "PC",
        role: "Game Engineer",
        stack: ["Unity", "C#"],
        highlights: [
            "Implemented dynamic shadows.",
            "Integrated assets into the game engine.",
            "Fixed bugs and playtested builds.",
            "Served as Steam release engineer."
        ],
        url: "https://store.steampowered.com/app/1867510/WrestleQuest/",
        store: "STEAM"
    },
    so: {
        title: "Stressed Out",
        video: "https://www.youtube-nocookie.com/embed/miwb-MI3W8w",
        desc: "Be a college student in the Philippines during the pandemic. Full of stressful and whacky scenarios, enjoy (or rage) as you go through your days as a full-time student stuck at home!",
        platform: "PC",
        role: "Game Engineer",
        stack: ["Unity", "C#"],
        highlights: [
            "Handled UI integration across the game.",
            "Built mini-games, including Woogle Docs (a typing game) and a bullet hell game."
        ],
        url: "https://senshilabs.itch.io/stressed-out",
        store: "ITCH.IO"
    },
    fth: {
        title: "Fill This Hole",
        video: "",
        images: [
            "https://play-lh.googleusercontent.com/PMBULRV_Gw3cb_FgiAqyYBN6uw9Nv9KwrGZEV6YAXEhfftKpQFm00dfjJTAHVTjCwxkSHjJAVL53zJarBI0dDw=w540",
            "https://play-lh.googleusercontent.com/3EYFfMTpP3MiA2nRXoI_sTSuSP9ZV1D-q_0d5ss1i5cupDVFpJtKqRP40oyEKoFXZaMWqkOsffsAV4s9NptyBA=w540",
            "https://play-lh.googleusercontent.com/BfETwp8A1oZQkYoQJhZtyc_3nYXd0iITk76wwh6igEvZCErb77ajAUY_jQHm--tDq7H9r4RTCJmozwmAFAgdlg=w540",
            "https://play-lh.googleusercontent.com/Zr_BdFxeT6KRd1SzXTpGt0naylhZKo0t51yLqjwPxwplO1iJKBmRy9GIsGLxo1Gdty6RExD-pju5m4iitixvaQ=w540",
            "https://play-lh.googleusercontent.com/nt-apPpmqUMw9FrWGZjkPSiOspZQcE74rHiaBe4r8XTR4VPZdtc5dBhsq-T2gVHCdoFEBfT-KPH7Ca3gVVhnsFU=w540"
        ],
        desc: "A satisfying black hole puzzle game for Android. Guide a hungry hole around each level, swallow objects to grow bigger, and clear the board before time runs out.",
        platform: "ANDROID",
        role: "Unity Developer",
        stack: ["Unity", "C#"],
        highlights: [
            "Implemented Treasure Rush, a progression reward system.",
            "Reworked the Daily Prize system.",
            "Fixed bugs across the game."
        ],
        url: "https://play.google.com/store/apps/details?id=com.BountifulGames.FillThisHole",
        store: "GOOGLE PLAY"
    },
    bsi: {
        title: "Blockstone Island",
        video: "",
        images: [
            "https://play-lh.googleusercontent.com/ZhktZZGgyKQ-gURW6P4Dwq64Zd7bsj6wO-wRmOqIpcMdAQsqr-1QD1IFM354ACk73yB1PCR1HUnW6jlVhEaMORU=w540",
            "https://play-lh.googleusercontent.com/dX36vd8WcdK2Tmuae2K0kO920pBXQFUwnHF4aVTslwTcbYmeVTouAlogRdEEypv6taEON8ekFIKqBDrptWcx=w540",
            "https://play-lh.googleusercontent.com/vsV7grONaefMbFW-f6mLNX1LPANnazO92BqjlWcNMjLXWvCqqLruDpY7kctvC5MaTTKD5pt07p6js6eDyFHI=w540",
            "https://play-lh.googleusercontent.com/pkeg1gvUwQ3jktl7hS0jw1mm5m-HN6fi9Z0r67yIWZUG_S_Y00gMgpFUnqAg6sM65Y2CJLVOmA6VV8Nc8cT7gQ=w540",
            "https://play-lh.googleusercontent.com/yf6oZayQHKgab11OuS4qsE4kB09hqz1TpXp05nS5dD4pxwCFA8yTA0knlzv3wi45LGdeo_KuhtZRPpMssUZA=w540"
        ],
        desc: "A relaxing block puzzle adventure for Android. Clear puzzles to rebuild a village on a lost island, meet its shipwrecked survivors, and uncover the island's secrets.",
        platform: "ANDROID",
        role: "Unity Developer",
        stack: ["Unity", "C#"],
        highlights: [
            "Implemented booster reminders.",
            "Worked on tasks across the UI overhaul.",
            "Fixed bugs across the game."
        ],
        url: "https://play.google.com/store/apps/details?id=com.bountiful.blockstone",
        store: "GOOGLE PLAY"
    }
};

const $ = (id) => document.getElementById(id);
const thumb = (p) => p.video ? 'https://i.ytimg.com/vi/' + p.video.split('/embed/')[1] + '/hqdefault.jpg' : ((p.images && p.images[0]) || '');
const overlay = $('popup-overlay');
const content = $('popup-content');
let lastTrigger = null;
let currentProject = null;
let briefingTimer = null;
let slideTimer = null;
let closing = false;
// Motion: one source of truth, <html data-motion> set by juice.js (falls back to the OS setting).
const isReduced = () => {
    const m = document.documentElement.dataset.motion;
    return m ? m === 'reduced' : window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

function restart(el, cls) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
}
// Juice helpers live in juice.js; fall back to the old single wipe and no-ops if it failed to load.
const J = window.Juice || {
    kick() { }, burst() { }, sweep() { restart($('sweep'), 'run'); }, jag() { return ''; },
    ransom() { return []; }, slamLetters() { }, shouldPlayIntro() { return false; }, setMotion() { }
};
const sweep = () => J.sweep();

/* ---------- Sound effects (opt-in, no music) ----------
   Two families, three variations each (Mixkit, free licence, no attribution needed).
   Each play picks a random variation (never the same one twice in a row) plus ±5% pitch,
   so repeated clicks don't sound mechanical. Clips are capped at SFX_MAX with a short fade.
   Local copies in assets/sfx/ play through Web Audio (no lag, can overlap); until they exist,
   the Mixkit previews stream as a fallback. Audio only starts from a user gesture (autoplay policy). */
const MIXKIT = (id) => `https://assets.mixkit.co/active_storage/sfx/${id}/${id}-preview.mp3`;
const SFX = {
    move: [['assets/sfx/move-1.mp3', 237], ['assets/sfx/move-2.mp3', 1117], ['assets/sfx/move-3.mp3', 3124]],
    confirm: [['assets/sfx/confirm-1.mp3', 2568], ['assets/sfx/confirm-2.mp3', 2567], ['assets/sfx/confirm-3.mp3', 2573]]
};
const SFX_MAX = 0.4;
const SFX_VOL = 0.4;
let soundOn = false;
let actx = null;
const sfxBuf = { move: [], confirm: [] };
const sfxEl = { move: [], confirm: [] };
const lastPick = {};

function initAudio() {
    if (actx) {
        if (actx.state === 'suspended') actx.resume();
        return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    actx = new AC();
    Object.entries(SFX).forEach(([family, list]) => list.forEach(([url], i) => {
        fetch(url)
            .then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status))
            .then(data => actx.decodeAudioData(data))
            .then(buf => { sfxBuf[family][i] = buf; })
            .catch(() => { });
    }));
}

function pickVariation(family) {
    const n = SFX[family].length;
    let i = Math.floor(Math.random() * n);
    if (n > 1 && i === lastPick[family]) i = (i + 1 + Math.floor(Math.random() * (n - 1))) % n;
    lastPick[family] = i;
    return i;
}

// family: 'move' (hover, arrows, list steps) or 'confirm' (open, press, links). rate < 1 plays lower (close/back).
function playSfx(family, rate = 1) {
    if (!soundOn || !SFX[family]) return;
    const i = pickVariation(family);
    const pitch = rate * (0.95 + Math.random() * 0.1);
    const buf = sfxBuf[family][i];
    if (actx && buf) {
        if (actx.state === 'suspended') actx.resume();
        const src = actx.createBufferSource();
        const gain = actx.createGain();
        const t = actx.currentTime;
        src.buffer = buf;
        src.playbackRate.value = pitch;
        gain.gain.setValueAtTime(SFX_VOL, t);
        gain.gain.setValueAtTime(SFX_VOL, t + SFX_MAX - 0.06);
        gain.gain.linearRampToValueAtTime(0, t + SFX_MAX);
        src.connect(gain).connect(actx.destination);
        src.start(t, 0, SFX_MAX);
        return;
    }
    // Fallback: stream the Mixkit preview.
    let a = sfxEl[family][i];
    if (!a) a = sfxEl[family][i] = new Audio(MIXKIT(SFX[family][i][1]));
    a.volume = SFX_VOL;
    a.preservesPitch = false;
    a.playbackRate = pitch;
    a.currentTime = 0;
    a.play().catch(() => { });
    clearTimeout(a._stop);
    a._stop = setTimeout(() => a.pause(), SFX_MAX * 1000);
}

function setSound(on) {
    soundOn = on;
    const btn = $('sound-toggle');
    btn.textContent = on ? 'SOUND: ON' : 'SOUND: OFF';
    btn.setAttribute('aria-pressed', String(on));
    try { localStorage.setItem('sound', on ? '1' : '0'); } catch (e) { }
}

/* ---------- Haptics ----------
   A short buzz on presses (Chromium on Android; other browsers ignore it). Off in REDUCED motion. */
function buzz(ms) {
    if (isReduced() || !navigator.vibrate || !matchMedia('(pointer: coarse)').matches) return;
    try { navigator.vibrate(ms); } catch (e) { }
}

/* ---------- Popup ---------- */
function tags(list) {
    return list.map(t => `<span class="red-tag">${t}</span>`).join('');
}

// Calling card rows: each whole row is the link.
function cardRows() {
    const c = infoData.contact;
    const row = (label, href, text, extra = '') => `
        <a class="card-row" href="${href}"${extra}><b>${label}</b><span>${text}</span></a>`;
    const ext = ' target="_blank" rel="noopener noreferrer"';
    // Book a call gets its own big button (offset from the list so it reads as the main action).
    const cta = c.booking ? `
        <a class="card-cta" href="${c.booking}"${ext}>
            <span class="cta-star" aria-hidden="true">★</span>
            <span class="cta-text"><strong>BOOK A CALL</strong><small>Pick a time on my calendar</small></span>
            <span class="cta-go" aria-hidden="true">GO ▶</span>
        </a>` : '';
    return `${cta}<div class="card-rows">
        ${row('EMAIL', 'mailto:' + c.email, c.email)}
        ${row('LINKEDIN', c.linkedin, c.linkedin.replace('https://www.', ''), ext)}
        ${row('GITHUB', c.github, c.github.replace('https://', ''), ext)}
        ${row('RÉSUMÉ', 'assets/Vincent-Rabot-Resume.pdf', 'Download PDF', ' download')}
    </div>`;
}

const ABOUT_FACTS = ['LOC: PHILIPPINES', 'RANK: MID-LEVEL', 'STATUS: ACTIVE'];

// About: the quick-facts as slanted rows (first one highlighted, highlight follows the pointer).
function factRows(list) {
    return `<ul class="fact-rows">${list.map((t, i) => `<li${i === 0 ? ' class="on"' : ''}>${t}</li>`).join('')}</ul>`;
}

const views = {
    about: () => `
        <h2 class="p5-title" id="popup-heading">PHANTOM PROFILE</h2>
        <div class="mission-container">
            <div class="intel-pane">
                <h3 class="intel-title">VINCENT GABRIEL V. RABOT</h3>
                <p class="intel-desc">Game Developer operating at the intersection of high-fidelity gameplay and clean architecture. With nearly 4 years of professional experience, I specialize in translating complex mechanics into seamless player experiences. My approach combines the rigor of C++/C# systems with the agility of AI-assisted coding, including AI-run worktrees for investigation and code review, to build gameplay that is both performant and polished. From optimizing memory profiling in Unity to architecting robust AI behaviors, I solve technical puzzles with the precision of a phantom.</p>
                ${factRows(ABOUT_FACTS)}
            </div>
        </div>`,

    projects: () => `
        <h2 class="p5-title" id="popup-heading">MISSION LOG</h2>
        <div class="mission-container projects-view">
            <ul class="mission-list">
                <li class="mission-marker" id="mission-marker" aria-hidden="true"><span>★</span></li>
                ${Object.entries(projectData).map(([key, p]) =>
                    `<li><button type="button" class="mission-btn" data-project="${key}"><span class="mission-badge" aria-hidden="true">${key.toUpperCase()}</span><span>${p.title}</span></button></li>`).join('')}
                <li class="scroll-cue list-cue" aria-hidden="true"><span>&#9660; MORE</span></li>
            </ul>
            <div class="intel-pane">
                <div class="pv-wrap">
                    <div class="video-preview" id="video-container"></div>
                    <div class="pv-slab"></div>
                    <div class="pv-slab pv-slab-b"></div>
                </div>
                <h3 class="intel-title" id="proj-title"></h3>
                <p class="intel-desc" id="proj-desc"></p>
                <div class="stack-icons" id="tech-stack"></div>
                <ul class="highlights" id="proj-highlights"></ul>
                <a class="project-link" id="proj-link" target="_blank" rel="noopener noreferrer" hidden>VIEW GAME</a>
                <div class="scroll-cue" aria-hidden="true"><span>&#9660; MORE</span></div>
            </div>
        </div>`,

    skills: () => `
        <h2 class="p5-title" id="popup-heading">${infoData.skills.title}</h2>
        <div class="mission-container">
            <div class="skills-grid">
                ${infoData.skills.categories.map(cat => `
                    <div class="skill-group">
                        <div class="category-header">${cat.name}</div>
                        <div class="tag-container">${tags(cat.techs)}</div>
                    </div>`).join('')}
            </div>
        </div>`,

    contact: () => `
        <div class="calling-card" id="calling-card">
            <h2 class="p5-title" id="popup-heading">CALLING CARD</h2>
            <p class="card-msg">Open to game programming roles and collaborations. The fastest way to reach me is email.</p>
            ${cardRows()}
        </div>`
};

let opening = false;
const popupWindow = () => overlay.querySelector('.popup-window');

// The wipe starts now; the popup appears once the slabs cover the screen (~200ms).
function showPopup(type, trigger) {
    if (!views[type]) return;
    lastTrigger = trigger || document.activeElement;
    closing = false;
    opening = true;
    sweep();
    setTimeout(() => {
        opening = false;
        content.innerHTML = views[type]();
        popupWindow().classList.toggle('card-mode', type === 'contact');
        overlay.style.display = 'flex';
        // Initial focus follows what each popup is for, so the arrow keys work straight away:
        // projects -> the selected project, contact -> BOOK A CALL (the main action),
        // about/skills -> the content area itself, so arrows / Page Up/Down / Space scroll it.
        content.toggleAttribute('tabindex', type === 'about' || type === 'skills');
        if (content.hasAttribute('tabindex')) content.tabIndex = 0;
        if (type === 'projects') {
            updateBriefing('gow', true);
            document.querySelector('.active-mission .mission-btn').focus({ preventScroll: true });
        } else if (type === 'contact') {
            content.querySelector('.card-cta, .card-row').focus({ preventScroll: true });
        } else {
            content.focus({ preventScroll: true });
        }
        buildIn();
    }, isReduced() ? 0 : 200);
}

// Popup builds in steps: window lands, title letters slam in, content cascades.
// Uses the individual translate/scale properties so elements keep their own CSS skew/rotation.
function buildIn() {
    const card = $('calling-card');
    // On the red card, skip red letter boxes so the title stays readable.
    const letters = J.ransom($('popup-heading'), card ? { palette: [0, 1, 3] } : {});
    if (isReduced()) {
        // Reduced: keep the look, drop the movement. Quick fade plus a soft letter stagger.
        popupWindow().animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: 'ease-out' });
        letters.forEach((sp, i) => sp.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 100, delay: i * 15, fill: 'backwards' }));
        return;
    }
    if (card) { throwCard(card, letters); return; }
    popupWindow().animate([
        { translate: '-90px 0', rotate: '-7deg', scale: '0.88' },
        { translate: '6px 0', rotate: '1deg', scale: '1.01', offset: 0.7 },
        { translate: '0 0', rotate: '0deg', scale: '1' }
    ], { duration: 220, easing: 'ease-out' });
    J.slamLetters(letters, 90, 22);
    content.querySelectorAll('.mission-list li:not(.mission-marker):not(.scroll-cue), .skill-group, .fact-rows li, .intel-pane > :not(.pv-wrap):not(.scroll-cue)')
        .forEach((el, i) => el.animate([{ translate: '-50px 0', opacity: 0 }, { translate: '0 0', opacity: 1 }],
            { duration: 160, delay: 160 + Math.min(i, 12) * 35, easing: 'cubic-bezier(0.2, 1.3, 0.4, 1)', fill: 'backwards' }));
    J.kick(0.5, document.querySelector('.p5-container'));
}

// Calling card: spins in from the top-left, lands with a shake and a burst, then the rows slide in.
function throwCard(card, letters) {
    card.animate([
        { transform: 'perspective(900px) translate(-260px, -220px) rotateY(360deg) rotate(-40deg) scale(0.4)' },
        { transform: 'perspective(900px) translate(0, 0) rotateY(0deg) rotate(-2deg) scale(1.06)', offset: 0.8 },
        { transform: 'perspective(900px) rotate(-4deg) scale(1)' }
    ], { duration: 420, easing: 'cubic-bezier(0.15, 0.7, 0.3, 1)' });
    J.slamLetters(letters, 420, 22);
    card.querySelectorAll('.card-msg, .card-cta, .card-row').forEach((el, i) => el.animate(
        [{ translate: '-60px 0', opacity: 0 }, { translate: '0 0', opacity: 1 }],
        { duration: 150, delay: 520 + i * 45, easing: 'cubic-bezier(0.2, 1.3, 0.4, 1)', fill: 'backwards' }));
    setTimeout(() => {
        if (!card.isConnected) return;
        const r = card.getBoundingClientRect();
        J.kick(0.6, document.querySelector('.p5-container'));
        buzz(20);
        J.burst(r.right - r.width * 0.15, r.top + 20, 1.4);
    }, 340);
}

function hidePopup() {
    if (closing || overlay.style.display !== 'flex') return;
    closing = true;
    playSfx('move', 0.75);
    if (isReduced()) {
        popupWindow().animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: 'forwards' });
    } else {
        popupWindow().animate([{ translate: '0 0', rotate: '0deg', opacity: 1 }, { translate: '150px 0', rotate: '6deg', opacity: 0 }],
            { duration: 160, easing: 'cubic-bezier(0.6, 0, 0.9, 0.4)', fill: 'forwards' });
    }
    sweep();
    setTimeout(finishClose, isReduced() ? 120 : 200);
}

function finishClose() {
    if (!closing) return;
    popupWindow().getAnimations().forEach(a => a.cancel());
    clearTimeout(briefingTimer);
    clearInterval(slideTimer);
    currentProject = null;
    overlay.style.display = 'none';
    content.innerHTML = '';
    closing = false;
    if (lastTrigger && lastTrigger.focus) lastTrigger.focus();
}

/* ---------- Project briefing ---------- */
function showCard(container, data) {
    container.style.backgroundImage = 'none';
    container.innerHTML = `<div class="video-card"><span>ANDROID</span><strong>${data.title}</strong></div>`;
}

// Screenshot collection for the mobile games: portrait shots side by side, as many as fit.
// Falls back to the title card if the images fail to load.
function showSlides(container, data) {
    container.classList.add('slides');
    container.style.backgroundImage = '';
    container.innerHTML = `<div class="slide-strip">${data.images.map(src => `<img src="${src}" alt="${data.title} screenshot">`).join('')}</div>`;
    const imgs = [...container.querySelectorAll('.slide-strip img')];
    const gap = 8;
    const fit = Math.max(1, Math.floor((container.clientWidth - 16 + gap) / (imgs[0].offsetWidth + gap)));
    imgs.slice(fit).forEach(im => im.remove());
    imgs[0].addEventListener('error', () => { container.classList.remove('slides'); showCard(container, data); });
}

function updateBriefing(key, immediate) {
    const data = projectData[key];
    if (!data || key === currentProject) return;
    currentProject = key;

    let picked = null;
    document.querySelectorAll('.mission-btn').forEach(b => {
        const on = b.dataset.project === key;
        b.parentElement.classList.toggle('active-mission', on);
        b.setAttribute('aria-current', String(on));
        if (on) picked = b;
    });
    if (picked) pickMission(picked, immediate);

    const render = () => {
        const container = $('video-container');
        if (!container || currentProject !== key) return;

        $('proj-title').textContent = data.title;
        $('proj-desc').textContent = data.desc;
        $('tech-stack').innerHTML = (data.platform ? `<span class="platform-tag">${data.platform}</span>` : '') + `<span class="role-tag">${data.role}</span>` + tags(data.stack);
        $('proj-highlights').innerHTML = (data.highlights || []).map(h => `<li>${h}</li>`).join('');
        if (!immediate && !isReduced()) stampDetails();
        const pane = document.querySelector('.projects-view .intel-pane');
        if (pane) pane.scrollTop = 0;
        requestAnimationFrame(updateScrollCue);

        const link = $('proj-link');
        link.hidden = !data.url;
        if (data.url) {
            link.href = data.url;
            link.textContent = data.store ? 'VIEW ON ' + data.store : 'VIEW GAME';
        }

        clearInterval(slideTimer);
        container.classList.remove('slides');
        if (data.video) {
            // Striped title card first; the heavy iframe loads after a short dwell or on click.
            container.style.backgroundImage = 'none';
            container.innerHTML = `<div class="video-card"><strong></strong></div><button type="button" class="trailer-btn">&#9654; LOAD TRAILER</button>`;
            container.querySelector('.video-card strong').textContent = data.title;
            container.querySelector('.trailer-btn').addEventListener('click', () => loadTrailer(container, key));
            briefingTimer = setTimeout(() => loadTrailer(container, key), 500);
        } else if (data.images && data.images.length) {
            showSlides(container, data);
        } else {
            showCard(container, data);
        }
    };

    // Switching projects: red and black slabs sweep the preview, content swaps while it's covered.
    clearTimeout(briefingTimer);
    if (immediate || isReduced()) { render(); return; }
    slabWipe();
    J.kick(0.18, document.querySelector('.p5-container'));
    briefingTimer = setTimeout(render, 120);
}

// Scroll cue: "MORE" at the bottom while the project list or the details pane has content
// below the fold, a top shadow once scrolled. Classes are toggled from JS so it works in every browser.
function updateScrollCue() {
    document.querySelectorAll('.projects-view .intel-pane, .projects-view .mission-list').forEach(el => {
        el.classList.toggle('can-scroll-down', el.scrollHeight - el.clientHeight - el.scrollTop > 4);
        el.classList.toggle('scrolled-down', el.scrollTop > 4);
    });
}
// scroll and load don't bubble, so listen in the capture phase.
content.addEventListener('scroll', (e) => {
    const c = e.target.classList;
    if (c && (c.contains('intel-pane') || c.contains('mission-list'))) updateScrollCue();
}, true);
content.addEventListener('load', updateScrollCue, true);
window.addEventListener('resize', updateScrollCue);

const SLAB = ['polygon(-20% 0, -20% 0, -40% 100%, -40% 100%)', 'polygon(-20% 0, 120% 0, 100% 100%, -40% 100%)', 'polygon(120% 0, 120% 0, 100% 100%, 100% 100%)'];
function slabWipe() {
    document.querySelectorAll('.pv-slab').forEach((s, n) => {
        s.getAnimations().forEach(a => a.cancel());
        s.animate([{ clipPath: SLAB[0] }, { clipPath: SLAB[1], offset: 0.45 }, { clipPath: SLAB[2] }],
            { duration: 260, delay: n * 35, easing: 'cubic-bezier(0.7, 0, 0.3, 1)' });
    });
}

// Tags stamp in one by one; highlights slide in.
function stampDetails() {
    document.querySelectorAll('#tech-stack > span').forEach((t, n) => t.animate(
        [{ scale: '1.9', opacity: 0 }, { scale: '0.94', opacity: 1, offset: 0.7 }, { scale: '1', opacity: 1 }],
        { duration: 130, delay: 30 + n * 40, easing: 'steps(3, end)', fill: 'backwards' }));
    document.querySelectorAll('#proj-highlights li, #proj-desc, #proj-link').forEach((el, n) => el.animate(
        [{ translate: '-24px 0', opacity: 0 }, { translate: '0 0', opacity: 1 }],
        { duration: 140, delay: 120 + n * 40, easing: 'cubic-bezier(0.2, 1.3, 0.4, 1)', fill: 'backwards' }));
}

// Mission list: new jagged shape, star marker steps to the item, small punch.
function pickMission(btn, immediate) {
    btn.style.setProperty('--cp', J.jag());
    const marker = $('mission-marker');
    const li = btn.parentElement;
    if (!marker) return;
    const to = `translate(0, ${Math.round(li.offsetTop + li.offsetHeight / 2 - 12)}px)`;
    if (!immediate) { playSfx('move'); buzz(6); }
    if (!immediate && !isReduced() && marker.dataset.t) {
        marker.animate([{ transform: marker.dataset.t }, { transform: to }], { duration: 90, easing: 'steps(3, end)' });
        btn.animate([{ translate: '10px 0', scale: '1.06' }, { translate: '-2px 0', scale: '1', offset: 0.6 }, { translate: '0 0', scale: '1' }],
            { duration: 150, easing: 'cubic-bezier(0.2, 1.4, 0.4, 1)' });
    }
    marker.style.transform = to;
    marker.dataset.t = to;
}

function loadTrailer(container, key) {
    clearTimeout(briefingTimer);
    const data = projectData[key];
    if (!container.isConnected || currentProject !== key || container.querySelector('iframe')) return;
    container.innerHTML = `
        <iframe title="${data.title} trailer"
            src="${data.video}?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0"
            allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        <div class="video-overlay"></div>`;
}

/* ---------- Wiring ---------- */
const bodyPulse = (on) => document.body.classList.toggle('bg-pulse', on);

const menuBtns = [...document.querySelectorAll('.p5-btn')];
const marker = $('menu-marker');
let sel = 0;

// One item is always selected, like the game menu; the star cursor follows it.
function select(i, focus) {
    const next = (i + menuBtns.length) % menuBtns.length;
    const changed = next !== sel;
    sel = next;
    menuBtns.forEach((b, n) => b.classList.toggle('selected', n === sel));
    const b = menuBtns[sel];
    if (changed || !panelKey) menuDetails(b);
    // New jagged highlight shape each time an item is selected.
    if (changed || !b.style.getPropertyValue('--cp')) b.style.setProperty('--cp', J.jag());
    // Instant swap plus a short overshoot punch (ends on the .selected transform).
    if (changed && !isReduced() && b.animate) {
        const t = 'skewX(-20deg) ';
        b.animate([{ transform: t + 'scale(1.25)' }, { transform: t + 'scale(1.05)', offset: 0.6 }, { transform: t + 'scale(1.1)' }],
            { duration: 150, easing: 'cubic-bezier(0.2, 1.4, 0.4, 1)' });
    }
    marker.style.transform = `translate(${Math.max(0, b.offsetLeft - 56)}px, ${b.offsetTop + b.offsetHeight / 2 - 24}px)`;
    if (focus) b.focus({ preventScroll: true });
}

menuBtns.forEach((btn, i) => {
    btn.addEventListener('mouseenter', () => { if (sel !== i) playSfx('move'); select(i); bodyPulse(true); });
    btn.addEventListener('focus', () => { select(i); bodyPulse(btn.matches(':focus-visible')); });
    btn.addEventListener('blur', () => bodyPulse(false));
    btn.addEventListener('click', (e) => {
        if (opening || overlay.style.display === 'flex') return;
        playSfx('confirm');
        bodyPulse(false);
        opening = true;
        setTimeout(() => showPopup(btn.dataset.popup, btn), confirmBeat(btn, e));
    });
});

// Confirm beat: squash, ~70ms white impact frame (hit-stop), starburst at the click point, small shake.
// Returns how long to hold before the wipe starts.
function confirmBeat(btn, e) {
    if (isReduced()) return 0;
    const r = btn.getBoundingClientRect();
    const fromKeyboard = !e || e.detail === 0;
    J.burst(fromKeyboard ? r.left + r.width / 2 : e.clientX, fromKeyboard ? r.top + r.height / 2 : e.clientY, 1);
    btn.animate([{ scale: '0.88' }, { scale: '1' }], { duration: 100, easing: 'cubic-bezier(0.2, 1.4, 0.4, 1)' });
    btn.classList.add('flash');
    setTimeout(() => btn.classList.remove('flash'), 70);
    J.kick(0.35, document.querySelector('.p5-container'));
    buzz(12);
    return 70;
}

/* ---------- Title screen ----------
   Ransom-note name (re-shuffles only when hovered: nothing on the menu animates on a timer
   except the star and the clock), Manila date/time badge, description bar, side panel. */
const nameParts = [...document.querySelectorAll('.glitch-text .nm')];
function shuffleName(animate) {
    const letters = nameParts.flatMap(el => J.ransom(el, { palette: [0, 1, 2, 3], minEm: 1, maxEm: 1, random: true }));
    if (animate) J.slamLetters(letters, 0, 18);
}
shuffleName(false);
let lastShuffle = 0;
document.querySelector('.glitch-text').addEventListener('mouseenter', () => {
    const now = performance.now();
    if (now - lastShuffle < 800) return;
    lastShuffle = now;
    shuffleName(!isReduced());
});

function updateHud() {
    const now = new Date();
    const f = (o) => new Intl.DateTimeFormat('en-US', Object.assign({ timeZone: 'Asia/Manila' }, o)).format(now);
    $('hud-day').textContent = f({ day: 'numeric' });
    $('hud-wd').textContent = f({ weekday: 'short' }).toUpperCase();
    $('hud-mo').textContent = f({ month: 'short' }).toUpperCase();
    $('hud-tm').textContent = 'MANILA ' + f({ hour: 'numeric', minute: '2-digit' });
}
updateHud();
setInterval(updateHud, 30000);

const bookChip = $('book-chip');
if (infoData.contact.booking) {
    bookChip.href = infoData.contact.booking;
    bookChip.hidden = false;
    bookChip.addEventListener('mouseenter', () => setBar('BOOK A CALL', 'Grab a slot on my calendar'));
    bookChip.addEventListener('mouseleave', () => menuDetails(menuBtns[sel], true));
}

function setBar(label, text) {
    $('bar-label').textContent = label;
    const t = $('bar-text');
    t.textContent = text;
    if (!isReduced()) t.animate([{ translate: '-30px 0', opacity: 0 }, { translate: '0 0', opacity: 1 }], { duration: 140, easing: 'steps(3, end)' });
}

// Side panel content per menu item (all from the site's own data).
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const panels = {
    about: () => `
        <span class="pn-label">PHANTOM PROFILE</span>
        <strong class="pn-big">VINCENT GABRIEL V. RABOT</strong>
        <div class="pn-rows">${ABOUT_FACTS.map((t, i) => `<span${i === 0 ? ' class="on"' : ''}>${t}</span>`).join('')}</div>
        <span class="pn-stamp">NEARLY 4 YRS PRO</span>`,
    projects: () => {
        const p = projectData.gow;
        return `
        <span class="pn-label">FEATURED MISSION</span>
        <div class="pn-thumb"><img src="${thumb(p)}" alt="" loading="lazy"><strong>${esc(p.title)}</strong></div>
        <div class="pn-tags"><span class="platform-tag">${p.platform}</span><span class="role-tag">${p.role.toUpperCase()}</span></div>
        <span class="pn-stamp">${Object.keys(projectData).length} PROJECTS</span>`;
    },
    skills: () => `
        <span class="pn-label">SKILL SET</span>
        <strong class="pn-big">MAIN LOADOUT</strong>
        <div class="pn-skills">${['UNITY', 'C#', 'C++', 'GAMEPLAY SYSTEMS', 'OPTIMIZATION'].map(t => `<span>${t}</span>`).join('')}</div>`,
    contact: () => `
        <span class="pn-label">CALLING CARD</span>
        <strong class="pn-big">LET'S TALK</strong>
        <div class="pn-mini">
            <span class="pn-email">${esc(infoData.contact.email)}</span>
            ${infoData.contact.booking ? `<a class="pn-book" href="${infoData.contact.booking}" target="_blank" rel="noopener noreferrer">★ BOOK A CALL</a>` : ''}
        </div>`
};

let panelKey = null;
let panelTimer = null;
function fillPanel(key) {
    const body = $('panel-body');
    body.innerHTML = panels[key]();
    body.querySelectorAll('.pn-thumb img').forEach(img => img.addEventListener('error', () => img.remove()));
    if (isReduced()) return;
    [...body.children].forEach((c, n) => c.animate([{ translate: '-24px 0', opacity: 0 }, { translate: '0 0', opacity: 1 }],
        { duration: 130, delay: n * 35, easing: 'cubic-bezier(0.2, 1.3, 0.4, 1)', fill: 'backwards' }));
    body.querySelectorAll('.pn-stamp, .pn-skills span, .pn-tags span').forEach((s, n) => s.animate(
        [{ scale: '1.9', opacity: 0 }, { scale: '0.94', opacity: 1, offset: 0.7 }, { scale: '1', opacity: 1 }],
        { duration: 130, delay: 140 + n * 40, easing: 'steps(3, end)', fill: 'backwards' }));
}

// Bar updates at once; the panel waits ~80ms so a fast sweep down the menu doesn't flicker.
function menuDetails(btn, barOnly) {
    if (!btn) return;
    setBar(btn.textContent, btn.dataset.desc || '');
    if (barOnly) return;
    const key = btn.dataset.popup;
    if (key === panelKey) return;
    clearTimeout(panelTimer);
    const first = panelKey === null;
    panelKey = key;
    if (first || isReduced()) { fillPanel(key); return; }
    panelTimer = setTimeout(() => {
        document.querySelectorAll('.panel-slab').forEach((s, n) => {
            s.getAnimations().forEach(a => a.cancel());
            s.animate([{ clipPath: SLAB[0] }, { clipPath: SLAB[1], offset: 0.45 }, { clipPath: SLAB[2] }],
                { duration: 260, delay: n * 35, easing: 'cubic-bezier(0.7, 0, 0.3, 1)' });
        });
        panelTimer = setTimeout(() => fillPanel(key), 120);
    }, 80);
}



// Pulse ends when the pointer leaves the whole menu, not each button (no flicker across the gaps).
document.querySelector('.menu').addEventListener('mouseleave', () => bodyPulse(false));

$('sound-toggle').addEventListener('click', () => {
    setSound(!soundOn);
    if (soundOn) initAudio();
});

// Motion toggle: starts on FULL for everyone; a click saves the visitor's choice (juice.js stores it).
function syncMotionToggle() {
    const full = !isReduced();
    const btn = $('motion-toggle');
    btn.textContent = full ? 'MOTION: FULL' : 'MOTION: REDUCED';
    btn.setAttribute('aria-pressed', String(full));
}
$('motion-toggle').addEventListener('click', () => {
    const full = isReduced();
    J.setMotion(full);
    syncMotionToggle();
    // Turning motion on: play the intro if it hasn't run this session, then the menu slam-in.
    if (full && J.shouldPlayIntro()) J.playIntro().then(playIntro);
});
document.addEventListener('motionchange', syncMotionToggle);
syncMotionToggle();
$('close-btn').addEventListener('click', hidePopup);
overlay.addEventListener('click', (e) => { if (e.target === overlay) hidePopup(); });

// Project list (list/details pattern): the details change only on a deliberate pick:
// click, tap, Enter/Space (native button click), or the arrow keys. Hover just highlights the row.
content.addEventListener('click', (e) => {
    const b = e.target.closest('.mission-btn');
    if (b) updateBriefing(b.dataset.project);
});
// Up/Down inside a popup: Mission Log steps through projects, the calling card moves between
// its actions, and the text popups scroll (natively when the content has focus, otherwise here).
function stepPopup(e, dir) {
    if (stepMission(dir) || stepCard(dir)) { e.preventDefault(); return; }
    if (document.activeElement !== content) {
        e.preventDefault();
        content.scrollBy({ top: dir * 60, behavior: isReduced() ? 'auto' : 'smooth' });
    }
}

function stepCard(dir) {
    const actions = [...content.querySelectorAll('.card-cta, .card-row')];
    if (!actions.length) return false;
    const i = actions.indexOf(document.activeElement);
    const next = i < 0 ? actions[dir > 0 ? 0 : actions.length - 1] : actions[(i + dir + actions.length) % actions.length];
    next.focus();
    return true;
}

// Up/Down steps through the projects from the selected one, wherever focus is in Mission Log.
function stepMission(dir) {
    const list = [...document.querySelectorAll('.mission-btn')];
    if (!list.length) return false;
    const cur = list.findIndex(b => b.parentElement.classList.contains('active-mission'));
    const next = list[(Math.max(cur, 0) + dir + list.length) % list.length];
    next.focus({ preventScroll: true });
    next.scrollIntoView({ block: 'nearest' });
    updateBriefing(next.dataset.project);
    return true;
}

document.addEventListener('keydown', (e) => {
    if (overlay.style.display === 'flex') {
        if (e.key === 'Escape') hidePopup();
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') stepPopup(e, e.key === 'ArrowDown' ? 1 : -1);
        // Keep keyboard focus inside the dialog while it is open.
        if (e.key === 'Tab') {
            const items = overlay.querySelectorAll('[tabindex="0"], a[href], button:not([hidden])');
            const first = items[0], last = items[items.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
        return;
    }
    // Menu: Up/Down moves the selection, Enter opens it.
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        playSfx('move');
        select(sel + (e.key === 'ArrowDown' ? 1 : -1), true);
    } else if (e.key === 'Enter' && !document.activeElement.closest('.menu')) {
        menuBtns[sel].click();
    }
});

try { if (localStorage.getItem('sound') === '1') setSound(true); } catch (e) { }

// Browsers block autoplay, so Web Audio unlocks on the first interaction.
function firstGesture() {
    document.removeEventListener('pointerdown', firstGesture);
    document.removeEventListener('keydown', firstGesture);
    if (soundOn) initAudio();
}
document.addEventListener('pointerdown', firstGesture);
document.addEventListener('keydown', firstGesture);


/* ---------- Press feedback for the smaller buttons and links ----------
   Same language as the menu buttons: squash, small burst, confirm sound, short buzz.
   Links that leave the page (new tab, email, download) hold ~120ms on an inverted impact frame
   first. The new tab is still allowed: browsers accept a popup within ~1s of the click. */
const PRESS = '.book-chip, .sound-toggle, .trailer-btn, .close-btn, .project-link, .pn-book, .card-cta, .card-row';
const EXIT = 'a[target="_blank"], a[href^="mailto:"], a[download]';

function pressBeat(el, e) {
    const r = el.getBoundingClientRect();
    const fromKeyboard = !e || e.detail === 0;
    J.burst(fromKeyboard ? r.left + r.width / 2 : e.clientX, fromKeyboard ? r.top + r.height / 2 : e.clientY, 0.6);
    el.animate([{ scale: '0.88' }, { scale: '1' }], { duration: 110, easing: 'cubic-bezier(0.2, 1.4, 0.4, 1)' });
}

document.addEventListener('click', (e) => {
    const el = e.target.closest(`${PRESS}, ${EXIT}`);
    if (!el || el.dataset.go) return;
    if (!el.classList.contains('close-btn')) playSfx('confirm');   // Close plays its own "back" sound
    buzz(10);
    if (isReduced()) return;
    pressBeat(el, e);
    if (!el.matches(EXIT)) return;
    e.preventDefault();
    el.classList.add('exit-flash');
    setTimeout(() => {
        el.classList.remove('exit-flash');
        el.dataset.go = '1';
        el.click();
        delete el.dataset.go;
    }, 120);
}, true);

/* ---------- Mouse parallax ----------
   Two background depths drift a few px against the pointer (far layer less than near), eased in
   one requestAnimationFrame loop that only runs while settling. Mouse/trackpad only; off in REDUCED
   motion and while a popup is open. Foreground text and the side panel stay still for readability. */
const finePointer = matchMedia('(pointer: fine)');
let pTargetX = 0, pTargetY = 0, pX = 0, pY = 0, pFrame = 0;
function parallaxTick() {
    pX += (pTargetX - pX) * 0.08;
    pY += (pTargetY - pY) * 0.08;
    const root = document.documentElement.style;
    root.setProperty('--px', pX.toFixed(3));
    root.setProperty('--py', pY.toFixed(3));
    const settling = Math.abs(pTargetX - pX) > 0.002 || Math.abs(pTargetY - pY) > 0.002;
    pFrame = settling ? requestAnimationFrame(parallaxTick) : 0;
}
function parallaxTo(x, y) {
    pTargetX = x;
    pTargetY = y;
    if (!pFrame) pFrame = requestAnimationFrame(parallaxTick);
}
window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || !finePointer.matches) return;
    if (isReduced() || overlay.style.display === 'flex') return parallaxTo(0, 0);
    parallaxTo(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1);
}, { passive: true });
document.addEventListener('motionchange', () => { if (isReduced()) parallaxTo(0, 0); });

// Intro: a red slash wipes the screen, then the name and menu slam in.
function playIntro() {
    const body = document.body;
    body.classList.remove('intro');
    marker.classList.remove('ready');
    if (isReduced()) { marker.classList.add('ready'); return; }
    void body.offsetWidth;
    body.classList.add('intro');
    setTimeout(() => marker.classList.add('ready'), 1300);
}

function startIntro() {
    const reveal = () => { document.body.classList.remove('pre'); playIntro(); };
    if (isReduced()) { reveal(); return; }
    // First visit this session: the all-out intro, then the usual slam-in. Otherwise the quick wipe.
    if (J.shouldPlayIntro()) { J.playIntro().then(reveal); return; }
    restart($('intro-sweep'), 'run');
    setTimeout(reveal, 180);
}

select(1);
window.addEventListener('resize', () => select(sel));
window.addEventListener('load', () => select(sel));

// Start once fonts are ready and the tab is visible, so the intro isn't missed.
const kickoff = () => requestAnimationFrame(() => requestAnimationFrame(() => { select(sel); startIntro(); }));
const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
Promise.race([fontsReady, new Promise(r => setTimeout(r, 1500))]).then(() => {
    if (document.visibilityState === 'visible') kickoff();
    else document.addEventListener('visibilitychange', kickoff, { once: true });
});