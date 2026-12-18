const { JSDOM } = require('jsdom');
const fs = require('fs');
const html = fs.readFileSync(process.argv[2], 'utf8');
const N = +process.argv[3] || 50; const SMART = process.argv[4] === 'smart';
const ids = {}, ends2 = {}, hps = []; const ends = {}, errs = [], visited = {}; let stuck = 0, steps = 0;
for (let run = 0; run < N; run++) {
  const dom = new JSDOM(html, { runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://example.org/', beforeParse(w) { w.crypto.getRandomValues = a => { for (let i = 0; i < a.length; i++) a[i] = Math.floor(Math.random() * 2 ** 32); return a; }; w.scrollTo = () => { }; w.console.error = (...a) => errs.push(a.join(' ')); } });
  const w = dom.window, d = w.document;
  w.addEventListener('error', e => errs.push('ERR ' + e.message));
  let last = '', n = 0;
  for (; n < 600; n++) {
    const main = d.querySelector('#main');
    const t = main.querySelector('h2')?.textContent; visited[t] = (visited[t] || 0) + 1;
    if (/Szene fehlt/.test(d.querySelector('#modal').textContent)) { errs.push('missing: ' + d.querySelector('#modal').textContent); break; }
    if (main.querySelector('[data-restart]') && !main.querySelector('[data-o]')) { ends[t] = (ends[t] || 0) + 1; break; }
    // target random foe
    const radios = [...main.querySelectorAll('input[name=tgt]:not([disabled])')]; if (radios.length && Math.random() < .5) { const r = radios[Math.floor(Math.random() * radios.length)]; r.checked = true; r.dispatchEvent(new w.Event('change', { bubbles: true })); }
    let btns = [...main.querySelectorAll('button')].filter(b => !b.dataset.tab && b.dataset.restart === undefined && b.dataset.de === undefined);
    // prefer special actions sometimes
    if (!btns.length) { errs.push('no buttons at ' + t); stuck++; break; }
    let b = btns[Math.floor(Math.random() * btns.length)];
    if (SMART && main.querySelector('.combat')) {
      const r0 = main.querySelector('input[name=tgt][value="0"]:not([disabled])'); if (r0) { r0.checked = true; r0.dispatchEvent(new w.Event('change', { bubbles: true })); }
      const pick = q => main.querySelector(q);
      b = [...main.querySelectorAll('button.sp')].find(x => /Staub/.test(x.textContent)) || pick('[data-c=um]') || pick('[data-a=attack]') || pick('[data-b=fl]') || pick('[data-b=ma]') || pick('[data-c]') || b;
    }
    b.click(); steps++;
  }
  if (n >= 600) { stuck++; errs.push('loop at ' + d.querySelector('#main h2')?.textContent); }
  try { const st = JSON.parse(w.localStorage.getItem('yartar-prozess-v1')); Object.keys(st.seen).forEach(k => ids[k] = (ids[k] || 0) + 1); const fin = Object.keys(st.f).filter(k=>k.startsWith('ende_')||k.startsWith('orsolan_')).join(','); ends2[fin]=(ends2[fin]||0)+1; if(fin.includes('ende_fail')){ if(!global.shown){global.shown=1; fs.writeFileSync('/tmp/jt/fail.html', st.lastFight||'none');} const k=st.log.filter(e=>e.t==='kampf').pop(); const death=st.log.slice(-60).some(e=>/Todesrettungswurf/.test(e.x)); ends2['FAIL '+(death?'death':'timer')+' '+(k&&k.x.match(/nach (\d+)/)[1])]=(ends2['FAIL '+(death?'death':'timer')+' '+(k&&k.x.match(/nach (\d+)/)[1])]||0)+1; } hps.push(st.hp);} catch (e) { errs.push('ls '+e.message); }
  w.close();
}
console.log('ENDS', ends); console.log('stuck', stuck, 'steps', steps);
console.log('ERRORS', [...new Set(errs)].slice(0, 20));
console.log('IDS', Object.keys(ids).length); console.log(ends2); fs.writeFileSync('/tmp/jt/ids.json', JSON.stringify(ids));
fs.writeFileSync('/tmp/jt/visited.json', JSON.stringify(visited, null, 1));
