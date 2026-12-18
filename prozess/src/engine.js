{
/* ===== Würfel (echte Zufallszahlen über crypto) ===== */
const rnd = n => { const a = new Uint32Array(1); let x, lim = Math.floor(0x100000000 / n) * n; do { crypto.getRandomValues(a); x = a[0]; } while (x >= lim); return 1 + (x % n); };
const parse = e => { const m = String(e).replace(/W/gi, 'd').replace(/\s/g, '').match(/^(\d*)d(\d+)([+-]\d+)?$/); return m ? { n: +(m[1] || 1), s: +m[2], b: +(m[3] || 0) } : { n: 0, s: 0, b: +e || 0 }; };
const roll = (e, mult = 1) => { const p = parse(e); const d = []; for (let i = 0; i < p.n * mult; i++) d.push(rnd(p.s)); const t = d.reduce((a, b) => a + b, 0) + p.b; return { d, b: p.b, t: Math.max(0, t), e: (p.n * mult) + 'W' + p.s + (p.b ? (p.b > 0 ? '+' : '') + p.b : '') }; };
const sg = n => (n >= 0 ? '+' : '−') + Math.abs(n);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = s => document.querySelector(s);

/* ===== Xaelith ===== */
const ABIL = { STR: 1, GES: 3, KON: 3, INT: 0, WEI: 2, CHA: -1 };
const SAVE = { STR: 4, GES: 6, KON: 3, INT: 0, WEI: 2, CHA: -1 };
const SKILL = { 'Akrobatik': ['GES', 6], 'Athletik': ['STR', 1], 'Arkane Kunde': ['INT', 0], 'Auftreten': ['CHA', -1], 'Einschüchtern': ['CHA', -1], 'Fingerfertigkeit': ['GES', 3], 'Geschichte': ['INT', 0], 'Heilkunde': ['WEI', 2], 'Heimlichkeit': ['GES', 6], 'Mit Tieren umgehen': ['WEI', 5], 'Motiv erkennen': ['WEI', 2], 'Nachforschungen': ['INT', 0], 'Naturkunde': ['INT', 3], 'Religion': ['INT', 0], 'Täuschen': ['CHA', -1], 'Überlebenskunst': ['WEI', 2], 'Überzeugen': ['CHA', -1], 'Wahrnehmung': ['WEI', 5] };
const NPCSK = {
  Maelis: { 'Überzeugen': 1, 'Motiv erkennen': 5, 'Heilkunde': 6, 'Religion': 3, 'Wahrnehmung': 5 },
  Nibbet: { 'Heimlichkeit': 8, 'Täuschen': 5, 'Fingerfertigkeit': 7, 'Diebeswerkzeug': 8, 'Wahrnehmung': 5, 'Nachforschungen': 4, 'Akrobatik': 6 },
  Corvin: { 'Arkane Kunde': 6, 'Geschichte': 6, 'Nachforschungen': 6, 'Heimlichkeit': 1, 'Überzeugen': 0 },
  Saria: { 'Überlebenskunst': 5, 'Wahrnehmung': 5, 'Heimlichkeit': 6, 'Athletik': 4, 'Überzeugen': 2 },
  Brannoc: { 'Athletik': 6, 'Einschüchtern': 3, 'Überzeugen': 2, 'Wahrnehmung': 2 }
};
const NEW = () => ({
  v: 1, scene: 'prolog', hp: 53, hpMax: 53, tmp: 0, focus: 5, focusMax: 5, hd: 5, um: 1, ff: 1, dk: 1, wand: 3, tears: 3, pot: 2, vit: 1, fr: 1, moon: 2, insp: 1, uhr: 1, day: 20,
  gold: 500, xp: 11417, f: {}, n: {}, log: [], de: [], seen: {}, notes: '', ac: 15, started: new Date().toISOString(), mode: 'Auswahl'
});
let S = NEW();
const KEY = 'yartar-prozess-v1';
const save = () => {
  if (C) S.cs = { round: C.round, phase: C.phase, lines: C.lines.slice(-40), first: C.first, dodge: C.dodge, dark: C.dark, react: C.react, ds: C.ds, tgt: C.tgt, years: C.years, special: C.special, stable: C.stable, wantStun: C.wantStun, allies: C.allies.map(a => ({ cur: a.cur, heals: a.heals, usedOpen: a.usedOpen })), foes: C.foes.map(f => ({ cur: f.cur, st: f.st })) }; else delete S.cs;
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { }
};
const load = () => { try { const j = localStorage.getItem(KEY); if (j) S = Object.assign(NEW(), JSON.parse(j)); } catch (e) { } };
const stamp = () => { const d = new Date(); return d.toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }); };
const L = (type, text, extra) => { S.log.push(Object.assign({ t: type, x: text, at: stamp(), sc: S.scene }, extra || {})); };

/* Story-Hilfen (werden von story.js benutzt) */
const F = k => !!S.f[k];
const N = k => S.n[k] || 0;
window.YB = { F, N, S: () => S, roll, rnd };

/* ===== Probe/Rettungswurf ===== */
function check(o) {
  // o: {who, k (Fertigkeit) | save (Attribut) | abil, dc, adv, dis, bonus}
  const who = o.who || 'Xaelith';
  let mod, label;
  if (who === 'Xaelith') {
    if (o.save) { mod = SAVE[o.save]; label = o.save + '-Rettungswurf'; }
    else if (o.abil) { mod = ABIL[o.abil]; label = o.abil + '-Probe'; }
    else { const s = SKILL[o.k] || ['', 0]; mod = s[1]; label = o.k + (s[0] ? ' (' + s[0] + ')' : ''); }
  } else { mod = (NPCSK[who] || {})[o.k] ?? 1; label = o.k; }
  mod += o.bonus || 0;
  const dc = typeof o.dc === 'function' ? o.dc(S) : o.dc;
  const adv = typeof o.adv === 'function' ? o.adv(S) : !!o.adv, dis = typeof o.dis === 'function' ? o.dis(S) : !!o.dis;
  const mode = adv && !dis ? 'adv' : dis && !adv ? 'dis' : '';
  const a = rnd(20), b = mode ? rnd(20) : null;
  const nat = mode === 'adv' ? Math.max(a, b) : mode === 'dis' ? Math.min(a, b) : a;
  const tot = nat + mod;
  const ok = tot >= dc;
  const dice = mode ? `[${a}, ${b}] → ${nat} zählt (${mode === 'adv' ? 'Vorteil' : 'Nachteil'})` : `[${a}]`;
  const html = `<b>${esc(who)}: ${esc(label)}</b> · SG ${dc}<br>W20 ${sg(mod)}: ${dice} ${sg(mod)} = <b>${tot}</b> → <span class="${ok ? 'ok' : 'no'}">${ok ? 'Erfolg' : 'Misserfolg'}</span>`;
  L('wurf', `${who}: ${label} SG ${dc}: W20 ${dice} ${sg(mod)} = ${tot} → ${ok ? 'Erfolg' : 'Misserfolg'}`);
  return { ok, tot, nat, html, who };
}

/* ===== Szenen ===== */
let pending = null; // Wurf-Ergebnis vor dem Weiterblättern
function go(id, why) {
  const sc = STORY[id]; if (!sc) { alertBox('Szene fehlt: ' + id); return; }
  S.scene = id; S.seen[id] = (S.seen[id] || 0) + 1;
  if (sc.time) S.time = txt(sc.time); if (sc.day) S.day = sc.day;
  if (sc.enter && S.seen[id] === 1) sc.enter(S);
  if (sc.enterAlways) sc.enterAlways(S);
  L('szene', txt(sc.t), { time: S.time });
  if (sc.combat) { startCombat(sc.combat); }
  save(); render(); window.scrollTo(0, 0);
}
const txt = v => typeof v === 'function' ? v(S) : v;
function para(t) { return txt(t).trim().split(/\n\s*\n/).map(p => p.startsWith('>') ? `<blockquote>${md(p.slice(1).trim())}</blockquote>` : `<p>${md(p)}</p>`).join(''); }
function md(s) { return s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>').replace(/\n/g, '<br>'); }

function choose(i) {
  const sc = STORY[S.scene]; const o = visibleOpts(sc)[i]; if (!o) return;
  L('wahl', txt(o.l));
  if (o.once) S.f['_o_' + S.scene + '_' + o.l] = 1;
  if (o.set) o.set(S);
  if (o.roll) {
    const r = check(o.roll);
    pending = { r, o };
    render(); return;
  }
  go(txt(o.to));
}
function afterRoll(useInsp) {
  const { r, o } = pending;
  if (useInsp) {
    const uhr = useInsp === 'uhr';
    if (uhr) S.uhr = 0; else S.insp = 0;
    L('info', uhr ? 'Taschenuhr der verlorenen Minute eingesetzt: neu würfeln' : 'Heroische Inspiration eingesetzt: neu würfeln');
    const r2 = check(o.roll); r2.html = (uhr ? '<i>Die Taschenuhr tickt eine Minute zurück – neuer Wurf:</i><br>' : '<i>Heroische Inspiration – neuer Wurf:</i><br>') + r2.html; pending = { r: r2, o, re: 1 }; save(); render(); return;
  }
  pending = null;
  const res = r.ok ? o.roll.ok : o.roll.fail;
  if (r.ok && o.roll.okSet) o.roll.okSet(S); if (!r.ok && o.roll.failSet) o.roll.failSet(S);
  go(txt(res));
}
function visibleOpts(sc) { return (sc.opts || []).filter(o => (!o.if || o.if(S)) && !(o.once && S.f['_o_' + S.scene + '_' + o.l])); }

/* ===== Kampf ===== */
const ALLY = {
  Brannoc: { hp: 49, ac: 18, at: [{ n: 'Langschwert', b: 6, d: '1d8+4', x: 2 }] },
  Saria: { hp: 42, ac: 15, at: [{ n: 'Langbogen', b: 7, d: '1d8+4', x: 2 }] },
  Corvin: { hp: 28, ac: 15, at: [{ n: 'Feuerpfeil', b: 6, d: '2d10', x: 1 }], open: { n: 'Magisches Geschoss', auto: 1, d: '3d4+3' } },
  Maelis: { hp: 39, ac: 18, at: [{ n: 'Langschwert', b: 6, d: '1d8+3', x: 1 }], heals: 7 },
  Nibbet: { hp: 33, ac: 15, at: [{ n: 'Kurzschwert + hinterhältiger Angriff', b: 7, d: '1d6+4', sneak: '3d6', x: 1 }] },
  Bolzen: { hp: 18, ac: 13, at: [{ n: 'Biss', b: 5, d: '1d6+3', x: 1 }] },
  Asche: { hp: 15, ac: 12, at: [{ n: 'Biss', b: 4, d: '1d6+2', x: 1 }] },
  Hrolf: { hp: 34, ac: 16, at: [{ n: 'Streitaxt', b: 5, d: '1d8+3', x: 1 }] },
  Wachen: { hp: 33, ac: 16, at: [{ n: 'Speere', b: 4, d: '1d6+2', x: 3 }] },
  Vesna: { hp: 45, ac: 15, at: [{ n: 'Feuerpfeil', b: 5, d: '2d10', x: 1 }] }
};
let C = null;
function startCombat(def, restore) {
  const allies = (def.allies ? def.allies(S) : Object.keys(ALLY)).map(n => Object.assign({ n, cur: ALLY[n].hp, max: ALLY[n].hp, heals: ALLY[n].heals || 0, usedOpen: 0 }, ALLY[n]));
  const foes = def.foes(S).map((f, i) => Object.assign({ id: i, cur: f.hp, max: f.hp, st: {} }, f));
  C = { def, allies, foes, round: 0, lines: [], phase: 'init', dodge: 0, dark: 0, react: 1, stunUsed: 0, years: 0, ds: { s: 0, f: 0 }, tgt: foes.find(f => !f.obj)?.id ?? 0, special: {} };
  S.combat = true;
  if (restore) { const r = restore; Object.assign(C, { round: r.round, phase: r.phase, lines: r.lines, first: r.first, dodge: r.dodge, dark: r.dark, react: r.react, ds: r.ds, tgt: r.tgt, years: r.years, special: r.special || {}, stable: r.stable, wantStun: r.wantStun }); r.allies.forEach((a, i) => C.allies[i] && Object.assign(C.allies[i], a)); r.foes.forEach((f, i) => C.foes[i] && Object.assign(C.foes[i], f)); return; }
  const ini = roll('1d20'); const iv = ini.d[0] + ABIL.GES;
  const fi = roll('1d20'); const fv = fi.d[0] + (def.foeInit || 2);
  C.first = def.surprised ? 'foes' : def.surprise ? 'x' : iv >= fv ? 'x' : 'foes';
  C.lines.push(`<b>Initiative</b>: Xaelith W20 [${ini.d[0]}] +3 = <b>${iv}</b> · Gegner W20 [${fi.d[0]}] ${sg(def.foeInit || 2)} = <b>${fv}</b>${def.surprised ? ' · <i>Ihr seid überrascht – die Gegner handeln zuerst.</i>' : def.surprise ? ' · <i>Überraschung – ihr handelt zuerst.</i>' : ''} → ${C.first === 'x' ? 'Ihr handelt zuerst.' : 'Die Gegner handeln zuerst.'}`);
  L('wurf', `Initiative Xaelith ${ini.d[0]}+3=${iv} gegen Gegner ${fv}`);
  C.phase = 'um';
}
function cLog(h) { C.lines.push(h); }
const alive = a => a.filter(x => x.cur > 0);
const foesLeft = () => alive(C.foes).filter(f => !f.obj);
function newRound() {
  C.round++; C.react = 1; C.stunUsed = 0;
  cLog(`<h4>Runde ${C.round}</h4>`);
  if (C.def.lair) C.def.lair(S, C, api);
  if (C.dark > 0) C.dark--;
  if (C.first === 'foes') { foesTurn(); if (checkEnd()) return; }
  C.phase = S.hp > 0 ? 'x' : 'down';
}
function endXTurn() {
  if (C.dodge > 0) C.dodge = C.dodge; // hält bis zum nächsten eigenen Zug
  alliesTurn(); if (checkEnd()) return;
  if (C.first === 'x') { foesTurn(); if (checkEnd()) return; }
  if (C.def.roundEnd) { C.def.roundEnd(S, C, api); if (checkEnd()) return; }
  newRound(); save(); render();
}
function dealFoe(f, dmg, type, src) {
  let m = 1; if (f.vul && f.vul.includes(type)) m = 2; if (f.res && f.res.includes(type)) m = .5; if (f.imm && f.imm.includes(type)) m = 0;
  const d = Math.floor(dmg * m); f.cur = Math.max(0, f.cur - d);
  let t = `${d} ${type || ''}`.trim() + (m === 2 ? ' (verwundbar ×2)' : m === .5 ? ' (resistent, halbiert)' : m === 0 ? ' (immun)' : '');
  if (f.cur === 0) { t += ` – <b>${esc(f.n)} ${f.obj ? 'zerstört' : 'fällt'}!</b>`; if (f.onDown) f.onDown(S, C, api); }
  else if (f.flee && f.cur <= f.max * f.flee && !f.st.fled) { f.st.fled = 1; f.cur = 0; t += ` – <i>${esc(f.n)} flieht!</i>`; }
  return t;
}
function atkRoll(b, adv, dis) { const a = rnd(20), c = (adv || dis) && !(adv && dis) ? rnd(20) : null; const nat = c == null ? a : adv ? Math.max(a, c) : Math.min(a, c); return { a, c, nat, tot: nat + b, txt: c == null ? `[${a}]` : `[${a}, ${c}] → ${nat}`, crit: nat === 20, fum: nat === 1 }; }
function xAttack(f, w, extraAdv) {
  const adv = extraAdv || f.st.ff || f.st.stun || f.st.nextAdv || C.dark > 0;
  if (f.st.nextAdv) f.st.nextAdv = 0;
  const r = atkRoll(w.b, adv, false);
  const hit = r.crit || (!r.fum && r.tot >= f.ac);
  let h = `${w.n} gegen ${esc(f.n)} (RK ${f.ac}): W20 ${r.txt}${adv ? ' Vorteil' : ''} ${sg(w.b)} = <b>${r.tot}</b> → `;
  if (!hit) { cLog(h + '<span class="no">verfehlt</span>'); L('wurf', `${w.n}: ${r.txt}${sg(w.b)}=${r.tot} vs RK ${f.ac}: verfehlt`); return false; }
  const dmg = roll(w.d, r.crit ? 2 : 1);
  h += `<span class="ok">${r.crit ? 'KRITISCHER TREFFER' : 'Treffer'}</span>, Schaden ${dmg.e} [${dmg.d.join(', ')}]${dmg.b ? sg(dmg.b) : ''} = ${dmg.t}: ` + dealFoe(f, dmg.t, w.t || 'Stich');
  cLog(h); L('wurf', `${w.n}: ${r.txt}${sg(w.b)}=${r.tot} Treffer, ${dmg.t} Schaden`);
  if (f.cur > 0 && C.wantStun && !C.stunUsed && S.focus > 0 && w.monk) stun(f);
  return true;
}
function stun(f) {
  C.stunUsed = 1; S.focus--;
  if (f.immStun) { cLog(`Betäubender Schlag (1 Fokus): ${esc(f.n)} ist ein Konstrukt ohne Nerven – <i>wirkungslos</i>.`); return; }
  const r = rnd(20), t = r + (f.con || 2), ok = t >= 13;
  cLog(`Betäubender Schlag (1 Fokus): ${esc(f.n)} KON-Rettungswurf SG 13: W20 [${r}] ${sg(f.con || 2)} = ${t} → ${ok ? 'geschafft: Bewegung halbiert, nächster Angriff gegen es mit Vorteil' : '<b>BETÄUBT</b> bis zu deinem nächsten Zug'}`);
  if (ok) f.st.nextAdv = 1; else f.st.stun = 2;
  L('wurf', `Betäubender Schlag gegen ${f.n}: ${t} vs 13 ${ok ? 'gerettet' : 'betäubt'}`);
}
const SWORD = { n: 'Mondberührtes Kurzschwert +1', b: 7, d: '1d8+4', t: 'Stich', monk: 1 };
const FIST = { n: 'Waffenloser Schlag', b: 6, d: '1d8+3', t: 'Wucht', monk: 1 };
function target() { let f = C.foes.find(x => x.id === C.tgt && x.cur > 0); if (!f) { f = foesLeft()[0] || alive(C.foes)[0]; if (f) C.tgt = f.id; } return f; }
function xAction(kind) {
  const f = target(); if (!f && !['dodge', 'potion'].includes(kind)) return;
  C.dodge = 0;
  if (kind === 'attack') { cLog('<b>Xaelith</b> – Angriffsaktion (2 Angriffe):'); xAttack(f, SWORD); const g = target(); if (g) xAttack(g, SWORD); }
  else if (kind === 'wand') { S.wand--; const r = []; const tgts = [f, ...alive(C.foes).filter(x => x !== f)].slice(0, 2); cLog(`<b>Xaelith</b> – Zauberstab des Wasserstrahls (noch ${S.wand} Ladungen): 15-m-Linie, GES-Rettungswurf SG 13.`); tgts.forEach(t => { const s = rnd(20), tt = s + (t.dex || 1), ok = !t.obj && tt >= 13; const d = roll('2d6'); const dmg = ok ? Math.floor(d.t / 2) : d.t; cLog(`${esc(t.n)}: ${t.obj ? 'kann nicht ausweichen' : `W20 [${s}] ${sg(t.dex || 1)} = ${tt} → ${ok ? 'halber Schaden' : 'voll getroffen'}`}, 2W6 [${d.d.join(', ')}] = ${dmg}: ` + dealFoe(t, dmg, t.wasser ? 'Wasser' : 'Wucht')); }); L('wurf', 'Zauberstab des Wasserstrahls eingesetzt'); }
  else if (kind === 'tear') { S.tears--; const r = atkRoll(6, f.st.ff || f.st.stun); const hit = r.crit || (!r.fum && r.tot >= f.ac); let h = `<b>Xaelith</b> wirft eine Träne der Quelle (noch ${S.tears}) auf ${esc(f.n)}: W20 ${r.txt} +6 = <b>${r.tot}</b> gegen RK ${f.ac} → `; if (hit) { const d = roll('2d6', r.crit ? 2 : 1); h += `Treffer, 2W6 Kälte [${d.d.join(', ')}] = ${d.t}: ` + dealFoe(f, d.t, 'Kälte'); } else h += 'daneben, die Phiole zerspringt am Boden.'; cLog(h); }
  else if (kind === 'ff') { S.ff = 0; cLog(`<b>Xaelith</b> wirkt Feenfeuer (Drow, 1× pro langer Rast). Violettes Licht umhüllt die Gegner um ${esc(f.n)}:`); alive(C.foes).slice(0, 3).forEach(t => { const s = rnd(20), tt = s + (t.dex || 1), ok = !t.obj && tt >= 13; cLog(`${esc(t.n)}: GES-RW W20 [${s}] ${sg(t.dex || 1)} = ${tt} → ${ok ? 'entgeht dem Licht' : 'leuchtet – Angriffe gegen es mit Vorteil'}`); if (!ok) t.st.ff = 1; }); }
  else if (kind === 'dark') { if (S.dk) { S.dk = 0; cLog('<b>Xaelith</b> wirkt Dunkelheit (Drow, 1× pro langer Rast, ohne Fokus).'); } else { S.focus--; cLog('<b>Xaelith</b> – Schattenkünste: Dunkelheit (1 Fokus). Du siehst darin, deine Feinde nicht.'); } C.dark = 3; cLog('<i>Für 3 Runden: deine Angriffe mit Vorteil, Angriffe gegen dich mit Nachteil.</i>'); }
  else if (kind === 'dodge') { C.dodge = 1; cLog('<b>Xaelith</b> weicht aus (Aktion): Angriffe gegen dich mit Nachteil, GES-Rettungswürfe mit Vorteil.'); }
  else if (typeof kind === 'object') { kind.use(S, C, api, f); }
  if (checkEnd()) return;
  if (S.hp === 0) { C.phase = 'down'; save(); render(); return; }
  C.phase = 'bonus'; save(); render();
}
function xBonus(kind) {
  const f = target();
  if (kind === 'ma' && f) { cLog('Bonusaktion – Kampfkunst:'); xAttack(f, FIST); }
  else if (kind === 'fl' && f) { S.focus--; cLog('Bonusaktion – Schlaghagel (1 Fokus):'); xAttack(f, FIST); const g = target(); if (g) xAttack(g, FIST); }
  else if (kind === 'pd') { S.focus--; C.dodge = 1; cLog('Bonusaktion – Geduldige Verteidigung (1 Fokus): Ausweichen bis zu deinem nächsten Zug.'); }
  else if (kind === 'pot') { S.pot--; const d = roll('2d4+2'); heal(d.t); cLog(`Bonusaktion – Heiltrank: 2W4+2 [${d.d.join(', ')}]+2 = ${d.t} TP → ${S.hp}/${S.hpMax}`); }
  else if (kind === 'vit') { S.vit = 0; const d = roll('2d4+2'); heal(d.t); cLog(`Bonusaktion – Trank der Vitalität: Erschöpfung weg, 2W4+2 = ${d.t} TP → ${S.hp}/${S.hpMax}`); }
  else cLog('Keine Bonusaktion.');
  foes_tickStun();
  endXTurn();
}
function foes_tickStun() { C.foes.forEach(f => { if (f.st.stun) f.st.stun--; }); }
function heal(n) { S.hp = Math.min(S.hpMax, S.hp + n); }
function alliesTurn() {
  const fl = foesLeft(); if (!fl.length) return;
  const out = [];
  for (const a of alive(C.allies)) {
    if (a.n === 'Maelis') {
      const low = [{ n: 'Xaelith', cur: S.hp, max: S.hpMax, x: 1 }, ...C.allies].filter(z => z.cur <= z.max * .4).sort((p, q) => p.cur / p.max - q.cur / q.max)[0];
      if (low && a.heals > 0) { a.heals--; const d = roll('2d4+6'); if (low.x) heal(d.t); else { const t = C.allies.find(z => z.n === low.n); t.cur = Math.min(t.max, t.cur + d.t); } out.push(`Maelis: Heilendes Wort auf ${low.n}, 2W4+6 = ${d.t} TP${low.x ? ` → Xaelith ${S.hp}/${S.hpMax}` : ''}`); if (low.x && S.hp > 0 && C.phase === 'down') C.phase = 'x'; continue; }
    }
    for (const w of a.at) for (let i = 0; i < w.x; i++) {
      const t = foesLeft()[rnd(foesLeft().length) - 1]; if (!t) break;
      if (a.open && !a.usedOpen) { a.usedOpen = 1; const d = roll(a.open.d); out.push(`${a.n}: ${a.open.n} auf ${esc(t.n)}, ${d.t} Energie: ` + dealFoe(t, d.t, 'Energie')); break; }
      const r = atkRoll(w.b, t.st.ff || t.st.stun);
      if (r.crit || (!r.fum && r.tot >= t.ac)) { const d = roll(w.d, r.crit ? 2 : 1); let dm = d.t; if (w.sneak) dm += roll(w.sneak).t; out.push(`${a.n}: ${w.n} → ${esc(t.n)} ${r.tot} trifft, ` + dealFoe(t, dm, w.n === 'Feuerpfeil' ? 'Feuer' : 'Stich')); }
      else out.push(`${a.n}: ${w.n} → ${esc(t.n)} ${r.tot} verfehlt`);
    }
  }
  cLog('<div class="allies"><b>Gefährten</b> (automatisch gewürfelt)<br>' + out.join('<br>') + '</div>');
}
function xHit(dmg, type, src, isWeapon) {
  let d = dmg;
  if (isWeapon && C.react && S.hp > 0 && S.autoDeflect !== false && ['Wucht', 'Stich', 'Hieb'].includes(type)) {
    C.react = 0; const r = roll('1d10+8'); d = Math.max(0, d - r.t);
    let h = `→ <b>Reaktion: Angriffe ablenken</b> 1W10+8 [${r.d[0]}]+8 = ${r.t}: Schaden ${dmg} → ${d}`;
    if (d === 0 && S.focus > 0 && src && src.cur > 0 && S.autoRedirect !== false) { S.focus--; const s = rnd(20), st = s + (src.dex || 1), ok = st >= 13; const dd = roll('2d8+3'); const back = ok ? 0 : dd.t; h += ` · Zurückschleudern (1 Fokus): ${esc(src.n)} GES-RW W20 [${s}] ${sg(src.dex || 1)} = ${st} → ${ok ? 'weicht aus' : `trifft, 2W8+3 = ${dd.t}: ` + dealFoe(src, back, type)}`; }
    cLog(h); L('wurf', `Angriffe ablenken: ${dmg} → ${d}`);
  }
  if (d > 0) { const t = Math.min(S.tmp, d); S.tmp -= t; d -= t; S.hp = Math.max(0, S.hp - d); cLog(`Xaelith nimmt ${d} Schaden → <b>${S.hp}/${S.hpMax} TP</b>`); }
  if (S.hp === 0 && C.phase !== 'down') { C.phase = 'down'; cLog('<b class="no">Xaelith geht zu Boden – bewusstlos!</b>'); }
}
function foesTurn() {
  const out = [];
  for (const f of alive(C.foes)) {
    if (f.obj) continue;
    if (f.st.stun) { cLog(`${esc(f.n)} ist betäubt und tut nichts.`); continue; }
    for (const at of f.at) for (let i = 0; i < (at.x || 1); i++) {
      if (at.when && !at.when(S, C)) continue;
      const rk = 'r' + at.n;
      if (at.recharge && f.st[rk] === 0) { const rr = rnd(6); if (rr >= at.recharge) { f.st[rk] = 1; cLog(`${esc(f.n)}: ${at.n} lädt sich wieder auf (W6 [${rr}]).`); } else continue; }
      if (at.recharge) f.st[rk] = 0;
      const onX = S.hp > 0 && (at.allX || Math.random() < (f.tx ?? .5)) || !alive(C.allies).length;
      if (at.save) {
        const tg = onX ? 'Xaelith' : alive(C.allies)[rnd(alive(C.allies).length) - 1];
        if (onX) { const adv = at.save === 'GES' && C.dodge; const r = atkRoll(SAVE[at.save], adv); const ok = r.tot >= at.dc; const d = roll(at.d); const dm = ok ? (at.half ? Math.floor(d.t / 2) : 0) : d.t; cLog(`${esc(f.n)}: <b>${at.n}</b> gegen Xaelith – ${at.save}-RW SG ${at.dc}: W20 ${r.txt}${adv ? ' Vorteil' : ''} ${sg(SAVE[at.save])} = ${r.tot} → ${ok ? 'geschafft' : 'misslungen'}, ${at.d} [${d.d.join(', ')}] = ${dm} ${at.t}`); if (dm) xHit(dm, at.t, f, false); if (!ok && at.fx) at.fx(S, C, 'x'); }
        else { const r = rnd(20) + 3, ok = r >= at.dc; const d = roll(at.d); const dm = ok ? Math.floor(d.t / 2) : d.t; tg.cur = Math.max(0, tg.cur - dm); cLog(`${esc(f.n)}: ${at.n} trifft ${tg.n} (${ok ? 'halb' : 'voll'}) ${dm} → ${tg.cur}/${tg.max}${tg.cur === 0 ? ' – <b>kampfunfähig</b>' : ''}`); }
        continue;
      }
      if (onX && S.hp === 0) { C.ds.f += 1; C.stable = 0; cLog(`${esc(f.n)} trifft die bewusstlose Gestalt: ein Fehlschlag beim Todesrettungswurf (${C.ds.f}/3).`); if (C.ds.f >= 3) { C.forceEnd = txt(C.def.lose); return; } continue; }
      if (onX) {
        const dis = C.dodge || C.dark > 0;
        const r = atkRoll(at.b, at.adv && at.adv(S, C), dis);
        const ac = S.ac + (C.shield || 0);
        const hit = r.crit || (!r.fum && r.tot >= ac);
        let h = `${esc(f.n)}: ${at.n} gegen Xaelith (RK ${ac}): W20 ${r.txt}${dis ? ' Nachteil' : ''} ${sg(at.b)} = <b>${r.tot}</b> → `;
        if (!hit) { cLog(h + '<span class="ok">verfehlt</span>'); continue; }
        const d = roll(at.d, r.crit ? 2 : 1); cLog(h + `<span class="no">${r.crit ? 'kritisch' : 'Treffer'}</span>, ${d.e} [${d.d.join(', ')}]${d.b ? sg(d.b) : ''} = ${d.t} ${at.t}`);
        xHit(d.t, at.t, f, !at.magic); if (at.fx) at.fx(S, C, 'x');
      } else {
        const tg = alive(C.allies)[rnd(alive(C.allies).length) - 1];
        const r = atkRoll(at.b), hit = r.crit || (!r.fum && r.tot >= tg.ac);
        if (hit) { const d = roll(at.d, r.crit ? 2 : 1); tg.cur = Math.max(0, tg.cur - d.t); out.push(`${esc(f.n)}: ${at.n} → ${tg.n} ${r.tot} trifft, ${d.t} → ${tg.cur}/${tg.max}${tg.cur === 0 ? ' <b>kampfunfähig</b>' : ''}`); }
        else out.push(`${esc(f.n)}: ${at.n} → ${tg.n} ${r.tot} verfehlt`);
      }
    }
  }
  if (out.length) cLog('<div class="allies"><b>Angriffe auf Gefährten</b><br>' + out.join('<br>') + '</div>');
  if (C.def.legend) C.def.legend(S, C, api);
}
function checkEnd() {
  const win = C.def.winIf ? C.def.winIf(S, C) : !foesLeft().length;
  if (C.forceEnd) { finish(C.forceEnd); return true; }
  if (win) { finish(txt(C.def.win)); return true; }
  if (C.def.loseIf && C.def.loseIf(S, C)) { finish(txt(C.def.lose)); return true; }
  return false;
}
function finish(to) {
  const fin = C; L('kampf', `Kampf beendet nach ${C.round} Runden: ${to}`);
  if (S.hp === 0) { S.hp = 1; }
  if (fin.def.after) fin.def.after(S, fin);
  C = null; S.combat = false; S.lastFight = fin.lines.slice(-12).join('');
  go(to);
}
function deathSave() {
  const r = rnd(20);
  let h = `Todesrettungswurf: W20 [${r}] → `;
  if (r === 20) { S.hp = 1; h += '<b>20! Du kommst mit 1 TP zu dir.</b>'; C.phase = 'x'; }
  else if (r === 1) { C.ds.f += 2; h += 'natürliche 1: zwei Fehlschläge'; }
  else if (r >= 10) { C.ds.s++; h += 'Erfolg'; } else { C.ds.f++; h += 'Fehlschlag'; }
  h += ` (Erfolge ${C.ds.s}/3, Fehlschläge ${C.ds.f}/3)`; cLog(h); L('wurf', h.replace(/<[^>]+>/g, ''));
  if (C.ds.s >= 3) { cLog('Du bist stabil, aber bewusstlos.'); C.ds = { s: 0, f: 0 }; C.stable = 1; }
  if (C.ds.f >= 3) { finish(txt(C.def.lose)); return; }
  if (C.phase === 'x') { save(); render(); return; }
  alliesTurn(); if (checkEnd()) return;
  if (C.first === 'x') { foesTurn(); if (checkEnd()) return; }
  if (C.def.roundEnd) { C.def.roundEnd(S, C, api); if (checkEnd()) return; }
  if (!alive(C.allies).length && S.hp === 0) { finish(txt(C.def.lose)); return; }
  newRound(); save(); render();
}
const api = { cLog, roll, rnd, dealFoe, xHit, check, alive, atkRoll, esc, sg, SAVE, heal };

/* ===== Darstellung ===== */
const DAYS = { 15: 'Tag 15', 16: 'Tag 16', 17: 'Tag 17', 18: 'Tag 18', 19: 'Tag 19', 20: 'Tag 20' };
function moonSvg(day) {
  const k = Math.max(0.04, Math.min(1, ((day || 20) - 20) / 14.75)); // zunehmender Mond nach dem Neumond an Tag 20
  const w = Math.abs(1 - 2 * k) * 30;
  return `<svg viewBox="0 0 64 64" class="moon" aria-label="Zunehmender Mond"><circle cx="32" cy="32" r="30" fill="var(--moonbg)"/><path d="M32 2 A30 30 0 0 1 32 62 A${w.toFixed(1)} 30 0 0 ${k < .5 ? 0 : 1} 32 2Z" fill="var(--moon)"/></svg>`;
}
function hpBar(cur, max) { return `<span class="bar"><i style="width:${Math.round(100 * cur / max)}%"></i></span>`; }
function render() {
  const sc = STORY[S.scene];
  $('#hud').innerHTML = `${moonSvg(S.day)}<div><b>${esc(S.time || '')}</b><span>TP ${S.hp}/${S.hpMax}${S.tmp ? ' (+' + S.tmp + ')' : ''} · Fokus ${S.focus}/${S.focusMax} · ${S.gold} GM</span></div>`;
  const m = $('#main');
  let h = `<h2>${esc(txt(sc.t))}</h2>`;
  if (sc.img) h += `<div class="pic">${sc.img}</div>`;
  h += para(sc.text);
  if (sc.de && !C) h += deBox(sc);
  if (C) h += combatHtml();
  else if (pending) {
    h += `<div class="roll">${pending.r.html}</div><div class="opts">`;
    if (!pending.r.ok && pending.r.who === 'Xaelith' && S.insp && !pending.re) h += `<button class="alt" data-insp>Heroische Inspiration nutzen und neu würfeln</button>`;
    if (!pending.r.ok && S.uhr && !pending.re) h += `<button class="alt" data-uhr>Taschenuhr der verlorenen Minute: ${pending.r.who === 'Xaelith' ? 'neu würfeln' : esc(pending.r.who) + ' neu würfeln lassen'} (1× pro langer Rast)</button>`;
    h += `<button data-cont>Weiter</button></div>`;
  } else if (sc.end) {
    h += `<div class="opts"><button data-tab="export">Spielprotokoll exportieren</button><button class="alt" data-restart>Von vorn beginnen</button></div>`;
  } else {
    const os = visibleOpts(sc);
    h += `<div class="opts">` + os.map((o, i) => `<button data-o="${i}"><span class="n">${i + 1}</span><span>${md(esc(txt(o.l)))}${o.roll ? `<small>${esc(o.roll.who || 'Xaelith')}: ${esc(o.roll.k || (o.roll.save ? o.roll.save + '-Rettungswurf' : o.roll.abil + '-Probe'))}${o.roll.dc && sc.showDc !== false ? ' · SG ' + txt(o.roll.dc) : ''}${(typeof o.roll.adv === 'function' ? o.roll.adv(S) : o.roll.adv) ? ' · Vorteil' : ''}</small>` : ''}</span></button>`).join('') + `</div>`;
    if (sc.state) h += `<details class="state"><summary>STATE (Spielstand dieser Szene)</summary><pre>${esc(stateBlock())}</pre></details>`;
  }
  m.innerHTML = h;
}
function deBox(sc) {
  const done = S.de.find(d => d.sc === S.scene);
  return `<div class="de"><label for="deIn"><b>Deutsch-Übung (freiwillig, ändert nichts an der Geschichte):</b> ${esc(txt(sc.de))}</label>
  <textarea id="deIn" rows="3" placeholder="Schreib hier auf Deutsch …">${done ? esc(done.text) : ''}</textarea><button class="alt" data-de>${done ? 'Aktualisieren' : 'Speichern'}</button>${done ? '<small>Gespeichert. Wird später korrigiert.</small>' : ''}</div>`;
}
function combatHtml() {
  let h = `<div class="combat"><div class="foes">` + C.foes.map(f => `<label class="foe ${f.cur ? '' : 'dead'}"><input type="radio" name="tgt" value="${f.id}" ${f.id === C.tgt ? 'checked' : ''} ${f.cur ? '' : 'disabled'}><span><b>${esc(f.n)}</b> ${f.cur ? '' : '(besiegt)'} ${f.st.stun ? '· betäubt' : ''}${f.st.ff ? ' · Feenfeuer' : ''}<br>${hpBar(f.cur, f.max)} <small>${f.cur ? (f.cur > f.max / 2 ? 'kaum verletzt' : f.cur > f.max / 4 ? 'angeschlagen' : 'schwer verletzt') : ''}</small></span></label>`).join('') + `</div>`;
  h += `<div class="party">` + [`<span>Xaelith ${S.hp}/${S.hpMax}</span>`, ...C.allies.map(a => `<span class="${a.cur ? '' : 'dead'}">${a.n} ${a.cur}/${a.max}</span>`)].join('') + `</div>`;
  if (C.def.status) h += `<div class="cstat">${C.def.status(S, C)}</div>`;
  h += `<div class="clog">${C.lines.slice(-40).join('<br>')}</div><div class="opts">`;
  const sp = (C.def.actions || []).filter(a => !a.if || a.if(S, C));
  if (C.phase === 'um') {
    h += `<p class="hint">Erinnerung: Unheimlicher Stoffwechsel (1× pro langer Rast, beim Initiativewurf) gibt alle Fokuspunkte zurück und heilt 1W8+5. ${S.um ? 'Bereit.' : 'Schon verbraucht.'}</p>`;
    if (S.um) h += `<button data-c="um">Unheimlichen Stoffwechsel nutzen</button>`;
    h += `<button class="alt" data-c="go">Kampf beginnen</button>`;
  } else if (C.phase === 'x') {
    h += `<p class="hint">Dein Zug. Ziel oben antippen, dann Aktion wählen. Fokus ${S.focus}. Reaktion „Angriffe ablenken“ läuft automatisch.</p>
    <label class="tog"><input type="checkbox" id="stunT" ${C.wantStun ? 'checked' : ''}> Betäubender Schlag beim ersten Treffer (1 Fokus)</label>
    <button data-a="attack">Angriff: 2× Kurzschwert (+7, 1W8+4)</button>`;
    if (S.wand > 0) h += `<button data-a="wand">Zauberstab des Wasserstrahls (${S.wand})</button>`;
    if (S.tears > 0) h += `<button data-a="tear">Träne der Quelle werfen (${S.tears})</button>`;
    if (S.ff) h += `<button data-a="ff">Feenfeuer</button>`;
    if (S.dk || S.focus > 0) h += `<button data-a="dark">Dunkelheit${S.dk ? ' (Drow, frei)' : ' (1 Fokus)'}</button>`;
    sp.forEach((a, i) => h += `<button class="sp" data-sp="${i}">${esc(txt(a.l))}</button>`);
    h += `<button class="alt" data-a="dodge">Ausweichen</button>`;
  } else if (C.phase === 'bonus') {
    h += `<p class="hint">Bonusaktion wählen.</p><button data-b="ma">Kampfkunst: waffenloser Schlag (+6, 1W8+3)</button>`;
    if (S.focus > 0) h += `<button data-b="fl">Schlaghagel: 2 Schläge (1 Fokus)</button><button data-b="pd">Geduldige Verteidigung (1 Fokus)</button>`;
    if (S.pot > 0) h += `<button data-b="pot">Heiltrank trinken (${S.pot})</button>`;
    if (S.vit > 0) h += `<button data-b="vit">Trank der Vitalität</button>`;
    h += `<button class="alt" data-b="none">Keine Bonusaktion</button>`;
  } else if (C.phase === 'down') {
    h += `<p class="hint">Du bist bewusstlos. ${C.stable ? 'Stabil. ' : ''}Maelis versucht, dich zu erreichen.</p><button data-c="${C.stable ? 'wait' : 'ds'}">${C.stable ? 'Warten' : 'Todesrettungswurf'}</button>`;
  }
  return h + `</div></div>`;
}
function stateBlock() {
  const fl = Object.keys(S.f).filter(k => !k.startsWith('_'));
  const st = STORY[S.scene].state ? txt(STORY[S.scene].state) : '';
  return `LOCATION/TIME: ${S.time}\nHP: ${S.hp}/${S.hpMax} · Fokus ${S.focus}/${S.focusMax} · TW ${S.hd}/5 · Stoffwechsel ${S.um ? 'bereit' : 'verbraucht'} · Feenfeuer ${S.ff ? 'bereit' : 'weg'} · Dunkelheit ${S.dk ? 'bereit' : 'weg'} · Insp. ${S.insp ? 'ja' : 'nein'}\nINVENTAR: Zauberstab ${S.wand}/3, Tränen ${S.tears}, Heiltränke ${S.pot}, Vitalität ${S.vit}, Feuerresistenz ${S.fr}, Mondwasser ${S.moon}, ${S.gold} GM, Taschenuhr der verlorenen Minute (${S.uhr ? 'bereit' : 'verbraucht'})\nEP: ${S.xp}\n${st}\nFLAGS: ${fl.join(', ')}`;
}

/* ===== Seiten: Bogen, Würfel, Protokoll ===== */
function sheet() {
  const sk = Object.entries(SKILL).map(([k, [a, m]]) => `<button class="mini" data-chk="${esc(k)}">${k} ${sg(m)}</button>`).join('');
  const sv = Object.entries(SAVE).map(([k, m]) => `<button class="mini" data-sv="${k}">${k} ${sg(m)}</button>`).join('');
  const res = [['hp', 'TP', S.hpMax], ['focus', 'Fokus', 5], ['hd', 'Trefferwürfel (W8)', 5], ['wand', 'Zauberstab-Ladungen', 3], ['tears', 'Tränen der Quelle', 3], ['pot', 'Heiltränke', 9], ['vit', 'Trank der Vitalität', 1], ['fr', 'Trank der Feuerresistenz', 1], ['moon', 'Mondwasser', 2], ['gold', 'Gold (GM)', 99999], ['tmp', 'Temp. TP', 99]];
  const flags = [['um', 'Unheimlicher Stoffwechsel'], ['ff', 'Feenfeuer (Drow)'], ['dk', 'Dunkelheit (Drow)'], ['insp', 'Heroische Inspiration'], ['uhr', 'Taschenuhr: Ladung bereit']];
  return `<h2>Xaelith Vel'Korran</h2><p class="sub">Drow-Mönch 5 (Weg des Schattens) · RK 15 · Init +3 · 12 m · Übungsbonus +3 · Fokus-SG 13 · Kampfkunst W8 · EP ${S.xp} (Stufe 6 bei 14 000)</p>
  <div class="grid">${res.map(([k, l, mx]) => `<div class="res"><span>${l}</span><button class="mini" data-dec="${k}">−</button><b>${S[k]}</b><button class="mini" data-inc="${k}" data-max="${mx}">+</button></div>`).join('')}</div>
  <div class="grid">${flags.map(([k, l]) => `<label class="tog"><input type="checkbox" data-fl="${k}" ${S[k] ? 'checked' : ''}> ${l}</label>`).join('')}</div>
  <div class="opts row"><button data-rest="short">Kurze Rast (Trefferwürfel ausgeben)</button><button class="alt" data-rest="long">Lange Rast</button></div>
  <h3>Probe würfeln</h3><div class="chips">${sk}</div><h3>Rettungswurf</h3><div class="chips">${sv}</div><div id="sheetRoll" class="roll" hidden></div>
  <h3>Angriffe</h3><ul><li>Mondberührtes Kurzschwert +1: +7, 1W8+4 Stich, magisch</li><li>Waffenloser Schlag: +6, 1W8+3 Wucht (Bonusaktion)</li><li>Speer (versilbert) / Dolche: +6, 1W8+3</li><li>Angriffe ablenken: Reaktion, −1W10+8; bei 0: 1 Fokus, zurückschleudern (GES-RW SG 13, 2W8+3)</li><li>Betäubender Schlag: 1 Fokus, KON-RW SG 13</li></ul>
  <h3>Ausrüstung und Beweise</h3><ul><li><b>Taschenuhr der verlorenen Minute</b>: 1× pro langer Rast als Reaktion einen fehlgeschlagenen W20-Wurf (deinen oder den eines Verbündeten in 9 m) neu würfeln lassen. Bei Proben erscheint ein Knopf; im Kampf von Hand über „Würfel“.</li><li>Rote Brieftasche: Schuldschein über 4 150 GM an „Y. O.“ (Uhrsiegel), Zettel von „V.“</li><li>Ashills Brief an Breville und Talkarte (Beweise für den Prozess)</li><li>Silberner Halbmond (Freund des Tempels), Pipwicks Amulett, Flöte, Entdeckerausrüstung, Heilerausrüstung</li><li>Gruppe: Herzstein und Silberkelch (trägt Corvin)</li></ul>
  <h3>Notizen</h3><textarea id="notes" rows="5">${esc(S.notes)}</textarea>`;
}
function dice() {
  return `<h2>Würfel</h2><p class="sub">Echte Zufallszahlen (crypto). Jeder Wurf landet im Protokoll.</p>
  <div class="chips">${['1d4', '1d6', '1d8', '1d10', '1d12', '1d20', '2d6', '1d100'].map(d => `<button class="mini" data-dice="${d}">${d.replace('d', 'W')}</button>`).join('')}</div>
  <form id="dform"><input id="dexp" value="1d20+3" aria-label="Würfelausdruck, z. B. 2d6+3"><button>Würfeln</button></form><div id="dout" class="roll" hidden></div>`;
}
function exportMd() {
  const lines = [`# Spielbuch „Der Prozess in Yartar“ – Protokoll`, `Exportiert: ${stamp()} · Szene: ${STORY[S.scene].t} · ${S.time}`, '', '## STATE', '```', stateBlock(), '```', '', '## Verlauf'];
  S.log.forEach(e => lines.push(`- [${e.at}] ${e.t === 'szene' ? '**' + e.x + '**' + (e.time ? ' (' + e.time + ')' : '') : e.t === 'wahl' ? 'Wahl: ' + e.x : e.t === 'wurf' ? 'Wurf: ' + e.x : e.x}`));
  lines.push('', '## Deutsch-Übungen (bitte korrigieren)'); S.de.forEach(d => lines.push(`- (${d.at}, ${STORY[d.sc]?.t}) Aufgabe: ${d.q}\n  > ${d.text.replace(/\n/g, ' ')}`));
  if (S.notes) lines.push('', '## Notizen', S.notes);
  return lines.join('\n');
}
function logPage() {
  return `<h2>Protokoll und Export</h2><p class="sub">Für die nächste Sitzung mit Claude: „Markdown kopieren“, in den Chat einfügen. Der Spielstand-Code überträgt den Stand auf ein anderes Gerät.</p>
  <div class="opts row"><button data-x="md">Markdown kopieren</button>${window.top === window.self ? '<button data-x="dl">Als Datei speichern</button>' : ''}<button class="alt" data-x="code">Spielstand-Code kopieren</button><button class="alt" data-x="imp">Spielstand-Code laden</button></div>
  <textarea id="xout" rows="8" readonly>${esc(exportMd())}</textarea><div id="xmsg" class="sub"></div>
  <h3>Verlauf</h3><ol class="log">${S.log.slice().reverse().slice(0, 300).map(e => `<li class="${e.t}"><small>${esc(e.at)}</small> ${esc(e.x)}</li>`).join('')}</ol>
  <div class="opts row"><button class="alt danger" data-restart>Neues Spiel (löscht Spielstand)</button></div>`;
}
function alertBox(msg, html) { $('#modal').innerHTML = `<div class="box">${html || esc(msg)}<div class="opts row"><button data-close>OK</button></div></div>`; $('#modal').hidden = false; }
function tab(t) {
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.tab === t));
  ['main', 'sheet', 'dice', 'export'].forEach(id => $('#' + id).hidden = id !== t);
  if (t === 'sheet') $('#sheet').innerHTML = sheet();
  if (t === 'dice') $('#dice').innerHTML = dice();
  if (t === 'export') $('#export').innerHTML = logPage();
  if (t === 'main') render();
}
async function copy(text) { try { await navigator.clipboard.writeText(text); return true; } catch (e) { const t = $('#xout'); if (t) { t.value = text; t.select(); try { document.execCommand('copy'); return true; } catch (e2) { } } return false; } }

document.addEventListener('click', async e => {
  const b = e.target.closest('button,[data-close]'); if (!b) return;
  const d = b.dataset;
  if (d.close !== undefined) { $('#modal').hidden = true; return; }
  if (d.tab) { tab(d.tab); return; }
  if (d.o !== undefined) { choose(+d.o); return; }
  if (d.cont !== undefined) { afterRoll(false); return; }
  if (d.insp !== undefined) { afterRoll(true); return; }
  if (d.uhr !== undefined) { afterRoll('uhr'); return; }
  if (d.de !== undefined) { const v = $('#deIn').value.trim(); if (!v) return; const sc = STORY[S.scene]; const ex = S.de.find(x => x.sc === S.scene); if (ex) { ex.text = v; ex.at = stamp(); } else S.de.push({ sc: S.scene, q: txt(sc.de), text: v, at: stamp() }); L('deutsch', v); save(); render(); return; }
  if (d.restart !== undefined) { $('#modal').innerHTML = `<div class="box"><p>Wirklich neu beginnen? Der aktuelle Spielstand wird gelöscht. Exportiere ihn vorher, wenn du ihn behalten willst.</p><div class="opts row"><button data-really>Ja, neu beginnen</button><button class="alt" data-close>Abbrechen</button></div></div>`; $('#modal').hidden = false; return; }
  if (d.really !== undefined) { S = NEW(); C = null; pending = null; $('#modal').hidden = true; tab('main'); go('prolog'); return; }
  if (d.c === 'um') { S.um = 0; const r = roll('1d8+5'); S.focus = S.focusMax; heal(r.t); cLog(`Unheimlicher Stoffwechsel: Fokus ${S.focus}/${S.focusMax}, 1W8+5 [${r.d[0]}]+5 = ${r.t} TP → ${S.hp}/${S.hpMax}`); C.phase = 'go'; newRound(); save(); render(); return; }
  if (d.c === 'go') { newRound(); save(); render(); return; }
  if (d.c === 'ds') { deathSave(); return; }
  if (d.c === 'wait') { alliesTurn(); if (S.hp > 0) C.phase = 'x'; if (!checkEnd()) { if (C.first === 'x' && S.hp === 0) foesTurn(); if (!checkEnd()) { if (S.hp === 0) { newRound(); } save(); render(); } } return; }
  if (d.a) { C.wantStun = $('#stunT')?.checked; xAction(d.a); return; }
  if (d.sp !== undefined) { C.wantStun = $('#stunT')?.checked; const a = (C.def.actions || []).filter(a => !a.if || a.if(S, C))[+d.sp]; if (a.free) { a.use(S, C, api, target()); if (!checkEnd()) { save(); render(); } return; }
  if (a.bonusAfter === false) { a.use(S, C, api, target()); if (!checkEnd()) { C.phase = 'bonus'; save(); render(); } return; } xAction(a); return; }
  if (d.b) { xBonus(d.b); return; }
  if (d.dec) { S[d.dec] = Math.max(0, S[d.dec] - 1); save(); tab('sheet'); return; }
  if (d.inc) { S[d.inc] = Math.min(+d.max, S[d.inc] + 1); save(); tab('sheet'); return; }
  if (d.rest === 'short') { if (S.hd < 1) { alertBox('Keine Trefferwürfel mehr.'); return; } S.hd--; const r = roll('1d8+3'); heal(r.t); L('wurf', `Kurze Rast: Trefferwürfel 1W8+3 [${r.d[0]}]+3 = ${r.t} TP`); save(); tab('sheet'); alertBox('', `Trefferwürfel 1W8+3: [${r.d[0]}] + 3 = <b>${r.t}</b> TP → ${S.hp}/${S.hpMax}. Noch ${S.hd} Trefferwürfel.`); return; }
  if (d.rest === 'long') { Object.assign(S, { hp: S.hpMax, focus: S.focusMax, hd: 5, um: 1, ff: 1, dk: 1 }); L('info', 'Lange Rast (manuell)'); save(); tab('sheet'); return; }
  if (d.chk || d.sv) { const r = check(d.chk ? { k: d.chk, dc: 0 } : { save: d.sv, dc: 0 }); const o = $('#sheetRoll'); o.hidden = false; o.innerHTML = r.html.replace(/ · SG 0/, '').replace(/→ <span.*$/, ''); save(); return; }
  if (d.dice) { $('#dexp').value = d.dice; $('#dform').requestSubmit(); return; }
  if (d.x === 'md') { const ok = await copy(exportMd()); $('#xmsg').textContent = ok ? 'Kopiert. In den Claude-Chat einfügen.' : 'Kopieren nicht möglich: Text oben markieren und kopieren.'; return; }
  if (d.x === 'dl') { try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([exportMd()], { type: 'text/markdown' })); a.download = 'yartar-protokoll.md'; a.click(); $('#xmsg').textContent = 'Datei gespeichert (falls der Browser es erlaubt).'; } catch (e) { $('#xmsg').textContent = 'Speichern nicht möglich, bitte „Markdown kopieren“ nutzen.'; } return; }
  if (d.x === 'code') { const code = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); $('#xout').value = code; const ok = await copy(code); $('#xmsg').textContent = ok ? 'Spielstand-Code kopiert.' : 'Code steht im Feld oben, bitte von Hand kopieren.'; return; }
  if (d.x === 'imp') { $('#modal').innerHTML = `<div class="box"><p>Spielstand-Code einfügen:</p><textarea id="impT" rows="5"></textarea><div class="opts row"><button data-doimp>Laden</button><button class="alt" data-close>Abbrechen</button></div></div>`; $('#modal').hidden = false; return; }
  if (d.doimp !== undefined) { try { S = Object.assign(NEW(), JSON.parse(decodeURIComponent(escape(atob($('#impT').value.trim()))))); C = null; pending = null; save(); $('#modal').hidden = true; tab('main'); } catch (err) { alertBox('Der Code ist ungültig.'); } return; }
});
document.addEventListener('change', e => {
  if (e.target.name === 'tgt') { C.tgt = +e.target.value; return; }
  if (e.target.dataset.fl) { S[e.target.dataset.fl] = e.target.checked ? 1 : 0; save(); }
});
document.addEventListener('input', e => { if (e.target.id === 'notes') { S.notes = e.target.value; save(); } });
document.addEventListener('submit', e => {
  if (e.target.id !== 'dform') return; e.preventDefault();
  const ex = $('#dexp').value; const p = parse(ex); if (!p.n) { $('#dout').hidden = false; $('#dout').textContent = 'Format z. B. 2d6+3 oder 1W20+5'; return; }
  const r = roll(ex); $('#dout').hidden = false; $('#dout').innerHTML = `${r.e}: [${r.d.join(', ')}]${r.b ? ' ' + sg(r.b) : ''} = <b>${r.t}</b>`; L('wurf', `Freier Wurf ${r.e}: [${r.d.join(', ')}]${r.b ? sg(r.b) : ''} = ${r.t}`); save();
});

/* Start */
load();
if (S.combat) { const sc = STORY[S.scene]; if (sc && sc.combat) startCombat(sc.combat, S.cs); else S.combat = false; }
if (!STORY[S.scene]) S.scene = 'prolog';
if (!S.log.length) go('prolog'); else render();
if ('serviceWorker' in navigator && location.protocol.startsWith('http') && window.top === window.self) { navigator.serviceWorker.register('sw.js').catch(() => { }); }
}
