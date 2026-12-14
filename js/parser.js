// Spiers Rd — command parser and standard verbs.
'use strict';

const DIRS = { n: 'north', s: 'south', e: 'east', w: 'west', u: 'up', d: 'down', upstairs: 'up', downstairs: 'down',
  inside: 'in', enter: 'in', outside: 'out', exit: 'out', leave: 'out', back: 'out' };
const VERBS = [
  ['look', ['look around', 'look', 'l']],
  ['examine', ['look at', 'examine', 'inspect', 'check out', 'check', 'study', 'x', 'view', 'describe', 'observe']],
  ['search', ['search', 'rummage through', 'rummage', 'look in', 'look inside', 'look under', 'look behind', 'go through', 'dig through', 'dig in', 'dig', 'frisk', 'explore']],
  ['take', ['pick up', 'take', 'get', 'grab', 'collect', 'pocket', 'steal', 'loot']],
  ['drop', ['put down', 'drop', 'discard', 'toss']],
  ['open', ['open']], ['close', ['close', 'shut']], ['unlock', ['unlock']],
  ['break', ['kick in', 'break', 'smash', 'shatter', 'kick', 'bash', 'punch']],
  ['pry', ['pry open', 'pry', 'lever', 'force']],
  ['climb', ['climb up', 'climb', 'scale', 'shimmy']],
  ['eat', ['eat', 'consume', 'devour']], ['drink', ['drink', 'sip', 'chug']],
  ['read', ['read', 'skim']], ['use', ['use', 'apply', 'put on', 'wear', 'play', 'press', 'push', 'pull', 'turn', 'flip', 'activate', 'type', 'enter code', 'dial']],
  ['listen', ['listen to', 'listen']], ['smell', ['smell', 'sniff']],
  ['sleep', ['go to sleep', 'sleep', 'rest', 'nap', 'lie down']], ['wait', ['wait', 'z']],
  ['hide', ['hide']], ['still', ['stay still', 'freeze', 'hold still', 'dont move']],
  ['shine', ['shine flashlight', 'shine light', 'shine']], ['light', ['turn on flashlight', 'turn on light', 'switch on']],
  ['unlight', ['turn off flashlight', 'turn off light', 'switch off']],
  ['inv', ['inventory', 'inv', 'i', 'pack', 'bag']], ['help', ['help', 'commands', '?']], ['hint', ['hint']],
  ['save', ['save']], ['load', ['load', 'restore']], ['map', ['map']], ['board', ['clues', 'clue board', 'board']],
  ['journal', ['journal', 'notes', 'goals']], ['pet', ['pet', 'stroke', 'cuddle', 'pick up cat']], ['shake', ['shake', 'rattle']], ['feed', ['feed', 'give food to']],
  ['shout', ['shout', 'yell', 'call out', 'scream', 'hello']],
  ['go', ['go into', 'go inside', 'enter', 'go to', 'go', 'walk to', 'walk', 'head to', 'head', 'move', 'travel to', 'run to', 'run', 'visit']],
  ['me', ['examine me', 'look at me', 'examine self', 'examine myself', 'look at myself', 'me', 'myself', 'look at hands', 'examine hands', 'look at my hands', 'examine my hands', 'check myself']],
];
const STOP = new Set(['the', 'a', 'an', 'some', 'my', 'at', 'to', 'of', 'that', 'this', 'please']);

function norm(s) { return s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9#\s]/g, ' ').replace(/\s+/g, ' ').trim(); }
function words(s) { return norm(s).split(' ').filter(w => w && !STOP.has(w)); }

function near(a, b) { // small typo tolerance: edit distance 1 (2 for long words)
  if (a === b) return true; if (a.length < 4 || b.length < 4) return false;
  const max = Math.min(a.length, b.length) >= 7 ? 2 : 1; if (Math.abs(a.length - b.length) > max) return false;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) { const cur = [i]; for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
  return prev[b.length] <= max;
}

function matchThing(phrase, pool, prefer) {
  const pw = words(phrase).join(' '); if (!pw) return null;
  if (pw === 'it' && P.last && pool.includes(P.last)) return P.last;
  let best = null, bestScore = 0;
  for (const id of pool) {
    const t = W.things[id];
    for (const a of [t.name, ...(t.aliases || [])]) {
      const aw = words(a).join(' '); if (!aw) continue;
      let score = 0;
      if (pw === aw) score = 100 + aw.length;
      else if ((' ' + pw + ' ').includes(' ' + aw + ' ')) score = 50 + aw.length;
      else if ((' ' + aw + ' ').includes(' ' + pw + ' ')) score = 20 + pw.length;
      else { const pws = pw.split(' '), aws = aw.split(' '); if (aws.every(x => pws.some(y => near(x, y)))) score = 10 + aw.length; }
      if (score) score += G.has(id) ? (S.things[id].takenAt || 0) / 1e7 : 0.5;
      if (score > bestScore) { bestScore = score; best = id; }
    }
  }
  return best;
}

function matchExit(phrase) {
  const r = G.room(); const pw = words(phrase).filter(w => !['go', 'to', 'walk', 'head', 'around', 'round', 'the', 'house', 'houses', 'into', 'toward', 'towards'].includes(w) || DIRS[w]).join(' ');
  const raw = words(phrase).join(' ');
  if (!pw && !raw) return null;
  const want = DIRS[pw] || pw || raw;
  let best = null, bestScore = 0;
  for (const k in r.exits) {
    const ex = typeof r.exits[k] === 'string' ? { to: r.exits[k] } : r.exits[k];
    if (ex.hidden && ex.hidden(G)) continue;
    const names = [k, ex.label || '', ...(ex.aliases || []), (W.rooms[ex.to] || {}).name || ''].map(n => words(n).join(' ')).filter(Boolean);
    for (const n of names) {
      let sc = 0;
      if (n === want || n === raw) sc = 100;
      else if ((' ' + n + ' ').includes(' ' + want + ' ')) sc = 60;
      else if ((' ' + want + ' ').includes(' ' + n + ' ') || (' ' + raw + ' ').includes(' ' + n + ' ')) sc = 20 + n.length;
      if (sc > bestScore) { bestScore = sc; best = k; }
    }
  }
  return best;
}

const P = {
  last: null,
  run(raw) {
    if (S.ended) { G.dim('The story has ended. Load a save or start a new game.'); return; }
    let s = norm(raw); if (!s) return;
    S.turns++;
    if (S.encounter) return P.encounter(s);
    if (W.preparse && W.preparse(G, s)) return;
    // split "and then" chains
    if (/ (and then|then) /.test(s)) { s.split(/ and then | then /).forEach(part => P.run(part)); return; }
    if (DIRS[s] || ['north', 'south', 'east', 'west', 'up', 'down', 'in', 'out'].includes(s)) { const ex = matchExit(s); return ex ? A.go(ex) : G.dim('You can\'t go that way.'); }
    let verb = null, rest = '';
    for (const [v, syns] of VERBS) for (const syn of syns) {
      if ((s === syn || s.startsWith(syn + ' ')) && (!verb || syn.length > verb.len)) verb = { v, len: syn.length, rest: s.slice(syn.length).trim() };
    }
    if (!verb) {
      // bare noun: examine it; bare exit: go there
      const t = matchThing(s, [...G.visible(), ...G.inv()]); if (t) return A.examine(t);
      const ex = matchExit(s); if (ex) return A.go(ex);
      return G.dim(['You\'re not sure how to do that.', 'Nothing happens.', 'Try something else, or type <b>help</b>.'][S.turns % 3]);
    }
    rest = verb.rest;
    let obj = rest, tool = '';
    const m = rest.match(/^(.*?)\s+(with|using|on|in|into|onto)\s+(.*)$/);
    if (m) { obj = m[1]; tool = m[3]; }
    if (verb.v === 'use' && m && (m[2] === 'on' || m[2] === 'with' || m[2] === 'in')) { obj = m[1]; tool = m[3]; }
    return A.dispatch(verb.v, obj, tool, rest);
  },
  encounter(s) {
    if (/shine|flash|light/.test(s)) return G.encounterAct('shine');
    if (/hide|duck|crouch|closet|under/.test(s)) return G.encounterAct('hide');
    if (/still|freeze|nothing|wait|dont move/.test(s)) return G.encounterAct('still');
    if (/follow|join|go with|walk with/.test(s)) return G.encounterAct('follow');
    if (/run|flee|escape|sprint|go|leave/.test(s)) return G.encounterAct('run');
    G.say('There\'s no time for that. <i>(run, hide, stay still, shine flashlight)</i>', 'warn');
  },
};

const A = {
  dispatch(v, obj, tool, rest) {
    const pool = [...G.visible(), ...G.inv()];
    const pref = { take: i => W.things[i].portable && !G.has(i), eat: i => W.things[i].food && !W.things[i].food.drink, drink: i => W.things[i].food && W.things[i].food.drink,
      read: i => !!W.things[i].read, unlock: i => S.things[i].locked, search: i => W.things[i].container, drop: i => G.has(i) }[v];
    const id = obj ? (pref && matchThing(obj, pool.filter(pref))) || matchThing(obj, pool) : null;
    const tid = tool ? matchThing(tool, pool) : null;
    if (id) P.last = id;
    const simple = { look: () => A.look(true), inv: () => UI.tab('inv'), help: A.help, hint: () => UI.hint(), save: () => UI.saveMenu(),
      load: () => UI.loadMenu(), map: () => UI.tab('map'), board: () => UI.tab('board'), journal: () => UI.tab('journal'), me: A.me,
      sleep: A.sleep, wait: () => A.wait(rest), shout: A.shout, light: () => A.light(true), unlight: () => A.light(false),
      hide: () => G.dim('You crouch behind the nearest furniture for a moment and feel a little silly. There\'s nothing here. Right now.'),
      still: () => G.dim('You stand perfectly still and listen. The fridge hums. Somewhere a gutter drips.'), shine: () => A.light(true) };
    if (simple[v] && !(v === 'look' && obj) && !(v === 'light' && id && id !== 'flashlight')) return simple[v]();
    if (v === 'look' && obj) return id ? A.examine(id) : A.notHere(obj);
    if (v === 'go') { const ex = matchExit(rest); if (ex) return A.go(ex); return G.dim('You can\'t go that way from here.'); }
    if (v === 'listen' && !obj) return A.listen();
    if (v === 'smell' && !obj) return G.say(G.room().smell || 'Cut grass, faintly. Dust. Nothing alive.');
    if (v === 'search' && !obj) return A.searchRoom();
    if (!obj) return G.dim(`${v[0].toUpperCase() + v.slice(1)} what?`);
    if (!id) {
      if (v === 'go' || v === 'climb' || v === 'open' || v === 'break') { const ex = matchExit(obj); if (ex && v !== 'break') return A.go(ex); }
      return A.notHere(obj);
    }
    const t = W.things[id];
    if (tool && !tid) return A.notHere(tool);
    if (v === 'feed') { const food = tid || G.inv().find(i => W.things[id].on && W.things[id].on['use_' + i]); if (food && t.on && t.on['use_' + food]) { t.on['use_' + food](G); return; } return G.dim('You don\'t have anything it wants.'); }
    // custom handler first: thing.on[verb](G, toolId)
    if (t.on && t.on[v]) { const r = t.on[v](G, tid); if (r !== false) { UI.refresh(); return; } }
    if (tid && W.things[tid].on && W.things[tid].on['useOn']) { const r = W.things[tid].on.useOn(G, id, v); if (r !== false) return; }
    const f = A[v]; if (f) return f(id, tid);
    G.dim('You can\'t do that.');
  },
  notHere(o) { G.dim(G.dark() ? 'It\'s too dark to make out anything in here.' : `You don't see any "${esc(o)}" here.`); },

  look(full) {
    const r = G.room();
    G.say(r.name, 'room-title');
    if (G.dark()) { G.say(r.darkDesc || 'It\'s pitch black. You can hear your own breathing bounce off close walls. You\'ll need a light.'); return; }
    const d = typeof r.desc === 'function' ? r.desc(G) : r.desc;
    G.say(d + (G.isNight() && r.outdoor ? ' ' + (r.night || 'The streetlights hum. Every window is dark.') : ''));
    const loose = G.visible().filter(id => W.things[id].portable && S.things[id].loc === S.loc);
    if (loose.length) G.say('You notice: ' + loose.map(id => `<b>${W.things[id].name}</b>`).join(', ') + '.', 'dim');
  },
  go(k) {
    const r = G.room(); let ex = r.exits[k];
    if (!ex) return G.dim('You can\'t go that way.');
    if (typeof ex === 'string') ex = { to: ex };
    if (ex.cond && !ex.cond(G)) { const msg = typeof ex.locked === 'function' ? ex.locked(G) : ex.locked; G.say(msg || 'That way is blocked.'); return; }
    if (ex.onGo && ex.onGo(G) === false) return;
    const dest = W.rooms[ex.to];
    G.pass(ex.time || (r.outdoor && dest.outdoor ? 4 : 1));
    if (S.ended) return;
    A.enter(ex.to);
  },
  enter(id) {
    S.loc = id; const r = W.rooms[id];
    if (S.light && !r.dark) { S.light = false; G.dim('You click off the flashlight to save the battery.'); }
    const first = !S.visited[id]; S.visited[id] = 1;
    if (r.house) { const h = G.house(r.house); if (!h.visited) { h.visited = true; } }
    A.look();
    if (first && r.first) G.say(typeof r.first === 'function' ? r.first(G) : r.first, 'event');
    if (r.onEnter) r.onEnter(G, first);
    (r.sees || []).forEach(h => G.house(h).seen = true);
    Save.write('auto');
    G.nightCheck('move');
  },
  examine(id) {
    const t = W.things[id];
    if (t.on && t.on.examine && t.on.examine(G) !== false) return;
    G.say(typeof t.desc === 'function' ? t.desc(G) : (t.desc || `It's ${t.name}.`));
    if (t.clue && !t.clueOn) G.clue(t.clue);
    if (t.container && !S.things[id].opened) G.dim('You could search it.');
    else if (t.container) { const c = G.contents(id); G.dim(c.length ? 'Inside: ' + c.map(i => W.things[i].name).join(', ') + '.' : 'It\'s empty now.'); }
    G.pass(1);
  },
  search(id) {
    const t = W.things[id], st = S.things[id];
    if (!t.container) {
      if (t.searchText) { G.say(typeof t.searchText === 'function' ? t.searchText(G) : t.searchText); G.pass(t.searchTime || 3); return; }
      return G.dim('You look it over carefully. Nothing else to find.');
    }
    if (st.locked) return G.say(t.lockedMsg || 'It\'s locked.');
    const firstTime = !st.searched; st.opened = true; st.searched = true;
    G.pass(firstTime ? (t.searchTime || 5) : 1);
    if (firstTime && t.searchText) G.say(typeof t.searchText === 'function' ? t.searchText(G) : t.searchText);
    const c = G.contents(id);
    G.say(c.length ? `In the ${t.short || t.name.replace(/^(a|an|the) /, '')}: ` + c.map(i => `<b>${W.things[i].name}</b>`).join(', ') + '.' : 'Nothing useful.', c.length ? '' : 'dim');
    if (t.onSearch && firstTime) t.onSearch(G);
  },
  open(id) { const t = W.things[id]; if (t.container) return A.search(id); G.dim('It doesn\'t open.'); },
  close(id) { const st = S.things[id]; if (W.things[id].container && st.opened) { st.opened = false; return G.dim('Closed.'); } G.dim('Nothing to close.'); },
  take(id) {
    const t = W.things[id];
    if (G.has(id)) return G.dim('You already have it.');
    if (!t.portable) return G.dim(t.noTake || 'That\'s not something you can carry.');
    G.give(id); G.pass(1);
    if (t.clue && t.clueOn === 'take') G.clue(t.clue);
    if (t.onTake) t.onTake(G);
  },
  drop(id) { if (!G.has(id)) return G.dim('You aren\'t carrying that.'); G.place(id, S.loc); G.say(`Dropped: ${W.things[id].name}.`); },
  read(id) {
    const t = W.things[id];
    if (!t.read) return A.examine(id);
    const txt = typeof t.read === 'function' ? t.read(G) : t.read;
    if (t.readIntro) G.say(t.readIntro);
    G.doc(txt, t.hand); G.pass(t.readTime || 2);
    if (t.clue) G.clue(t.clue);
  },
  eat(id, _, drinking) {
    const t = W.things[id], f = t.food;
    if (!f) return G.dim(drinking ? 'You can\'t drink that.' : 'You can\'t eat that.');
    if (!!f.drink !== !!drinking && !f.either) return G.dim(f.drink ? 'You\'d drink that, not eat it.' : 'You\'d eat that, not drink it.');
    if (f.needs && !G.has(f.needs)) return G.say(f.needsMsg || `You need a ${W.things[f.needs].name} for that.`);
    if (f.fake) return G.say(f.fake);
    if (S.things[id].empty) return G.say('There\'s nothing left.');
    if (f.drink && f.water > 0) G.set('drank');
    ['food', 'water', 'energy', 'health'].forEach(k => f[k] && G.stat(k, f[k]));
    G.say(f.msg || 'You eat.', 'good'); G.pass(f.time || 4);
    const st = S.things[id]; st.uses = (st.uses || 0) + 1;
    if (!f.infinite && st.uses >= (f.uses || 1)) { if (t.portable) G.remove(id); else st.empty = true; if (f.uses > 1) G.dim('That\'s the last of it.'); }
  },
  drink(id) { A.eat(id, null, true); },
  use(id, tid) {
    const t = W.things[id];
    if (tid && W.things[tid].on && W.things[tid].on['use_' + id]) return W.things[tid].on['use_' + id](G);
    if (tid && t.on && t.on['use_' + tid]) return t.on['use_' + tid](G);
    if (tid && S.things[tid].locked && W.things[tid].key === id) return A.unlock(tid);
    if (tid && S.things[id].locked && W.things[id].key === tid) return A.unlock(id);
    if (tid && W.things[tid].on && W.things[tid].on.break && HEAVY.includes(id)) return W.things[tid].on.break(G, id);
    if (!tid && t.on) { const it = G.inv().find(i => t.on['use_' + i]); if (it) return t.on['use_' + it](G); }
    if (!tid && S.things[id].locked && t.key && G.has(t.key)) return A.unlock(id);
    if (t.food) return A.eat(id, null, !!t.food.drink);
    if (t.bed) return A.sleep();
    if (id === 'flashlight') return A.light(!S.light);
    const nm = t.name.replace(/^(a|an|the|some) /i, '');
    G.dim(tid ? `Using the ${nm} on that doesn't do anything.` : `You're not sure how to use the ${nm} here.`);
  },
  unlock(id, tid) {
    let t = W.things[id], st = S.things[id];
    if (!(t.key && G.has(t.key))) { const alt = G.visible().find(o => S.things[o].locked && W.things[o].key && G.has(W.things[o].key)); if (alt) { id = alt; t = W.things[id]; st = S.things[id]; } }
    if (!st.locked) return G.dim('It isn\'t locked.');
    if (t.key && G.has(t.key)) { st.locked = false; G.say(t.unlockMsg || 'The key turns. Unlocked.', 'good'); if (t.onUnlock) t.onUnlock(G); A.spent(t.key); return; }
    G.dim(t.lockedMsg || 'You don\'t have anything that fits.');
  },
  spent(k) { // discard a key once nothing it opens is still locked
    if (!G.has(k)) return;
    if (Object.keys(S.things).some(o => S.things[o].locked && W.things[o].key === k)) return;
    G.remove(k); G.dim(`You won't need ${W.things[k].name.replace(/^(a|an|some) /i, 'the ')} again, so you leave it behind.`);
  },
  break(id, tid) { G.dim(W.things[id].noBreak || 'You think better of it.'); },
  pry(id, tid) { G.dim(G.has('crowbar') ? 'There\'s nothing to get a grip on.' : 'You\'d need a tool to pry that.'); },
  climb() { G.dim('You can\'t climb that.'); },
  listen(id) { if (id && W.things[id].listen) return G.say(W.things[id].listen); const r = G.room(); G.say(r.listen ? (typeof r.listen === 'function' ? r.listen(G) : r.listen) : 'Silence. Real silence. No traffic, no lawnmowers, no birds.'); G.pass(1); },
  smell(id) { G.say(W.things[id].smell || 'Nothing unusual.'); },
  me() {
    G.say(typeof W.selfDesc === 'function' ? W.selfDesc(G) : 'You look like someone who has had a very long day.');
    G.pass(1);
  },
  sleep() {
    const bed = G.visible().find(id => W.things[id].bed);
    if (!bed) return G.dim('There\'s nowhere decent to sleep here. You want a bed, and a door between you and the street.');
    if (S.stats.energy > 80 && !G.isNight()) return G.dim('You\'re not tired enough to sleep.');
    G.sleep();
  },
  wait(rest) {
    let mins = 30;
    if (/night|dark|evening/.test(rest)) { mins = (NIGHT_START - G.minuteOfDay() + DAY) % DAY || DAY; }
    else if (/morning|day|dawn/.test(rest)) { mins = (NIGHT_END - G.minuteOfDay() + DAY) % DAY || DAY; }
    else if (/hour/.test(rest)) mins = 60;
    mins = Math.min(mins, 8 * 60);
    G.say(`You wait. (${mins >= 60 ? Math.round(mins / 6) / 10 + ' hrs' : mins + ' min'})`, 'dim');
    for (let i = 0; i < mins; i += 30) { G.pass(Math.min(30, mins - i)); if (S.ended) return; G.nightCheck('wait'); if (S.encounter) return; }
    G.dim(`It's ${G.timeStr()}.`);
  },
  shout() {
    G.noise(2);
    G.say(G.isNight() ? 'Your voice rolls down the dark street. For a moment nothing. Then, from several directions at once, the humming starts.' : '"Hello?" Your voice bounces off garage doors and comes back to you thin and alone. No one answers. A sprinkler head clicks somewhere, then stops.');
    if (G.isNight()) G.startEncounter('noise');
  },
  light(on) {
    if (!G.has('flashlight')) return G.dim('You don\'t have a flashlight.');
    if (!S.flags.flashlight_ready || S.battery <= 0) return G.dim('You click it. Nothing. It needs batteries.');
    S.light = on; G.say(on ? 'Click. A strong white beam.' : 'Click. Darkness folds back in.');
    if (on && G.room().dark) A.look();
  },
  searchRoom() {
    if (G.dark()) return G.dim('You pat around blindly in the dark. You need a light.');
    const r = G.room();
    G.pass(3);
    let found = Object.keys(S.things).filter(id => S.things[id].loc === S.loc && S.things[id].hidden && W.things[id].findable);
    found.forEach(id => G.reveal(id));
    if (found.length) G.say('Looking around carefully, you spot ' + found.map(id => `<b>${W.things[id].name}</b>`).join(', ') + '.', 'good');
    const cont = G.visible().filter(id => W.things[id].container && !S.things[id].searched);
    if (cont.length) G.say('Things here worth going through: ' + cont.map(id => `<b>${W.things[id].name}</b>`).join(', ') + '.');
    else if (!found.length) G.say(r.searchedMsg || 'You give the room a careful once-over. If anything else is here, it\'s hidden well. Examine things closely.', 'dim');
  },
  help() {
    G.say(`<b>How to play.</b> Type what you want to do in plain English, or click things below the story text.<br>
<b>Looking:</b> look · examine <i>thing</i> · search <i>thing</i> · search (the whole room) · read <i>note</i> · listen<br>
<b>Moving:</b> north/south/east/west/up/down · in/out · go to <i>place</i> · or click an exit or a house on the Map<br>
<b>Items:</b> take · drop · open · unlock <i>door</i> · use <i>x</i> on <i>y</i> · break <i>window</i> with <i>brick</i> · climb · pry<br>
<b>Surviving:</b> eat · drink · sleep (in a bed, in a house that's still secure) · wait · wait until morning · turn on flashlight<br>
<b>Thinking:</b> Clues collect on the Clue Board. Select two and <b>Connect</b> them to make deductions. Stuck? Press <b>Hint</b>.<br>
<span class="dim">Tip: examine things more than once and look in odd places. People hide things where you'd hide them.</span>`);
  },
};
