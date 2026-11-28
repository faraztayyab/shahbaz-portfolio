(() => {
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const root = document.documentElement;
const fine = matchMedia('(hover:hover) and (pointer:fine)');
const EMAIL = 'shahbaztayyab1386@gmail.com';
let whimsy = .5, focusMode = false;

/* ---------------- Data ---------------- */
const projects = [
  {id:'elliott', name:'Elliott', client:'Legal & estate planning', year:2025, file:'Elliott — platform', platforms:['Web','Backend'], device:'browser', c1:'#5b9bff', c2:'#1a2a73',
   big:'Onboard', small:'Client → documents',
   tagline:'Legal and estate-planning platform',
   summary:'A platform for client onboarding, questionnaires, asset summaries, family diagrams, document drafting, and administration.',
   role:'Full-stack (independent)', team:'Solo on frontend and backend', time:'Production build',
   challenge:'Estate-planning work involves conditional steps, sensitive client data, and heavy document work that is hard to manage across disconnected tools.',
   approach:['Built the frontend and backend independently.','Built client onboarding and management workflows.','Built dynamic questionnaires and conditional forms.','Built asset summaries, family diagrams, and estate-planning workflows.','Built document drafting, review, and Python/docxtpl generation.','Built administration, team management, and role-based access.'],
   metrics:[['Next.js','Frontend'],['Node.js','Backend'],['Python','Documents'],['Independent','Ownership']]},
  {id:'benaa', name:'Benaa', client:'Healthcare SaaS', year:2025, file:'Benaa — Scribe', platforms:['Web','AI','Backend'], device:'browser', c1:'#b07cff', c2:'#4a1a73',
   big:'Scribe', small:'SOAP · DAP · BIRP',
   tagline:'Healthcare SaaS with AI clinical documentation',
   summary:'Healthcare SaaS with AI clinical documentation, subscription-driven modules, and clinical workflows.',
   role:'Full-stack (team)', team:'Feature work on existing product', time:'Ongoing product work',
   challenge:'Clinical teams need faster documentation and plan-based module access without breaking existing healthcare operations.',
   approach:['Shipped new product features across patient, clinic, medication, and meeting workflows.','Integrated Deepgram speech-to-text for Benaa Scribe.','Built subscription plan-driven module activation.','Supported SOAP, DAP, and BIRP note formats.','Contributed backend work and third-party integrations.'],
   metrics:[['Deepgram','Speech-to-text'],['React','Frontend'],['Node.js','Backend'],['Team','Contribution']]},
  {id:'fmf', name:'FMF', client:'Fast Mortgage Freedom', year:2024, file:'FMF — rebuild', platforms:['Web','Backend'], device:'browser', c1:'#3ee6a8', c2:'#0b6b62',
   big:'Rebuild', small:'Frontend + API',
   tagline:'Website redevelopment with custom backend',
   summary:'Frontend redesign and a custom backend for the Fast Mortgage Freedom website.',
   role:'Full-stack (independent)', team:'Solo rebuild', time:'Site redevelopment',
   challenge:'The existing site needed a cleaner frontend and a backend that fit the product.',
   approach:['Redesigned and built the frontend.','Built a custom backend.','Improved information architecture and interaction flow.'],
   metrics:[['Next.js','Frontend'],['Express','Backend'],['MongoDB','Data'],['Independent','Ownership']]},
  {id:'riayah', name:'Riayah Plus', client:'Healthcare platform', year:2024, file:'Riayah — mobile', platforms:['Mobile','Web','Backend'], device:'phone', c1:'#ff6fb5', c2:'#7a1a5a',
   big:'Mobile', small:'React Native',
   tagline:'Healthcare platform with web and mobile apps',
   summary:'Healthcare platform spanning web and mobile, including a React Native mobile app built independently.',
   role:'Mobile + platform', team:'Web contributions; mobile owned end to end', time:'Platform + app',
   challenge:'Healthcare users needed consistent access on web and mobile as the product grew.',
   approach:['Contributed frontend and backend work on the web platform.','Built the React Native mobile app independently.','Aligned mobile workflows with healthcare platform needs.'],
   metrics:[['React Native','Mobile'],['Node.js','Backend'],['MongoDB','Data'],['Independent','Mobile app']]},
  {id:'rentcomp', name:'Rentcomp', client:'Property comparison', year:2024, file:'Rentcomp — compare', platforms:['Web','Backend'], device:'browser', c1:'#ffa36c', c2:'#b9461a',
   big:'Compare', small:'Market context',
   tagline:'Property comparison platform',
   summary:'A platform that compares user-submitted property details against comparable listings and shows rental market context.',
   role:'Full-stack (independent)', team:'Solo full-stack', time:'Product build',
   challenge:'Users needed a clearer way to compare a property against relevant market listings instead of checking scattered sources by hand.',
   approach:['Built frontend and backend property comparison flows.','Integrated listing scraping.','Presented comparable listings for rental market analysis.'],
   metrics:[['Next.js','Frontend'],['Playwright','Scraping'],['MongoDB','Data'],['Independent','Ownership']]},
  {id:'easybounce', name:'EasyBounce', client:'EasyBounce & CheapVerifier', year:2024, file:'Integrations — frontend', platforms:['Web'], device:'browser', c1:'#5ac8fa', c2:'#0a4a8a',
   big:'APIs', small:'Third-party glue',
   tagline:'Frontend and third-party integration services',
   summary:'Frontend development and third-party integration work for EasyBounce and CheapVerifier.',
   role:'Frontend + integrations', team:'Product-facing services', time:'Feature work',
   challenge:'The products needed reliable frontend experiences connected to external services.',
   approach:['Built frontend product interfaces.','Wired third-party API and service integrations.','Kept product-facing flows reliable under external service constraints.'],
   metrics:[['React','Frontend'],['APIs','Integrations'],['Services','Third-party'],['Frontend','Focus']]}
];
const caps = [
  ['End-to-end product development','#5e5ce6','<path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="8"/>','I take a feature through requirements, UI, API, and data into a workflow that ships.'],
  ['Scalable and maintainable systems','#007aff','<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><circle cx="16.5" cy="16.5" r="3.5"/>','I keep architecture clear and patterns reusable so the codebase stays readable as it grows.'],
  ['Third-party integrations','#ff9500','<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>','I wire speech, documents, and external APIs into product flows that stay reliable.'],
  ['Performance and reliability','#34c759','<path d="M4 12.5 9 17 20 6"/>','I build for real use. Fast interfaces, stable backends, and edge cases handled with care.'],
  ['Full-stack delivery','#ff2d55','<path d="M4 7h16v10H4zM8 7V5h8v2"/>','Frontend and backend together: interfaces, APIs, data, and the workflows that connect them.'],
  ['Product engineering','#af52de','<path d="M3 12c3-6 6-6 9 0s6 6 9 0"/>','I turn product requirements into working software without inventing scope that does not ship.']
];
const jobs = [
  ['Full-Stack Developer','BugMonks','Dec 2024 – Nov 2026']
];
const clients = ['Elliott','Benaa','Fast Mortgage Freedom','Riayah Plus','Rentcomp','EasyBounce','CheapVerifier','BugMonks'];
const accents = [['Blue','#0a7cff'],['Purple','#a550e0'],['Pink','#ff2d78'],['Red','#ff3b30'],['Orange','#ff8a00'],['Green','#28b446'],['Graphite','#8e8e93']];

/* ---------------- Clock & calendar ---------------- */
function tick(){
  const d = new Date();
  $('#clock').textContent = d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'}) + '  ' + d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
}
tick(); setInterval(tick, 15000);
{ const d = new Date();
  $('#calDow').textContent = d.toLocaleDateString('en-US',{weekday:'long'});
  $('#calDay').textContent = d.getDate();
  $('#stamp').textContent = 'Today ' + d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}); }

/* ---------------- Name letters & Hero cinematic bottom-to-top reveal ---------------- */
const hero = $('#home');
const eyebrowEl = $('.eyebrow', hero);
if (eyebrowEl) {
  eyebrowEl.innerHTML = `<span class="cin-line">${eyebrowEl.innerHTML}</span>`;
}

const nameEl = $('#name');
let charIdx = 0;
nameEl.innerHTML = [...'Shahbaz Tayyab'].map(ch => ch === ' '
  ? '<span class="sp" aria-hidden="true"> </span>'
  : `<span class="char-mask" aria-hidden="true"><span class="char-in" style="--i:${charIdx++}">${ch}</span></span>`
).join('');
const letters = $$('.char-mask', nameEl);

const ledeEl = $('.lede', hero);
if (ledeEl) {
  let wordIdx = 0;
  const wrapWords = node => {
    if (node.nodeType === 3) {
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const outer = document.createElement('span');
          outer.className = 'cin-word';
          const inner = document.createElement('span');
          inner.className = 'cin-w';
          inner.style.setProperty('--wi', wordIdx++);
          inner.textContent = part;
          outer.appendChild(inner);
          frag.appendChild(outer);
        }
      });
      node.replaceWith(frag);
    } else if (node.nodeType === 1) {
      [...node.childNodes].forEach(wrapWords);
    }
  };
  wrapWords(ledeEl);
}

$$('.hero-meta > span', hero).forEach((s, i) => s.style.setProperty('--mi', i));

function playHeroReveal(){
  hero.classList.remove('hero-in');
  void hero.offsetWidth;
  requestAnimationFrame(() => {
    setTimeout(() => hero.classList.add('hero-in'), 45);
  });
}
playHeroReveal();
addEventListener('pageshow', e => { if (e.persisted) playHeroReveal(); });

hero.addEventListener('pointermove', e => {
  if (!fine.matches || root.classList.contains('calm')) return;
  letters.forEach(l => {
    const r = l.getBoundingClientRect();
    const d = Math.hypot(e.clientX - (r.left + r.width/2), e.clientY - (r.top + r.height/2));
    const t = Math.max(0, 1 - d / 260);
    l.style.fontWeight = Math.round(700 + 200 * t - 400 * (1 - t) * whimsy * .6);
    l.style.transform = `translateY(${-t * 14 * whimsy * 2}px) scale(${1 + t * .06 * whimsy * 2})`;
  });
});
hero.addEventListener('pointerleave', () => letters.forEach(l => { l.style.fontWeight = ''; l.style.transform = ''; }));
letters.forEach(l => l.addEventListener('click', () => { l.classList.remove('boing'); void l.offsetWidth; l.classList.add('boing'); }));

/* ---------------- Draggable widgets ---------------- */
let zTop = 10;
$$('.widget').forEach(w => {
  let sx, sy, ox = 0, oy = 0, lastX, dragging = false, bounds;
  const base = () => w.classList.contains('w-sticky') ? ' rotate(var(--r))' : '';
  w.addEventListener('pointerdown', e => {
    if (!fine.matches || e.button !== 0 || e.target.closest('button')) return;
    dragging = true; sx = lastX = e.clientX; sy = e.clientY;
    ox = +w.dataset.x || 0; oy = +w.dataset.y || 0;
    const hr = hero.getBoundingClientRect(), wr = w.getBoundingClientRect();
    bounds = {minX: hr.left - (wr.left - ox) + 8, maxX: hr.right - (wr.right - ox) - 8, minY: hr.top + 40 - (wr.top - oy), maxY: hr.bottom - (wr.bottom - oy) - 8};
    w.setPointerCapture(e.pointerId); w.classList.add('dragging'); w.style.zIndex = ++zTop;
  });
  w.addEventListener('pointermove', e => {
    if (!dragging) return;
    const x = Math.min(bounds.maxX, Math.max(bounds.minX, ox + e.clientX - sx));
    const y = Math.min(bounds.maxY, Math.max(bounds.minY, oy + e.clientY - sy));
    const tilt = Math.max(-12, Math.min(12, (e.clientX - lastX) * 1.2 * (whimsy + .3)));
    lastX = e.clientX; w.dataset.x = x; w.dataset.y = y;
    w.style.transform = `translate(${x}px,${y}px) rotate(${tilt}deg) scale(1.05)`;
  });
  const end = () => {
    if (!dragging) return; dragging = false; w.classList.remove('dragging');
    w.style.transform = `translate(${w.dataset.x||0}px,${w.dataset.y||0}px)${base()}`;
  };
  w.addEventListener('pointerup', end); w.addEventListener('pointercancel', end);
});
fine.addEventListener?.('change', () => $$('.widget').forEach(w => { w.style.transform = ''; delete w.dataset.x; delete w.dataset.y; }));

/* ---------------- Now playing ---------------- */
{ let playing = true, t = 64; const total = 232; const music = $('#music');
  const tracks = [['Deep Work Commits','Focus Mix · Vol. 01'],['Ambient API Calls','Deep Work · Vol. 03'],['Synthwave for Deploy','Late Shipping · Vol. 07']];
  let ti = 0;
  const fmt = s => Math.floor(s/60) + ':' + String(Math.floor(s%60)).padStart(2,'0');
  const draw = () => { $('#progBar').style.width = (t/total*100) + '%'; $('#tNow').textContent = fmt(t); };
  const setTrack = dir => { ti = (ti + dir + tracks.length) % tracks.length; $('h4', music).textContent = tracks[ti][0]; $('p', music).textContent = tracks[ti][1]; t = 0; draw(); };
  draw();
  setInterval(() => { if (!playing) return; t += 1; if (t >= total) setTrack(1); draw(); }, 1000);
  $('#playBtn').addEventListener('click', () => {
    playing = !playing; music.classList.toggle('paused', !playing);
    $('#playBtn').setAttribute('aria-label', playing ? 'Pause' : 'Play');
    $('#playIco').innerHTML = playing ? '<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/>' : '<path d="M7 4.5v15l12-7.5z"/>';
  });
  $('#nextTrack').addEventListener('click', () => setTrack(1));
  $('#prevTrack').addEventListener('click', () => setTrack(-1));
}

/* ---------------- Mockups ---------------- */
function mock(p){
  const rows = '<div class="m-row"><span></span><em></em><b></b></div>'.repeat(3);
  if (p.device === 'phone') return `<div class="dev phone"><div class="scr"><div class="m-big">${p.big}</div><div class="m-sub">${p.small}</div><div class="m-card"></div>${rows}</div></div>`;
  if (p.device === 'watch') return `<div class="dev watch"><div class="scr"><span class="t">9:41</span><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" stroke="${p.c1}" opacity=".25"/><circle cx="50" cy="50" r="42" stroke="${p.c1}" stroke-dasharray="264" stroke-dashoffset="70"/><circle cx="50" cy="50" r="29" stroke="#fff" opacity=".2"/><circle cx="50" cy="50" r="29" stroke="#fff" stroke-dasharray="182" stroke-dashoffset="80"/></svg></div><span class="crown"></span></div>`;
  if (p.device === 'mac') return `<div class="dev mac"><div class="lid"><div class="scr"><div class="mbar"></div><div class="pop"><b>Today · 3 calendars</b><div class="slot"></div><div class="slot"></div><div class="slot"></div></div></div></div><div class="base"></div></div>`;
  return `<div class="dev browser"><div class="bbar"><i></i><i></i><i></i><span></span></div><div class="scr"><div class="hdr">${p.name}<small>${p.tagline}</small></div><div class="pot"></div><div class="pot"></div><div class="pot"></div></div></div>`;
}

/* ---------------- Work grid & Section 2 cinematic reveal ---------------- */
const workSec = $('#work');
if (workSec) {
  const wEyebrow = $('.sec-head .eyebrow', workSec);
  if (wEyebrow) wEyebrow.innerHTML = `<span class="cin-line">${wEyebrow.innerHTML}</span>`;

  const wTitle = $('.sec-head .title', workSec);
  if (wTitle) {
    let wCharIdx = 0;
    const supEl = $('#workCount', wTitle);
    const supHTML = supEl ? supEl.outerHTML : '';
    if (supEl) supEl.remove();
    const rawText = wTitle.textContent.trim();
    wTitle.setAttribute('aria-label', rawText + ' (06)');
    wTitle.innerHTML = rawText.split(/(\s+)/).map(part => {
      if (/^\s+$/.test(part)) return '<span class="sp" aria-hidden="true"> </span>';
      const chars = [...part].map(ch => `<span class="char-mask" aria-hidden="true"><span class="char-in" style="--i:${wCharIdx++}">${ch}</span></span>`).join('');
      return `<span class="word- keep">${chars}</span>`;
    }).join('') + (supHTML ? `<span class="char-mask sup-mask"><span class="char-in" style="--i:${wCharIdx++}">${supHTML}</span></span>` : '');

    const wLetters = $$('.char-mask:not(.sup-mask)', wTitle);
    wTitle.addEventListener('pointermove', e => {
      if (!fine.matches || root.classList.contains('calm')) return;
      wLetters.forEach(l => {
        const r = l.getBoundingClientRect();
        const d = Math.hypot(e.clientX - (r.left + r.width/2), e.clientY - (r.top + r.height/2));
        const t = Math.max(0, 1 - d / 200);
        l.style.transform = `translateY(${-t * 10 * whimsy * 2}px) scale(${1 + t * .05 * whimsy * 2})`;
      });
    });
    wTitle.addEventListener('pointerleave', () => wLetters.forEach(l => { l.style.transform = ''; }));
    wLetters.forEach(l => l.addEventListener('click', () => { l.classList.remove('boing'); void l.offsetWidth; l.classList.add('boing'); }));
  }

  const wSub = $('.sec-head .sub', workSec);
  if (wSub) {
    let wWordIdx = 0;
    const frag = document.createDocumentFragment();
    wSub.textContent.split(/(\s+)/).forEach(part => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        frag.appendChild(document.createTextNode(part));
      } else {
        const outer = document.createElement('span');
        outer.className = 'cin-word';
        const inner = document.createElement('span');
        inner.className = 'cin-w';
        inner.style.setProperty('--wi', wWordIdx++);
        inner.textContent = part;
        outer.appendChild(inner);
        frag.appendChild(outer);
      }
    });
    wSub.textContent = '';
    wSub.appendChild(frag);
  }
}

const grid = $('#grid');
grid.innerHTML = projects.map((p, i) => `
  <button class="card" data-i="${i}" data-plat="${p.platforms.join(' ')}" style="--c1:${p.c1};--c2:${p.c2};--ci:${i}" aria-label="Open ${p.name} case study">
    <span class="tbar"><span class="tl3"><i></i><i></i><i></i></span><span>${p.file}</span></span>
    <span class="stage">${mock(p)}</span>
    <span class="cmeta">
      <h3><span class="cmeta-mask"><span class="cmeta-in">${p.name}</span></span><span class="cmeta-mask"><span class="cmeta-in">${p.year}</span></span></h3>
      <p><span class="cmeta-mask"><span class="cmeta-in">${p.tagline}</span></span></p>
      <span class="tags">${p.platforms.map((t, ti) => `<span class="tag" style="--ti:${ti}">${t}</span>`).join('')}<span class="tag" style="--ti:${p.platforms.length}">${p.client}</span></span>
    </span>
  </button>`).join('');

if (workSec) {
  const workObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        workSec.classList.add('sec-in');
      } else if (entry.boundingClientRect.top > innerHeight * 0.6) {
        workSec.classList.remove('sec-in');
      }
    });
  }, {threshold: 0.08});
  requestAnimationFrame(() => setTimeout(() => workObs.observe(workSec), 60));
}
$$('.card', grid).forEach(c => {
  c.addEventListener('pointermove', e => {
    if (!fine.matches) return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    const a = 10 * whimsy;
    c.style.transform = `rotateY(${x * a}deg) rotateX(${-y * a}deg) translateY(-4px)`;
  });
  c.addEventListener('pointerleave', () => c.style.transform = '');
  c.addEventListener('click', () => openProject(+c.dataset.i, c));
});

/* segmented filter */
const seg = $('#filter'), thumb = $('.thumb', seg);
function moveThumb(b){ thumb.style.width = b.offsetWidth + 'px'; thumb.style.transform = `translateX(${b.offsetLeft}px)`; }
$$('button', seg).forEach(b => b.addEventListener('click', () => {
  $$('button', seg).forEach(x => x.setAttribute('aria-pressed', x === b));
  moveThumb(b);
  const f = b.dataset.f; let n = 0;
  $$('.card', grid).forEach(c => {
    const show = f === 'all' || c.dataset.plat.split(' ').includes(f);
    c.classList.toggle('hide', !show); c.classList.remove('pop');
    if (show) { n++; void c.offsetWidth; c.classList.add('pop'); }
  });
  $('#workCount').textContent = `(${String(n).padStart(2,'0')})`;
}));
requestAnimationFrame(() => moveThumb($('button[aria-pressed="true"]', seg)));
addEventListener('resize', () => moveThumb($('button[aria-pressed="true"]', seg)));

/* ---------------- Window system ---------------- */
const layer = $('#layer'), win = $('#win'), wbody = $('#wbody');
let curIdx = -1, opener = null, minimized = null;
function csHTML(p){
  return `<div class="stage cs-stage" style="--c1:${p.c1};--c2:${p.c2}">${mock(p)}</div>
  <div class="cs">
    <div><p class="eyebrow">${p.client} · ${p.year}</p><h3>${p.tagline}</h3><p class="sum">${p.summary}</p></div>
    <dl class="meta"><div><dt>Role</dt><dd>${p.role}</dd></div><div><dt>Team</dt><dd>${p.team}</dd></div><div><dt>Timeline</dt><dd>${p.time}</dd></div><div><dt>Platforms</dt><dd>${p.platforms.join(', ')}</dd></div></dl>
    <div><h4>The problem</h4><p class="body">${p.challenge}</p></div>
    <div><h4>How it was built</h4><ol class="steps">${p.approach.map(a => `<li>${a}</li>`).join('')}</ol></div>
    <div><h4>Stack &amp; scope</h4><div class="metrics">${p.metrics.map(m => `<div class="metric"><b>${m[0]}</b><span>${m[1]}</span></div>`).join('')}</div></div>
    <div class="cs-foot"><button class="linkbtn" data-act="prev">‹ ${projects[(curIdx+projects.length-1)%projects.length].name}</button><button class="linkbtn" data-act="next">${projects[(curIdx+1)%projects.length].name} ›</button></div>
  </div>`;
}
function showLayer(fromEl){
  layer.hidden = false; layer.classList.remove('closing');
  root.style.overflow = 'hidden';
  const from = fromEl?.getBoundingClientRect();
  const to = win.getBoundingClientRect();
  if (from) {
    const sx = from.width / to.width, sy = from.height / to.height;
    const dx = (from.left + from.width/2) - (to.left + to.width/2), dy = (from.top + from.height/2) - (to.top + to.height/2);
    win.animate([{transform:`translate(${dx}px,${dy}px) scale(${sx},${sy})`, opacity:.4, borderRadius:'40px'},{transform:'none', opacity:1}], {duration:520, easing:'cubic-bezier(.32,1.15,.5,1)'});
  } else {
    win.animate([{transform:'scale(.92)', opacity:0},{transform:'none', opacity:1}], {duration:380, easing:'cubic-bezier(.34,1.4,.64,1)'});
  }
  setTimeout(() => $('.tl.r', win).focus({preventScroll:true}), 30);
}
function openProject(i, fromEl){
  curIdx = i; const p = projects[i];
  win.className = 'window'; win.style.translate = '';
  $('#wnav').hidden = false;
  $('#wTitle').textContent = p.file;
  wbody.innerHTML = csHTML(p); wbody.scrollTop = 0;
  if (layer.hidden) { opener = fromEl || document.activeElement; showLayer(fromEl); }
  if (minimized && minimized.i === i) removeMin();
  if (!sessionStorageGet('seenArrows')) { sessionStorageSet('seenArrows', 1); setTimeout(() => notify('Tip','Press ← or → to flip through projects without closing the window.','#ff9f0a'), 1600); }
}
function openAbout(){
  curIdx = -1;
  win.className = 'window small'; win.style.translate = '';
  $('#wnav').hidden = true; $('#wTitle').textContent = '';
  wbody.innerHTML = `<div class="about-mac">
    <div class="mono">ST</div><h3>Shahbaz Tayyab</h3><p class="ver">Full-Stack Developer · Version 1.0</p>
    <dl><dt>Chip</dt><dd>Human, full-stack core</dd><dt>Memory</dt><dd>Remembers every edge case, forgets every password</dd><dt>Startup disk</dt><dd>Lahore, Pakistan</dd><dt>Graphics</dt><dd>React, Next.js, Node.js</dd><dt>Serial number</dt><dd>FS-2024-ST-0001</dd></dl>
    <button class="btn" data-act="more">More Info…</button>
    <p class="fine">© 2026 Shahbaz Tayyab. All rights reserved.</p></div>`;
  opener = document.activeElement;
  if (layer.hidden) showLayer(null);
}
function closeWin(){
  if (layer.hidden) return;
  layer.classList.add('closing');
  const a = win.animate([{transform:'none', opacity:1},{transform:'scale(.94)', opacity:0}], {duration:220, easing:'ease-in'});
  a.onfinish = () => { layer.hidden = true; root.style.overflow = ''; opener?.focus?.({preventScroll:true}); };
}
function minimizeWin(){
  if (curIdx < 0) return closeWin();
  const targetEl = $('[data-nav="work"]', $('#menubar'));
  const target = targetEl?.getBoundingClientRect() || {left: innerWidth / 2, width: 0, top: 0, height: 30};
  const r = win.getBoundingClientRect();
  const dx = (target.left + target.width/2) - (r.left + r.width/2), dy = (target.top + target.height/2) - (r.top + r.height/2);
  layer.classList.add('closing');
  const a = win.animate([{transform:'none', opacity:1, clipPath:'inset(0 round 14px)'},{transform:`translate(${dx*.4}px,${dy*.55}px) scale(.55,.4) skewX(${dx>0?-8:8}deg)`, opacity:.9, offset:.45},{transform:`translate(${dx}px,${dy}px) scale(.04)`, opacity:.2}], {duration:560, easing:'cubic-bezier(.5,0,.6,1)'});
  a.onfinish = () => { layer.hidden = true; root.style.overflow = ''; addMin(curIdx); };
}
function addMin(i){
  removeMin(); const p = projects[i];
  const b = document.createElement('button');
  b.className = 'mb-item min-pill';
  b.style.cssText = `--c1:${p.c1};--c2:${p.c2}`;
  b.textContent = p.name;
  b.setAttribute('aria-label', `Restore ${p.name} window`);
  b.addEventListener('click', () => openProject(i, b));
  $('.mb-right', $('#menubar')).prepend(b);
  minimized = {i, el:b};
  notify(p.name, 'Minimized. Tap the name in the menu bar to restore.', p.c1);
}
function removeMin(){ if (minimized) { minimized.el.remove(); minimized = null; } }
win.addEventListener('click', e => {
  const act = e.target.closest('[data-act]')?.dataset.act; if (!act) return;
  if (act === 'close') closeWin();
  if (act === 'min') minimizeWin();
  if (act === 'zoom') win.classList.toggle('zoomed');
  if (act === 'next' && curIdx >= 0) openProject((curIdx + 1) % projects.length);
  if (act === 'prev' && curIdx >= 0) openProject((curIdx + projects.length - 1) % projects.length);
  if (act === 'more') { closeWin(); setTimeout(() => $('#about').scrollIntoView(), 240); }
});
$('#scrim').addEventListener('click', closeWin);
$('#wbar').addEventListener('dblclick', e => { if (!e.target.closest('button')) win.classList.toggle('zoomed'); });
/* drag window by title bar */
{ let d = null;
  $('#wbar').addEventListener('pointerdown', e => {
    if (!fine.matches || e.target.closest('button') || win.classList.contains('zoomed')) return;
    const [tx, ty] = (win.style.translate || '0px 0px').split(' ').map(parseFloat);
    d = {x:e.clientX, y:e.clientY, tx:tx||0, ty:ty||0}; $('#wbar').setPointerCapture(e.pointerId);
  });
  $('#wbar').addEventListener('pointermove', e => { if (d) win.style.translate = `${d.tx + e.clientX - d.x}px ${d.ty + e.clientY - d.y}px`; });
  $('#wbar').addEventListener('pointerup', () => d = null);
}

/* ---------------- Theme / accent / toggles ---------------- */
function setMode(m){
  if (m === 'auto') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', m);
  $$('#appear button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === m));
}
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
$$('#appear button').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
if (root.dataset.theme) setMode(root.dataset.theme);
function toggleTheme(){ setMode(isDark() ? 'light' : 'dark'); }

$('#dots').innerHTML = accents.map(([n, c], i) => `<button class="dot" style="--c:${c}" aria-label="${n}" aria-pressed="${i === 0}" data-c="${c}"></button>`).join('');
$$('#dots .dot').forEach(d => d.addEventListener('click', () => {
  root.style.setProperty('--accent', d.dataset.c);
  $$('#dots .dot').forEach(x => x.setAttribute('aria-pressed', x === d));
}));

function pressToggle(id, on){ $(id).setAttribute('aria-pressed', on); }
let gridOn = false;
function toggleGrid(){ gridOn = !gridOn; $('#gridov').classList.toggle('on', gridOn); pressToggle('#tGrid', gridOn); }
$('#tGrid').addEventListener('click', toggleGrid);
$('#tFocus').addEventListener('click', () => {
  focusMode = !focusMode; pressToggle('#tFocus', focusMode);
  setIsland(focusMode ? 'Focus is on · notifications silenced' : sectionCopy[curSec], focusMode ? 'moon' : 'dot');
});
$('#tMotion').addEventListener('click', () => { const on = root.classList.toggle('calm'); pressToggle('#tMotion', on); });
let wall = 0;
function nextWall(){ wall = (wall + 1) % 4; hero.dataset.wall = wall; pressToggle('#tWall', wall !== 0); }
$('#tWall').addEventListener('click', nextWall);
function setJiggle(on){ $('#widgets').classList.toggle('jiggle', on); pressToggle('#tJiggle', on); }
$('#tJiggle').addEventListener('click', () => setJiggle(!$('#widgets').classList.contains('jiggle')));

/* whimsy slider */
{ const s = $('#whimsy');
  const set = v => {
    v = Math.max(0, Math.min(100, Math.round(v))); whimsy = v / 100;
    root.style.setProperty('--whimsy', whimsy);
    $('#whimsyFill').style.height = v + '%'; $('#whimsyVal').textContent = v + '%';
    s.setAttribute('aria-valuenow', v); s.setAttribute('aria-valuetext', v + ' percent');
    const jig = v >= 90; if (jig !== $('#widgets').classList.contains('jiggle')) setJiggle(jig);
  };
  const fromPointer = e => { const r = s.getBoundingClientRect(); set((1 - (e.clientY - r.top) / r.height) * 100); };
  let down = false;
  s.addEventListener('pointerdown', e => { down = true; s.setPointerCapture(e.pointerId); fromPointer(e); });
  s.addEventListener('pointermove', e => down && fromPointer(e));
  s.addEventListener('pointerup', () => down = false);
  s.addEventListener('keydown', e => {
    const v = +s.getAttribute('aria-valuenow');
    if (['ArrowUp','ArrowRight'].includes(e.key)) { set(v + 10); e.preventDefault(); }
    if (['ArrowDown','ArrowLeft'].includes(e.key)) { set(v - 10); e.preventDefault(); }
    if (e.key === 'Home') set(0); if (e.key === 'End') set(100);
  });
  set(50);
}

/* ---------------- About lists ---------------- */
$('#caps').innerHTML = caps.map(([k, c, ico, d], i) => `<li>
  <button class="row" aria-expanded="false" aria-controls="cap${i}"><span class="sq" style="background:${c}"><svg viewBox="0 0 24 24">${ico}</svg></span><span class="k">${k}</span><svg class="chev" viewBox="0 0 9 14"><path d="m1.5 1.5 5.5 5.5-5.5 5.5"/></svg></button>
  <div class="detail" id="cap${i}"><div><p>${d}</p></div></div></li>`).join('');
$$('#caps button.row').forEach(b => b.addEventListener('click', () => {
  const open = b.getAttribute('aria-expanded') !== 'true';
  b.setAttribute('aria-expanded', open); b.classList.toggle('open', open);
}));
$('#jobs').innerHTML = jobs.map(([r, c, y]) => `<li><div class="row exp-row"><span class="k">${r}<small>${c}</small></span><span class="v">${y}</span></div></li>`).join('');
$('#marq').innerHTML = [...clients, ...clients].map(c => `<span>${c}</span>`).join('');

/* ---------------- Island & scroll spy ---------------- */
const island = $('#island'), islRow = $('#islRow');
const sectionCopy = {home:'Available for new opportunities', work:'Selected work · 6 projects', playground:'Playground · every control is live', about:'About · full-stack developer', reviews:'How I work · 4 principles', life:'Stack · tools and habits', inspo:'Notes · what keeps me shipping', contact:'Messages · replies within a day'};
let curSec = 'home';
const icons = {
  dot:'<span class="isl-dot"></span>',
  moon:'<svg viewBox="0 0 24 24" width="15" height="15" fill="#bf5af2"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>',
  check:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#30d158" stroke-width="3" stroke-linecap="round"><path d="M5 12.5 10 17l9-10"/></svg>'
};
function sizeIsland(){
  const w = island.classList.contains('open') ? Math.min(360, innerWidth - 32) : islRow.scrollWidth + 2;
  island.style.width = w + 'px';
}
function setIsland(text, ico = 'dot'){
  if ($('#islText').textContent === text) return;
  islRow.classList.add('swap');
  setTimeout(() => { $('#islText').textContent = text; $('#islIco').innerHTML = icons[ico]; islRow.classList.remove('swap'); sizeIsland(); }, 180);
}
let flashT;
function flashIsland(text){
  clearTimeout(flashT); setIsland(text, 'check');
  flashT = setTimeout(() => setIsland(focusMode ? 'Focus is on · notifications silenced' : sectionCopy[curSec], focusMode ? 'moon' : 'dot'), 2200);
}
island.addEventListener('click', () => { const o = island.classList.toggle('open'); island.setAttribute('aria-expanded', o); sizeIsland(); });
if (fine.matches) {
  island.addEventListener('mouseenter', () => { island.classList.add('open'); island.setAttribute('aria-expanded', true); sizeIsland(); });
  island.addEventListener('mouseleave', () => { island.classList.remove('open'); island.setAttribute('aria-expanded', false); sizeIsland(); });
}
requestAnimationFrame(sizeIsland);
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    curSec = en.target.dataset.sec;
    $$('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === curSec));
    if (!focusMode) setIsland(sectionCopy[curSec]);
  });
}, {rootMargin:'-45% 0px -50% 0px'});
$$('[data-sec]').forEach(s => io.observe(s));

/* ---------------- Notifications ---------------- */
function notify(title, body, color = '#0a7cff'){
  if (focusMode) return;
  const n = document.createElement('button');
  n.className = 'note';
  n.innerHTML = `<span class="ico" style="background:${color}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M12 4c4.7 0 8.5 3.1 8.5 7s-3.8 7-8.5 7c-1 0-2-.1-2.9-.4L5 19.5l1.2-3.4C4.5 14.8 3.5 13 3.5 11c0-3.9 3.8-7 8.5-7Z"/></svg></span><span><b>${title}</b><p>${body}</p></span><time>now</time>`;
  const kill = () => { n.classList.add('out'); setTimeout(() => n.remove(), 350); };
  n.addEventListener('click', kill);
  $('#notes').prepend(n); setTimeout(kill, 6000);
}
function sessionStorageGet(k){ try { return sessionStorage.getItem(k); } catch { return null; } }
function sessionStorageSet(k, v){ try { sessionStorage.setItem(k, v); } catch {} }
setTimeout(() => notify('Shahbaz', fine.matches ? 'Psst. The widgets on the desktop are draggable. Try throwing one.' : 'Psst. Scroll down to the Playground and change how this site looks.'), 4500);

/* ---------------- Copy email ---------------- */
async function copyEmail(){
  try { await navigator.clipboard.writeText(EMAIL); flashIsland('Email copied to clipboard'); }
  catch { const r = document.createRange(); r.selectNodeContents($('#mailText')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); flashIsland('Email selected. Press ⌘C to copy'); }
}
$('#copyMail').addEventListener('click', copyEmail);

/* ---------------- Commands (menus, Spotlight, context) ---------------- */
const go = id => $('#' + id).scrollIntoView({behavior: root.classList.contains('calm') ? 'auto' : 'smooth'});
const commands = {
  aboutWin: openAbout, settings: () => go('playground'), spotlight: openSpot, wallpaper: nextWall,
  theme: toggleTheme, copy: copyEmail, contact: () => { go('contact'); setTimeout(() => $('#msgIn').focus({preventScroll:true}), 600); }, grid: toggleGrid
};
const logoMenu = $('#logoMenu'), logoBtn = $('#logoBtn');
logoBtn.addEventListener('click', e => { e.stopPropagation(); const o = logoMenu.hidden; logoMenu.hidden = !o; logoBtn.setAttribute('aria-expanded', o); if (o) $('button', logoMenu).focus(); });
const ctx = $('#ctx');
function closeMenus(){ logoMenu.hidden = true; logoBtn.setAttribute('aria-expanded', false); ctx.hidden = true; }
document.addEventListener('click', e => {
  const c = e.target.closest('.menu [data-cmd]');
  if (c) { closeMenus(); commands[c.dataset.cmd]?.(); return; }
  if (!e.target.closest('.menu')) closeMenus();
});
document.addEventListener('contextmenu', e => {
  if (e.shiftKey || e.target.closest('input, textarea, a, .window, .spot') || !fine.matches) return;
  e.preventDefault(); closeMenus(); ctx.hidden = false;
  const w = ctx.offsetWidth, h = ctx.offsetHeight;
  ctx.style.left = Math.min(e.clientX, innerWidth - w - 8) + 'px';
  ctx.style.top = Math.min(e.clientY, innerHeight - h - 8) + 'px';
  $('[data-cmd="grid"]', ctx).textContent = gridOn ? 'Hide Layout Grid' : 'Show Layout Grid';
});
/* keyboard nav inside menus */
document.addEventListener('keydown', e => {
  const m = [logoMenu, ctx].find(x => !x.hidden); if (!m) return;
  const items = $$('button', m), i = items.indexOf(document.activeElement);
  if (e.key === 'ArrowDown') { items[(i + 1) % items.length].focus(); e.preventDefault(); }
  if (e.key === 'ArrowUp') { items[(i - 1 + items.length) % items.length].focus(); e.preventDefault(); }
});

/* Spotlight */
const spotLayer = $('#spotLayer'), spotIn = $('#spotIn'), spotRes = $('#spotRes');
const spotItems = [
  ...projects.map((p, i) => ({grp:'Projects', label:p.name, sub:p.platforms.join(', ') + ' · ' + p.year, color:p.c1, ico:'<rect x="4" y="4" width="16" height="16" rx="3"/>', run:() => { go('work'); setTimeout(() => openProject(i, $$('.card')[i]), 450); }})),
  ...Object.entries({home:'Home', work:'Work', reviews:'How I work', playground:'Playground', about:'About', life:'Stack: tools and habits', inspo:'Notes: what keeps me shipping', contact:'Contact'}).map(([s, label]) => ({grp:'Sections', label, sub:'Jump to section', color:'#8e8e93', ico:'<path d="M5 12h14M13 6l6 6-6 6"/>', run:() => go(s)})),
  {grp:'Commands', label:'Toggle dark mode', sub:'Appearance', color:'#1c1c1e', ico:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>', run:toggleTheme},
  {grp:'Commands', label:'Change wallpaper', sub:'Desktop', color:'#ff2d78', ico:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3 16 5-5 4 4 3-3 6 6"/>', run:() => { go('home'); nextWall(); }},
  {grp:'Commands', label:'Show layout grid', sub:'Layout overlay', color:'#ff375f', ico:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 3v18M15 3v18"/>', run:toggleGrid},
  {grp:'Commands', label:'Copy email address', sub:EMAIL, color:'#0a7cff', ico:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>', run:copyEmail},
  {grp:'Commands', label:'About this developer', sub:'Get Info', color:'#5e5ce6', ico:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>', run:openAbout},
  {grp:'Commands', label:'Jiggle mode', sub:'Make the widgets nervous', color:'#ff9500', ico:'<path d="M3 12c3-6 6-6 9 0s6 6 9 0"/>', run:() => { go('home'); setJiggle(!$('#widgets').classList.contains('jiggle')); }}
];
let spotSel = 0, spotList = [], spotOpener = null;
function renderSpot(){
  const q = spotIn.value.trim().toLowerCase();
  spotList = q ? spotItems.filter(it => (it.label + ' ' + it.sub + ' ' + it.grp).toLowerCase().includes(q)) : spotItems.filter(it => it.grp !== 'Sections').slice(0, 9);
  spotSel = Math.min(spotSel, Math.max(0, spotList.length - 1));
  if (!spotList.length) { spotRes.innerHTML = `<li class="spot-empty">No results for "${spotIn.value.replace(/[<>&]/g, '')}". Try "dark", "grid" or a project name.</li>`; return; }
  let html = '', g = '';
  spotList.forEach((it, i) => {
    if (it.grp !== g) { g = it.grp; html += `<li class="grp" role="presentation">${g}</li>`; }
    html += `<li><button role="option" aria-selected="${i === spotSel}" class="${i === spotSel ? 'sel' : ''}" data-i="${i}"><span class="sq" style="background:${it.color}"><svg viewBox="0 0 24 24">${it.ico}</svg></span><b>${it.label}</b><small>${it.sub}</small></button></li>`;
  });
  spotRes.innerHTML = html;
  $('.sel', spotRes)?.scrollIntoView({block:'nearest'});
}
function openSpot(){ spotOpener = document.activeElement; spotLayer.hidden = false; spotIn.value = ''; spotSel = 0; renderSpot(); setTimeout(() => spotIn.focus(), 10); }
function closeSpot(){ spotLayer.hidden = true; spotOpener?.focus?.({preventScroll:true}); }
function runSpot(i){ const it = spotList[i]; if (!it) return; closeSpot(); it.run(); }
spotIn.addEventListener('input', () => { spotSel = 0; renderSpot(); });
spotIn.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') { spotSel = (spotSel + 1) % spotList.length; renderSpot(); e.preventDefault(); }
  if (e.key === 'ArrowUp') { spotSel = (spotSel - 1 + spotList.length) % spotList.length; renderSpot(); e.preventDefault(); }
  if (e.key === 'Enter') runSpot(spotSel);
});
spotRes.addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) runSpot(+b.dataset.i); });
spotRes.addEventListener('mousemove', e => { const b = e.target.closest('button[data-i]'); if (b && +b.dataset.i !== spotSel) { spotSel = +b.dataset.i; renderSpot(); } });
$('[data-spot-close]').addEventListener('click', closeSpot);
$('#spotBtnTop').addEventListener('click', openSpot);

/* global keys */
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); spotLayer.hidden ? openSpot() : closeSpot(); return; }
  if (e.key === 'Escape') {
    if (!spotLayer.hidden) return closeSpot();
    if (!logoMenu.hidden || !ctx.hidden) return closeMenus();
    if (!layer.hidden) return closeWin();
    if (island.classList.contains('open')) { island.classList.remove('open'); sizeIsland(); }
  }
  if (!layer.hidden && curIdx >= 0 && !e.target.closest('input')) {
    if (e.key === 'ArrowRight') openProject((curIdx + 1) % projects.length);
    if (e.key === 'ArrowLeft') openProject((curIdx + projects.length - 1) % projects.length);
  }
  /* simple focus trap for the window */
  if (e.key === 'Tab' && !layer.hidden) {
    const f = $$('button, a[href], input', win).filter(x => !x.closest('[hidden]'));
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { f[f.length-1].focus(); e.preventDefault(); }
    else if (!e.shiftKey && document.activeElement === f[f.length-1]) { f[0].focus(); e.preventDefault(); }
  }
});

/* ---------------- Messages ---------------- */
const thread = $('#thread'), msgIn = $('#msgIn'), sendBtn = $('#sendBtn');
let lastSide = null, busy = false;
function bubble(text, side){
  const b = document.createElement('div');
  b.className = `b ${side} tail` + (lastSide && lastSide !== side ? ' gap' : '');
  if (lastSide === side) thread.lastElementChild?.classList.remove('tail');
  b.textContent = text; thread.append(b); lastSide = side;
  thread.scrollTop = thread.scrollHeight;
}
function typing(){
  const t = document.createElement('div'); t.className = 'b in tail typing' + (lastSide === 'out' ? ' gap' : '');
  t.innerHTML = '<i></i><i></i><i></i>'; t.setAttribute('aria-label', 'Shahbaz is typing');
  thread.append(t); thread.scrollTop = thread.scrollHeight; return t;
}
const replies = [
  [/avail|free|book|when|start|hire|opportunit/i, ["Yes — I'm available for new opportunities.", "I take on full-stack product work: web apps, SaaS features, APIs, and integrations. Tell me what you're building."]],
  [/rate|price|cost|budget|charge|\$|stack/i, ["My day-to-day stack is React, Next.js, Node.js, and MongoDB, plus integrations when the product needs them.", `Send a few lines about the role or project to ${EMAIL} and I'll reply within a day.`]],
  [/cv|resume|résumé|linkedin|experience|github/i, ["The short version is in the About section above.", "You can download the CV from the card on the right, or email me and I'll send it the same day."]],
  [/joke|funny|laugh/i, ["I once spent two hours chasing a bug that was a missing await.", "The fix was one word. The lesson was not."]],
  [/^(hi|hey|hello|yo|sup|hola)\b/i, ["Hey! Nice to meet you.", "What are you working on?"]],
  [/thank|thx|cheers/i, ["Anytime. Thanks for looking around."]]
];
const fallback = ["Love that.", `This chat runs on pre-written replies, so for the real conversation write to ${EMAIL}. Tap "Copy email" on the card to grab it.`];
async function send(text){
  text = text.trim(); if (!text || busy) return;
  busy = true; bubble(text, 'out'); msgIn.value = ''; sendBtn.disabled = true;
  const r = (replies.find(([re]) => re.test(text)) || [0, fallback])[1];
  for (const line of r) {
    await wait(450); const t = typing(); await wait(700 + line.length * 14); t.remove(); bubble(line, 'in');
  }
  busy = false;
}
const wait = ms => new Promise(r => setTimeout(r, ms));
msgIn.addEventListener('input', () => sendBtn.disabled = !msgIn.value.trim());
$('#compose').addEventListener('submit', e => { e.preventDefault(); send(msgIn.value); });
$$('#chips button').forEach(b => b.addEventListener('click', () => send(b.textContent)));
['Hey, thanks for scrolling all the way down.', "This is the part where we talk.", 'Type below or tap a suggestion. Replies here are pre-written — for anything real, email works best.'].forEach(t => bubble(t, 'in'));

/* ---------------- Star bursts ---------------- */
function burst(el, count = 14, glyph = '★'){
  if (root.classList.contains('calm') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const cols = ['var(--star)', 'var(--accent)', '#ff2d78', '#30c552', '#a550e0'];
  for (let i = 0; i < count; i++) {
    const sp = document.createElement('span'); sp.className = 'spark'; sp.textContent = glyph;
    sp.style.left = cx + 'px'; sp.style.top = cy + 'px'; sp.style.color = cols[i % cols.length];
    document.body.append(sp);
    const a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 80;
    sp.animate([{transform: 'translate(-50%,-50%) scale(.3)', opacity: 1},
      {transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d - 20}px)) scale(${.7 + Math.random() * .6}) rotate(${Math.random() * 360}deg)`, opacity: 0}],
      {duration: 650 + Math.random() * 400, easing: 'cubic-bezier(.2,.8,.3,1)'}).onfinish = () => sp.remove();
  }
}
/* ---------------- Reviews ---------------- */
const reviews = [
  ['End-to-end product development', 'ST', 'Principle', 'Core', 'I take a feature through requirements, UI, API, and data into a workflow that ships.'],
  ['Scalable and maintainable systems', 'ST', 'Principle', 'Core', 'I keep architecture clear and patterns reusable so the codebase stays readable as it grows.'],
  ['Third-party integrations', 'ST', 'Principle', 'Core', 'I wire speech, documents, and external APIs into product flows that stay reliable.'],
  ['Performance and reliability', 'ST', 'Principle', 'Core', 'I build for real use. Fast interfaces, stable backends, and edge cases handled with care.']
];
const avColors = ['#5ac8fa,#007aff', '#65e07a,#28b446', '#bf5af2,#8944ab', '#ff8a65,#ff3b30'];
const tints = ['#007aff', '#30c552', '#a550e0', '#ff3b30'], tilts = [-1.6, 1.4, -1.1, 1.8];
$('#rvRow').innerHTML = reviews.map(([t, n, r, d, b], i) => `<article class="rv" style="--tint:${tints[i % 4]};--rot:${tilts[i % 4]}deg">
  <div class="rv-who"><span class="av" style="--a:linear-gradient(180deg,${avColors[i % 4]})">${n}</span><span><b>${n}</b><small>${r}</small></span></div>
  <h4>${t}<time>${d}</time></h4><span class="stars" aria-label="Principle">${'★'.repeat(5)}</span><p>${b}</p>
  <div class="rv-foot"><span>How I work</span><button class="helpful" aria-pressed="false" data-n="${[12, 10, 9, 11][i % 4]}"><svg viewBox="0 0 24 24"><path d="M7 11v9H4v-9zM7 11l4-7a2 2 0 0 1 3 2l-1 4h5.5a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 17.3 20H7"/></svg><span>Helpful (${[12, 10, 9, 11][i % 4]})</span></button></div>
</article>`).join('');
$$('#rvRow .helpful').forEach(b => b.addEventListener('click', () => {
  const on = b.getAttribute('aria-pressed') !== 'true', n = +b.dataset.n + (on ? 1 : 0);
  b.setAttribute('aria-pressed', on); $('span', b).textContent = `Helpful (${n})`; if (on) burst(b, 7, '♥');
}));
{ const row = $('#rvRow'), step = () => ($('.rv', row)?.offsetWidth || 340) + 16;
  $('#rvNext').addEventListener('click', () => row.scrollBy({left: step(), behavior: 'smooth'}));
  $('#rvPrev').addEventListener('click', () => row.scrollBy({left: -step(), behavior: 'smooth'}));
  const stars = $$('#rate button');
  const paint = k => stars.forEach((s, i) => { s.textContent = i < k ? '★' : '☆'; });
  stars.forEach((s, i) => {
    s.addEventListener('mouseenter', () => paint(i + 1));
    s.addEventListener('click', () => {
      stars.forEach((x, j) => { x.setAttribute('aria-checked', j === i); x.classList.remove('pop'); });
      stars.slice(0, i + 1).forEach((x, j) => { void x.offsetWidth; x.style.animationDelay = j * 60 + 'ms'; x.classList.add('pop'); });
      paint(i + 1); $('#rate').dataset.k = i + 1; burst(s, 6 + i * 3);
      flashIsland(i >= 4 ? 'Five stars. You just made my week' : i >= 2 ? 'Thanks! Noted, I\'ll keep improving' : 'Ouch. Tell me why in Messages below');
    });
  });
  $('#rate').addEventListener('mouseleave', () => paint(+$('#rate').dataset.k || 0));
}

/* ---------------- Inspiration: Stickies stack ---------------- */
{ const quotes = [
    ['Make it work, then make it clean.', 'Ship rule #1'],
    ['Clear code beats clever code.', 'Every code review'],
    ['Own the full slice: UI, API, and data.', 'How I ship'],
    ['Edge cases are the product.', 'Production lesson'],
    ['Make the right path easy and the wrong path hard.', 'API & UX rule']
  ];
  const colors = ['#fff59a', '#bfe5ff', '#cdf5b8', '#ffc9df', '#e4ccff'], rots = [-2.5, 3, -4, 2, -1.5];
  const stack = $('#stStack');
  stack.innerHTML = quotes.map(([q, by], i) => `<figure class="sticky" style="--c:${colors[i]};--r:${rots[i]}deg"><span class="sticky-bar"></span><blockquote>${q}</blockquote><figcaption>— ${by}</figcaption></figure>`).join('');
  const notes = $$('.sticky', stack); let order = quotes.map((_, i) => i), busy = false;
  const layout = () => {
    order.forEach((idx, k) => { const n = notes[idx]; n.style.zIndex = quotes.length - k; n.style.setProperty('--k', k); n.classList.toggle('top', k === 0); n.setAttribute('aria-hidden', k !== 0); });
    $('#qCount').textContent = `${order[0] + 1} / ${quotes.length}`;
  };
  const reset = n => { n.style.translate = ''; n.style.rotate = ''; };
  function toss(dir = 1){
    if (busy) return; busy = true;
    const n = notes[order[0]];
    const a = n.animate([{translate: n.style.translate || '0px 0px', rotate: n.style.rotate || '0deg', opacity: 1}, {translate: `${dir * 135}% -12%`, rotate: `${dir * 24}deg`, opacity: 0}], {duration: 420, easing: 'cubic-bezier(.4,0,.7,1)'});
    a.onfinish = () => { reset(n); order.push(order.shift()); layout(); n.animate([{opacity: 0}, {opacity: 1}], {duration: 500}); busy = false; };
  }
  function back(){
    if (busy) return; busy = true;
    order.unshift(order.pop()); const n = notes[order[0]]; layout();
    n.animate([{translate: '-135% -12%', rotate: '-24deg', opacity: 0}, {translate: '0px 0px', rotate: '0deg', opacity: 1}], {duration: 520, easing: 'cubic-bezier(.34,1.3,.64,1)'}).onfinish = () => busy = false;
  }
  notes.forEach(n => {
    let sx = 0, sy = 0, dx = 0, down = false;
    n.addEventListener('pointerdown', e => { if (!n.classList.contains('top') || busy) return; down = true; dx = 0; sx = e.clientX; sy = e.clientY; n.setPointerCapture(e.pointerId); n.classList.add('dragging'); });
    n.addEventListener('pointermove', e => { if (!down) return; dx = e.clientX - sx; n.style.translate = `${dx}px ${(e.clientY - sy) * .35}px`; n.style.rotate = `${dx / 18}deg`; });
    const up = () => {
      if (!down) return; down = false; n.classList.remove('dragging');
      if (Math.abs(dx) > 90) return toss(Math.sign(dx));
      if (Math.abs(dx) < 5) { reset(n); return toss(1); }
      n.animate([{translate: n.style.translate, rotate: n.style.rotate}, {translate: '0px 0px', rotate: '0deg'}], {duration: 500, easing: 'cubic-bezier(.34,1.56,.64,1)'});
      reset(n);
    };
    n.addEventListener('pointerup', up); n.addEventListener('pointercancel', up);
  });
  $('#qNext').addEventListener('click', () => toss(1));
  $('#qPrev').addEventListener('click', back);
  layout();
}
/* Swiss railway clock: second hand sweeps in 58.5s, then waits at 12 */
{ const hh = $('#hh'), mh = $('#mh'), sh = $('#sh');
  const tickClock = () => {
    const d = new Date(), s = d.getSeconds() + d.getMilliseconds() / 1000, m = d.getMinutes(), h = d.getHours() % 12;
    sh.style.transform = `rotate(${Math.min(360, s / 58.5 * 360)}deg)`;
    mh.style.transform = `rotate(${m * 6}deg)`;
    hh.style.transform = `rotate(${h * 30 + m * .5}deg)`;
  };
  tickClock(); setInterval(tickClock, 100);
}

/* ---------------- Off the clock: Wallet ---------------- */
const trips = [
  {to:'ELL', city:'Elliott', year:2025, g:'linear-gradient(150deg,#4fb0ff,#1c3faa)', note:'Legal and estate-planning platform — onboarding, forms, and document generation end to end.'},
  {to:'BEN', city:'Benaa', year:2025, g:'linear-gradient(150deg,#3fd08a,#0b7a5a)', note:'Healthcare SaaS with AI clinical documentation and subscription-driven modules.'},
  {to:'RIA', city:'Riayah', year:2024, g:'linear-gradient(150deg,#ff6f9b,#b0175a)', note:'React Native mobile app owned end to end on a healthcare platform.'},
  {to:'REN', city:'Rentcomp', year:2024, g:'linear-gradient(150deg,#ffb347,#e8553c)', note:'Property comparison with scraping and market-context workflows.'}
];
const wallet = $('#wallet'); let order = trips.map((_, i) => i);
const plane = '<svg class="plane" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15.5v-1.8l-8-5V3.5a1.5 1.5 0 0 0-3 0v5.2l-8 5v1.8l8-2.5v5.2l-2 1.5V21l3.5-1 3.5 1v-1.3l-2-1.5V13z" transform="rotate(90 12 12)"/></svg>';
wallet.innerHTML = trips.map((tr, i) => `<button class="pass" data-i="${i}" style="--pg:${tr.g}" aria-label="${tr.city}, ${tr.year}">
  <span class="top"><span>LHE → ${tr.to}</span><span>${tr.city} · ${tr.year}</span></span>
  <span class="rt"><span><span class="city">Lahore</span><span class="code">LHE</span></span>${plane}<span style="text-align:right"><span class="city">${tr.city}</span><span class="code">${tr.to}</span></span></span>
  <span class="pnote">${tr.note}</span></button>`).join('');
function layoutPasses(){
  order.forEach((idx, k) => { const el = $(`.pass[data-i="${idx}"]`, wallet); el.style.setProperty('--k', k); el.style.zIndex = k + 1; el.setAttribute('aria-current', k === order.length - 1); });
}
$$('.pass', wallet).forEach(p => p.addEventListener('click', () => { const i = +p.dataset.i; if (order[order.length - 1] === i) return; order = order.filter(x => x !== i).concat(i); layoutPasses(); }));
layoutPasses();

/* ---------------- Off the clock: Voice Memos (Web Audio) ---------------- */
const memos = [
  {name:'Deploy checklist, take 4', date:'Oct 12', notes:[60,64,67,72,71,67,64,65,69,72,74,72], d:.34},
  {name:'API contract walkthrough', date:'Sep 30', notes:[72,67,69,64,65,60,62,67,64,60], d:.46},
  {name:'Greenfield scaffold riff', date:'Sep 2', notes:[60,62,64,65,67,69,71,72,71,69,67,65,64,62,60], d:.22}
];
const fmtT = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const playSvg = '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z"/></svg>', pauseSvg = '<svg viewBox="0 0 24 24"><path d="M6.5 5h4v14h-4zM13.5 5h4v14h-4z"/></svg>';
const memoList = $('#memos');
memoList.innerHTML = memos.map((m, i) => `<li><button class="memo" data-i="${i}" aria-pressed="false" aria-label="Play ${m.name}"><span class="mi">${playSvg}</span><span><b>${m.name}</b><small>${m.date}</small></span><span class="md">${fmtT(m.notes.length * m.d)}</span></button></li>`).join('');
let actx = null, analyser = null, master = null, playingMemo = -1, memoStop = 0, memoStart = 0, waveRaf = 0;
function ensureAudio(){
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
  if (!actx) { actx = new AC(); analyser = actx.createAnalyser(); analyser.fftSize = 256; analyser.connect(actx.destination); }
  if (actx.state === 'suspended') actx.resume();
  return actx;
}
function markMemos(){
  $$('.memo', memoList).forEach((b, i) => {
    const on = i === playingMemo; b.setAttribute('aria-pressed', on);
    b.setAttribute('aria-label', (on ? 'Pause ' : 'Play ') + memos[i].name);
    $('.mi', b).innerHTML = on ? pauseSvg : playSvg;
  });
}
function stopMemo(){
  if (master) { const g = master; g.gain.setTargetAtTime(0, actx.currentTime, .04); setTimeout(() => g.disconnect(), 300); master = null; }
  clearTimeout(memoStop); playingMemo = -1; markMemos(); drawWave();
}
function playMemo(i){
  const was = playingMemo; stopMemo(); if (was === i || !ensureAudio()) return;
  const m = memos[i]; master = actx.createGain(); master.gain.value = .9; master.connect(analyser);
  const t0 = actx.currentTime + .05;
  m.notes.forEach((note, k) => {
    const fq = 440 * 2 ** ((note - 69) / 12), s = t0 + k * m.d, e = s + m.d * .95;
    const o = actx.createOscillator(), o2 = actx.createOscillator(), g = actx.createGain(), g2 = actx.createGain(), lfo = actx.createOscillator(), lg = actx.createGain();
    o.type = 'triangle'; o.frequency.value = fq; o2.type = 'sine'; o2.frequency.value = fq * 2; g2.gain.value = .22;
    lfo.frequency.value = 5.5; lg.gain.value = fq * .007; lfo.connect(lg); lg.connect(o.frequency);
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(master);
    g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(.22, s + .035); g.gain.exponentialRampToValueAtTime(.12, s + m.d * .55); g.gain.linearRampToValueAtTime(0, e);
    [o, o2, lfo].forEach(x => { x.start(s); x.stop(e + .05); });
  });
  playingMemo = i; memoStart = performance.now();
  memoStop = setTimeout(stopMemo, (m.notes.length * m.d + .25) * 1000);
  markMemos(); drawWave();
}
memoList.addEventListener('click', e => { const b = e.target.closest('.memo'); if (b) playMemo(+b.dataset.i); });
const wave = $('#wave'), wctx = wave.getContext('2d'), freq = new Uint8Array(128);
function drawWave(){
  cancelAnimationFrame(waveRaf);
  const W = wave.width, H = wave.height, n = 44, bw = W / n; wctx.clearRect(0, 0, W, H);
  const cs = getComputedStyle(root), live = playingMemo >= 0 && analyser;
  if (live) analyser.getByteFrequencyData(freq);
  wctx.fillStyle = live ? cs.getPropertyValue('--rec').trim() : cs.getPropertyValue('--fg3').trim();
  for (let i = 0; i < n; i++) {
    const v = live ? freq[Math.floor(i * 1.4) + 2] / 255 : .16 + .12 * Math.abs(Math.sin(i * 1.7) + Math.sin(i * .63));
    const h = Math.max(H * .06, v * H * .84), x = i * bw + bw * .22, w = bw * .56;
    wctx.beginPath(); wctx.roundRect ? wctx.roundRect(x, (H - h) / 2, w, h, w / 2) : wctx.rect(x, (H - h) / 2, w, h); wctx.fill();
  }
  $('#vmTime').textContent = live ? fmtT((performance.now() - memoStart) / 1000) : '0:00';
  if (live) waveRaf = requestAnimationFrame(drawWave);
}
const sizeWave = () => { const dpr = devicePixelRatio || 1; wave.width = Math.max(2, wave.clientWidth * dpr | 0); wave.height = Math.max(2, wave.clientHeight * dpr | 0); drawWave(); };
new ResizeObserver(sizeWave).observe(wave);
$$('#appear button').forEach(b => b.addEventListener('click', () => setTimeout(drawWave, 50)));

/* ---------------- Off the clock: Camera ---------------- */
const scenes = [
  {name:'Lahore · Desk', s1:'#ff9a8b', s2:'#ffd3a5', sun:'#fff4d6', g1:'#7a4b6b', g2:'#3d2a4a', h:'#5a3654'},
  {name:'Commit · Late night', s1:'#8fc3ff', s2:'#e6f2ff', sun:'#ffffff', g1:'#2d5f7a', g2:'#12324a', h:'#3c4b5a'},
  {name:'Deploy · Staging, 2am', s1:'#0d0f2b', s2:'#4a2a6b', sun:'#ffe9a8', g1:'#1b1440', g2:'#070514', h:'#1a1238'},
  {name:'Review · PR daylight', s1:'#4aa8ff', s2:'#ffe0a3', sun:'#fffbe6', g1:'#e0a060', g2:'#b46a36', h:'#c9844a'}
];
const camModes = {NOIR:'grayscale(1) contrast(1.25)', NIGHT:'brightness(.72) saturate(.7) hue-rotate(-15deg) contrast(1.1)', PHOTO:'none', PORTRAIT:'saturate(1.25) contrast(1.08)'};
let sceneI = 0, camMode = 'PHOTO', shots = 6;
const vf = $('#vf'), sceneEl = $('#scene'), roll = $('#roll');
const sceneStyle = (s, mode) => `--s1:${s.s1};--s2:${s.s2};--sun:${s.sun};--g1:${s.g1};--g2:${s.g2};--h:${s.h};filter:${camModes[mode]}`;
const shotThumb = (si, mode, cls = '') => `<span class="th ${cls}" title="${scenes[si].name}"><span class="scene" style="${sceneStyle(scenes[si], mode)}"></span></span>`;
function applyScene(){ sceneEl.style.cssText = sceneStyle(scenes[sceneI], camMode); $('#vfName').textContent = scenes[sceneI].name; vf.dataset.mode = camMode; }
applyScene();
roll.innerHTML = [[0,'PHOTO'],[2,'NIGHT'],[1,'NOIR'],[3,'PORTRAIT'],[1,'PHOTO'],[2,'PHOTO'],[0,'NOIR'],[3,'PHOTO']].map(([s, m]) => shotThumb(s, m)).join('');
$('#lastShot').innerHTML = `<span class="scene" style="${sceneStyle(scenes[0], 'PHOTO')}"></span>`;
$$('#cmodes button').forEach(b => b.addEventListener('click', () => {
  camMode = b.textContent; $$('#cmodes button').forEach(x => x.setAttribute('aria-pressed', x === b)); applyScene();
}));
$('#flipScene').addEventListener('click', () => {
  vf.classList.add('switching');
  setTimeout(() => { sceneI = (sceneI + 1) % scenes.length; applyScene(); vf.classList.remove('switching'); }, 220);
});
vf.addEventListener('click', e => {
  const r = vf.getBoundingClientRect(), fsq = $('#fsq');
  fsq.style.left = (e.clientX - r.left) + 'px'; fsq.style.top = (e.clientY - r.top) + 'px';
  fsq.classList.remove('on'); void fsq.offsetWidth; fsq.classList.add('on');
});
function shutterSound(){
  if (!ensureAudio()) return;
  const len = actx.sampleRate * .06, buf = actx.createBuffer(1, len, actx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3;
  const src = actx.createBufferSource(), g = actx.createGain(); g.gain.value = .35;
  src.buffer = buf; src.connect(g); g.connect(actx.destination); src.start();
}
$('#shutter').addEventListener('click', () => {
  const fl = $('#flash'); fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go');
  shutterSound();
  roll.insertAdjacentHTML('afterbegin', shotThumb(sceneI, camMode, 'new'));
  while (roll.children.length > 8) roll.lastElementChild.remove();
  $('#lastShot').innerHTML = `<span class="scene" style="${sceneStyle(scenes[sceneI], camMode)}"></span>`;
  shots++; $('#rollCount').textContent = shots.toLocaleString('en-US') + ' photos';
});

/* ---------------- Remaining sections: cinematic bottom-to-top reveal ---------------- */
function splitWordsIn(el, startIdx = 0){
  let wIdx = startIdx;
  const walk = node => {
    if (node.nodeType === 3) {
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const outer = document.createElement('span');
          outer.className = 'cin-word';
          const inner = document.createElement('span');
          inner.className = 'cin-w';
          inner.style.setProperty('--wi', wIdx++);
          inner.textContent = part;
          outer.appendChild(inner);
          frag.appendChild(outer);
        }
      });
      node.replaceWith(frag);
    } else if (node.nodeType === 1 && !node.classList.contains('cin-word')) {
      [...node.childNodes].forEach(walk);
    }
  };
  walk(el);
  return wIdx;
}

function splitTitleIn(titleEl){
  let cIdx = 0;
  const fullText = titleEl.textContent.trim();
  titleEl.setAttribute('aria-label', fullText);
  const frag = document.createDocumentFragment();
  [...titleEl.childNodes].forEach(node => {
    if (node.nodeType === 3) {
      node.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          const sp = document.createElement('span');
          sp.className = 'sp';
          sp.setAttribute('aria-hidden', 'true');
          sp.textContent = ' ';
          frag.appendChild(sp);
        } else {
          const wordSpan = document.createElement('span');
          wordSpan.className = 'word-';
          [...part].forEach(ch => {
            const mask = document.createElement('span');
            mask.className = 'char-mask';
            mask.setAttribute('aria-hidden', 'true');
            const inn = document.createElement('span');
            inn.className = 'char-in';
            inn.style.setProperty('--i', cIdx++);
            inn.textContent = ch;
            mask.appendChild(inn);
            wordSpan.appendChild(mask);
          });
          frag.appendChild(wordSpan);
        }
      });
    } else if (node.nodeType === 1) {
      const mask = document.createElement('span');
      mask.className = 'char-mask';
      mask.setAttribute('aria-hidden', 'true');
      const inn = document.createElement('span');
      inn.className = 'char-in';
      inn.style.setProperty('--i', cIdx++);
      inn.appendChild(node.cloneNode(true));
      mask.appendChild(inn);
      frag.appendChild(mask);
    }
  });
  titleEl.textContent = '';
  titleEl.appendChild(frag);

  const chars = $$('.char-mask', titleEl);
  titleEl.addEventListener('pointermove', e => {
    if (!fine.matches || root.classList.contains('calm')) return;
    chars.forEach(l => {
      const r = l.getBoundingClientRect();
      const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      const t = Math.max(0, 1 - d / 200);
      l.style.transform = `translateY(${-t * 10 * whimsy * 2}px) scale(${1 + t * .05 * whimsy * 2})`;
    });
  });
  titleEl.addEventListener('pointerleave', () => chars.forEach(l => { l.style.transform = ''; }));
  chars.forEach(l => l.addEventListener('click', () => { l.classList.remove('boing'); void l.offsetWidth; l.classList.add('boing'); }));
}

function wrapLineIn(el, idx = 0){
  if (!el) return;
  el.classList.add('cin-mask');
  el.innerHTML = `<span class="cin-line" style="--li:${idx}">${el.innerHTML}</span>`;
}

const otherSecs = ['#reviews', '#playground', '#about', '#life', '#inspo', '#contact'].map(s => $(s)).filter(Boolean);
otherSecs.forEach(sec => {
  $$('.eyebrow', sec).forEach((el, i) => wrapLineIn(el, i));
  $$('h2.title', sec).forEach(el => splitTitleIn(el));
  $$('.sub', sec).forEach(el => splitWordsIn(el, 0));
});

/* Section-specific inner text & cards */
{
  const revSec = $('#reviews');
  if (revSec) {
    const bq = $('.rv-feature blockquote', revSec);
    if (bq) splitWordsIn(bq, 0);
    wrapLineIn($('.rv-feature figcaption > span:last-child', revSec), 2);
    $$('#rvRow .rv', revSec).forEach((card, i) => {
      card.style.setProperty('--ri', i);
      const p = $('p', card);
      if (p) splitWordsIn(p, 0);
    });
  }

  const playSec = $('#playground');
  if (playSec) {
    $$('.play-notes li', playSec).forEach((li, i) => {
      li.style.setProperty('--li', i);
      li.innerHTML = `<span class="cin-line" style="--li:${i}">${li.innerHTML}</span>`;
    });
    $$('#cc .mod', playSec).forEach((m, i) => m.style.setProperty('--mi', i));
  }

  const aboutSec = $('#about');
  if (aboutSec) {
    let bioW = 0;
    $$('.bio p', aboutSec).forEach(p => { bioW = splitWordsIn(p, Math.min(bioW, 18)); });
    $$('.groups .ghead', aboutSec).forEach((g, i) => wrapLineIn(g, i));
    $$('.groups .list > li', aboutSec).forEach((li, i) => li.style.setProperty('--ri', i));
    wrapLineIn($('.marq-label', aboutSec), 0);
  }

  const lifeSec = $('#life');
  if (lifeSec) {
    $$('.life .app', lifeSec).forEach((app, i) => {
      app.style.setProperty('--ai', i);
      wrapLineIn($('.app-h > div', app), i);
      const love = $('.love', app);
      if (love) splitWordsIn(love, 0);
    });
    $$('.also > *', lifeSec).forEach((ch, i) => ch.style.setProperty('--chi', i));
  }

  const inspoSec = $('#inspo');
  if (inspoSec) {
    $$('.board .pin', inspoSec).forEach((pin, i) => {
      pin.style.setProperty('--pi', i);
      wrapLineIn($('small', pin), 0);
      wrapLineIn($('b', pin), 1);
      const p = $('p', pin);
      if (p) splitWordsIn(p, 0);
    });
  }

  const contactSec = $('#contact');
  if (contactSec) {
    wrapLineIn($('.vcard h3', contactSec), 0);
    wrapLineIn($('.vcard .role', contactSec), 1);
    $$('.vcard .qa > *', contactSec).forEach((el, i) => el.style.setProperty('--qi', i));
    $$('.vcard .list > li', contactSec).forEach((li, i) => li.style.setProperty('--li', i));
  }

  const foot = $('footer');
  if (foot) {
    $$('.wrap > *', foot).forEach((el, i) => {
      el.style.setProperty('--fi', i);
      wrapLineIn(el, i);
    });
    otherSecs.push(foot);
  }
}

const secRevealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('sec-in');
    } else if (entry.boundingClientRect.top > innerHeight * 0.65) {
      entry.target.classList.remove('sec-in');
    }
  });
}, {threshold: 0.08});
requestAnimationFrame(() => setTimeout(() => otherSecs.forEach(s => secRevealObs.observe(s)), 60));
})();
