// Source-level guard only; layout is verified separately in test-mayhem-browser.cjs.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync('mayhem/index.html','utf8');
const css=fs.readFileSync('training/training.css','utf8');
const nav=html.match(/<nav class="mayhem-nav" aria-label="Main navigation">([\s\S]*?)<\/nav>/)[1];
const expected=['#play','#partners','#15-minutes-for-change','#participate','#ecosystem','#readiness-review','#departments','#expectations'];
assert.deepEqual([...nav.matchAll(/href="([^"]+)"/g)].map(m=>m[1]),expected);
for(const id of expected) assert.equal([...html.matchAll(new RegExp('id="'+id.slice(1)+'"','g'))].length,1,id);
const [primary,secondary]=nav.split('<details class="mayhem-nav-more"><summary>Explore Mayhem</summary>');
assert.equal([...primary.matchAll(/<a\b/g)].length,4);
assert.equal([...secondary.matchAll(/<a\b/g)].length,4);
assert.match(secondary,/<\/details>$/);
assert.equal((html.match(/rel="stylesheet"/g)||[]).length,1);
assert.match(html,/training\/training\.css\?v=[^"]+-20261222-header/);
assert.match(css,/\.mayhem-nav-more:not\(\[open\]\)>\.mayhem-nav-resources\{display:none\}/);
assert.match(css,/\.mayhem-nav-more>summary\{min-height:48px/);
assert.match(css,/\.mayhem-header \.mayhem-nav a\{min-height:48px/);
assert.doesNotMatch(css,/\.mayhem \.masthead \.mayhem-header-row\{display:flex\}/);
assert.match(fs.readFileSync('AGENTS.md','utf8'),/## Mayhem navigation contract/);
console.log('Mayhem native navigation, all eight destinations, shared CSS and local guidance verified.');
// Preserve the owner-reviewed hero, the original banner and the free recruitment route.
assert.match(html,/assets\/phuck-championship-2027\.webp/);
assert.match(html,/href="assets\/gom-banner\.jpg"/);
assert.match(html,/assets\/earth-awaits-poster\.webp/);
const placement=html.match(/<section id="start-here"[\s\S]*?<\/section>/)[0];
assert.doesNotMatch(placement,/<(?:form|input)\b/i);
assert.match(placement,/https:\/\/www\.patreon\.com\/LoptrLab\//);
assert.match(placement,/https:\/\/duet\.loptrlab\.com\/break\/duet\/play\//);
for(const path of ['gom-banner.jpg','phuck-championship-2027.webp','earth-awaits-poster.webp'])assert(fs.existsSync('mayhem/assets/'+path),path);
const kit=fs.readFileSync('mayhem/starter-kit.html','utf8');
assert.equal((kit.match(/rel="stylesheet"/g)||[]).length,1);
assert.doesNotMatch(kit,/<style\b/i);
assert.equal(kit.match(/training\/training\.css\?v=([^"]+)/)[1],html.match(/training\/training\.css\?v=([^"]+)/)[1]);
assert.match(kit,/training\/training-display\.js/);
assert.match(css,/body\.mayhem-kit-page\{/);
console.log('Mayhem imagery, original archive, optional recruitment and shared printable kit stylesheet verified.');
assert.match(html,/id="mayhem-pause-frame-glow"/);
assert.match(css,/\.mayhem \.mayhem-championship-art::after\{[^}]*pointer-events:none;animation:mayhem-breathe 7s ease-in-out infinite/);
assert.match(css,/\.mayhem \.mayhem-championship-art:has\(#mayhem-pause-frame-glow:checked\)::after\{animation:none/);
assert.match(css,/@media\(prefers-reduced-motion:reduce\),\(forced-colors:active\)\{\.mayhem \.mayhem-championship-art::after\{animation:none/);
console.log('Hero frame-only seven-second breathing and pause/reduced-motion guards verified.');
const ad=html.match(/<section id="commercial-break"[\s\S]*?<\/section>/)[0];
assert(ad);
assert.match(ad,/<video controls playsinline preload="none"/);
assert.doesNotMatch(ad,/<video[^>]*(?:autoplay|loop)\b/);
assert.match(ad,/kind="captions"[^>]*default/);
assert.match(ad,/<details id="commercial-break-transcript">/);
assert.match(ad,/fictional, AI-assisted teaser/);
assert.match(ad,/https:\/\/duet\.loptrlab\.com\/break\/duet\/play\//);
assert.doesNotMatch(ad,/<(?:iframe|script|form)\b/i);
for(const path of ['earth-placement-commercial.mp4','earth-placement-commercial.webp','earth-placement-commercial-thumb.webp','earth-placement-commercial.vtt'])assert(fs.existsSync('mayhem/assets/'+path),path);
console.log('Commercial Break: first-party video, captions, transcript, guest play and no autoplay/advertising code verified.');
assert.match(ad,/poster="assets\/earth-placement-commercial-thumb\.webp"/);

// Keep the in-universe episode announcement paired with the recruitment poster.
const episode=placement.match(/<article id="episode-preview"[\s\S]*?<\/article>/)?.[0];
assert(episode, 'episode preview within Earth Placement');
assert.match(episode,/Mayhem On Air/);
assert.match(episode,/Phuck Godfellow/);
assert.match(episode,/Wolf’s Tavern/);
assert.match(episode,/href="#commercial-break"/);
assert.match(episode,/Episode in development/);
assert.doesNotMatch(episode,/<(?:iframe|script|form|video)\b/i);
assert.doesNotMatch(episode,/chatgpt\.site|https?:\/\//);
console.log('Mayhem episode announcement: fictional dispatch, same poster section, existing house teaser and no private links verified.');


// Gratitude must remain discoverable and consent-led without adding membership or payment routes.
const gratitude=html.match(/<section id="gratitude-board"[^>]*>[\s\S]*?<\/section>/)?.[0];
assert(gratitude,'Mayhem gratitude board');
assert.match(gratitude,/aria-labelledby="gratitude-title"/);
assert.match(gratitude,/<h3 id="gratitude-title">/);
assert.equal([...html.matchAll(/id="gratitude-board"/g)].length,1);
for(const id of ['15-minutes-for-change','participate']){
  const entry=html.match(new RegExp('<section id="'+id+'"[\\s\\S]*?<\\/section>'))?.[0];
  assert.match(entry,/href="#gratitude-board"/);
}
assert.match(gratitude,/Honorary Gods of Mayhem/);
assert.match(gratitude,/choose to accept the acknowledgment/);
assert.match(gratitude,/corrected or removed/);
assert.match(gratitude,/Gratitude is not a contract/);
assert.match(gratitude,/no rank, authority, obligation or cost/);
assert.match(gratitude,/does not replace payment/);
assert.doesNotMatch(gratitude,/<(?:form|input|iframe|script)\b/i);
assert.match(gratitude,/\.\.\/field-notes\/putting-ourselves-to-work\.html#ai-access-impact/);
assert.match(gratitude,/\.\.\/field-notes\/bridge-between-worlds\.html/);
console.log('Mayhem gratitude board: source-backed public credits, voluntary honorary recognition, and existing participation routes verified.');
