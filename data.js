// Gets the numbers. Google Analytics gives them only to someone signed in to a Google account that may see this site's
// numbers, so the page itself holds none. At any other address it shows made-up ones, for working on the design.
const CLIENT = '1032879609409-m6nlvaomvimf02tcmgmj1kcbobn37i1n.apps.googleusercontent.com', PROPERTY = '571626402';
const SAMPLE = location.hostname !== 'analytics.basicsnowreport.com';
const SCOPE = 'https://www.googleapis.com/auth/analytics.readonly';
let token = null;
try { const t = JSON.parse(sessionStorage.getItem('visitors')); if (t?.until > Date.now()) token = t } catch {}
class SignIn extends Error {}

const google = () => new Promise((ok, no) => { if (window.google?.accounts) return ok(); const s = document.createElement('script');
  s.src = 'https://accounts.google.com/gsi/client'; s.onload = ok; s.onerror = () => no(Error("Google's sign-in didn't load.")); document.head.append(s) });
async function signIn() {
  await google();
  return new Promise((ok, no) => window.google.accounts.oauth2.initTokenClient({client_id: CLIENT, scope: SCOPE,
    callback: r => { if (r.error || !window.google.accounts.oauth2.hasGrantedAllScopes(r, SCOPE)) return no(Error('Google sign-in needs permission to see the Analytics numbers.'));
      token = {key: r.access_token, until: Date.now() + (r.expires_in - 60) * 1000}; try { sessionStorage.setItem('visitors', JSON.stringify(token)) } catch {} ok() },
    error_callback: () => no(Error("The sign-in window closed before it finished."))}).requestAccessToken({prompt: ''}));
}
function signOut() { const k = token?.key; token = null; try { sessionStorage.removeItem('visitors') } catch {} if (k) google().then(() => window.google.accounts.oauth2.revoke(k)).catch(() => {}) }

async function ask(what, body) {
  if (!token || token.until < Date.now()) throw new SignIn('Your hour is up. Sign in again to see the latest.');
  const r = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${PROPERTY}:${what}`, {method: 'POST', headers: {authorization: 'Bearer ' + token.key, 'content-type': 'application/json'}, body: JSON.stringify(body)});
  if (r.status === 401) throw new SignIn('Your hour is up. Sign in again to see the latest.');
  if (r.status === 403) throw new SignIn("That Google account can't see this site's numbers. Try the one that owns the site.");
  if (!r.ok) throw Error(r.status === 429 ? 'Google has had enough questions for now. Try again in an hour.' : "Google Analytics didn't answer. Try again in a minute.");
  return r.json();
}
// a report as rows: its words, then its numbers
const rows = r => (r.rows || []).map(x => [...(x.dimensionValues || []).map(d => d.value), ...x.metricValues.map(m => +m.value)]);
const list = (dims, metrics, dateRanges, limit = 250) => ({dateRanges, dimensions: dims.map(name => ({name})), metrics: metrics.map(name => ({name})), limit, orderBys: [{desc: true, metric: {metricName: metrics[0]}}]});

const iso = d => d.toLocaleDateString('en-CA'), back = n => { const d = new Date(); d.setHours(12); d.setDate(d.getDate() - n); return iso(d) };
async function report(n) {
  if (SAMPLE) return sample(n);
  const now = [{startDate: `${n - 1}daysAgo`, endDate: 'today'}], was = {startDate: `${2 * n - 1}daysAgo`, endDate: `${n}daysAgo`};
  const all = ['activeUsers', 'sessions', 'screenPageViews', 'userEngagementDuration'];
  const [a, b] = await Promise.all([
    ask('batchRunReports', {requests: [list([], all, now), list([], all, [was]), list(['date'], ['activeUsers', 'screenPageViews'], now, 400), list(['region', 'country'], ['activeUsers'], now), list(['city', 'region', 'country'], ['activeUsers'], now)]}),
    ask('batchRunReports', {requests: [list(['sessionDefaultChannelGroup'], ['sessions'], now), list(['sessionSource'], ['sessions'], now), list(['pagePath'], ['screenPageViews', 'activeUsers'], now, 1000), list(['deviceCategory'], ['activeUsers'], now), list(['newVsReturning'], ['activeUsers'], now)]})]);
  const [t, p, days, regions, cities] = a.reports.map(rows), [channels, sources, pages, devices, again] = b.reports.map(rows);
  const total = r => { const [people = 0, visits = 0, views = 0, secs = 0] = r[0] || []; return {people, visits, views, each: people ? secs / people : 0} };
  const by = Object.fromEntries(days.map(([d, ...v]) => [d, v]));
  return {n, total: total(t), was: total(p), days: Array.from({length: n}, (_, i) => { const d = back(n - 1 - i), [people = 0, views = 0] = by[d.replaceAll('-', '')] || []; return {d, people, views} }), regions, cities, channels, sources, pages, devices, again};
}
async function live() {
  if (SAMPLE) return {people: 3, cities: ['Denver', 'Salt Lake City', 'Bellingham'], pages: ['Alta']};
  const m = [{name: 'activeUsers'}], [t, c, p] = (await Promise.all([ask('runRealtimeReport', {metrics: m}), ask('runRealtimeReport', {dimensions: [{name: 'city'}], metrics: m, limit: 4}), ask('runRealtimeReport', {dimensions: [{name: 'unifiedScreenName'}], metrics: [{name: 'screenPageViews'}], limit: 1})])).map(rows);
  return {people: t[0]?.[0] || 0, cities: c.map(x => x[0]).filter(x => x && x !== '(not set)'), pages: p.map(x => x[0])};
}

// made-up numbers, the same every time
function sample(n) {
  let r = 11; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  const day = i => { const w = new Date(back(i) + 'T12:00').getDay(); return Math.round((14 + 60 * Math.exp(-i / 24)) * (w > 4 || !w ? 1.5 : 1) * (i === 3 || i === 4 ? 1.9 : 1) * (.8 + .4 * ((i * 7919) % 97) / 97)) };
  const days = Array.from({length: n}, (_, i) => { const people = Math.round(day(n - 1 - i) * (i === n - 1 ? .6 : 1)); return {d: back(n - 1 - i), people, views: Math.round(people * (2.6 + rnd()))} });
  const sum = (a, k) => a.reduce((s, x) => s + x[k], 0), people = Math.round(sum(days, 'people') * (n > 1 ? .84 : 1)), views = sum(days, 'views');
  let p = 0; for (let i = n; i < 2 * n; i++) p += day(i); p = Math.round(p * (n > 1 ? .84 : 1));
  const cut = (a, of) => { const t = a.reduce((s, x) => s + x.at(-1), 0); return a.map(x => [...x.slice(0, -1), Math.round(x.at(-1) / t * of)]).filter(x => x.at(-1) > 0) }, US = 'United States';
  return {n, total: {people, visits: Math.round(people * 1.32), views, each: 96}, was: {people: p, visits: Math.round(p * 1.28), views: Math.round(p * 2.9), each: 88}, days,
    regions: cut([['Colorado', US, 190], ['Utah', US, 142], ['California', US, 118], ['Washington', US, 104], ['New York', US, 66], ['Vermont', US, 58], ['Massachusetts', US, 49], ['Oregon', US, 41], ['Idaho', US, 34], ['Montana', US, 31], ['New Hampshire', US, 27], ['Texas', US, 24], ['Michigan', US, 22], ['Minnesota', US, 18], ['Pennsylvania', US, 17], ['Illinois', US, 14], ['Wyoming', US, 13], ['Maine', US, 11], ['Florida', US, 8], ['Alaska', US, 6], ['British Columbia', 'Canada', 21], ['England', 'United Kingdom', 8]], people),
    cities: cut([['Denver', 'Colorado', US, 88], ['Salt Lake City', 'Utah', US, 81], ['Seattle', 'Washington', US, 57], ['New York', 'New York', US, 38], ['San Francisco', 'California', US, 36], ['Boston', 'Massachusetts', US, 31], ['Portland', 'Oregon', US, 27], ['Boise', 'Idaho', US, 22], ['Bozeman', 'Montana', US, 17], ['Burlington', 'Vermont', US, 16], ['(not set)', '(not set)', US, 9], ['Others', 'x', 'x', 560]], people).filter(x => x[0] !== 'Others'),
    channels: cut([['Organic Search', 52], ['Direct', 27], ['Organic Social', 12], ['Referral', 7], ['Email', 2]], people * 1.32), sources: cut([['google', 46], ['(direct)', 27], ['reddit.com', 9], ['bing', 5], ['facebook.com', 4], ['tetongravity.com', 3], ['duckduckgo', 2]], people * 1.32),
    pages: cut([['/', 0, 300], ['/resorts/alta/', 0, 96], ['/resorts/mt-baker/', 0, 81], ['/season/', 0, 74], ['/resorts/jackson-hole/', 0, 59], ['/states/colorado/', 0, 52], ['/resorts/steamboat/', 0, 44], ['/forecast/', 0, 41], ['/resorts/big-sky/', 0, 36], ['/resorts/stowe/', 0, 31], ['/last-24-hours/', 0, 27], ['/states/utah/', 0, 22], ['/resorts/bear-valley/', 0, 14]], views).map(x => [x[0], x[2], Math.round(x[2] * .7)]),
    devices: cut([['mobile', 66], ['desktop', 29], ['tablet', 5]], people), again: cut([['new', 78], ['returning', 22]], people)};
}
