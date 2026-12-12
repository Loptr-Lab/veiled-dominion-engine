const assert = require('node:assert/strict');
const fs = require('node:fs');
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const root = 'https://loptrlab.com';
const articlePath = '/field-notes/15-minutes-for-change.html';
const imagePath = '/field-notes/assets/15-minutes-for-change-social.jpg';
const expectedImage = fs.readFileSync('.' + imagePath);
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const mayhem = fs.readFileSync('mayhem/index.html','utf8');
const article = fs.readFileSync('.' + articlePath,'utf8');
const assertLanding = html => {
  assert.match(html, /id="15-minutes-for-change"/);
  assert.match(html, /Give us 15 minutes/);
  assert.match(html, /id="readiness-review"/);
};
const assertArticle = html => {
  assert.match(html, /The resources are already here/);
  assert.ok(html.includes('property="og:image" content="' + root + imagePath + '"'), 'social image metadata missing');
  assert.ok(html.includes('#15-minutes-for-change'), 'article CTA missing');
};
assertLanding(mayhem);
assertArticle(article);
assert.equal(expectedImage.subarray(0,2).toString('hex'),'ffd8','JPEG marker');
for (const file of ['field-notes/index.html','sitemap.xml','feed.xml','atom.xml']) {
  assert.match(fs.readFileSync(file,'utf8'), /15-minutes-for-change\.html/,file);
}
console.log('15 Minutes for Change source, article metadata, image and publication records verified.');
if (process.argv.includes('--live')) {
  const get = path => execFileSync('curl', ['--fail','--silent','--show-error','--location','--max-time','15','-H','Cache-Control: no-cache',root + path + '?publication=' + encodeURIComponent(process.env.GITHUB_SHA || Date.now())],{maxBuffer:5*1024*1024});
  const check = async () => {
    for (let attempt=1; attempt<=8; attempt++) {
      try {
        assertLanding(get('/mayhem/').toString('utf8'));
        assertArticle(get(articlePath).toString('utf8'));
        assert.equal(digest(get(imagePath)),digest(expectedImage),'deployed cover differs from source');
        console.log('Canonical HTTPS publication verified: Mayhem, Field Note, and matching social JPEG.');
        return;
      } catch(error) {
        console.warn('Canonical publication attempt ' + attempt + ': ' + error.message.slice(0,200));
        if(attempt===8) throw error;
        await new Promise(resolve=>setTimeout(resolve,15000));
      }
    }
  };
  check().catch(error=>{ console.error(error.message.slice(0,300)); process.exitCode=1; });
}
