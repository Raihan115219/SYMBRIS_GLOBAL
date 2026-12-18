/* =========================================================================
   Symbris Global demo store
   - All data lives in localStorage so the user side and admin side share it.
   - Money model: the PLATFORM is merchant of record. Every rupee a buyer pays
     lands in the platform escrow. The platform keeps commission + convenience
     fee, and releases the rest to the organiser (advance or final payout).
   ========================================================================= */
(function () {
  const KEY = 'stagepass_demo_v1';
  const DAY = 86400000;

  const IMG = (id, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
  const AVA = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=400&h=400&q=70&crop=faces`;

  /* ---------- deterministic random for seed data ---------- */
  function rng(seed) { return function () { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  const SPEAKERS = [
    { id: 'sp1', name: 'Aarav Mehta', role: 'CTO', company: 'Nimbus Labs', photo: AVA('photo-1507003211169-0a1dd7228f2d') },
    { id: 'sp2', name: 'Priya Raman', role: 'VP Design', company: 'Kitecraft', photo: AVA('photo-1494790108377-be9c29b29330') },
    { id: 'sp3', name: 'Daniel Okafor', role: 'Head of AI', company: 'Orbitline', photo: AVA('photo-1500648767791-00dcc994a43e') },
    { id: 'sp4', name: 'Meera Iyer', role: 'Founder', company: 'Lumen Health', photo: AVA('photo-1438761681033-6461ffad8d80') },
    { id: 'sp5', name: 'Rohan Kapoor', role: 'Partner', company: 'Banyan Ventures', photo: AVA('photo-1472099645785-5658abf4ff4e') },
    { id: 'sp6', name: 'Sara Lindqvist', role: 'Principal Researcher', company: 'Northwind AI', photo: AVA('photo-1544005313-94ddf0286df2') },
    { id: 'sp7', name: 'Kabir Sethi', role: 'Music Producer', company: 'Pulse Records', photo: AVA('photo-1506794778202-cad84cf45f1d') },
    { id: 'sp8', name: 'Ananya Das', role: 'Product Lead', company: 'Paysetu', photo: AVA('photo-1534528741775-53994a69daeb') }
  ];

  const ORGANIZERS = [
    { id: 'org1', name: 'TechNova Media', contact: 'Rahul Verma', city: 'Bengaluru', kyc: 'verified', bank: 'HDFC Bank •• 4521', commission: null, status: 'active', joined: '2025-03-12' },
    { id: 'org2', name: 'Banyan Events', contact: 'Sneha Kulkarni', city: 'Mumbai', kyc: 'verified', bank: 'ICICI Bank •• 0917', commission: 8, status: 'active', joined: '2025-06-02' },
    { id: 'org3', name: 'Kitecraft Studio', contact: 'Vikram Nair', city: 'Pune', kyc: 'verified', bank: 'Axis Bank •• 3380', commission: null, status: 'active', joined: '2025-09-18' },
    { id: 'org4', name: 'Pulse Live', contact: 'Ishita Bose', city: 'Goa', kyc: 'verified', bank: 'Kotak Bank •• 7712', commission: null, status: 'active', joined: '2024-11-05' },
    { id: 'org5', name: 'Lumen Health Network', contact: 'Dr. Arjun Rao', city: 'Hyderabad', kyc: 'pending', bank: 'SBI •• 2290', commission: null, status: 'active', joined: '2026-11-28' }
  ];

  const CONF_SESSIONS = [
    ['09:00', '10:00', 'Grand Opening Keynote', 'Business'], ['10:00', '11:00', 'Building for the Next Billion Users', 'Platform'],
    ['11:00', '11:30', 'Coffee & Networking', null], ['11:30', '12:30', 'Scaling Engineering Teams in India', 'Engineering'],
    ['12:30', '13:30', 'Lunch Break', null], ['13:30', '14:30', 'Product-Led Growth Playbook', 'Growth'],
    ['14:30', '15:30', 'Panel: Funding in 2027', 'Business'], ['15:30', '16:30', 'Design Systems that Ship', 'Platform'],
    ['16:30', '17:30', 'Fireside Chat & Closing', 'Growth']
  ];
  const FEST_SESSIONS = [
    ['16:00', '17:00', 'Gates Open & Warm-up DJ', 'Stage A'], ['17:00', '18:15', 'Indie Spotlight', 'Stage B'],
    ['18:15', '19:30', 'Sunset Live Set', 'Stage A'], ['19:30', '20:00', 'Food Court Break', null],
    ['20:00', '21:30', 'Headliner Performance', 'Main Stage'], ['21:30', '23:00', 'Neon After-party', 'Main Stage']
  ];

  function buildSchedule(start, days, kind, speakerIds, r) {
    const out = [];
    const tpl = kind === 'festival' ? FEST_SESSIONS : CONF_SESSIONS;
    for (let d = 0; d < days; d++) {
      const date = new Date(new Date(start).getTime() + d * DAY).toISOString().slice(0, 10);
      out.push({
        day: d + 1, date,
        sessions: tpl.map(([from, to, title, topic], i) => ({
          from, to, title: d > 0 && i === 0 ? (kind === 'festival' ? 'Gates Open & Morning Chill' : `Day ${d + 1} Opening Keynote`) : title, topic,
          speakers: topic ? [speakerIds[Math.floor(r() * speakerIds.length)]] : []
        }))
      });
    }
    return out;
  }

  const EVENT_DEFS = [
    { id: 'ev-ai', title: 'AI Horizons India Summit 2027', tagline: 'Where India’s builders, researchers and investors shape the future of intelligence.', category: 'Technology', city: 'Bengaluru', venue: 'Bengaluru International Exhibition Centre', address: 'Tumkur Road, Madavara, Bengaluru 562123', start: '2027-02-12', days: 3, image: 'photo-1540575467063-178a50c2df87', organizerId: 'org1', managedBy: 'platform', status: 'published', featured: true, kind: 'conference', created: '2026-10-01', orders: 72,
      tiers: [{ id: 't1', name: 'Startup Pass', price: 4999, qty: 400, perks: ['All keynote & panel sessions', 'Startup showcase access', 'Pitch session entry'] }, { id: 't2', name: 'General Admission', price: 7999, qty: 600, perks: ['Everything in Startup Pass', 'Expo hall & demos', 'Session recordings'], popular: true }, { id: 't3', name: 'Premium Pass', price: 19999, qty: 120, perks: ['Everything in General', 'VIP lounge & dinner', 'Priority keynote seating', 'Hands-on workshops'] }],
      speakers: ['sp1', 'sp3', 'sp6', 'sp5', 'sp8', 'sp2'] },
    { id: 'ev-music', title: 'Neon Nights Music Festival', tagline: 'Two nights, three stages, one beach. India’s boldest indie & electronic line-up.', category: 'Music', city: 'Goa', venue: 'Vagator Beach Grounds', address: 'Vagator, Bardez, Goa 403509', start: '2027-01-23', days: 2, image: 'photo-1470229722913-7c0e2dbbafd3', organizerId: 'org4', managedBy: 'platform', status: 'published', featured: false, kind: 'festival', created: '2026-09-20', orders: 90,
      tiers: [{ id: 't1', name: 'General Access', price: 2499, qty: 2500, perks: ['Entry to all stages', 'Food court access'] }, { id: 't2', name: 'VIP', price: 5999, qty: 600, perks: ['Fast-lane entry', 'VIP deck & bar', 'Lockers'], popular: true }, { id: 't3', name: 'Backstage', price: 14999, qty: 80, perks: ['Everything in VIP', 'Backstage meet & greet', 'Merch kit'] }],
      speakers: ['sp7', 'sp2', 'sp4'] },
    { id: 'ev-fin', title: 'FinTech Forward Conclave', tagline: 'Payments, lending and the new rails of Indian finance — in one room.', category: 'Business', city: 'Mumbai', venue: 'Harbour Convention Centre', address: 'BKC, Bandra East, Mumbai 400051', start: '2027-03-04', days: 2, image: 'photo-1505373877841-8d25f7d46678', organizerId: 'org2', managedBy: 'organizer', status: 'published', featured: false, kind: 'conference', created: '2026-10-20', orders: 48,
      tiers: [{ id: 't1', name: 'Delegate', price: 5999, qty: 500, perks: ['All sessions', 'Networking lunch'] }, { id: 't2', name: 'Delegate Plus', price: 9999, qty: 200, perks: ['Everything in Delegate', 'Closed-door roundtables', 'Recordings'], popular: true }, { id: 't3', name: 'Investor Pass', price: 24999, qty: 60, perks: ['Everything in Plus', 'Curated founder meetings', 'Speaker dinner'] }],
      speakers: ['sp8', 'sp5', 'sp1', 'sp3'] },
    { id: 'ev-startup', title: 'Founders Summit Delhi', tagline: 'A one-day sprint of honest stories, fundraising clinics and warm intros.', category: 'Startup', city: 'New Delhi', venue: 'Pragati Convention Hall', address: 'Pragati Maidan, New Delhi 110001', start: '2027-02-27', days: 1, image: 'photo-1515187029135-18ee286d815b', organizerId: 'org2', managedBy: 'organizer', status: 'published', featured: false, kind: 'conference', created: '2026-11-01', orders: 40,
      tiers: [{ id: 't1', name: 'Founder', price: 1999, qty: 700, perks: ['All talks', 'Fundraising clinic'] }, { id: 't2', name: 'Founder Pro', price: 4499, qty: 250, perks: ['Everything in Founder', '1:1 mentor slot', 'After-party'], popular: true }, { id: 't3', name: 'Investor', price: 9999, qty: 80, perks: ['Curated deal-flow room', 'Speaker dinner'] }],
      speakers: ['sp5', 'sp8', 'sp4', 'sp1'] },
    { id: 'ev-design', title: 'Design Matters Week', tagline: 'Craft, systems and AI-native interfaces — two days for India’s design community.', category: 'Design', city: 'Pune', venue: 'Kitecraft Campus Auditorium', address: 'Koregaon Park, Pune 411001', start: '2027-03-20', days: 2, image: 'photo-1475721027785-f74eccf877e2', organizerId: 'org3', managedBy: 'organizer', status: 'published', featured: false, kind: 'conference', created: '2026-11-10', orders: 34,
      tiers: [{ id: 't1', name: 'Student', price: 999, qty: 300, perks: ['All talks', 'Portfolio reviews'] }, { id: 't2', name: 'Professional', price: 3999, qty: 400, perks: ['All talks & workshops', 'Recordings'], popular: true }, { id: 't3', name: 'Team (x5)', price: 16999, qty: 60, perks: ['5 Professional passes', 'Reserved seating'] }],
      speakers: ['sp2', 'sp6', 'sp8'] },
    { id: 'ev-health', title: 'HealthTech Connect 2027', tagline: 'Clinicians, founders and policy makers on the future of digital health.', category: 'Health', city: 'Hyderabad', venue: 'HITEX Exhibition Centre', address: 'Izzat Nagar, Hyderabad 500084', start: '2027-04-08', days: 1, image: 'photo-1576091160550-2173dba999ef', organizerId: 'org5', managedBy: 'organizer', status: 'pending', featured: false, kind: 'conference', created: '2026-12-10', orders: 0,
      tiers: [{ id: 't1', name: 'Delegate', price: 3499, qty: 500, perks: ['All sessions'] }, { id: 't2', name: 'Clinician Pass', price: 1999, qty: 300, perks: ['All sessions', 'CME credits'] }, { id: 't3', name: 'Exhibitor', price: 29999, qty: 40, perks: ['Booth space', '2 delegate passes'] }],
      speakers: ['sp4', 'sp3'] },
    { id: 'ev-cloud', title: 'Cloud Native Day 2026', tagline: 'Kubernetes, platform engineering and cost-aware cloud.', category: 'Technology', city: 'Chennai', venue: 'Chennai Trade Centre', address: 'Nandambakkam, Chennai 600089', start: '2026-11-21', days: 1, image: 'photo-1511578314322-379afb476865', organizerId: 'org1', managedBy: 'organizer', status: 'completed', featured: false, kind: 'conference', created: '2026-08-15', orders: 58,
      tiers: [{ id: 't1', name: 'Standard', price: 2999, qty: 600, perks: ['All sessions'] }, { id: 't2', name: 'Pro', price: 5999, qty: 200, perks: ['Workshops', 'Recordings'] }, { id: 't3', name: 'Team (x4)', price: 9999, qty: 50, perks: ['4 Standard passes'] }],
      speakers: ['sp1', 'sp3', 'sp6'] },
    { id: 'ev-indie', title: 'Indie Music Weekender', tagline: 'A cosy weekend of independent artists under the stars.', category: 'Music', city: 'Bengaluru', venue: 'Jayamahal Palace Grounds', address: 'Jayamahal Road, Bengaluru 560006', start: '2026-12-12', days: 2, image: 'photo-1501281668745-f7f57925c3b4', organizerId: 'org4', managedBy: 'platform', status: 'completed', featured: false, kind: 'festival', created: '2026-09-01', orders: 66,
      tiers: [{ id: 't1', name: 'Day Pass', price: 1499, qty: 1500, perks: ['One day entry'] }, { id: 't2', name: 'Weekend Pass', price: 2499, qty: 1200, perks: ['Both days'] }, { id: 't3', name: 'Lounge', price: 6999, qty: 120, perks: ['Lounge access', 'Free drinks'] }],
      speakers: ['sp7', 'sp2'] }
  ];

  const FIRST = ['Aditi', 'Rahul', 'Sneha', 'Arjun', 'Kavya', 'Vivek', 'Neha', 'Siddharth', 'Pooja', 'Karan', 'Riya', 'Manish', 'Divya', 'Amit', 'Shreya', 'Nikhil', 'Tanvi', 'Harsh', 'Isha', 'Yash'];
  const LAST = ['Sharma', 'Patel', 'Reddy', 'Nair', 'Gupta', 'Iyer', 'Singh', 'Menon', 'Joshi', 'Das', 'Bose', 'Khan', 'Rao', 'Mehta'];
  const METHODS = ['upi', 'upi', 'upi', 'card', 'card', 'netbanking', 'wallet'];

  function seed() {
    const r = rng(2027);
    const settings = {
      currency: 'INR', defaultCommission: 10, managedCommission: 18, convenienceFeePct: 3, gstOnFeePct: 18,
      gatewayFeePct: 2, gatewayBorneBy: 'organizer', payoutHoldDays: 3, advancePayoutPct: 40,
      methods: { upi: true, card: true, netbanking: true, wallet: true }, autoPublish: false
    };
    const events = EVENT_DEFS.map(d => {
      const end = new Date(new Date(d.start).getTime() + (d.days - 1) * DAY).toISOString().slice(0, 10);
      return {
        id: d.id, title: d.title, tagline: d.tagline, category: d.category, city: d.city, venue: d.venue, address: d.address,
        start: d.start, end, image: IMG(d.image), thumb: IMG(d.image, 700), organizerId: d.organizerId, managedBy: d.managedBy,
        status: d.status, featured: d.featured, salesOpen: d.status === 'published', fundsHold: false, commission: null, kind: d.kind, created: d.created,
        tiers: d.tiers, speakers: d.speakers, schedule: buildSchedule(d.start, d.days, d.kind, d.speakers, r),
        about: d.kind === 'festival'
          ? 'Expect sunset sets, late-night headliners and immersive light installations across three stages. Food from local kitchens, water refill points and a fully cashless venue — your ticket is your wallet.'
          : 'Three tracks of keynotes, deep-dive sessions and hands-on workshops, built for people who ship. Meet founders, operators and investors in curated networking rounds, explore the expo floor and leave with a playbook you can use on Monday.'
      };
    });

    const orders = []; let n = 10230; const now = Date.now();
    EVENT_DEFS.forEach(d => {
      const from = new Date(d.created).getTime();
      const to = Math.min(now - DAY / 6, new Date(d.start).getTime() - DAY);
      for (let i = 0; i < d.orders; i++) {
        const t = from + Math.pow(r(), 0.65) * (to - from);
        const tr = r(); const tier = d.tiers[tr < 0.55 ? 0 : tr < 0.9 ? 1 : 2];
        const qty = 1 + Math.floor(Math.pow(r(), 2) * 5);
        const subtotal = tier.price * qty;
        const fee = Math.round(subtotal * settings.convenienceFeePct / 100);
        const gst = Math.round(fee * settings.gstOnFeePct / 100);
        const fn = FIRST[Math.floor(r() * FIRST.length)], ln = LAST[Math.floor(r() * LAST.length)];
        orders.push({ id: 'SP' + (n++), eventId: d.id, tierId: tier.id, qty, unit: tier.price, subtotal, fee, gst, total: subtotal + fee + gst,
          method: METHODS[Math.floor(r() * METHODS.length)], buyer: { name: `${fn} ${ln}`, email: `${fn}.${ln}`.toLowerCase() + '@example.com' },
          date: new Date(t).toISOString(), status: 'paid', mine: false });
      }
    });
    orders.sort((a, b) => a.date.localeCompare(b.date));

    // a few refunds (approved + pending)
    const refunds = [];
    const pick = (evId, k) => orders.filter(o => o.eventId === evId)[k];
    [['ev-cloud', 3, 'approved', 'Could not travel'], ['ev-music', 7, 'approved', 'Duplicate purchase'],
     ['ev-ai', 11, 'pending', 'Company changed the delegate'], ['ev-music', 20, 'pending', 'Medical emergency'], ['ev-fin', 5, 'pending', 'Schedule clash']]
      .forEach(([ev, k, st, reason], i) => {
        const o = pick(ev, k); if (!o) return;
        o.status = st === 'approved' ? 'refunded' : 'refund_requested';
        refunds.push({ id: 'RF' + (501 + i), orderId: o.id, eventId: ev, amount: o.total, reason, status: st,
          date: new Date(new Date(o.date).getTime() + 3 * DAY).toISOString() });
      });

    const db = { version: 1, settings, organizers: JSON.parse(JSON.stringify(ORGANIZERS)), speakers: SPEAKERS, events, orders, refunds, payouts: [], applications: [
      { id: 'AP1', name: 'Coastal Comedy Co.', contact: 'Farhan Ali', city: 'Kochi', email: 'hello@coastalcomedy.example', type: 'Comedy tour (6 cities)', expected: 4000, date: '2026-12-15', status: 'new', managed: true },
      { id: 'AP2', name: 'GreenGrid Forum', contact: 'Latha Krishnan', city: 'Chennai', email: 'team@greengrid.example', type: 'Climate-tech conference', expected: 1200, date: '2026-12-16', status: 'new', managed: false }
    ] };

    // payouts — computed against seed finances
    const fin = (id) => finance(db, db.events.find(e => e.id === id));
    const cloud = fin('ev-cloud');
    db.payouts.push({ id: 'PO901', eventId: 'ev-cloud', organizerId: 'org1', type: 'final', amount: cloud.organizerNet, status: 'paid', date: '2026-11-26T10:00:00.000Z', ref: 'UTR4821930012' });
    const ai = fin('ev-ai');
    db.payouts.push({ id: 'PO902', eventId: 'ev-ai', organizerId: 'org1', type: 'advance', amount: Math.round(ai.organizerNet * 0.25), status: 'paid', date: '2026-12-01T10:00:00.000Z', ref: 'UTR4822018841' });
    const mu = fin('ev-music');
    db.payouts.push({ id: 'PO903', eventId: 'ev-music', organizerId: 'org4', type: 'advance', amount: Math.round(mu.organizerNet * 0.3), status: 'processing', date: '2026-12-16T10:00:00.000Z', ref: '' });
    return db;
  }

  /* ---------------- money engine ---------------- */
  function commissionFor(db, ev) {
    if (ev.commission != null) return ev.commission;
    if (ev.managedBy === 'platform') return db.settings.managedCommission;
    const org = db.organizers.find(o => o.id === ev.organizerId);
    return org && org.commission != null ? org.commission : db.settings.defaultCommission;
  }

  function finance(db, ev) {
    const s = db.settings;
    const orders = db.orders.filter(o => o.eventId === ev.id);
    const live = orders.filter(o => o.status !== 'refunded');
    const gross = orders.reduce((a, o) => a + o.subtotal, 0);
    const refunded = orders.filter(o => o.status === 'refunded').reduce((a, o) => a + o.subtotal, 0);
    const netSales = gross - refunded;
    const pct = commissionFor(db, ev);
    const commission = Math.round(netSales * pct / 100);
    const fees = live.reduce((a, o) => a + o.fee, 0);
    const gst = live.reduce((a, o) => a + o.gst, 0);
    const collected = live.reduce((a, o) => a + o.total, 0);
    const gateway = Math.round(collected * s.gatewayFeePct / 100);
    const organizerNet = netSales - commission - (s.gatewayBorneBy === 'organizer' ? gateway : 0);
    const pays = db.payouts.filter(p => p.eventId === ev.id);
    const paidOut = pays.filter(p => p.status === 'paid').reduce((a, p) => a + p.amount, 0);
    const processing = pays.filter(p => p.status === 'processing').reduce((a, p) => a + p.amount, 0);
    const balance = organizerNet - paidOut - processing;
    const releaseAt = new Date(new Date(ev.end).getTime() + (s.payoutHoldDays + 1) * DAY);
    const ended = Date.now() > new Date(ev.end).getTime() + DAY;
    const releasable = Date.now() >= releaseAt.getTime();
    const advanceCap = Math.round(organizerNet * s.advancePayoutPct / 100);
    const advanceAvailable = !ended ? Math.max(0, advanceCap - paidOut - processing) : 0;
    let state = 'escrow';
    if (ev.fundsHold) state = 'hold'; else if (balance <= 0 && organizerNet > 0) state = 'settled'; else if (releasable) state = 'available';
    const platformEarning = commission + fees - (s.gatewayBorneBy === 'platform' ? gateway : 0);
    const tickets = live.reduce((a, o) => a + o.qty, 0);
    return { orders: orders.length, tickets, gross, refunded, netSales, pct, commission, fees, gst, collected, gateway, organizerNet, paidOut, processing, balance, releaseAt, ended, releasable, advanceAvailable, state, platformEarning };
  }

  function totals(db) {
    const rows = db.events.map(ev => ({ ev, f: finance(db, ev) }));
    const sum = k => rows.reduce((a, r) => a + r.f[k], 0);
    const refundsPaid = db.orders.filter(o => o.status === 'refunded').reduce((a, o) => a + o.total, 0);
    const pendingRefunds = db.refunds.filter(r => r.status === 'pending').reduce((a, r) => a + r.amount, 0);
    const paidOut = sum('paidOut'), processing = sum('processing');
    const owed = rows.reduce((a, r) => a + Math.max(0, r.f.balance), 0);
    const available = rows.filter(r => r.f.state === 'available').reduce((a, r) => a + Math.max(0, r.f.balance), 0);
    const onHold = rows.filter(r => r.f.state === 'hold').reduce((a, r) => a + Math.max(0, r.f.balance), 0);
    const collected = sum('collected');
    const gateway = sum('gateway');
    return {
      gmv: sum('gross') + db.orders.reduce((a, o) => a + o.fee + o.gst, 0), // all money that came in
      collected, gross: sum('gross'), netSales: sum('netSales'), commission: sum('commission'), fees: sum('fees'), gst: sum('gst'), gateway,
      platformEarning: sum('platformEarning'), refundsPaid, pendingRefunds, paidOut, processing, owed, available, onHold,
      escrow: collected - gateway - paidOut, // cash sitting on platform account
      tickets: sum('tickets'), orders: db.orders.length, rows
    };
  }

  /* ---------------- persistence ---------------- */
  let cache = null;
  function load() {
    if (cache) return cache;
    try { const raw = localStorage.getItem(KEY); if (raw) { cache = migrate(JSON.parse(raw)); return cache; } } catch (e) { /* ignore */ }
    cache = migrate(seed()); save(); return cache;
  }
  // The platform's own organiser account, used for events Symbris Global runs itself
  function migrate(db) {
    const own = db.organizers.find(o => o.id === 'org0'); if (own && own.name === 'Stagepass Originals') own.name = 'Symbris Originals';
    if (!db.organizers.find(o => o.id === 'org0')) db.organizers.unshift({ id: 'org0', name: 'Symbris Originals', contact: 'Platform events team', city: 'Bengaluru', kyc: 'verified', bank: 'Platform account', commission: 100, status: 'active', joined: '2024-01-01', platform: true });
    return db;
  }
  // strict = throw when the browser storage is full (e.g. a very large uploaded image)
  function save(strict) {
    try { localStorage.setItem(KEY, JSON.stringify(cache)); }
    catch (e) { if (strict) throw new Error('Browser storage is full — use a smaller image or paste an image URL instead.'); }
    listeners.forEach(fn => fn(cache));
  }
  const listeners = [];
  window.addEventListener('storage', e => { if (e.key === KEY) { cache = null; load(); listeners.forEach(fn => fn(cache)); } });

  const fmt = (n, opts = {}) => '₹' + Math.round(n).toLocaleString('en-IN', opts);
  const fmtShort = n => { const a = Math.abs(n); if (a >= 1e7) return '₹' + (n / 1e7).toFixed(2) + ' Cr'; if (a >= 1e5) return '₹' + (n / 1e5).toFixed(2) + ' L'; if (a >= 1e3) return '₹' + (n / 1e3).toFixed(1) + 'K'; return fmt(n); };
  const fmtDate = (d, o = { day: 'numeric', month: 'short', year: 'numeric' }) => new Date(d).toLocaleDateString('en-IN', o);
  const id = p => p + Math.random().toString(36).slice(2, 8).toUpperCase();

  const Store = {
    KEY, DAY, fmt, fmtShort, fmtDate,
    onChange(fn) { listeners.push(fn); },
    db: load,
    reset() { localStorage.removeItem(KEY); cache = null; load(); save(); },
    get settings() { return load().settings; },
    events(filter) { const all = load().events; return filter ? all.filter(filter) : all; },
    publicEvents() { const now = Date.now(); return load().events.filter(e => e.status === 'published' && new Date(e.end).getTime() + DAY > now).sort((a, b) => a.start.localeCompare(b.start)); },
    event(eid) { return load().events.find(e => e.id === eid); },
    organizer(oid) { return load().organizers.find(o => o.id === oid); },
    speaker(sid) { return load().speakers.find(s => s.id === sid); },
    orders(filter) { const all = load().orders; return filter ? all.filter(filter) : all; },
    tierSold(ev, tierId) { return load().orders.filter(o => o.eventId === ev.id && o.tierId === tierId && o.status !== 'refunded').reduce((a, o) => a + o.qty, 0); },
    eventSold(ev) { return ev.tiers.reduce((a, t) => a + this.tierSold(ev, t.id), 0); },
    capacity(ev) { return ev.tiers.reduce((a, t) => a + t.qty, 0); },
    minPrice(ev) { return Math.min(...ev.tiers.map(t => t.price)); },
    commissionFor(ev) { return commissionFor(load(), ev); },
    finance(ev) { return finance(load(), ev); },
    totals() { return totals(load()); },
    quote(ev, tierId, qty) {
      const s = load().settings; const t = ev.tiers.find(x => x.id === tierId);
      const subtotal = t.price * qty; const fee = Math.round(subtotal * s.convenienceFeePct / 100); const gst = Math.round(fee * s.gstOnFeePct / 100);
      return { tier: t, qty, subtotal, fee, gst, total: subtotal + fee + gst };
    },
    placeOrder({ eventId, tierId, qty, buyer, method }) {
      const db = load(); const ev = this.event(eventId);
      if (!ev || ev.status !== 'published' || !ev.salesOpen) throw new Error('Ticket sales are paused for this event.');
      const t = ev.tiers.find(x => x.id === tierId);
      if (this.tierSold(ev, tierId) + qty > t.qty) throw new Error('Not enough tickets left in this tier.');
      if (!db.settings.methods[method]) throw new Error('This payment method is currently disabled.');
      const q = this.quote(ev, tierId, qty);
      const nextNum = Math.max(10229, ...db.orders.map(o => parseInt(o.id.slice(2), 10) || 0)) + 1;
      const order = { id: 'SP' + nextNum, eventId, tierId, qty, unit: t.price, subtotal: q.subtotal, fee: q.fee, gst: q.gst, total: q.total, method, buyer, date: new Date().toISOString(), status: 'paid', mine: true };
      db.orders.push(order); save(); return order;
    },
    requestRefund(orderId, reason) {
      const db = load(); const o = db.orders.find(x => x.id === orderId); if (!o || o.status !== 'paid') return;
      o.status = 'refund_requested';
      db.refunds.push({ id: id('RF'), orderId, eventId: o.eventId, amount: o.total, reason: reason || 'Requested by attendee', status: 'pending', date: new Date().toISOString() });
      save();
    },
    approveRefund(rid) { const db = load(); const r = db.refunds.find(x => x.id === rid); if (!r || r.status !== 'pending') return; r.status = 'approved'; r.decided = new Date().toISOString(); const o = db.orders.find(x => x.id === r.orderId); if (o) o.status = 'refunded'; save(); },
    rejectRefund(rid) { const db = load(); const r = db.refunds.find(x => x.id === rid); if (!r || r.status !== 'pending') return; r.status = 'rejected'; r.decided = new Date().toISOString(); const o = db.orders.find(x => x.id === r.orderId); if (o) o.status = 'paid'; save(); },
    refundOrder(orderId, reason) {
      const db = load(); const o = db.orders.find(x => x.id === orderId); if (!o || o.status === 'refunded') return;
      const pending = db.refunds.find(r => r.orderId === orderId && r.status === 'pending');
      if (pending) return this.approveRefund(pending.id);
      o.status = 'refunded'; db.refunds.push({ id: id('RF'), orderId, eventId: o.eventId, amount: o.total, reason: reason || 'Refund issued by admin', status: 'approved', date: new Date().toISOString(), decided: new Date().toISOString() }); save();
    },
    createPayout(eventId, type, amount) {
      const db = load(); const ev = this.event(eventId); const f = finance(db, ev);
      if (ev.fundsHold) throw new Error('Funds for this event are on hold.');
      const max = type === 'advance' ? f.advanceAvailable : f.balance;
      const amt = Math.min(Math.round(amount || max), max);
      if (amt <= 0) throw new Error('Nothing available to pay out.');
      const p = { id: id('PO'), eventId, organizerId: ev.organizerId, type, amount: amt, status: 'processing', date: new Date().toISOString(), ref: '' };
      db.payouts.push(p); save(); return p;
    },
    markPayoutPaid(pid) { const db = load(); const p = db.payouts.find(x => x.id === pid); if (!p) return; p.status = 'paid'; p.ref = 'UTR' + Math.floor(1e9 + Math.random() * 9e9); p.paidAt = new Date().toISOString(); save(); },
    cancelPayout(pid) { const db = load(); const p = db.payouts.find(x => x.id === pid); if (!p || p.status !== 'processing') return; p.status = 'cancelled'; save(); },
    updateEvent(eid, patch) { const ev = this.event(eid); Object.assign(ev, patch); save(); return ev; },
    CATEGORIES: ['Technology', 'Business', 'Music', 'Startup', 'Design', 'Health', 'Comedy', 'Sports'],
    speakers() { return load().speakers; },
    /* Create or edit an event from the admin form. data = { id?, title, tagline, category, kind, city, venue, address,
       start, days, image, organizerId, managedBy, commission, tiers:[{id?,name,price,qty,perks[],popular}], speakers[], about, status, featured } */
    saveEvent(data) {
      const db = load();
      const days = Math.max(1, Math.min(7, +data.days || 1));
      const end = new Date(new Date(data.start).getTime() + (days - 1) * DAY).toISOString().slice(0, 10);
      const tiers = data.tiers.map((t, i) => ({ id: t.id || 't' + (i + 1) + Math.random().toString(36).slice(2, 5), name: t.name, price: Math.round(+t.price), qty: Math.round(+t.qty), perks: t.perks, popular: !!t.popular }));
      const existing = data.id && this.event(data.id);
      const snapshot = existing ? JSON.stringify(existing) : null;
      let ev;
      if (existing) {
        ev = existing;
        // tiers that already have sales keep their id so orders stay linked
        const scheduleChanged = ev.start !== data.start || ev.schedule.length !== days || ev.kind !== data.kind || JSON.stringify(ev.speakers) !== JSON.stringify(data.speakers);
        Object.assign(ev, { title: data.title, tagline: data.tagline, category: data.category, kind: data.kind, city: data.city, venue: data.venue, address: data.address, start: data.start, end, image: data.image, thumb: data.image, organizerId: data.organizerId, managedBy: data.managedBy, commission: data.commission, tiers, speakers: data.speakers, about: data.about, status: data.status, featured: !!data.featured });
        if (scheduleChanged) ev.schedule = buildSchedule(data.start, days, data.kind, data.speakers.length ? data.speakers : ['sp1'], Math.random);
      } else {
        ev = { id: 'ev-' + Math.random().toString(36).slice(2, 8), title: data.title, tagline: data.tagline, category: data.category, city: data.city, venue: data.venue, address: data.address,
          start: data.start, end, image: data.image, thumb: data.image, organizerId: data.organizerId, managedBy: data.managedBy, status: data.status, featured: !!data.featured,
          salesOpen: true, fundsHold: false, commission: data.commission, kind: data.kind, created: new Date().toISOString().slice(0, 10), createdByAdmin: true,
          tiers, speakers: data.speakers, schedule: buildSchedule(data.start, days, data.kind, data.speakers.length ? data.speakers : ['sp1'], Math.random), about: data.about };
        db.events.push(ev);
      }
      if (ev.featured) db.events.forEach(x => { if (x.id !== ev.id) x.featured = false; });
      try { save(true); }
      catch (err) { if (existing) Object.assign(existing, JSON.parse(snapshot)); else db.events.pop(); throw err; }
      return ev;
    },
    deleteEvent(eid) {
      const db = load();
      if (db.orders.some(o => o.eventId === eid)) throw new Error('This event has orders, so it cannot be deleted. Unpublish it instead.');
      db.events = db.events.filter(e => e.id !== eid); save();
    },
    updateOrganizer(oid, patch) { const o = this.organizer(oid); Object.assign(o, patch); save(); return o; },
    updateSettings(patch) { const db = load(); Object.assign(db.settings, patch); save(); },
    addApplication(app) { const db = load(); db.applications.unshift({ id: id('AP'), date: new Date().toISOString().slice(0, 10), status: 'new', ...app }); save(); },
    decideApplication(aid, status) {
      const db = load(); const a = db.applications.find(x => x.id === aid); if (!a) return; a.status = status;
      if (status === 'approved') db.organizers.push({ id: id('org'), name: a.name, contact: a.contact, city: a.city, kyc: 'pending', bank: '—', commission: null, status: 'active', joined: new Date().toISOString().slice(0, 10) });
      save();
    },
    myOrders() { return load().orders.filter(o => o.mine).sort((a, b) => b.date.localeCompare(a.date)); }
  };

  window.Store = Store;
})();
