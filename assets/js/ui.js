/* Shared UI helpers for the attendee (user) side */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const page = document.body.dataset.page || '';

  const CATEGORY_ICON = { Technology: 'cpu', Music: 'music-2', Business: 'briefcase-business', Startup: 'rocket', Design: 'pen-tool', Health: 'heart-pulse', Comedy: 'laugh', Sports: 'trophy' };

  // Symbris Global mark: two symmetric arcs (two communities) reaching for one keystone, a bridge over the interlocked S + G
  function logoMark(uid = 'a', cls = 'h-full w-full', animate = false) {
    const font = `font-family="Outfit, 'Segoe UI', Arial, sans-serif" font-size="64" font-weight="800"`;
    return `<svg viewBox="0 0 120 120" class="${cls}${animate ? ' sg-anim' : ''}" role="img" aria-label="Symbris Global logo"><defs>
      <linearGradient id="sgL-${uid}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#7C3AED"/><stop offset="1" stop-color="#A78BFA"/></linearGradient>
      <linearGradient id="sgR-${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FCD34D"/><stop offset="1" stop-color="#F59E0B"/></linearGradient>
      <linearGradient id="sgB-${uid}" gradientUnits="userSpaceOnUse" x1="26" y1="0" x2="94" y2="0"><stop offset="0" stop-color="#8B5CF6"/><stop offset="1" stop-color="#F5B83D"/></linearGradient></defs>
      <path class="sg-arc sg-arc-l" pathLength="1" d="M12 66 A48 48 0 0 1 47.6 19.6" fill="none" stroke="url(#sgL-${uid})" stroke-width="9" stroke-linecap="round"/>
      <path class="sg-arc sg-arc-r" pathLength="1" d="M108 66 A48 48 0 0 0 72.4 19.6" fill="none" stroke="url(#sgR-${uid})" stroke-width="9" stroke-linecap="round"/>
      <circle class="sg-dot" cx="60" cy="18" r="5" fill="#FFFFFF"/>
      <g class="sg-letters"><text x="72" y="100" text-anchor="middle" ${font} fill="url(#sgR-${uid})">G</text>
      <text x="46" y="100" text-anchor="middle" ${font} fill="#FFFFFF" stroke="#0D0818" stroke-width="5" paint-order="stroke" stroke-linejoin="round">S</text></g>
      <path class="sg-line" pathLength="1" d="M26 111 H94" stroke="url(#sgB-${uid})" stroke-width="5" stroke-linecap="round"/></svg>`;
  }
  function wordmark(size = 'base') {
    const big = size === 'lg';
    return `<span class="leading-none"><span class="block font-display ${big ? 'text-xl' : 'text-[17px]'} font-bold tracking-[0.16em] text-white">SYMBRIS</span><span class="mt-1 block font-display ${big ? 'text-[11px]' : 'text-[9.5px]'} font-semibold tracking-[0.62em] text-gold-400">GLOBAL</span></span>`;
  }

  function header() {
    const links = [['events.html', 'Events', 'events'], ['index.html#how', 'How it works', 'how'], ['index.html#organizers', 'For organisers', 'org'], ['tickets.html', 'My tickets', 'tickets']];
    const mine = Store.myOrders().length;
    return `
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-white focus:text-ink-950 focus:px-4 focus:py-2 focus:rounded-lg">Skip to content</a>
    <div id="scrollProg" class="fixed inset-x-0 top-0 z-[60] h-[3px] bg-gradient-to-r from-brand-500 via-fuchsia-500 to-gold-400" aria-hidden="true"></div>
    <header id="topbar" class="fixed inset-x-0 top-0 z-50 transition-colors duration-300">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mt-3 flex h-16 items-center justify-between gap-4 rounded-2xl border border-white/10 bg-ink-900/60 px-4 backdrop-blur-xl sm:px-5">
          <a href="index.html" class="logo-link flex items-center gap-2.5 text-white" aria-label="Symbris Global home">
            <span class="block h-10 w-10 shrink-0" aria-hidden="true">${logoMark('hd', 'h-full w-full', true)}</span>${wordmark()}
          </a>
          <!-- NAVIGATION HIDDEN: landing page only for now. Remove this comment to bring the menu back.
          <nav class="hidden items-center gap-1 lg:flex" aria-label="Primary">
            ${links.map(([h, l, k]) => `<a href="${h}" class="relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${page === k ? 'text-white' : 'nav-link text-slate-300 hover:text-white'}">${l}${k === 'tickets' && mine ? `<span class="ml-1.5 rounded-full bg-accent-500 px-1.5 py-0.5 text-[11px] font-bold text-ink-950">${mine}</span>` : ''}${page === k ? '<span class="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-brand-400 to-accent-400"></span>' : ''}</a>`).join('')}
          </nav>
          -->
          <div class="flex items-center gap-2">
            <a href="#upcoming" class="btn-shine hidden min-h-[44px] items-center gap-2 rounded-xl bg-accent-500 px-5 text-sm font-semibold text-ink-950 shadow-cta transition hover:bg-accent-400 sm:inline-flex">Get tickets <i data-lucide="arrow-right" class="h-4 w-4" aria-hidden="true"></i></a>
            <!-- MOBILE MENU BUTTON HIDDEN: landing page only for now.
            <button id="menuBtn" class="grid h-11 w-11 place-items-center rounded-xl border border-white/10 text-white lg:hidden" aria-label="Open menu" aria-expanded="false" aria-controls="mobileMenu"><i data-lucide="menu" class="h-5 w-5" aria-hidden="true"></i></button>
            -->
          </div>
        </div>
      </div>
      <!-- MOBILE MENU HIDDEN: landing page only for now.
      <div id="mobileMenu" class="pointer-events-none fixed inset-0 z-50 opacity-0 fade lg:hidden" aria-hidden="true">
        <div data-close class="absolute inset-0 bg-ink-950/80 backdrop-blur-sm"></div>
        <nav class="drawer absolute right-0 top-0 flex h-full w-[86%] max-w-sm translate-x-full flex-col gap-1 border-l border-white/10 bg-ink-900 p-6" aria-label="Mobile">
          <div class="mb-6 flex items-center justify-between"><span class="font-display text-lg font-bold">Menu</span><button data-close class="grid h-11 w-11 place-items-center rounded-xl border border-white/10" aria-label="Close menu"><i data-lucide="x" class="h-5 w-5" aria-hidden="true"></i></button></div>
          ${links.map(([h, l]) => `<a href="${h}" class="flex min-h-[48px] items-center rounded-xl px-4 text-base font-medium text-slate-200 hover:bg-white/5">${l}</a>`).join('')}
          <a href="admin/index.html" class="flex min-h-[48px] items-center gap-2 rounded-xl px-4 text-base font-medium text-slate-200 hover:bg-white/5"><i data-lucide="shield-check" class="h-4 w-4" aria-hidden="true"></i>Admin panel (demo)</a>
          <a href="events.html" class="mt-auto inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-accent-500 font-semibold text-ink-950">Get tickets</a>
        </nav>
      </div>
      -->
    </header>`;
  }

  function footer() {
    return `
    <footer class="relative border-t border-white/10 bg-ink-950">
      <div class="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div class="lg:col-span-2">
          <a href="index.html" class="logo-link inline-flex items-center gap-3 text-white" aria-label="Symbris Global home"><span class="block h-12 w-12 shrink-0" aria-hidden="true">${logoMark('ft')}</span>${wordmark('lg')}</a>
          <p class="mt-4 font-display text-base font-semibold text-gold-400">Beyond Events. Into Experiences.</p>
          <p class="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">A world of business, communities and experiences. We organise, sell and settle conferences, summits and festivals — every payment is held safely in escrow until the event is delivered.</p>
          <div class="mt-5 flex items-center gap-2 text-xs text-slate-400"><i data-lucide="shield-check" class="h-4 w-4 text-money-400" aria-hidden="true"></i>PCI-DSS payments · GST invoices · Escrow protected</div>
        </div>
        <!-- FOOTER NAVIGATION HIDDEN: these pages are not published yet.
        <div><h3 class="font-display text-sm font-semibold uppercase tracking-wider text-white">Attend</h3><ul class="mt-4 space-y-2.5 text-sm text-slate-400"><li><a class="hover:text-white" href="events.html">Browse events</a></li><li><a class="hover:text-white" href="tickets.html">My tickets</a></li><li><a class="hover:text-white" href="index.html#how">Refund policy</a></li></ul></div>
        -->
        <div><h3 class="font-display text-sm font-semibold uppercase tracking-wider text-white">Organise</h3><ul class="mt-4 space-y-2.5 text-sm text-slate-400"><li><a class="hover:text-white" href="#organizers">Sell with Symbris Global</a></li><li><a class="hover:text-white" href="#organizers">Managed events</a></li><li><a class="hover:text-white" href="#money">Payouts & fees</a></li></ul></div>
        <div><h3 class="font-display text-sm font-semibold uppercase tracking-wider text-white">Newsletter</h3><p class="mt-4 text-sm text-slate-400">New events every Friday.</p>
          <form class="mt-3 flex gap-2" onsubmit="event.preventDefault(); UI.toast('Subscribed — see you Friday!'); this.reset();"><label for="nl" class="sr-only">Email address</label><input id="nl" type="email" required placeholder="you@email.com" class="min-h-[44px] w-full rounded-xl border border-white/10 bg-white/5 px-3 text-sm text-white placeholder:text-slate-500 focus:border-brand-400"><button class="min-h-[44px] rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white hover:bg-brand-500">Join</button></form></div>
      </div>
      <div class="border-t border-white/10"><div class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8"><span>© 2026 Symbris Global (demo). All payments in this demo are simulated.</span><!-- ADMIN HIDDEN: <a href="admin/index.html" class="inline-flex items-center gap-1.5 hover:text-white"><i data-lucide="shield-check" class="h-3.5 w-3.5" aria-hidden="true"></i>Admin panel</a> --></div></div>
    </footer>
    <!-- ADMIN HIDDEN: admin panel is not published.
    <a href="admin/index.html" class="fixed bottom-4 right-4 z-40 hidden items-center gap-2 rounded-full border border-white/15 bg-ink-800/90 px-4 py-2.5 text-xs font-semibold text-white shadow-glow backdrop-blur lg:inline-flex" title="Switch to admin side"><span class="h-2 w-2 rounded-full bg-money-400"></span>Demo: open Admin</a>
    -->
    <div id="toasts" class="fixed bottom-20 right-4 z-[90] flex flex-col gap-2" role="status" aria-live="polite"></div>`;
  }

  function toast(msg, type = 'ok') {
    const box = $('#toasts'); if (!box) return;
    const el = document.createElement('div');
    el.className = 'toast-enter flex max-w-sm items-start gap-3 rounded-xl border border-white/10 bg-ink-800 px-4 py-3 text-sm text-white shadow-glow';
    el.innerHTML = `<i data-lucide="${type === 'err' ? 'circle-alert' : 'circle-check'}" class="mt-0.5 h-4 w-4 shrink-0 ${type === 'err' ? 'text-rose-400' : 'text-money-400'}" aria-hidden="true"></i><span>${esc(msg)}</span>`;
    box.appendChild(el); icons(); setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .3s'; setTimeout(() => el.remove(), 300); }, 3200);
  }

  function icons() { if (window.lucide) lucide.createIcons({ attrs: { 'stroke-width': 1.9 } }); }

  function img(src, alt, cls = '') {
    return `<img src="${src}" alt="${esc(alt)}" loading="lazy" decoding="async" class="${cls}" onerror="this.onerror=null;this.removeAttribute('src');this.classList.add('img-fallback')">`;
  }

  function dateRange(ev) {
    const s = new Date(ev.start), e = new Date(ev.end);
    if (ev.start === ev.end) return Store.fmtDate(s, { day: 'numeric', month: 'short', year: 'numeric' });
    const sameMonth = s.getMonth() === e.getMonth();
    return `${s.getDate()}${sameMonth ? '' : ' ' + s.toLocaleString('en-IN', { month: 'short' })}–${e.getDate()} ${e.toLocaleString('en-IN', { month: 'short' })} ${e.getFullYear()}`;
  }

  const isNew = ev => ev.createdByAdmin && Date.now() - new Date(ev.created).getTime() < 7 * 864e5;

  function eventCard(ev) {
    const sold = Store.eventSold(ev), cap = Store.capacity(ev), pct = Math.min(100, Math.round(sold / cap * 100));
    const d = new Date(ev.start);
    const sp = (ev.speakers || []).map(Store.speaker).filter(Boolean);
    const faces = sp.slice(0, 3).map(p => `<img src="${p.photo}" alt="" loading="lazy" class="h-8 w-8 rounded-full border-2 border-ink-900 object-cover" onerror="this.remove()">`).join('')
      + (sp.length > 3 ? `<span class="grid h-8 w-8 place-items-center rounded-full border-2 border-ink-900 bg-ink-600 text-[10px] font-bold text-white">+${sp.length - 3}</span>` : '');
    const status = !ev.salesOpen ? '<span class="glass absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-rose-200"><span class="h-1.5 w-1.5 rounded-full bg-rose-400"></span>Sales paused</span>'
      : pct > 70 ? '<span class="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-accent-500 px-3 py-1 text-xs font-semibold text-ink-950"><i data-lucide="flame" class="h-3.5 w-3.5" aria-hidden="true"></i>Selling fast</span>'
      : isNew(ev) ? '<span class="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-money-500 px-3 py-1 text-xs font-semibold text-ink-950"><span class="relative flex h-2 w-2"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink-950/60"></span><span class="relative h-2 w-2 rounded-full bg-ink-950"></span></span>Just announced</span>' : '';
    return `
    <article class="ev-card card-glow reveal group" data-tilt>
      <div class="ev-media">
        ${img(ev.thumb, ev.title, 'ev-img')}
        <div class="ev-shade"></div>
        <div class="ev-date glass"><span class="block text-[10px] font-bold uppercase tracking-[0.2em] text-gold-300">${d.toLocaleString('en-IN', { weekday: 'short' })}</span><span class="block font-display text-[26px] font-bold leading-none text-white">${d.getDate()}</span><span class="mt-0.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-200">${d.toLocaleString('en-IN', { month: 'short' })}</span></div>
        <span class="glass absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-white"><i data-lucide="${CATEGORY_ICON[ev.category] || 'sparkles'}" class="h-3.5 w-3.5 text-gold-300" aria-hidden="true"></i>${esc(ev.category)}</span>
        ${status}
        <span class="ev-peek glass inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-white" aria-hidden="true">View details <i data-lucide="arrow-up-right" class="h-4 w-4" aria-hidden="true"></i></span>
      </div>
      <div class="spot"></div>
      <div class="relative z-[2] flex flex-1 flex-col px-5 pb-5 pt-4">
        <p class="flex items-center gap-1.5 text-xs font-medium text-slate-400"><i data-lucide="calendar-days" class="h-3.5 w-3.5 text-brand-300" aria-hidden="true"></i>${dateRange(ev)}<span class="mx-1 text-slate-600">•</span><i data-lucide="map-pin" class="h-3.5 w-3.5 text-brand-300" aria-hidden="true"></i>${esc(ev.city)}</p>
        <h3 class="mt-2 font-display text-lg font-semibold leading-snug text-white"><a href="event.html?id=${ev.id}" class="after:absolute after:inset-0 after:z-[4] after:rounded-[28px] focus:outline-none"><span class="ev-title-line">${esc(ev.title)}</span></a></h3>
        <p class="mt-1 truncate text-sm text-slate-400">${esc(ev.venue)}</p>
        <div class="mt-4 flex items-center justify-between gap-3">
          <div class="faces flex -space-x-2">${faces || '<span class="grid h-8 w-8 place-items-center rounded-full border-2 border-ink-900 bg-ink-700 text-brand-200"><i data-lucide="users" class="h-3.5 w-3.5" aria-hidden="true"></i></span>'}</div>
          <span class="text-xs text-slate-400"><span class="font-semibold text-white tnum">${sold.toLocaleString('en-IN')}</span> going · <span class="tnum">${pct}%</span> sold</span>
        </div>
        <div class="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/[.07]"><div class="bar-fill h-full rounded-full bg-gradient-to-r from-brand-500 via-fuchsia-500 to-gold-400" style="--w:${Math.max(3, pct)}%"></div></div>
        <div class="mt-5 flex items-end justify-between border-t border-white/[.07] pt-4">
          <div><div class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">From</div><div class="font-display text-2xl font-bold text-white tnum">${Store.fmt(Store.minPrice(ev))}</div></div>
          <span class="ev-go grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white" aria-hidden="true"><i data-lucide="arrow-right" class="h-5 w-5"></i></span>
        </div>
      </div>
    </article>`;
  }

  // Speaker card: grayscale → colour, rotating gradient ring, glass caption that opens on hover
  function speakerCard(p, note = '') {
    return `
    <figure class="spk-card reveal group" data-tilt>
      <div class="spk-media petal">
        ${img(p.photo, p.name, '')}
        <span class="spk-ring"></span>
        <span class="spk-badge glass grid h-9 w-9 place-items-center rounded-full text-gold-300" aria-hidden="true"><i data-lucide="mic" class="h-4 w-4"></i></span>
        <figcaption class="spk-cap glass">
          <div class="font-display font-semibold leading-tight text-white">${esc(p.name)}</div>
          <div class="mt-0.5 text-xs text-slate-300">${esc(p.role)} · <span class="text-gold-300">${esc(p.company)}</span></div>
          ${note ? `<div class="spk-more"><span><span class="mt-2 flex items-center gap-1.5 border-t border-white/10 pt-2 text-[11px] text-slate-300"><i data-lucide="calendar-check" class="h-3.5 w-3.5 shrink-0 text-brand-300" aria-hidden="true"></i><span class="truncate">${esc(note)}</span></span></span></div>` : ''}
        </figcaption>
      </div>
    </figure>`;
  }

  function countdown(el, target) {
    const units = [['days', 864e5], ['hours', 36e5], ['minutes', 6e4], ['seconds', 1e3]];
    el.innerHTML = units.map(([u]) => `<div class="petal grad-border flex min-w-[68px] flex-col items-center justify-center bg-gradient-to-br from-brand-600/90 to-fuchsia-700/80 px-3 py-3 sm:min-w-[84px] sm:py-4"><span data-u="${u}" class="inline-block font-display text-2xl font-bold text-white tnum sm:text-4xl">00</span><span class="mt-1 text-[11px] font-medium uppercase tracking-wider text-brand-100">${u}</span></div>`).join('');
    const tick = () => {
      let diff = Math.max(0, new Date(target).getTime() - Date.now());
      units.forEach(([u, ms]) => { const v = Math.floor(diff / ms); diff -= v * ms; const node = el.querySelector(`[data-u="${u}"]`); const t = String(v).padStart(2, '0'); if (node && node.textContent !== t) { node.textContent = t; if (!reduced && node.dataset.ready) { node.classList.remove('tick'); void node.offsetWidth; node.classList.add('tick'); } node.dataset.ready = '1'; } });
    };
    tick(); setInterval(tick, 1000);
  }

  function reveal() {
    const els = $$('.reveal:not(.in)');
    const show = (el, i) => {
      el.style.setProperty('--d', Math.min(i, 7) * 85 + 'ms');
      el.classList.add('in');
      el.addEventListener('animationend', function done(e) { if (e.target !== el) return; el.classList.add('done'); el.removeEventListener('animationend', done); });
      $$('[data-count]', el).concat(el.matches('[data-count]') ? [el] : []).forEach(countUp);
    };
    if (reduced || !('IntersectionObserver' in window)) { els.forEach(e => { e.classList.add('in', 'done'); }); return; }
    const io = new IntersectionObserver(entries => {
      entries.filter(en => en.isIntersecting).map(en => en.target)
        .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) ? -1 : 1)
        .forEach((el, i) => { show(el, i); io.unobserve(el); });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    els.forEach(e => io.observe(e));
  }

  // Count a number up from 0 — keeps any prefix/suffix such as "₹" or " Cr" or "+"
  function countUp(el) {
    if (el.dataset.counted) return; el.dataset.counted = '1';
    const final = el.dataset.count || el.textContent;
    const m = final.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/); if (!m || reduced) { el.textContent = final; return; }
    const target = parseFloat(m[2].replace(/,/g, '')), dec = (m[2].split('.')[1] || '').length, grouped = m[2].includes(',');
    const fmtN = n => grouped ? n.toLocaleString('en-IN', { minimumFractionDigits: dec, maximumFractionDigits: dec }) : n.toFixed(dec);
    const t0 = performance.now(), dur = 1600;
    const step = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 4); el.textContent = m[1] + fmtN(target * e) + m[3]; if (k < 1) requestAnimationFrame(step); else el.textContent = final; };
    requestAnimationFrame(step);
  }

  // Pointer effects: 3D tilt + parallax on [data-tilt], cursor spotlight on .card-glow
  function pointerFx() {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduced || !fine) return;
    let active = null, raf = 0, last = null;
    const reset = el => { el.classList.remove('is-tilting'); ['--rx', '--ry', '--px', '--py'].forEach(v => el.style.removeProperty(v)); };
    document.addEventListener('pointermove', e => {
      last = e;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = last.target.closest && last.target.closest('[data-tilt], .card-glow');
        if (active && active !== el) reset(active);
        active = el; if (!el) return;
        const r = el.getBoundingClientRect(), x = (last.clientX - r.left) / r.width, y = (last.clientY - r.top) / r.height;
        el.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
        if (el.hasAttribute('data-tilt')) {
          el.classList.add('is-tilting');
          el.style.setProperty('--ry', ((x - .5) * 9).toFixed(2) + 'deg'); el.style.setProperty('--rx', ((.5 - y) * 9).toFixed(2) + 'deg');
          el.style.setProperty('--px', ((x - .5) * 2).toFixed(3)); el.style.setProperty('--py', ((y - .5) * 2).toFixed(3));
        }
      });
    }, { passive: true });
    document.addEventListener('pointerleave', () => { if (active) reset(active); active = null; });
  }

  function openLayer(layer, panelSel = '.drawer') {
    layer.classList.remove('pointer-events-none', 'opacity-0'); layer.setAttribute('aria-hidden', 'false');
    const p = layer.querySelector(panelSel); if (p) requestAnimationFrame(() => p.classList.remove('translate-x-full', 'translate-y-full'));
    document.body.style.overflow = 'hidden';
    const f = layer.querySelector('button, a, input, select'); if (f) setTimeout(() => f.focus(), 60);
  }
  function closeLayer(layer, panelSel = '.drawer', cls = 'translate-x-full') {
    layer.classList.add('pointer-events-none', 'opacity-0'); layer.setAttribute('aria-hidden', 'true');
    const p = layer.querySelector(panelSel); if (p) p.classList.add(cls);
    document.body.style.overflow = '';
  }

  // LANDING PAGE LAUNCH: only index.html is published for now. Links that point at the
  // other pages stay on the landing page — "browse" links filter the event list,
  // event/ticket links show a "launching soon" note. Set to false when the pages go live.
  const LANDING_ONLY = true;
  function landingGuard() {
    if (!LANDING_ONLY) return;
    document.addEventListener('click', e => {
      const a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
      const h = a.getAttribute('href') || '';
      if (!/^(events|event|tickets)\.html|^admin\//.test(h)) return;
      e.preventDefault();
      if (h.startsWith('events.html')) document.dispatchEvent(new CustomEvent('landing:browse', { detail: { cat: new URLSearchParams(h.split('?')[1] || '').get('cat') || '' } }));
      else toast('Event pages and ticket booking are launching soon.');
    });
  }

  function mount() {
    const h = $('#site-header'), f = $('#site-footer');
    if (h) h.outerHTML = header();
    if (f) f.outerHTML = footer();
    const menu = $('#mobileMenu'), btn = $('#menuBtn');
    if (btn) {
      btn.addEventListener('click', () => { openLayer(menu); btn.setAttribute('aria-expanded', 'true'); });
      $$('[data-close]', menu).forEach(c => c.addEventListener('click', () => { closeLayer(menu); btn.setAttribute('aria-expanded', 'false'); btn.focus(); }));
      $$('nav a', menu).forEach(a => a.addEventListener('click', () => closeLayer(menu)));
    }
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu && menu.getAttribute('aria-hidden') === 'false') closeLayer(menu); });
    const bar = $('#topbar');
    const prog = $('#scrollProg');
    const onScroll = () => { if (bar) bar.classList.toggle('scrolled', window.scrollY > 10); if (prog) { const h = document.documentElement.scrollHeight - innerHeight; prog.style.setProperty('--p', h > 0 ? (scrollY / h).toFixed(4) : 0); } };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    $$('[data-logo-mark]').forEach((el, i) => { el.innerHTML = logoMark('m' + i, 'h-full w-full', el.hasAttribute('data-animate')); });
    icons(); reveal(); pointerFx(); landingGuard();
  }

  window.UI = { logoMark, wordmark, speakerCard, countUp, $, $$, esc, icons, img, toast, eventCard, countdown, reveal, dateRange, mount, openLayer, closeLayer, CATEGORY_ICON, reduced };
})();
