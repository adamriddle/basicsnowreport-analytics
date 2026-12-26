{
const $ = s => document.querySelector(s), e = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const num = n => Math.round(n).toLocaleString('en-US'), count = (n, w, m = w + 's') => `${num(n)} ${Math.round(n) === 1 ? w : m}`;
const RANGES = [[1, 'Today', 'today'], [7, '7 days', 'in the last 7 days'], [28, '28 days', 'in the last 28 days'], [90, '90 days', 'in the last 90 days']];
let n = 7, MAP = {land: '', lines: ''}, turn = 0;
try { n = RANGES.find(r => r[0] === +localStorage.getItem('visitors-range'))?.[0] || 7 } catch {}

// where each state's dot goes on the map
const SPOT = {Alabama:[672,432],Arizona:[207,382],Arkansas:[565,393],California:[82,288],Colorado:[332,290],Connecticut:[886,191],Delaware:[853,260],'District of Columbia':[828,267],Florida:[783,521],Georgia:[736,427],Idaho:[197,157],Illinois:[615,269],Indiana:[665,269],Iowa:[540,227],Kansas:[456,309],Kentucky:[688,322],Louisiana:[576,479],Maine:[920,94],Maryland:[830,260],Massachusetts:[895,172],Michigan:[684,182],Minnesota:[525,131],Mississippi:[618,438],Missouri:[560,311],Montana:[287,101],Nebraska:[434,240],Nevada:[143,253],'New Hampshire':[892,140],'New Jersey':[862,229],'New Mexico':[311,394],'New York':[834,173],'North Carolina':[800,352],'North Dakota':[429,103],Ohio:[724,253],Oklahoma:[471,376],Oregon:[102,135],Pennsylvania:[806,225],'Rhode Island':[904,184],'South Carolina':[779,393],'South Dakota':[430,173],Tennessee:[673,360],Texas:[434,469],Utah:[226,269],Vermont:[873,138],Virginia:[803,305],Washington:[125,59],'West Virginia':[766,286],Wisconsin:[596,167],Wyoming:[309,195],Alaska:[115,540],Hawaii:[290,585]};
const FROM = {'Organic Search': 'Google and other searches', Direct: 'Typed it in, or a bookmark', 'Organic Social': 'Social media', 'Organic Video': 'Videos', Referral: 'Links on other sites', Email: 'Email', Unassigned: 'Unknown', 'AI Assistant': 'AI assistants', 'Paid Search': 'Search ads', 'Paid Social': 'Social media ads', Display: 'Ads'};
const PAGE = {'/': 'Home page', '/season/': 'Season totals', '/last-24-hours/': 'Most snow, last 24 hours', '/next-24-hours/': 'Most snow, next 24 hours', '/forecast/': 'Forecast', '/states/': 'All states', '/how-it-works/': 'How it works', '/saved/': 'Saved mountains', '/contact/': 'Contact', '/privacy/': 'Privacy'};
const unknown = v => !v || v === '(not set)' || v === '(other)';
const area = p => { const m = /^\/resorts\/([^/]+)\//.exec(p); return m && R.find(l => l.id === m[1]) };
const title = p => { const s = /^\/states\/([^/]+)\//.exec(p); return area(p)?.name || PAGE[p] || (s ? s[1].split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ') : p) };
const day = (d, o = {weekday: 'short', month: 'short', day: 'numeric'}) => new Date(d + 'T12:00').toLocaleDateString('en-US', o);
const time = s => s < 60 ? `${Math.round(s)} sec` : `${Math.floor(s / 60)} min ${Math.round(s % 60)} sec`;

// one bar for each row, the longest is the biggest: [name, number, second word]
const bars = (a, none = 'Nothing yet.') => { const m = Math.max(...a.map(x => x[1]), 1); return `<ol class="ranks">${a.map(([w, v, x]) => `<li><div><span>${e(w)}${x ? ` <span class="mute">${e(x)}</span>` : ''}</span><span>${num(v)}</span><i style="width:${(v / m * 100).toFixed(1)}%"></i></div></li>`).join('') || `<li class="mute">${none}</li>`}</ol>` };
const change = (now, was, than = '') => { if (!was) return ''; const p = Math.round((now - was) / was * 100); return `<small>${p ? `${p > 0 ? 'Up' : 'Down'} ${num(Math.abs(p))}%${than}` : 'No change'}</small>` };
const bar = (h, r = '', id = '') => `<div class="bar"${id ? ` id="${id}"` : ''}><h2>${h}</h2><p class="t mute">${r}</p></div>`;

function draw(d) {
  const before = d.n === 1 ? 'yesterday' : `the ${d.n} days before`, than = ` on ${before}`;
  const t = d.total, w = RANGES.find(r => r[0] === d.n)[2], most = d.days.reduce((a, b) => b.people > a.people ? b : a), top = Math.max(most.people, 1);
  $('#head').textContent = t.people ? `${num(t.people)} ${t.people === 1 ? 'person' : 'people'} checked the snow ${w}` : `Nobody counted yet ${w}`;
  const us = {}; for (const [r, c, v] of d.regions) if (c === 'United States' && SPOT[r]) us[r] = (us[r] || 0) + v;
  const states = Object.entries(us).sort((a, b) => b[1] - a[1]), big = states[0]?.[1] || 1, lands = {}; for (const [, c, v] of d.regions) if (c !== 'United States' && !unknown(c)) lands[c] = (lands[c] || 0) + v;
  const away = Object.entries(lands).sort((a, b) => b[1] - a[1]), areas = d.pages.map(p => [area(p[0]), p[1]]).filter(x => x[0]).slice(0, 6), K = ['w', 's', 't', 't', 't'];
  const cards = areas.length > 4 ? areas.slice(0, 5) : areas.slice(0, areas.length > 1 ? 2 : 0), search = d.channels.find(c => c[0] === 'Organic Search'), visits = d.channels.reduce((s, c) => s + c[1], 0);
  $('#body').innerHTML = `
  <div class="facts">${[['Visits', num(t.visits), change(t.visits, d.was.visits, than)], ['Pages viewed', num(t.views), change(t.views, d.was.views, than)], ['Time on the site, each', time(t.each), change(t.each, d.was.each, than)], [`People, ${before}`, num(d.was.people), change(t.people, d.was.people, ' now')]].map(([a, b, c]) => `<div><p>${a}</p><b>${b}</b>${c}</div>`).join('')}</div>
  ${d.n > 1 ? `${bar('People each day', t.people ? `The best was ${day(most.d, {weekday: 'long', month: 'long', day: 'numeric'})}.` : '', 'days')}
  <div class="plot"><div class="days${d.n < 10 ? ' few' : ''}">${d.days.map((x, i) => `<button data-day="${i}" aria-label="${day(x.d)}: ${count(x.people, 'person', 'people')}, ${count(x.views, 'page')}">${d.n < 10 ? `<b>${num(x.people)}</b>` : ''}<i style="height:${(x.people / top * 88).toFixed(1)}%"></i></button>`).join('')}</div><div class="tip" hidden></div><div class="ends"><span>${day(d.days[0].d)}</span><span>Today so far</span></div></div>
  <details><summary>See every day as a table</summary><table><thead><tr><th>Day</th><th>People</th><th>Pages viewed</th></tr></thead><tbody>${[...d.days].reverse().map(x => `<tr><td>${day(x.d)}</td><td>${num(x.people)}</td><td>${num(x.views)}</td></tr>`).join('')}</tbody></table></details>` : '<div id="days"></div>'}
  ${bar('Where they are', states.length ? `${e(states[0][0])} has the most.` : '', 'places')}
  <div class="mapbox" style="margin-top:0"><div class="map plot"><svg viewBox="0 0 975 610" role="group" aria-label="People by state"><path class="land" d="${e(MAP.land)}"/><path class="lines" d="${e(MAP.lines)}"/>${states.map(([s, v]) => `<circle class="on" tabindex="0" data-tip="${e(s)}" data-sub="${count(v, 'person', 'people')}" aria-label="${e(s)}: ${count(v, 'person', 'people')}" cx="${SPOT[s][0]}" cy="${SPOT[s][1]}" r="${(6 + Math.sqrt(v / big) * 32).toFixed(1)}"/>`).join('')}</svg><div class="tip" hidden></div>${away.length ? `<p class="away">Outside the US: ${away.slice(0, 5).map(([c, v]) => `${e(c)} ${num(v)}`).join(', ')}</p>` : ''}</div>
  <div>${bars(d.cities.filter(c => !unknown(c[0])).slice(0, 8).map(([c, r, l, v]) => [c, v, l === 'United States' ? r : l]), 'No cities yet.')}</div></div>
  ${bar('What they look at', cards.length ? `${e(cards[0][0].name)} is the most popular mountain.` : '', 'pages')}
  ${cards.length ? `<div class="grid">${cards.map(([l, v], i) => `<a class="card is-${K[i]}" href="https://www.basicsnowreport.com/resorts/${e(l.id)}/">${poster(l, K[i])}<span class="cap"><span class="t">${e(l.name)}</span><span class="t">${num(v)}</span><span class="mute">${e(l.state)}</span><span class="mute">views</span></span></a>`).join('')}</div>` : ''}
  ${(a => `<div class="two">${a.length > 6 ? bars(a.slice(0, 6)) + bars(a.slice(6), '').replace(/<i style="width:([\d.]+)%/g, (_, x) => `<i style="width:${(x * a[6][1] / a[0][1]).toFixed(1)}%`) : bars(a)}</div>`)(d.pages.slice(0, 12).map(p => [title(p[0]), p[1]]))}
  ${bar('What sent them', search && visits ? `${Math.round(search[1] / visits * 100)}% of visits came from a search.` : '', 'sources')}
  <div class="two"><div><h3>How they came, in visits</h3>${bars(d.channels.map(([c, v]) => [FROM[c] || c, v]))}</div><div><h3>Which sites, in visits</h3>${bars(d.sources.filter(s => s[0] !== '(direct)' && !unknown(s[0])).slice(0, 6), 'No other sites yet.')}</div></div>
  ${bar('How they visit')}
  <div class="two"><div><h3>What they use, in people</h3>${bars(d.devices.map(([x, v]) => [{mobile: 'Phone', desktop: 'Computer', tablet: 'Tablet', 'smart tv': 'TV'}[x] || x, v]))}</div><div><h3>Been here before, in people</h3>${bars(d.again.filter(a => !unknown(a[0])).map(([x, v]) => [{new: 'First visit', returning: 'Came back'}[x] || x, v]))}</div></div>`;
  for (const p of document.querySelectorAll('.plot')) tips(p, d);
}
// the box that follows the day or the state you point at, or reach with the keyboard
function tips(p, d) {
  const box = p.querySelector('.tip'), show = v => { const x = v.target.closest('[data-day],[data-tip]'); if (!x) return box.hidden = true;
    const i = x.dataset.day, [a, b] = i ? [count(d.days[i].people, 'person', 'people'), `${day(d.days[i].d)}, ${count(d.days[i].views, 'page')}`] : [x.dataset.tip, x.dataset.sub], s = document.createElement('span');
    s.textContent = b; box.replaceChildren(a, s); box.hidden = false;
    const o = p.getBoundingClientRect(), m = (x.querySelector('i') || x).getBoundingClientRect(), y = m.top - o.top - box.offsetHeight - 8;
    box.style.left = Math.max(0, Math.min(o.width - box.offsetWidth, m.left - o.left + m.width / 2 - box.offsetWidth / 2)) + 'px'; box.style.top = y + 'px' };
  p.addEventListener('pointerover', show); p.addEventListener('focusin', show); for (const k of ['pointerleave', 'focusout']) p.addEventListener(k, () => box.hidden = true);
}

const words = () => $('#range').innerHTML = RANGES.map(r => `<button data-range="${r[0]}" aria-pressed="${r[0] === n}">${r[1]}</button>`).join('');
const say = t => { $('#said').hidden = !t; $('#said').textContent = t || '' };
function gate(why) { $('#gate').hidden = false; document.body.className = 'out'; $('#page').hidden = $('#out').hidden = true; if (why) { $('#why').textContent = why; $('#why').className = 'why' } }
const failed = x => x instanceof SignIn ? (signOut(), gate(x.message)) : say(x.message);
async function load() {
  const mine = ++turn; words(); $('#body').className = 'fade';
  try { const d = await report(n); if (mine !== turn) return; $('#gate').hidden = true; document.body.className = ''; $('#page').hidden = false; $('#out').hidden = SAMPLE; say(SAMPLE ? 'These are made-up numbers, so you can see the design.' : ''); draw(d); $('#body').className = '' }
  catch (x) { if (mine === turn) { $('#body').className = ''; failed(x) } }
}
async function pulse() {
  if (document.hidden || !SAMPLE && !token) return;
  try { const l = await live(), p = (l.pages[0] || '').split(' | ')[0].replace(/ Snow Report and Forecast.*/, '');
    $('#now').textContent = l.people ? `${count(l.people, 'person', 'people')} here in the last half hour` : 'Nobody here in the last half hour';
    $('#nowwhere').textContent = l.people ? [l.cities.slice(0, 3).join(', '), p && `reading ${p}`].filter(Boolean).join(', ') : '' }
  catch (x) { if (x instanceof SignIn) failed(x) }
}
$('#range').addEventListener('click', v => { const b = v.target.closest('button'); if (!b) return; n = +b.dataset.range; try { localStorage.setItem('visitors-range', n) } catch {} load().then(() => $(`[data-range="${n}"]`)?.focus()) });
$('#in').addEventListener('click', async () => { try { await signIn(); await load(); pulse() } catch (x) { gate(x.message) } });
$('#out').addEventListener('click', () => { signOut(); $('#body').innerHTML = ''; $('#why').className = ''; gate(); $('#why').textContent = "You're signed out." });
setInterval(pulse, 6e4); setInterval(() => { if (!document.hidden && !$('#page').hidden) load() }, 9e5); document.addEventListener('visibilitychange', pulse);
(async () => {
  const [r, m] = await Promise.allSettled(['resorts.json', 'map.json'].map(f => fetch(f).then(x => x.json())));
  if (r.value) R = r.value; if (m.value) MAP = m.value;
  if (SAMPLE || token) { await load(); pulse() } else gate();
  if (!SAMPLE) google().catch(() => {});
})();
}
