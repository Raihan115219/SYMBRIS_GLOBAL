/* Symbris Global logo, traced from the hand sketch.
   Gold brush stroke + purple stroke form a dome over an interlocked S and G (the S lies over the G at the top
   and passes under it at the bottom left), four dots trail off the crown, a gold underline, then SYMBRIS / GLOBAL.
   Coordinates are in the sketch's own space (182 x 172). */
(function () {
  const THEME = {
    gold1: '#F59E0B', gold2: '#FCD34D',   // sketch red
    p1: '#C4B5FD', p2: '#7C3AED',         // sketch black (strokes, dots)
    s1: '#DDD6FE', s2: '#8B5CF6',         // the S
    text: '#EDE9FE', text2: '#F5B83D',    // SYMBRIS, GLOBAL
    gap: '#0D0818'                        // background colour used to cut the interlace gaps
  };

  const SWOOSH_GOLD = 'M28 52.5 L52 51.5 C55.5 42 65 29 85.5 18 C70 19.5 54 26 42 34 C34 40 29.5 46 28 52.5 Z';
  const SWOOSH_PURPLE = 'M79 30 C90 26.8 104 27.5 114.5 34.5 C125 41 133.5 46.5 138.5 52.5 L120 52.5 C113.5 43 102 35.5 79 33.2 Z';
  const S = 'M80.5 40.5 L83.4 44 L83.6 56 L80 56 L79.6 50 C76 48.4 69.5 47.8 66.5 50.4 C64.6 52.3 65 55.6 67.5 57.4 ' +
    'C76 60.5 86 63 88 72 L88.6 79 C88.3 85.5 82 89.6 73 89.6 C64 89.6 58.5 92 55.6 94.2 L49.6 94.2 L48 84 L46.8 76 ' +
    'L50.6 82 C54 84 60 84 66.5 83 C71.5 82 76 80.6 77.4 78 L77 71.5 C76 67.6 70 65.2 64 63 C60 61 58 59 58 56 ' +
    'L58 52 C58.5 47 63 44 70 43.8 C74 43.6 77 43.8 79.5 44.5 L79.5 42 Z';
  const G = 'M81 58.6 C88 55.4 100 55.2 111.5 58 L112.8 64 L112.8 72 L111 75.5 L101 64.5 C98 64 94 63.8 92 64.2 ' +
    'C82 66 74 69 71.8 73 C68 78 65 83 65.2 88 C65.4 93 68 97 73 99.4 C78 101.2 86 101.6 100.4 101.4 L100.4 89.5 ' +
    'L95 89.2 L94 83.3 L118.4 83.3 L118.4 88.6 L111.6 89.6 L111.6 109 C104 110.6 92 110.8 84 109.8 ' +
    'C76 108.8 69 106 65 102 C60.5 97.5 57 91 57 84 C57 76 60 70 64 66 C68.5 61.5 74 59.6 81 58.6 Z';
  const DOTS = [[91, 17.5, 2.7], [98.2, 16, 1.6], [103.6, 14, 1.25], [110.6, 12.2, 1]];

  function svg(opts = {}) {
    const uid = opts.uid || 'sg';
    const c = Object.assign({}, THEME, opts.palette || {});
    const text = !!opts.text;
    const view = opts.view || (text ? '22 6 136 146' : '25.5 4 120 120');
    const cls = opts.cls || 'h-full w-full';
    const id = n => `${n}-${uid}`;
    const bg = opts.bg ? `<rect x="25.5" y="4" width="120" height="120" rx="28" fill="${c.gap}"/>` : '';
    const words = text ? `<g class="sg-words" font-family="Outfit, 'Segoe UI', Arial, sans-serif">
        <text x="27.5" y="137" font-size="21.5" font-weight="500" fill="${c.text}" textLength="118" lengthAdjust="spacing">SYMBRIS</text>
        <text x="92" y="148" font-size="12.5" font-weight="500" fill="${c.text2}" textLength="48" lengthAdjust="spacing">GLOBAL</text></g>` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" class="${cls}${opts.animate ? ' sg-anim' : ''}" role="img" aria-label="Symbris Global logo"><defs>
      <linearGradient id="${id('gd')}" gradientUnits="userSpaceOnUse" x1="28" y1="110" x2="120" y2="18"><stop offset="0" stop-color="${c.gold1}"/><stop offset="1" stop-color="${c.gold2}"/></linearGradient>
      <linearGradient id="${id('pp')}" gradientUnits="userSpaceOnUse" x1="80" y1="20" x2="135" y2="55"><stop offset="0" stop-color="${c.p1}"/><stop offset="1" stop-color="${c.p2}"/></linearGradient>
      <linearGradient id="${id('ss')}" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="95"><stop offset="0" stop-color="${c.s1}"/><stop offset="1" stop-color="${c.s2}"/></linearGradient>
      <clipPath id="${id('under')}"><rect x="40" y="76" width="31" height="40"/></clipPath>
      <mask id="${id('ml')}" maskUnits="userSpaceOnUse" x="0" y="0" width="182" height="172"><path class="sg-draw" pathLength="1" d="M40 52 C45 38 62 24 86 17" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round"/></mask>
      <mask id="${id('mr')}" maskUnits="userSpaceOnUse" x="0" y="0" width="182" height="172"><path class="sg-draw sg-draw-r" pathLength="1" d="M78 31 C100 30 122 38 131 54" fill="none" stroke="#fff" stroke-width="26" stroke-linecap="round"/></mask></defs>
      ${bg}
      <g class="sg-arc sg-arc-l"><path mask="url(#${id('ml')})" d="${SWOOSH_GOLD}" fill="url(#${id('gd')})"/></g>
      <g class="sg-arc sg-arc-r"><path mask="url(#${id('mr')})" d="${SWOOSH_PURPLE}" fill="url(#${id('pp')})"/></g>
      <g class="sg-dot" fill="${c.p1}">${DOTS.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
      <g class="sg-letters" stroke="${c.gap}" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke">
        <path d="${G}" fill="url(#${id('gd')})" stroke="none"/>
        <path d="${S}" fill="url(#${id('ss')})"/>
        <path d="${G}" fill="url(#${id('gd')})" clip-path="url(#${id('under')})"/>
      </g>
      <path class="sg-line" pathLength="1" d="M29.5 116.5 L142.5 116" stroke="url(#${id('gd')})" stroke-width="3" stroke-linecap="round" fill="none"/>
      ${words}</svg>`;
  }

  window.SymbrisLogo = { svg, THEME };
})();
