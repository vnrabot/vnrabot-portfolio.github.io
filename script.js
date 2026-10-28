const infoData = {
    skills: {
        title: "DEVELOPER SKILLS & TOOLS",
        categories: [
            { name: "Game Engines", techs: ["Unity (URP/HDRP)", "Unreal Engine"] },
            { name: "Programming", techs: ["C++", "C#", "JavaScript", "TypeScript"] },
            { name: "Core Expertise", techs: ["AI Programming", "Gameplay Systems", "Physics", "UI Dev"] },
            { name: "Optimization", techs: ["Memory Profiling", "Object Pooling", "Garbage Collection Management", "Draw Call Reduction"] },
            { name: "DevOps & Tools", techs: ["Git", "Perforce", "Jira", "Notion", "Steam Deployment"] }
        ]
    },
    contact: {
        email: "vincentgabriel.rabot@gmail.com",
        linkedin: "https://www.linkedin.com/in/vgvrabs/",
        github: "https://github.com/vnrabot"
    }
};

// Add `highlights` (what YOU built) and `url` (store/Steam page) to any project.
const projectData = {
    gow: {
        title: "God of War: Sons of Sparta",
        video: "https://www.youtube.com/embed/eFhOo6NTt70",
        desc: "2D Metroidvania prequel developed with Mega Cat Studios. Explores the Agoge training of Kratos and Deimos in Laconia. First Greek-era entry since 2013, bridging the gap before 'Ascension'",
        role: "Gameplay Engineer",
        stack: ["C#", "Unity"],
        highlights: [],
        url: ""
    },
    fnaf: {
        title: "Five Nights at Freddy's: Into the Pit",
        video: "https://www.youtube.com/embed/2pTYUVB6-zM",
        desc: "Chronological stealth-horror. Solve temporal puzzles across multiple eras while evading a persistent, evolving threat. High-stakes survival mechanics where player choices impact secondary character outcomes.",
        role: "Platform Engineer",
        stack: ["DevOps", "Unity", "C#"],
        highlights: [],
        url: ""
    },
    wq: {
        title: "WrestleQuest",
        video: "https://www.youtube.com/embed/nA2G7ClUyG8",
        desc: "TAG TEAM WITH DESTINY! Pro wrestling and RPG fantasy collide in the ultimate pixel powered adventure. “Macho Man” Randy Savage and tons of other icons offer guidance as you powerbomb your way to glory beyond the ring. This hero’s journey ain’t just an epic quest, it’s WRESTLEQUEST!",
        role: "Unity Developer",
        stack: ["Unity", "C#"],
        highlights: [],
        url: ""
    },
    so: {
        title: "Stressed Out",
        video: "https://www.youtube.com/embed/miwb-MI3W8w",
        desc: "Be a college student in the Philippines during the pandemic. Full of stressful and whacky scenarios, enjoy (or rage) as you go through your days as a full-time student stuck at home!",
        role: "Programmer",
        stack: ["Unity", "C#"],
        highlights: [],
        url: ""
    }
};

const $ = (id) => document.getElementById(id);
const thumb = (p) => 'https://i.ytimg.com/vi/' + p.video.split('/embed/')[1] + '/hqdefault.jpg';
const overlay = $('popup-overlay');
const content = $('popup-content');
let lastTrigger = null;
let currentProject = null;
let briefingTimer = null;
let closing = false;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function restart(el, cls) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
}
const sweep = () => restart($('sweep'), 'run');

/* ---------- Audio (opt-in) ---------- */
let soundOn = false;

function playSfx(id) {
    if (!soundOn) return;
    const sfx = $(id);
    if (!sfx) return;
    sfx.volume = 0.4;
    sfx.currentTime = 0;
    sfx.play().catch(() => { });
}

function setSound(on) {
    soundOn = on;
    const bgm = $('bgm');
    const btn = $('sound-toggle');
    btn.textContent = on ? 'SOUND: ON' : 'SOUND: OFF';
    btn.setAttribute('aria-pressed', String(on));
    if (bgm) {
        bgm.volume = 0.03;
        if (on) bgm.play().catch(() => { });
        else bgm.pause();
    }
    try { localStorage.setItem('sound', on ? '1' : '0'); } catch (e) { }
}

/* ---------- Popup ---------- */
function tags(list) {
    return list.map(t => `<span class="red-tag">${t}</span>`).join('');
}

function contactBlock() {
    const c = infoData.contact;
    const item = (label, href, text, external) => `
        <div class="contact-item">
            <span class="red-tag">${label}</span>
            <a href="${href}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${text}</a>
        </div>`;
    return `<div class="contact-block">
        ${item('EMAIL', 'mailto:' + c.email, c.email)}
        ${item('LINKEDIN', c.linkedin, c.linkedin.replace('https://www.', ''), true)}
        ${item('GITHUB', c.github, c.github.replace('https://', ''), true)}
    </div>`;
}

const views = {
    about: () => `
        <h2 class="p5-title" id="popup-heading">PHANTOM PROFILE</h2>
        <div class="mission-container">
            <div class="intel-pane">
                <h3 class="intel-title">VINCENT GABRIEL V. RABOT</h3>
                <p class="intel-desc">Software Engineer operating at the intersection of high-fidelity gameplay and clean architecture. With 3 years of professional experience, I specialize in translating complex mechanics into seamless player experiences. My approach combines the rigor of C++/C# systems with the agility of AI-assisted coding to build gameplay that is both performant and polished. From optimizing memory profiling in Unity to architecting robust AI behaviors, I solve technical puzzles with the precision of a phantom.</p>
                <div class="stack-icons">${tags(['LOC: PHILIPPINES', 'RANK: MID-LEVEL', 'STATUS: ACTIVE'])}</div>
            </div>
        </div>`,

    projects: () => `
        <h2 class="p5-title" id="popup-heading">MISSION LOG</h2>
        <div class="mission-container">
            <ul class="mission-list">
                ${Object.entries(projectData).map(([key, p]) =>
                    `<li><button type="button" class="mission-btn" data-project="${key}"><img class="mission-thumb" src="${thumb(p)}" alt="" loading="lazy" onerror="this.remove()"><span>${p.title}</span></button></li>`).join('')}
            </ul>
            <div class="intel-pane">
                <div class="video-preview" id="video-container"></div>
                <h3 class="intel-title" id="proj-title"></h3>
                <p class="intel-desc" id="proj-desc"></p>
                <div class="stack-icons" id="tech-stack"></div>
                <ul class="highlights" id="proj-highlights"></ul>
                <a class="project-link" id="proj-link" target="_blank" rel="noopener noreferrer" hidden>VIEW GAME</a>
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
        <h2 class="p5-title" id="popup-heading">CALLING CARD</h2>
        <div class="mission-container">
            <div class="intel-pane">
                <p class="intel-desc">Open to game programming roles and collaborations. The fastest way to reach me is email.</p>
                ${contactBlock()}
            </div>
        </div>`
};

function showPopup(type, trigger) {
    if (!views[type]) return;
    lastTrigger = trigger || document.activeElement;
    closing = false;
    sweep();
    content.innerHTML = views[type]();
    overlay.style.display = 'flex';
    $('close-btn').focus();
    if (type === 'projects') updateBriefing('gow', true);
}

function hidePopup() {
    if (closing || overlay.style.display !== 'flex') return;
    closing = true;
    sweep();
    setTimeout(finishClose, reduceMotion ? 0 : 170);
}

function finishClose() {
    if (!closing) return;
    clearTimeout(briefingTimer);
    currentProject = null;
    overlay.style.display = 'none';
    content.innerHTML = '';
    closing = false;
    if (lastTrigger && lastTrigger.focus) lastTrigger.focus();
}

/* ---------- Project briefing ---------- */
function updateBriefing(key, immediate) {
    const data = projectData[key];
    if (!data || key === currentProject) return;
    currentProject = key;

    document.querySelectorAll('.mission-btn').forEach(b =>
        b.parentElement.classList.toggle('active-mission', b.dataset.project === key));

    const render = () => {
        const container = $('video-container');
        if (!container || currentProject !== key) return;

        $('proj-title').textContent = data.title;
        $('proj-desc').textContent = data.desc;
        $('tech-stack').innerHTML = `<span class="role-tag">${data.role}</span>` + tags(data.stack);
        $('proj-highlights').innerHTML = (data.highlights || []).map(h => `<li>${h}</li>`).join('');

        const link = $('proj-link');
        link.hidden = !data.url;
        if (data.url) link.href = data.url;

        container.style.backgroundImage = `url("${thumb(data)}"), url("./assets/loading-glitch.gif")`;
        container.innerHTML = `
            <iframe title="${data.title} trailer"
                src="${data.video}?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0"
                allow="autoplay; encrypted-media" allowfullscreen loading="lazy"></iframe>
            <div class="video-overlay"></div>`;
        if (!immediate) restart(document.querySelector('.intel-pane'), 'cut');
    };

    clearTimeout(briefingTimer);
    if (immediate) render();
    else briefingTimer = setTimeout(render, 150);
}

/* ---------- Wiring ---------- */
const bodyPulse = (on) => document.body.classList.toggle('bg-pulse', on);

const menuBtns = [...document.querySelectorAll('.p5-btn')];
const marker = $('menu-marker');
let sel = 0;

// One item is always selected, like the game menu; the star cursor follows it.
function select(i, focus) {
    sel = (i + menuBtns.length) % menuBtns.length;
    menuBtns.forEach((b, n) => b.classList.toggle('selected', n === sel));
    const b = menuBtns[sel];
    marker.style.transform = `translate(${Math.max(0, b.offsetLeft - 56)}px, ${b.offsetTop + b.offsetHeight / 2 - 24}px)`;
    if (focus) b.focus({ preventScroll: true });
}

menuBtns.forEach((btn, i) => {
    btn.addEventListener('mouseenter', () => { if (sel !== i) playSfx('hover-sfx'); select(i); bodyPulse(true); });
    btn.addEventListener('focus', () => { select(i); bodyPulse(btn.matches(':focus-visible')); });
    btn.addEventListener('mouseleave', () => bodyPulse(false));
    btn.addEventListener('blur', () => bodyPulse(false));
    btn.addEventListener('click', () => {
        playSfx('click-sfx');
        bodyPulse(false);
        showPopup(btn.dataset.popup, btn);
    });
});

$('sound-toggle').addEventListener('click', () => setSound(!soundOn));
$('close-btn').addEventListener('click', hidePopup);
overlay.addEventListener('click', (e) => { if (e.target === overlay) hidePopup(); });

// Project list: hover, focus, and tap/click all work (touch has no hover).
content.addEventListener('mouseover', (e) => {
    const b = e.target.closest('.mission-btn');
    if (b) updateBriefing(b.dataset.project);
});
content.addEventListener('focusin', (e) => {
    const b = e.target.closest('.mission-btn');
    if (b) updateBriefing(b.dataset.project);
});
content.addEventListener('click', (e) => {
    const b = e.target.closest('.mission-btn');
    if (b) updateBriefing(b.dataset.project, true);
});

document.addEventListener('keydown', (e) => {
    if (overlay.style.display === 'flex') {
        if (e.key === 'Escape') hidePopup();
        // Keep keyboard focus inside the dialog while it is open.
        if (e.key === 'Tab') {
            const items = overlay.querySelectorAll('a[href], button:not([hidden])');
            const first = items[0], last = items[items.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
        return;
    }
    // Menu: Up/Down moves the selection, Enter opens it.
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        playSfx('hover-sfx');
        select(sel + (e.key === 'ArrowDown' ? 1 : -1), true);
    } else if (e.key === 'Enter' && !document.activeElement.closest('.menu')) {
        menuBtns[sel].click();
    }
});

try { if (localStorage.getItem('sound') === '1') setSound(true); } catch (e) { }

// Browsers block autoplay, so resume remembered music on the first interaction.
document.addEventListener('pointerdown', () => {
    const bgm = $('bgm');
    if (soundOn && bgm && bgm.paused) bgm.play().catch(() => { });
}, { once: true });


// Intro: a red slash wipes the screen, then the name and menu slam in.
function playIntro() {
    const body = document.body;
    body.classList.remove('intro');
    marker.classList.remove('ready');
    if (reduceMotion) { marker.classList.add('ready'); return; }
    void body.offsetWidth;
    body.classList.add('intro');
    setTimeout(() => marker.classList.add('ready'), 1300);
}

function startIntro() {
    const reveal = () => { document.body.classList.remove('pre'); playIntro(); };
    if (reduceMotion) { reveal(); return; }
    restart($('intro-sweep'), 'run');
    setTimeout(reveal, 180);
}

select(0);
window.addEventListener('resize', () => select(sel));
window.addEventListener('load', () => select(sel));

// Start once fonts are ready and the tab is visible, so the intro isn't missed.
const kickoff = () => requestAnimationFrame(() => requestAnimationFrame(() => { select(sel); startIntro(); }));
const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
Promise.race([fontsReady, new Promise(r => setTimeout(r, 1500))]).then(() => {
    if (document.visibilityState === 'visible') kickoff();
    else document.addEventListener('visibilitychange', kickoff, { once: true });
});
