// Spiers Rd — rendering, clickable scene, modals.
'use strict';

const $ = s => document.querySelector(s);
const UI = {
  history: [], hIdx: 0,
  cmd(text, echo = true) {
    if (echo) UI.echo(text);
    $('#verb-menu').classList.add('hidden');
    P.run(text); UI.flush(); UI.refresh();
  },
  echo(t) { const p = document.createElement('p'); p.className = 'cmd'; p.textContent = '> ' + t; $('#log').appendChild(p); },
  flush() {
    const log = $('#log');
    while (OUT.length) { const o = OUT.shift(); const p = document.createElement('p'); if (o.cls) p.className = o.cls; p.innerHTML = o.html; log.appendChild(p); }
    while (log.children.length > 400) log.removeChild(log.firstChild);
    log.scrollTop = log.scrollHeight;
  },
  clearLog() { $('#log').innerHTML = ''; },
  refresh() {
    if (!S) return;
    document.body.classList.toggle('night', G.isNight());
    $('#clock').textContent = `Day ${G.day()} · ${G.timeStr()}` + (G.isNight() ? ' 🌙' : '');
    const names = { food: 'Food', water: 'Water', energy: 'Energy', health: 'Health' };
    $('#stats').innerHTML = Object.keys(names).map(k => {
      const v = Math.round(S.stats[k]);
      return `<div class="stat" title="${names[k]}: ${v}/100">${names[k]}<div class="bar ${v < 25 ? 'low' : ''}"><i style="width:${v}%"></i></div></div>`;
    }).join('') + (S.flags.flashlight_ready ? `<div class="stat" title="Flashlight battery">🔦 ${Math.round(S.battery / 60 * 10) / 10}h${S.light ? ' (on)' : ''}</div>` : '');
    UI.scene();
    Panels.render();
  },
  scene() {
    const things = $('#scene-things'), exits = $('#scene-exits');
    things.innerHTML = ''; exits.innerHTML = '';
    if (S.ended) return;
    if (S.encounter) {
      things.innerHTML = '<div class="label">Danger. What do you do?</div>';
      const acts = [['run', 'Run'], ['hide', 'Hide'], ['still', 'Stay still']];
      if (G.has('flashlight') && S.flags.flashlight_ready && S.battery > 0) acts.push(['shine', 'Shine flashlight']);
      if (G.flag('knows_walkers')) acts.push(['follow', 'Follow them']);
      acts.forEach(([a, l]) => things.appendChild(UI.chip(l, 'danger', () => UI.cmd(a === 'still' ? 'stay still' : a === 'shine' ? 'shine flashlight' : a === 'follow' ? 'follow them' : a))));
      return;
    }
    const vis = G.visible();
    if (vis.length) things.insertAdjacentHTML('beforeend', '<div class="label">Here</div>');
    vis.forEach(id => things.appendChild(UI.chip(UI.short(id), W.things[id].portable ? 'item' : '', e => UI.verbMenu(id, false))));
    const r = G.room();
    exits.insertAdjacentHTML('beforeend', '<div class="label">Exits</div>');
    for (const k in r.exits) {
      const ex = typeof r.exits[k] === 'string' ? { to: r.exits[k] } : r.exits[k];
      if (ex.hidden && ex.hidden(G)) continue;
      const label = ex.label || (W.rooms[ex.to] ? (['north', 'south', 'east', 'west', 'up', 'down'].includes(k) ? `${k}: ${W.rooms[ex.to].name}` : W.rooms[ex.to].name) : k);
      exits.appendChild(UI.chip(label, 'exit', () => UI.cmd('go ' + k)));
    }
  },
  short(id) { return W.things[id].chip || W.things[id].name.replace(/^(a|an|the|some) /i, ''); },
  chip(label, cls, fn) { const b = document.createElement('button'); b.className = 'chip ' + cls; b.textContent = label; b.onclick = fn; return b; },
  verbMenu(id, fromInv) {
    const t = W.things[id], st = S.things[id], m = $('#verb-menu');
    const n = UI.short(id).toLowerCase();
    const v = [['Examine', 'examine ' + n]];
    if (t.container || t.searchText) v.push(['Search', 'search ' + n]);
    if (t.read) v.push(['Read', 'read ' + n]);
    if (t.portable && !G.has(id)) v.push(['Take', 'take ' + n]);
    if (t.food && !t.food.fake) v.push(t.tag === 'medical' ? ['Use', 'use ' + n] : [t.food.drink ? 'Drink' : 'Eat', (t.food.drink ? 'drink ' : 'eat ') + n]);
    if (st.locked) v.push(['Unlock', 'unlock ' + n]);
    if (t.bed) v.push(['Sleep', 'sleep']);
    (t.verbs || []).forEach(x => v.push([x[0].toUpperCase() + x.slice(1), x + ' ' + n]));
    if (fromInv) { v.push(['Use', 'use ' + n]); v.push(['Drop', 'drop ' + n]); }
    m.innerHTML = `<div class="vm-title">${t.name}</div>`;
    v.forEach(([l, c]) => m.appendChild(UI.chip(l, '', () => UI.cmd(c))));
    // use-with combos
    const others = fromInv ? G.visible().concat(G.inv().filter(i => i !== id)) : G.inv();
    if (others.length) {
      const sel = document.createElement('select'); sel.className = 'chip';
      sel.innerHTML = `<option value="">${fromInv ? 'Use on…' : 'Use item on this…'}</option>` + others.map(o => `<option value="${o}">${UI.short(o)}</option>`).join('');
      sel.onchange = () => { const o = sel.value; if (!o) return; UI.cmd(fromInv ? `use ${n} on ${UI.short(o).toLowerCase()}` : `use ${UI.short(o).toLowerCase()} on ${n}`); };
      m.appendChild(sel);
    }
    m.appendChild(UI.chip('✕', '', () => m.classList.add('hidden')));
    m.classList.remove('hidden');
  },
  tab(name) {
    document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
    document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.id === 'tab-' + name));
    UI.curTab = name; Panels.render();
  },
  modal(html) { $('#modal-card').innerHTML = html; $('#modal').classList.remove('hidden'); },
  closeModal() { $('#modal').classList.add('hidden'); },
  hint() {
    const o = W.objectives.find(o => (!o.show || o.show(G)) && !o.done(G));
    if (!o) { G.say('No hints right now. Explore freely: every house has something to find.', 'event'); return UI.flush(); }
    const i = S.hintIdx[o.id] || 0;
    G.say(`<b>Hint (${Math.min(i + 1, o.hints.length)}/${o.hints.length}): ${o.text}</b><br>${o.hints[Math.min(i, o.hints.length - 1)]}`, 'event');
    S.hintIdx[o.id] = i + 1; UI.flush();
  },
  saveMenu() {
    const slots = [1, 2, 3].map(n => { const m = Save.meta(n); return `<button onclick="UI.doSave(${n})">Slot ${n}${m ? ` · Day ${m.day} ${m.time} · ${m.room}` : ' · empty'}</button>`; }).join('');
    UI.modal(`<h2>Save game</h2><p class="small">The game also autosaves every time you change rooms.</p><div class="row" style="flex-direction:column">${slots}</div><div class="row"><button onclick="UI.closeModal()">Cancel</button></div>`);
  },
  doSave(n) { if (S.encounter) { UI.closeModal(); G.warn('Not now!'); return UI.flush(); } Save.write(n); UI.closeModal(); G.dim(`Saved to slot ${n}.`); UI.flush(); },
  loadMenu() {
    const slots = ['auto', 1, 2, 3].map(n => { const m = Save.meta(n); return m ? `<button onclick="UI.doLoad('${n}')">${n === 'auto' ? 'Autosave' : 'Slot ' + n} · Day ${m.day} ${m.time} · ${m.room}</button>` : ''; }).join('');
    UI.modal(`<h2>Load game</h2><div class="row" style="flex-direction:column">${slots || '<p class="empty">No saves yet.</p>'}</div><div class="row"><button onclick="UI.closeModal()">Cancel</button></div>`);
  },
  doLoad(n) {
    if (!Save.load(n)) return;
    UI.closeModal(); $('#title-screen').classList.add('hidden'); UI.clearLog();
    G.dim(`Loaded. Day ${G.day()}, ${G.timeStr()}.`); A.look(); UI.flush(); UI.refresh();
  },
  showEnding(id) {
    const e = W.endings[id] || { title: 'The End', text: '' };
    const houses = Object.values(S.houses).filter(h => h.visited).length;
    const clues = Object.keys(S.clues).length;
    setTimeout(() => UI.modal(`<h2>${e.title}</h2><p>${e.text}</p>
      <p class="small">${e.kind === 'death' ? 'You died' : 'Ending reached'} on day ${G.day()} at ${G.timeStr()} · ${houses} houses explored · ${clues} clues & deductions.</p>
      ${e.kind === 'ending' ? `<p class="small">This is one of several endings.</p>` : ''}
      <div class="row">${Save.meta('auto') && e.kind !== 'ending' ? '<button onclick="UI.doLoad(\'auto\')">Load autosave</button>' : ''}<button onclick="UI.loadMenu()">Load a save</button><button onclick="Main.newGame()">New game</button>${e.kind === 'act' ? '<button onclick="UI.closeModal()">Keep exploring</button>' : ''}</div>`), 50);
  },
};
