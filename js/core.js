// Spiers Rd — core game state and rules. No story content lives here.
'use strict';

const W = { rooms: {}, things: {}, houses: {}, clues: {}, deductions: [], objectives: [], endings: {}, intro: null, start: null,
  room(d) { this.rooms[d.id] = d; }, thing(d) { this.things[d.id] = d; },
  house(d) { this.houses[d.id] = d; }, clue(d) { this.clues[d.id] = d; },
};

let S = null; // mutable state (saved)
const OUT = []; // pending output lines {html, cls}

const NIGHT_START = 20 * 60, NIGHT_END = 6 * 60, DAY = 24 * 60;

const G = {
  // ---------- output ----------
  say(html, cls = '') { OUT.push({ html, cls }); },
  doc(text, hand) { OUT.push({ html: esc(text), cls: 'doc' + (hand ? ' hand' : '') }); },
  dim(t) { this.say(t, 'dim'); },
  warn(t) { this.say(t, 'warn'); },
  event(t) { this.say(t, 'event'); },

  // ---------- state helpers ----------
  flag(k) { return !!S.flags[k]; },
  set(k, v = true) { S.flags[k] = v; },
  get(k) { return S.flags[k]; },
  here() { return S.loc; },
  room(id = S.loc) { return W.rooms[id]; },
  T(id) { return W.things[id]; },
  ts(id) { return S.things[id]; },
  has(id) { return S.things[id] && S.things[id].loc === 'inv'; },
  give(id, quiet) { S.things[id].loc = 'inv'; S.things[id].takenAt = S.time + S.turns / 1000; S.things[id].hidden = false; if (!quiet) this.say(`Taken: <b>${W.things[id].name}</b>.`, 'good'); },
  remove(id) { S.things[id].loc = null; },
  place(id, loc) { S.things[id].loc = loc; S.things[id].hidden = false; },
  reveal(id) { S.things[id].hidden = false; },
  isOpen(id) { return !!S.things[id].opened; },
  clock() { return S.time; },
  minuteOfDay() { return S.time % DAY; },
  day() { return Math.floor(S.time / DAY) + 1; },
  isNight() { const m = this.minuteOfDay(); return m >= NIGHT_START || m < NIGHT_END; },
  stat(k, d) { S.stats[k] = Math.max(0, Math.min(100, S.stats[k] + d)); },
  house(id) { return S.houses[id] || (S.houses[id] = { seen: false, visited: false, broken: false }); },
  curHouse() { return this.room().house || null; },
  timeStr(t = S.time) {
    const m = t % DAY; let h = Math.floor(m / 60); const mm = String(m % 60).padStart(2, '0');
    const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return `${h}:${mm} ${ap}`;
  },

  // ---------- visibility ----------
  visible() {
    const out = [];
    for (const id in S.things) {
      const st = S.things[id];
      if (st.hidden || !st.loc) continue;
      if (st.loc === S.loc) out.push(id);
      else if (S.things[st.loc] && this.reach(st.loc, 0)) out.push(id);
    }
    if (this.dark()) return out.filter(id => W.things[id].glows);
    return out;
  },
  reach(cid, d) { const c = S.things[cid]; if (!c || d > 3 || c.hidden || !c.opened) return false; return c.loc === S.loc || c.loc === 'inv' || this.reach(c.loc, d + 1); },
  contents(cid) { return Object.keys(S.things).filter(id => S.things[id].loc === cid && !S.things[id].hidden); },
  inv() { return Object.keys(S.things).filter(id => S.things[id].loc === 'inv'); },
  dark() { const r = this.room(); return !!(r.dark && !S.light); },
  thingName(id) { return W.things[id].name; },

  // ---------- time & survival ----------
  pass(min, opts = {}) {
    const wasNight = this.isNight();
    for (let i = 0; i < min; i++) {
      S.time++;
      if (!opts.sleeping) { this.stat('food', -0.06); this.stat('water', -0.085); this.stat('energy', -0.065); }
      else { this.stat('food', -0.03); this.stat('water', -0.04); this.stat('energy', 0.25); this.stat('health', 0.04); }
      if (S.stats.food <= 0) this.stat('health', -0.04);
      if (S.stats.water <= 0) this.stat('health', -0.07);
      if (S.stats.food > 40 && S.stats.water > 40 && !opts.sleeping) this.stat('health', 0.008);
      if (S.light) { S.battery -= 1; if (S.battery <= 0) { S.light = false; S.battery = 0; this.warn('Your flashlight flickers and dies.'); } }
      const m = this.minuteOfDay();
      if (m === 19 * 60 + 30) this.event('The light is going. Shadows stretch long across Spiers Rd and the streetlights buzz on, one by one, all at once.');
      if (m === NIGHT_START && !opts.sleeping) this.say('Night has fallen. You feel exposed out here, though you couldn\'t say why.', 'danger');
      if (m === NIGHT_END) this.event('Grey light seeps over the rooftops. Morning. Whatever walks at night has gone back to wherever it goes.');
      if (S.stats.health <= 0) break;
    }
    if (wasNight !== this.isNight()) document.body.classList.toggle('night', this.isNight());
    this.checkNeeds();
  },
  checkNeeds() {
    const st = S.stats, w = S.warned;
    const warnOnce = (k, cond, msg) => { if (cond && !w[k]) { w[k] = 1; this.warn(msg); } else if (!cond) w[k] = 0; };
    warnOnce('water', st.water < 20, 'Your mouth is dry as chalk. You need water, soon.');
    warnOnce('food', st.food < 20, 'Your stomach knots with hunger. Your hands are a little shaky.');
    warnOnce('energy', st.energy < 15, 'Exhaustion drags at you. You need to sleep somewhere safe.');
    warnOnce('health', st.health < 25, 'You feel badly hurt. Find something to patch yourself up.');
    if (st.health <= 0 && !S.ended) {
      const cause = st.water <= 0 ? 'thirst' : st.food <= 0 ? 'hunger' : 'wounds';
      this.end('death_' + cause);
    } else if (st.energy <= 0 && !S.ended && !this.collapsing) {
      this.collapsing = true; this.warn('Your legs fold. You collapse where you stand.'); this.sleep(true); this.collapsing = false;
    }
  },
  sleep(forced) {
    const night = this.isNight();
    const hrs = forced ? 6 : 8;
    S.light = false;
    this.say(forced ? 'Darkness takes you.' : 'You lie down and let your eyes close. The house ticks and settles around you.', 'dim');
    const h = this.curHouse();
    const secure = h && !this.house(h).broken && !(W.houses[h] && W.houses[h].insecure) && !this.room().outdoor;
    for (let i = 0; i < hrs * 2; i++) {
      this.pass(30, { sleeping: true });
      if (S.ended) return;
      if (this.isNight() && !secure && Math.random() < 0.18) {
        this.say('You jolt awake. Something is standing over you in the dark, breathing slowly through its nose.', 'danger');
        return this.startEncounter('sleep');
      }
      if (S.stats.energy >= 99 && !this.isNight()) break;
    }
    if (secure && night && Math.random() < 0.6) this.say('Sometime in the night you half-wake to footsteps on the front walk. The door handle turns, slowly, then stops. The steps move on.', 'event');
    this.say(`You wake at ${this.timeStr()}. You feel ${S.stats.energy > 70 ? 'rested' : 'a little better'}.`, 'good');
    this.set('slept');
  },

  // ---------- night danger ----------
  nightCheck(kind) {
    if (!this.isNight() || S.encounter || S.ended) return;
    const h = this.curHouse();
    let risk = 0;
    if (this.room().outdoor) risk = 0.22 + S.noise * 0.05;
    else if (h && (this.house(h).broken || (W.houses[h] && W.houses[h].insecure))) risk = 0.12;
    if (kind === 'wait') risk *= 1.5;
    if (S.flags.cat) risk *= 0.6;
    if (Math.random() < risk) this.startEncounter(kind);
  },
  startEncounter(kind) {
    S.encounter = { kind, n: 0 };
    const knows = this.flag('knows_walkers');
    const lines = this.room().outdoor ? [
      'Down the road, a figure steps out from between two houses. Then another. They walk with their arms loose at their sides, heads tilted, as if listening to music only they can hear. One of them turns toward you.',
      'A soft sound behind you: bare feet on asphalt. A figure in pajamas is crossing the lawn, eyes shut, humming one low, unwavering note. It\'s coming your way.',
    ] : [
      'A floorboard creaks in the next room. A shape fills the doorway, swaying. Its eyes are closed. It hums one low note, the same note, over and over.',
    ];
    if (S.flags.cat) this.say('Mittens goes rigid in your arms, ears flat, and growls low in her throat: a warning, a few seconds early.', 'warn');
    this.say(lines[Math.floor(Math.random() * lines.length)], 'danger');
    this.say(knows ? 'A sleeper: one of your neighbours. <i>(run, hide, stay still, shine flashlight, or follow them)</i>' : 'What do you do? <i>(run, hide, stay still' + (this.has('flashlight') && S.flags.flashlight_ready ? ', shine flashlight' : '') + ')</i>', 'dim');
    this.set('saw_figure');
    if (W.onEncounter) W.onEncounter(this);
  },
  encounterAct(act) {
    const e = S.encounter; if (!e) return;
    const hideSpot = this.visible().some(id => W.things[id].hide) || this.room().outdoor;
    let ok, text; const bonus = S.flags.cat ? 0.12 : 0;
    if (act === 'follow') { if (this.flag('knows_walkers')) { S.encounter = null; return this.end('end_joined'); } act = 'still'; }
    if (act === 'shine') {
      if (!(this.has('flashlight') && S.flags.flashlight_ready && S.battery > 0)) { this.say('You fumble for a light you don\'t have.', 'warn'); act = 'still'; }
      else { S.light = true; ok = true; text = 'You snap the beam into its face. The figure stops dead. Its eyelids flutter, its mouth opens in a soundless wince, and it turns away, shuffling off with a hand raised against the light like someone shielding their eyes from the sun.'; this.set('light_repels'); S.battery = Math.max(0, S.battery - 10); if (!this.room().dark) S.light = false; }
    }
    if (act === 'hide') { ok = Math.random() < (hideSpot ? 0.85 : 0.35) + bonus; text = ok ? 'You fold yourself into the dark and hold your breath. The humming passes close enough that you can smell grass and night air. Then it fades.' : 'There\'s nowhere good to hide. It turns toward the sound of you scrambling.'; }
    if (act === 'still') { ok = Math.random() < 0.6 + bonus; text = ok ? 'You don\'t move. You don\'t breathe. It sways past, so close you could touch its sleeve, and keeps walking.' : 'You hold still, but your breath catches. Its head snaps toward the sound.'; }
    if (act === 'run') { ok = Math.random() < 0.55; this.stat('energy', -8); text = ok ? 'You run. Behind you there\'s no shout, no chase. Just that note, fading. When you stop, your lungs burn.' : 'You run, and your foot catches a curb. You go down hard.'; }
    this.say(text, ok ? 'good' : 'warn');
    if (ok) { S.encounter = null; this.pass(5); this.afterEncounter(); return; }
    const plugs = S.flags.earplugs;
    this.stat('health', plugs ? -16 : -30); this.pass(3);
    this.say('Hands close on your arms, cold and strong as a vise, and it pulls you close and hums into your ear. ' + (plugs ? 'The foam earplugs blunt the note. It\'s a dull throb instead of a scream, and you twist free.' : 'The note fills your skull. Your knees go soft. You wrench free and stumble away, ears ringing.'), 'danger');
    S.encounter = null; this.checkNeeds(); this.afterEncounter();
  },
  afterEncounter() { if (!S.ended && W.afterEncounter) W.afterEncounter(this); },

  // ---------- clues & deductions ----------
  clue(id) {
    if (S.clues[id] != null) return false;
    S.clues[id] = S.time; S.newClues[id] = 1;
    this.say(`🔍 New clue: <b>${W.clues[id].title}</b>. <span class="dim">(added to your Clue Board)</span>`, 'clue');
    return true;
  },
  hasClue(id) { return S.clues[id] != null; },
  hasDed(id) { return !!S.deds[id]; },
  connect(a, b) {
    const key = [a, b].sort().join('+');
    const d = W.deductions.find(d => d.pairs.some(p => [...p].sort().join('+') === key));
    if (!d) { S.tried[key] = 1; return { ok: false, msg: 'You stare at the two, turning them over. They don\'t seem to fit together. Not yet, anyway.' }; }
    if (S.deds[d.id]) return { ok: false, msg: 'You\'ve already worked that out.' };
    S.deds[d.id] = S.time; S.clues[d.id] = S.time; S.newClues[d.id] = 1;
    this.say(`💡 <b>Deduction: ${d.title}</b><br>${d.text}`, 'clue');
    if (d.onUnlock) d.onUnlock(this);
    return { ok: true, msg: d.title };
  },

  // ---------- endings ----------
  end(id) { if (S.ended) return; S.ended = id; UI && UI.showEnding(id); },

  noise(n, msg) { S.noise = Math.min(10, S.noise + n); if (msg) this.warn(msg); },
};

function esc(s) { return String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])); }

function newState() {
  const s = { time: W.start.time, stats: { ...W.start.stats }, loc: W.start.room, things: {}, flags: {}, visited: {}, houses: {},
    clues: {}, deds: {}, tried: {}, newClues: {}, hintIdx: {}, warned: {}, noise: 0, light: false, battery: 0, encounter: null,
    ended: null, notes: '', turns: 0, mapSeen: {} };
  for (const id in W.things) { const t = W.things[id]; s.things[id] = { loc: t.loc || null, hidden: !!t.hidden, opened: !t.container || !!t.open, locked: !!t.locked }; }
  return s;
}

const SAVE_KEY = 'spiersrd_save_';
const Save = {
  write(slot = 'auto') { try { localStorage.setItem(SAVE_KEY + slot, JSON.stringify({ v: 1, at: Date.now(), S })); return true; } catch (e) { return false; } },
  read(slot = 'auto') { try { const r = JSON.parse(localStorage.getItem(SAVE_KEY + slot)); return r && r.S; } catch (e) { return null; } },
  meta(slot) { try { const r = JSON.parse(localStorage.getItem(SAVE_KEY + slot)); return r ? { at: r.at, day: Math.floor(r.S.time / DAY) + 1, time: G.timeStr(r.S.time), room: (W.rooms[r.S.loc] || {}).name } : null; } catch (e) { return null; } },
  load(slot = 'auto') {
    const s = Save.read(slot); if (!s) return false;
    // tolerate content updates: add any new things
    for (const id in W.things) if (!s.things[id]) { const t = W.things[id]; s.things[id] = { loc: t.loc || null, hidden: !!t.hidden, opened: !t.container || !!t.open, locked: !!t.locked }; }
    S = s; return true;
  },
};
