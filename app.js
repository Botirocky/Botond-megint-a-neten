(function () {
  'use strict';

  const GITHUB_USER = 'Botirocky';
  const EMAIL = 'buczibotond@gmail.com';
  const DISCORD = 'https://discord.gg/jNqdrqf6E';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const I18N = {
    hu: {
      skip: 'Ugrás a tartalomra',
      navProjects: 'Projektek', navLog: 'Napló', navUses: 'Eszközök', navSecurity: 'Biztonság', navContact: 'Kapcsolat',
      searchLabel: 'Keresés',
      heroLead: 'Hobbi fejlesztő. Linux-szerverekkel, hálózatokkal és beágyazott hardverrel foglalkozom – az etikus hekkelés szemszögéből: megérteni, hogyan működik valami, hogy biztonságosabbá lehessen tenni.',
      heroStatus: 'Jelenleg: saját szerverpark egy Raspberry Pi-n',
      heroCta: 'Projektek',
      specFocus: 'fókusz', specFocusVal: 'biztonság · self-hosting',
      aboutTitle: 'Amivel foglalkozom',
      aboutSub: 'Ez az oldal gyakorlás nekem, és hasznos lehet mindenkinek, akit hozzám hasonlóan érdekel a kódolás és a tech.',
      focus1Title: 'Biztonság', focus1Body: 'Etikus hekkelés, hálózatbiztonság és CTF-feladatok. Kizárólag saját vagy engedéllyel tesztelhető rendszereken.',
      focus2Title: 'Beágyazott rendszerek', focus2Body: 'ESP32 és Flipper Zero, szenzorok, kijelzők és saját firmware C/C++ nyelven.',
      focus3Title: 'Self-hosting és Linux', focus3Body: 'Saját szolgáltatások Raspberry Pi-n: DNS-szűrés, felhő, konténerek, VPN-elérés.',
      projectsTitle: 'Projektek', projectsSub: 'Élőben a GitHubról – a legutóbb frissített elöl.',
      projectsSearch: 'Keresés a projektek között', projectsSearchPh: 'Keresés név vagy leírás alapján…',
      projectsSort: 'Rendezés', sortPushed: 'Legutóbb frissített', sortName: 'Név szerint', sortStars: 'Csillagok szerint',
      projectsAll: 'Összes repó a GitHubon', allLangs: 'Mind', otherLang: 'Egyéb',
      projectsError: 'A GitHub most nem válaszol (lehet, hogy elértük a lekérési limitet).',
      projectsRetry: 'Újrapróbálás', projectsEmpty: 'Nincs a keresésnek megfelelő projekt.',
      noDesc: 'Nincs leírás.', live: 'élő oldal', updated: 'frissítve',
      logTitle: 'Napló', logSub: 'Rövid bejegyzések arról, min dolgozom – hardver, szerver, szoftver.',
      logAll: 'Mind', logHw: 'Hardver', logSrv: 'Szerver', logSw: 'Szoftver',
      logDone: 'kész', logWip: 'folyamatban', logOngoing: 'folyamatos', logCopy: 'Link másolása', logCopied: 'Link a vágólapon.',
      usesTitle: 'Eszközök', usesSub: 'Amivel nap mint nap dolgozom.',
      uses1: 'Munkaállomás', uses1a: 'Arch-alapú Linux', uses1b: 'csempéző ablakkezelő',
      uses2: 'Szerver', uses2a: 'DNS-szűrés', uses2b: 'saját felhő', uses2c: 'távoli elérés',
      uses3: 'Hardver', uses3a: 'szenzor · OLED',
      secTitle: 'Felelős közzététel',
      secSub: 'Ha hibát vagy sebezhetőséget találsz ezen az oldalon vagy valamelyik projektemben, kérlek először nekem jelezd, mielőtt nyilvánosságra hoznád.',
      sec1Title: 'Csak engedéllyel', sec1Body: 'Kizárólag saját, vagy írásos engedéllyel rendelkező rendszereket tesztelek.',
      sec2Title: 'Előbb a tulajdonos', sec2Body: 'A talált hibát a tulajdonosnak jelzem, és időt hagyok a javításra.',
      sec3Title: 'Nincs kész exploit', sec3Body: 'Működő támadókódot nem teszek közzé, a cél a tanulás és a védekezés.',
      secReport: 'Bejelentés e-mailben, lehetőleg a hiba leírásával és a reprodukálás lépéseivel.',
      secMail: 'Hiba bejelentése',
      contactTitle: 'Kapcsolat', contactSub: 'Kérdés, ötlet, közös projekt – írj bátran, vagy csatlakozz a Discord-szerveremhez.',
      copy: 'Másolás', copied: 'E-mail cím a vágólapon.', copyFail: 'Nem sikerült másolni: ',
      discordNote: 'közösségi szerver', linktreeNote: 'minden link egy helyen',
      footerHint: 'Tipp:', footerHintK: 'keresés', footerHintT: 'terminál',
      palettePh: 'Ugrás, projekt, parancs…', paletteEmpty: 'Nincs találat.',
      grpSections: 'Szekciók', grpActions: 'Műveletek', grpLog: 'Napló', grpProjects: 'Projektek', grpLinks: 'Linkek',
      actTheme: 'Téma váltása', actLang: 'Switch to English', actCopy: 'E-mail cím másolása', actTerm: 'Terminál megnyitása', actTop: 'Vissza az elejére',
      themeLight: 'Világos téma', themeDark: 'Sötét téma',
      menu: 'Menü', termOpen: 'Terminál megnyitása', langBtn: 'Switch to English'
    },
    en: {
      skip: 'Skip to content',
      navProjects: 'Projects', navLog: 'Devlog', navUses: 'Uses', navSecurity: 'Security', navContact: 'Contact',
      searchLabel: 'Search',
      heroLead: 'Hobby developer. I work with Linux servers, networks and embedded hardware – from an ethical hacking point of view: understand how something works so it can be made more secure.',
      heroStatus: 'Currently: my own server stack on a Raspberry Pi',
      heroCta: 'Projects',
      specFocus: 'focus', specFocusVal: 'security · self-hosting',
      aboutTitle: 'What I do',
      aboutSub: 'This site is practice for me, and may be useful to anyone who, like me, is into coding and tech.',
      focus1Title: 'Security', focus1Body: 'Ethical hacking, network security and CTF challenges. Only on my own systems or ones I have permission to test.',
      focus2Title: 'Embedded systems', focus2Body: 'ESP32 and Flipper Zero, sensors, displays and custom firmware in C/C++.',
      focus3Title: 'Self-hosting & Linux', focus3Body: 'My own services on a Raspberry Pi: DNS filtering, cloud storage, containers, VPN access.',
      projectsTitle: 'Projects', projectsSub: 'Live from GitHub – most recently updated first.',
      projectsSearch: 'Search projects', projectsSearchPh: 'Search by name or description…',
      projectsSort: 'Sort', sortPushed: 'Recently updated', sortName: 'By name', sortStars: 'By stars',
      projectsAll: 'All repositories on GitHub', allLangs: 'All', otherLang: 'Other',
      projectsError: 'GitHub is not responding right now (the rate limit may have been reached).',
      projectsRetry: 'Retry', projectsEmpty: 'No project matches your search.',
      noDesc: 'No description.', live: 'live site', updated: 'updated',
      logTitle: 'Devlog', logSub: 'Short notes on what I am working on – hardware, servers, software.',
      logAll: 'All', logHw: 'Hardware', logSrv: 'Server', logSw: 'Software',
      logDone: 'done', logWip: 'in progress', logOngoing: 'ongoing', logCopy: 'Copy link', logCopied: 'Link copied.',
      usesTitle: 'Uses', usesSub: 'What I work with every day.',
      uses1: 'Workstation', uses1a: 'Arch-based Linux', uses1b: 'tiling window manager',
      uses2: 'Server', uses2a: 'DNS filtering', uses2b: 'own cloud', uses2c: 'remote access',
      uses3: 'Hardware', uses3a: 'sensor · OLED',
      secTitle: 'Responsible disclosure',
      secSub: 'If you find a bug or vulnerability on this site or in one of my projects, please report it to me before making it public.',
      sec1Title: 'Permission only', sec1Body: 'I only test my own systems or ones I have written permission for.',
      sec2Title: 'Owner first', sec2Body: 'I report what I find to the owner and leave time for a fix.',
      sec3Title: 'No weaponised exploits', sec3Body: 'I do not publish working attack code; the goal is learning and defence.',
      secReport: 'Report by e-mail, ideally with a description and steps to reproduce.',
      secMail: 'Report an issue',
      contactTitle: 'Contact', contactSub: 'Questions, ideas, a project together – feel free to write, or join my Discord server.',
      copy: 'Copy', copied: 'E-mail address copied.', copyFail: 'Could not copy: ',
      discordNote: 'community server', linktreeNote: 'all links in one place',
      footerHint: 'Tip:', footerHintK: 'search', footerHintT: 'terminal',
      palettePh: 'Jump to, project, command…', paletteEmpty: 'No results.',
      grpSections: 'Sections', grpActions: 'Actions', grpLog: 'Devlog', grpProjects: 'Projects', grpLinks: 'Links',
      actTheme: 'Toggle theme', actLang: 'Váltás magyarra', actCopy: 'Copy e-mail address', actTerm: 'Open terminal', actTop: 'Back to top',
      themeLight: 'Light theme', themeDark: 'Dark theme',
      menu: 'Menu', termOpen: 'Open terminal', langBtn: 'Váltás magyarra'
    }
  };

  const DEVLOG = [
    {
      id: 'picloud', cat: 'srv', date: '2026-09', done: true,
      tags: ['Raspberry Pi', 'Linux', 'Ruby'],
      hu: { title: 'picloud – saját szerver egy Raspberry Pi-n', body: 'Otthon egy Raspberry Pi fut szerverként: Pi-hole szűri a reklámokat az egész hálózaton, mellette Nextcloud és a saját csevegőm is ezen megy. Kívülről Tailscale-en érem el. Írtam hozzá egy Ruby terminál-dashboardot is, ami egyetlen SSH-hívással kiírja a terhelést, a hőmérsékletet, a memóriát és a szolgáltatások állapotát.' },
      en: { title: 'picloud – my own server on a Raspberry Pi', body: 'A Raspberry Pi runs as my home server: Pi-hole blocks ads for the whole network, and Nextcloud plus my own chat app run on it too. I reach it from outside over Tailscale. I also wrote a Ruby terminal dashboard that shows load, temperature, memory and service status with a single SSH call.' }
    },
    {
      id: 'moodtop', cat: 'sw', date: '2026-09', done: true,
      tags: ['C', 'raylib'],
      hu: { title: 'moodtop – asztali kedvenc, aki érzi a CPU-t', body: 'Egy kis pixeles lény C-ben és raylibben, ami mindig az ablakok fölött ül. A hangulatát a processzor terhelése adja: üresjáratban alszik, közepes terhelésnél dolgozik, csúcson pánikol, és ha fogy a RAM, korog a gyomra. Minden rajz kódból készül, nincs egyetlen képfájl sem.' },
      en: { title: 'moodtop – a desktop pet that feels your CPU', body: 'A small pixel creature written in C with raylib that sits on top of every window. Its mood comes from CPU load: it sleeps when idle, works under medium load and panics at the peak, and its stomach growls when RAM runs low. Everything is drawn in code, there is not a single image file.' }
    },
    {
      id: 'weather', cat: 'hw', date: '2026-08', done: true,
      tags: ['ESP32', 'C++', 'IoT'],
      hu: { title: 'ESP32 időjárás-állomás', body: 'Egy BME280 szenzor méri a benti hőmérsékletet, páratartalmat és légnyomást, a kinti adatokat és a 3 napos előrejelzést az Open-Meteo adja. Egy kis OLED kijelzőn lapoz az adatok között, és van saját weboldala is grafikonokkal, amit a helyi hálózaton bármelyik telefonról meg lehet nyitni.' },
      en: { title: 'ESP32 weather station', body: 'A BME280 sensor measures indoor temperature, humidity and pressure, while outdoor data and a 3-day forecast come from Open-Meteo. It cycles through pages on a small OLED screen and also serves its own web page with charts that any phone on the local network can open.' }
    },
    {
      id: 'chat', cat: 'srv', date: '2026-07', done: true,
      tags: ['Python', 'WebSocket', 'E2EE'],
      hu: { title: 'Privát csevegő', body: 'Böngészős, többfelhasználós chat Python websockets szerverrel. Szobák, privát üzenetek, gépelésjelzés, és a szobajelszóból származtatott kulccsal végponttól végpontig titkosítás. Telepíthető appként (PWA), admin felülettel, és élesben fut a Pi-n.' },
      en: { title: 'Private chat', body: 'A browser-based multi-user chat with a Python websockets server. Rooms, direct messages, typing indicators and end-to-end encryption with a key derived from the room password. Installable as an app (PWA), with an admin panel, and it runs live on the Pi.' }
    },
    {
      id: 'flipper', cat: 'hw', date: '2026-06', done: false,
      tags: ['Flipper Zero', 'ESP32', 'C'],
      hu: { title: 'Flipper Zero + ESP32 WiFi-szkenner', body: 'A Flipper rádiója magától nem tud WiFi-t keresni, ezért egy ESP32 végzi a szkennelést, és UART-on küldi át az eredményt egy saját Flipper appnak. Az app listázza a hálózatokat jelerősséggel, csatornával és titkosítással. Csak a saját hálózatomon tesztelem.' },
      en: { title: 'Flipper Zero + ESP32 WiFi scanner', body: 'The Flipper radio cannot scan WiFi on its own, so an ESP32 does the scanning and sends the results over UART to a custom Flipper app. The app lists networks with signal strength, channel and encryption. I only test it on my own network.' }
    },
    {
      id: 'rice', cat: 'sw', date: '', done: false,
      tags: ['Linux', 'Hyprland', 'Lua'],
      hu: { title: 'Linux munkakörnyezet – CachyOS + Hyprland', body: 'A napi gépem CachyOS-t futtat Hyprland ablakkezelővel. A színek a háttérképből generálódnak, és követik őket a widgetek, a Neovim, sőt a bejelentkező képernyő is. Folyamatosan csiszolom, ez sosem lesz teljesen kész.' },
      en: { title: 'Linux workstation – CachyOS + Hyprland', body: 'My daily machine runs CachyOS with the Hyprland window manager. The colours are generated from the wallpaper, and the widgets, Neovim and even the login screen follow them. I keep polishing it; it will never be fully done.' }
    }
  ];

  const LANG_COLORS = {
    Python: '#3572A5', JavaScript: '#f1e05a', TypeScript: '#3178c6', HTML: '#e34c26', CSS: '#563d7c',
    C: '#555555', 'C++': '#f34b7d', Ruby: '#701516', Shell: '#89e051', Lua: '#000080', Go: '#00ADD8', Rust: '#dea584'
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const icon = (id, cls = '') => `<svg class="icon ${cls}"><use href="#i-${id}"/></svg>`;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  let lang = store.get('siteLang') === 'en' ? 'en' : 'hu';
  const t = key => (I18N[lang] && I18N[lang][key]) || I18N.hu[key] || key;

  function toast(msg) {
    const region = $('#toasts');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    region.appendChild(el);
    setTimeout(() => {
      el.classList.add('out');
      el.addEventListener('animationend', () => el.remove(), { once: true });
      setTimeout(() => el.remove(), 400);
    }, 3000);
  }

  async function copyText(text, okMsg) {
    try {
      await navigator.clipboard.writeText(text);
      toast(okMsg);
    } catch (e) {
      toast(t('copyFail') + text);
    }
  }

  function applyLang() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    const lb = $('#langToggle');
    lb.textContent = lang === 'en' ? 'HU' : 'EN';
    lb.setAttribute('aria-label', t('langBtn'));
    $('#menuToggle').setAttribute('aria-label', t('menu'));
    $('#termOpen').setAttribute('aria-label', t('termOpen'));
    updateThemeButton();
    document.dispatchEvent(new CustomEvent('langchange'));
  }

  function setLang(next) {
    lang = next;
    store.set('siteLang', lang);
    applyLang();
  }

  function currentTheme() { return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'; }

  function updateThemeButton() {
    const btn = $('#themeToggle');
    const dark = currentTheme() === 'dark';
    btn.innerHTML = icon(dark ? 'sun' : 'moon');
    btn.setAttribute('aria-label', dark ? t('themeLight') : t('themeDark'));
    btn.title = btn.getAttribute('aria-label');
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = dark ? '#09090b' : '#fafafa';
  }

  function toggleTheme() {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    store.set('theme', next);
    updateThemeButton();
  }

  function initHeader() {
    $('#themeToggle').addEventListener('click', toggleTheme);
    $('#langToggle').addEventListener('click', () => setLang(lang === 'en' ? 'hu' : 'en'));

    const nav = $('#siteNav');
    const menuBtn = $('#menuToggle');
    const setMenu = open => {
      nav.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.innerHTML = icon(open ? 'x' : 'menu');
    };
    menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    $$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) setMenu(false); });

    const links = $$('a[href^="#"]', nav);
    const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const visible = new Set();
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id); });
      const order = $$('main > section').map(s => s.id).filter(id => visible.has(id) && map.has(id));
      links.forEach(a => a.removeAttribute('aria-current'));
      if (order[0]) map.get(order[0]).setAttribute('aria-current', 'true');
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main > section').forEach(s => io.observe(s));
  }

  function initReveal() {
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    const targets = $$('.section .container');
    targets.forEach(el => el.classList.add('reveal'));
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .08 });
    targets.forEach(el => io.observe(el));
  }

  const projects = { all: [], lang: 'all', query: '', sort: 'pushed', state: 'loading' };

  async function fetchRepos() {
    const key = 'ghRepos:v2:' + GITHUB_USER;
    try {
      const cached = JSON.parse(sessionStorage.getItem(key) || 'null');
      if (cached && Date.now() - cached.at < 30 * 60 * 1000) return cached.repos;
    } catch (e) {}
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`, { headers: { Accept: 'application/vnd.github+json' } });
    if (!res.ok) throw new Error('GitHub ' + res.status);
    const repos = (await res.json())
      .filter(r => !r.fork && !r.archived && r.name.toLowerCase() !== GITHUB_USER.toLowerCase())
      .map(r => ({ name: r.name, desc: r.description || '', lang: r.language || '', stars: r.stargazers_count, pushed: r.pushed_at, url: r.html_url, home: r.homepage || '' }));
    try { sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), repos })); } catch (e) {}
    return repos;
  }

  function fmtDate(iso) {
    return new Date(iso).toLocaleDateString(lang === 'en' ? 'en-GB' : 'hu-HU', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function renderLangFilters() {
    const root = $('#langFilters');
    if (projects.state !== 'ready') { root.innerHTML = ''; return; }
    const counts = {};
    projects.all.forEach(r => { const l = r.lang || '—'; counts[l] = (counts[l] || 0) + 1; });
    const langs = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
    root.innerHTML = '';
    ['all', ...langs].forEach(l => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.setAttribute('aria-pressed', String(projects.lang === l));
      b.innerHTML = `${esc(l === 'all' ? t('allLangs') : l === '—' ? t('otherLang') : l)}<span class="count">${l === 'all' ? projects.all.length : counts[l]}</span>`;
      b.addEventListener('click', () => { projects.lang = l; renderLangFilters(); renderProjects(); });
      root.appendChild(b);
    });
  }

  function renderProjects() {
    const grid = $('#projectGrid');
    if (projects.state === 'loading') {
      grid.setAttribute('aria-busy', 'true');
      grid.innerHTML = Array.from({ length: 6 }, () =>
        `<div class="project skeleton" aria-hidden="true"><div class="bar" style="width:55%;height:14px"></div><div class="bar" style="width:90%"></div><div class="bar" style="width:70%"></div><div class="bar" style="width:40%;margin-top:auto"></div></div>`).join('');
      return;
    }
    grid.setAttribute('aria-busy', 'false');
    if (projects.state === 'error') {
      grid.innerHTML = `<div class="empty"><p>${esc(t('projectsError'))}</p><button class="btn btn-ghost" type="button" id="retryRepos">${icon('refresh')}${esc(t('projectsRetry'))}</button></div>`;
      $('#retryRepos').addEventListener('click', loadProjects);
      return;
    }
    const q = projects.query.trim().toLowerCase();
    let list = projects.all.filter(r =>
      (projects.lang === 'all' || (r.lang || '—') === projects.lang) &&
      (!q || r.name.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q)));
    const sorters = {
      pushed: (a, b) => new Date(b.pushed) - new Date(a.pushed),
      name: (a, b) => a.name.localeCompare(b.name, lang),
      stars: (a, b) => b.stars - a.stars || new Date(b.pushed) - new Date(a.pushed)
    };
    list = list.slice().sort(sorters[projects.sort]);
    if (!list.length) {
      grid.innerHTML = `<div class="empty"><p>${esc(t('projectsEmpty'))}</p></div>`;
      return;
    }
    grid.innerHTML = list.map(r => `
      <a class="project" href="${esc(r.home || r.url)}" target="_blank" rel="noopener">
        <div class="project-top"><span class="project-name">${esc(r.name)}</span>${icon('arrow')}</div>
        <p class="project-desc">${esc(r.desc || t('noDesc'))}</p>
        <div class="project-meta">
          ${r.lang ? `<span><i class="lang-dot" style="background:${LANG_COLORS[r.lang] || 'var(--muted)'}"></i>${esc(r.lang)}</span>` : ''}
          ${r.stars ? `<span>${icon('star')}${r.stars}</span>` : ''}
          <span>${esc(t('updated'))} ${esc(fmtDate(r.pushed))}</span>
          ${r.home ? `<span class="live-badge">● ${esc(t('live'))}</span>` : ''}
        </div>
      </a>`).join('');
  }

  async function loadProjects() {
    projects.state = 'loading';
    renderLangFilters();
    renderProjects();
    try {
      projects.all = await fetchRepos();
      projects.state = 'ready';
      $('#specRepos').textContent = String(projects.all.length);
    } catch (e) {
      projects.state = 'error';
      $('#specRepos').textContent = '—';
    }
    renderLangFilters();
    renderProjects();
    document.dispatchEvent(new CustomEvent('projectsloaded'));
  }

  function initProjects() {
    let timer;
    $('#projectSearch').addEventListener('input', e => {
      clearTimeout(timer);
      timer = setTimeout(() => { projects.query = e.target.value; renderProjects(); }, 120);
    });
    $('#projectSort').addEventListener('change', e => { projects.sort = e.target.value; renderProjects(); });
    document.addEventListener('langchange', () => { renderLangFilters(); renderProjects(); });
    loadProjects();
  }

  const log = { cat: 'all' };

  function renderLog() {
    const filters = $('#logFilters');
    const cats = { all: 'logAll', hw: 'logHw', srv: 'logSrv', sw: 'logSw' };
    filters.innerHTML = '';
    Object.keys(cats).forEach(c => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.setAttribute('aria-pressed', String(log.cat === c));
      b.textContent = t(cats[c]);
      b.addEventListener('click', () => { log.cat = c; renderLog(); });
      filters.appendChild(b);
    });

    const openIds = new Set($$('.log-entry[open]').map(d => d.id));
    const list = $('#logList');
    list.innerHTML = DEVLOG.filter(p => log.cat === 'all' || p.cat === log.cat).map(p => {
      const x = p[lang] || p.hu;
      const id = 'log-' + p.id;
      return `
        <li><details class="log-entry" id="${id}"${openIds.has(id) ? ' open' : ''}>
          <summary>
            <span class="log-date">${p.date ? esc(p.date) : esc(t('logOngoing'))}</span>
            <span><span class="log-title">${esc(x.title)}</span><span class="log-cat">${esc(t(cats[p.cat]))}</span></span>
            <span class="log-state ${p.done ? '' : 'wip'}">${esc(p.done ? t('logDone') : t('logWip'))}${icon('chevron')}</span>
          </summary>
          <div class="log-body">
            <p>${esc(x.body)}</p>
            <div class="log-tags">${p.tags.map(tag => `<span class="tag">${esc(tag)}</span>`).join('')}</div>
            <div class="log-actions"><button type="button" data-copy-log="${id}">${icon('hash')}${esc(t('logCopy'))}</button></div>
          </div>
        </details></li>`;
    }).join('');

    $$('[data-copy-log]', list).forEach(b => b.addEventListener('click', () => {
      const url = location.href.split('#')[0] + '#' + b.dataset.copyLog;
      history.replaceState(null, '', '#' + b.dataset.copyLog);
      copyText(url, t('logCopied'));
    }));
    $$('.log-entry', list).forEach(d => d.addEventListener('toggle', () => {
      if (d.open) history.replaceState(null, '', '#' + d.id);
    }));
  }

  function openLogEntry(id) {
    let el = document.getElementById(id);
    if (!el) { log.cat = 'all'; renderLog(); el = document.getElementById(id); }
    if (!el) return;
    el.open = true;
    el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    el.classList.add('flash');
    setTimeout(() => el.classList.remove('flash'), 1600);
  }

  function initLog() {
    renderLog();
    document.addEventListener('langchange', renderLog);
    const h = location.hash.slice(1);
    if (h.startsWith('log-')) setTimeout(() => openLogEntry(h), 50);
    window.addEventListener('hashchange', () => {
      const id = location.hash.slice(1);
      if (id.startsWith('log-')) openLogEntry(id);
    });
  }

  function goTo(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', '#' + id);
  }

  const Terminal = (function () {
    const overlay = $('#terminal');
    const body = $('#termBody');
    const input = $('#termInput');
    const hist = [];
    let hi = 0;
    let lastFocus = null;

    function print(html, cls) {
      const line = document.createElement('div');
      line.className = 't-line' + (cls ? ' ' + cls : '');
      line.innerHTML = html;
      body.appendChild(line);
      body.scrollTop = body.scrollHeight;
    }

    const A = s => `<span class="t-accent">${s}</span>`;
    const commands = {
      help: () => [
        lang === 'en' ? 'Available commands:' : 'Elérhető parancsok:',
        `  ${A('whoami')}      ${lang === 'en' ? 'about me' : 'rólam röviden'}`,
        `  ${A('projects')}    ${lang === 'en' ? 'list GitHub projects' : 'GitHub projektek listája'}`,
        `  ${A('log')}         ${lang === 'en' ? 'devlog entries' : 'napló-bejegyzések'}`,
        `  ${A('open')} &lt;id&gt;   ${lang === 'en' ? 'open a devlog entry' : 'napló-bejegyzés megnyitása'}`,
        `  ${A('goto')} &lt;id&gt;   ${lang === 'en' ? 'jump to a section' : 'ugrás egy szekcióhoz'}`,
        `  ${A('contact')}     ${lang === 'en' ? 'contact info' : 'elérhetőségek'}`,
        `  ${A('theme')}       ${lang === 'en' ? 'toggle theme' : 'téma váltása'}`,
        `  ${A('lang')}        ${lang === 'en' ? 'toggle language' : 'nyelv váltása'}`,
        `  ${A('date')} · ${A('echo')} · ${A('clear')} · ${A('exit')}`
      ],
      whoami: () => [
        'Buczi Botond',
        lang === 'en' ? 'Hobby developer – Linux servers, networks, embedded hardware, ethical hacking.' : 'Hobbi fejlesztő – Linux-szerverek, hálózatok, beágyazott hardver, etikus hekkelés.'
      ],
      projects: () => {
        if (projects.state !== 'ready') return [`<span class="t-muted">${lang === 'en' ? 'Projects are not loaded yet.' : 'A projektek még nem töltődtek be.'}</span>`];
        return projects.all.slice(0, 15).map(r => `${A(esc(r.name.padEnd(28)))} <span class="t-muted">${esc(r.lang || '—')}</span>`);
      },
      log: () => DEVLOG.map(p => `${A(p.id.padEnd(10))} ${esc((p[lang] || p.hu).title)}`),
      ls: () => commands.log(),
      open: args => {
        const p = DEVLOG.find(x => x.id === (args[0] || '').toLowerCase());
        if (!p) return [`<span class="t-err">${lang === 'en' ? 'Usage: open &lt;id&gt; (see: log)' : 'Használat: open &lt;id&gt; (lásd: log)'}</span>`];
        close();
        setTimeout(() => openLogEntry('log-' + p.id), 200);
        return null;
      },
      cat: args => {
        const p = DEVLOG.find(x => x.id === (args[0] || '').toLowerCase());
        if (!p) return [`<span class="t-err">cat: ${esc(args[0] || '')}: ${lang === 'en' ? 'no such entry' : 'nincs ilyen bejegyzés'}</span>`];
        const x = p[lang] || p.hu;
        return [A(esc(x.title)), esc(x.body)];
      },
      goto: args => {
        const ids = ['top', 'about', 'projects', 'devlog', 'uses', 'security', 'contact'];
        const id = (args[0] || '').toLowerCase();
        if (!ids.includes(id)) return [`<span class="t-muted">goto ${ids.join(' | ')}</span>`];
        close();
        setTimeout(() => goTo(id), 200);
        return null;
      },
      contact: () => [
        `E-mail:   ${A(EMAIL)}`,
        `Discord:  ${A(DISCORD.replace('https://', ''))}`,
        `GitHub:   ${A('github.com/' + GITHUB_USER)}`,
        `YouTube:  ${A('youtube.com/@Botirocky')}`
      ],
      theme: () => { toggleTheme(); return [`theme = ${A(currentTheme())}`]; },
      lang: () => { setLang(lang === 'en' ? 'hu' : 'en'); return [`lang = ${A(lang)}`]; },
      date: () => [new Date().toLocaleString(lang === 'en' ? 'en-GB' : 'hu-HU')],
      echo: args => [esc(args.join(' '))],
      sudo: () => [`<span class="t-err">${lang === 'en' ? 'Permission denied. Nice try.' : 'Hozzáférés megtagadva. Szép próbálkozás.'}</span>`],
      clear: () => { body.innerHTML = ''; return null; },
      exit: () => { close(); return null; }
    };
    const aliases = { about: 'whoami', social: 'contact', cls: 'clear', quit: 'exit', cd: 'goto' };

    function run(raw) {
      const line = raw.trim();
      if (!line) return;
      print(`<span class="t-prompt">botond@neten:~$</span> ${esc(line)}`);
      hist.push(line);
      hi = hist.length;
      const [name, ...args] = line.split(/\s+/);
      const key = aliases[name.toLowerCase()] || name.toLowerCase();
      const fn = commands[key];
      if (!fn) {
        print(`<span class="t-err">${esc(name)}: ${lang === 'en' ? 'command not found' : 'ismeretlen parancs'}</span> – ${A('help')}`);
        return;
      }
      const out = fn(args);
      if (out) out.forEach(l => print(l));
    }

    function open() {
      Palette.close();
      lastFocus = document.activeElement;
      overlay.hidden = false;
      if (!body.dataset.init) {
        print(`${A('botondmegintaneten.hu')} <span class="t-muted">— ${lang === 'en' ? 'type' : 'írd be:'}</span> ${A('help')}`);
        body.dataset.init = '1';
      }
      setTimeout(() => input.focus(), 30);
    }
    function close() {
      if (overlay.hidden) return;
      overlay.hidden = true;
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    $('#termOpen').addEventListener('click', open);
    $('#termClose').addEventListener('click', close);
    overlay.addEventListener('mousedown', e => { if (e.target === overlay) close(); });
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') { run(input.value); input.value = ''; }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (hi > 0) input.value = hist[--hi] || ''; }
      else if (e.key === 'ArrowDown') { e.preventDefault(); if (hi < hist.length - 1) input.value = hist[++hi] || ''; else { hi = hist.length; input.value = ''; } }
      else if (e.key === 'Tab') {
        e.preventDefault();
        const v = input.value.trim().toLowerCase();
        const m = Object.keys(commands).filter(c => c.startsWith(v));
        if (v && m.length === 1) input.value = m[0] + ' ';
      }
    });

    return { open, close, get isOpen() { return !overlay.hidden; } };
  })();

  const Palette = (function () {
    const overlay = $('#palette');
    const input = $('#paletteInput');
    const list = $('#paletteList');
    let items = [];
    let shown = [];
    let sel = 0;
    let lastFocus = null;

    function build() {
      const sections = [
        ['top', 'Buczi Botond'], ['about', t('aboutTitle')], ['projects', t('navProjects')], ['devlog', t('navLog')],
        ['uses', t('navUses')], ['security', t('secTitle')], ['contact', t('navContact')]
      ];
      items = [
        ...sections.map(([id, label]) => ({ group: t('grpSections'), icon: 'hash', label, run: () => goTo(id) })),
        { group: t('grpActions'), icon: currentTheme() === 'dark' ? 'sun' : 'moon', label: t('actTheme'), run: toggleTheme },
        { group: t('grpActions'), icon: 'globe', label: t('actLang'), run: () => setLang(lang === 'en' ? 'hu' : 'en') },
        { group: t('grpActions'), icon: 'copy', label: t('actCopy'), hint: EMAIL, run: () => copyText(EMAIL, t('copied')) },
        { group: t('grpActions'), icon: 'terminal', label: t('actTerm'), hint: '`', run: () => setTimeout(Terminal.open, 0) },
        ...DEVLOG.map(p => ({ group: t('grpLog'), icon: 'file', label: (p[lang] || p.hu).title, hint: p.date, run: () => openLogEntry('log-' + p.id) })),
        ...projects.all.map(r => ({ group: t('grpProjects'), icon: 'github', label: r.name, hint: r.lang, run: () => window.open(r.home || r.url, '_blank', 'noopener') })),
        { group: t('grpLinks'), icon: 'chat', label: 'Discord', hint: 'discord.gg', run: () => window.open(DISCORD, '_blank', 'noopener') },
        { group: t('grpLinks'), icon: 'github', label: 'GitHub', hint: '@' + GITHUB_USER, run: () => window.open('https://github.com/' + GITHUB_USER, '_blank', 'noopener') },
        { group: t('grpLinks'), icon: 'youtube', label: 'YouTube', hint: '@Botirocky', run: () => window.open('https://www.youtube.com/@Botirocky', '_blank', 'noopener') },
        { group: t('grpLinks'), icon: 'mail', label: 'E-mail', hint: EMAIL, run: () => { location.href = 'mailto:' + EMAIL; } }
      ];
    }

    function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

    function render() {
      const q = norm(input.value.trim());
      shown = q ? items.filter(i => norm(i.label + ' ' + (i.hint || '') + ' ' + i.group).includes(q)) : items;
      if (sel >= shown.length) sel = Math.max(0, shown.length - 1);
      if (!shown.length) {
        list.innerHTML = `<li class="palette-empty">${esc(t('paletteEmpty'))}</li>`;
        input.removeAttribute('aria-activedescendant');
        return;
      }
      let html = '';
      let group = '';
      shown.forEach((it, i) => {
        if (it.group !== group) { group = it.group; html += `<li class="palette-group" role="presentation">${esc(group)}</li>`; }
        html += `<li class="palette-item" role="option" id="pi-${i}" data-i="${i}" aria-selected="${i === sel}">${icon(it.icon)}<span>${esc(it.label)}</span>${it.hint ? `<span class="hint">${esc(it.hint)}</span>` : ''}</li>`;
      });
      list.innerHTML = html;
      input.setAttribute('aria-activedescendant', 'pi-' + sel);
      const cur = $('#pi-' + sel);
      if (cur) cur.scrollIntoView({ block: 'nearest' });
    }

    function choose(i) {
      const it = shown[i];
      if (!it) return;
      close(true);
      it.run();
    }

    function open() {
      if (!overlay.hidden) return;
      Terminal.close();
      lastFocus = document.activeElement;
      build();
      input.value = '';
      sel = 0;
      overlay.hidden = false;
      render();
      setTimeout(() => input.focus(), 20);
    }
    function close(skipFocus) {
      if (overlay.hidden) return;
      overlay.hidden = true;
      if (!skipFocus && lastFocus && lastFocus.focus) lastFocus.focus();
    }

    input.addEventListener('input', () => { sel = 0; render(); });
    input.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(shown.length - 1, sel + 1); render(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); render(); }
      else if (e.key === 'Enter') { e.preventDefault(); choose(sel); }
    });
    list.addEventListener('mousemove', e => {
      const li = e.target.closest('.palette-item');
      if (li && Number(li.dataset.i) !== sel) { sel = Number(li.dataset.i); render(); }
    });
    list.addEventListener('click', e => {
      const li = e.target.closest('.palette-item');
      if (li) choose(Number(li.dataset.i));
    });
    overlay.addEventListener('mousedown', e => { if (e.target === overlay) close(); });
    $('#paletteOpen').addEventListener('click', open);
    document.addEventListener('projectsloaded', () => { if (!overlay.hidden) { build(); render(); } });

    return { open, close, get isOpen() { return !overlay.hidden; } };
  })();

  function trapFocus(e) {
    const overlay = Palette.isOpen ? $('#palette') : Terminal.isOpen ? $('#terminal') : null;
    if (!overlay || e.key !== 'Tab') return;
    if (Terminal.isOpen && e.target.id === 'termInput') return;
    const f = $$('button, input, [href]', overlay).filter(el => !el.disabled);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function initKeys() {
    document.addEventListener('keydown', e => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        Palette.isOpen ? Palette.close() : Palette.open();
        return;
      }
      if (e.key === 'Escape') {
        if (Palette.isOpen) { Palette.close(); return; }
        if (Terminal.isOpen) { Terminal.close(); return; }
      }
      trapFocus(e);
      if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === '`') { e.preventDefault(); Terminal.open(); }
      else if (e.key === '/') { e.preventDefault(); Palette.open(); }
    });
  }

  function initContact() {
    $('#copyEmail').addEventListener('click', () => copyText(EMAIL, t('copied')));
  }

  function initSW() {
    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
      window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(() => {}));
    }
  }

  initHeader();
  applyLang();
  initReveal();
  initProjects();
  initLog();
  initContact();
  initKeys();
  initSW();
})();
