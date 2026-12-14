// Spiers Rd — side panels: pack, map, clue board, journal.
'use strict';

const Panels = {
  sel: [],
  msg: '',
  render() {
    if (!S) return;
    const n = Object.keys(S.newClues).length;
    $('#clue-count').textContent = n ? `(${n} new)` : '';
    const t = UI.curTab || 'inv';
    if (t === 'inv') Panels.inv();
    if (t === 'map') Panels.map();
    if (t === 'board') Panels.board();
    if (t === 'journal') Panels.journal();
  },
  inv() {
    const items = G.inv();
    $('#tab-inv').innerHTML = '<h3>Carrying</h3>' + (items.length ? '' : '<p class="empty">Nothing but lint.</p>');
    const order = ['Keys', 'Tools & light', 'Food', 'Drinks', 'Medical', 'Documents', 'Companions', 'Other'];
    const kind = t => {
      const tag = t.tag || '';
      if (tag === 'companion') return 'Companions';
      if (tag === 'medical') return 'Medical';
      if (t.food) return t.food.drink ? 'Drinks' : 'Food';
      if (t.read) return 'Documents';
      if (tag === 'key' || /\bkeys?\b|keycard|key card|collar/i.test(t.name)) return 'Keys';
      if (/tool|heavy|light|power/.test(tag)) return 'Tools & light';
      return 'Other';
    };
    const groups = {};
    items.sort((a, b) => (S.things[a].takenAt || 0) - (S.things[b].takenAt || 0))
      .forEach(id => (groups[kind(W.things[id])] = groups[kind(W.things[id])] || []).push(id));
    order.filter(g => groups[g]).forEach(g => {
      const lab = document.createElement('div'); lab.className = 'inv-group'; lab.textContent = g;
      $('#tab-inv').appendChild(lab);
      groups[g].forEach(id => {
        const t = W.things[id], d = document.createElement('div'); d.className = 'inv-item';
        const tag = t.food ? (t.food.drink ? 'drink' : 'food') : t.read ? 'document' : t.tag || '';
        d.innerHTML = `<span>${t.name}</span><span class="meta">${tag}</span>`;
        d.onclick = () => UI.verbMenu(id, true);
        $('#tab-inv').appendChild(d);
      });
    });
  },
  map() {
    const el = $('#tab-map');
    const lots = W.mapLots || [];
    const color = h => {
      if (!h) return '#2a2e36';
      const st = G.house(h.id);
      if (st.broken) return '#7a3a32';
      if (st.visited) return h.done && h.done(G) ? '#3c5a50' : '#5a6b48';
      if (st.seen) return '#454a55';
      return '#23262d';
    };
    const curH = G.curHouse();
    let svg = `<svg id="map-svg" viewBox="0 0 320 560" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<rect x="140" y="30" width="40" height="470" fill="#2b2d31"/><line x1="160" y1="40" x2="160" y2="490" stroke="#55534a" stroke-dasharray="8 10"/>`;
    svg += `<circle cx="160" cy="510" r="44" fill="#2b2d31"/>`;
    svg += `<text x="160" y="22" fill="#8d8a82" font-size="11" text-anchor="middle">to Calder Falls ↑</text>`;
    svg += `<text x="166" y="290" fill="#6d6a62" font-size="10" transform="rotate(-90 166 290)" text-anchor="middle">SPIERS RD</text>`;
    (W.mapExtras || []).forEach(x => { if (!x.show || x.show(G)) svg += x.svg; });
    lots.forEach(l => {
      const h = W.houses[l.house]; const st = G.house(l.house);
      const known = st.seen || st.visited;
      svg += `<g class="lot" onclick="Panels.travel('${l.house}')"><rect x="${l.x}" y="${l.y}" width="${l.w || 92}" height="${l.h || 54}" rx="4" fill="${color(h)}" stroke="${curH === l.house ? '#e0b25c' : '#3a3f4a'}" stroke-width="${curH === l.house ? 2.5 : 1}"/>`;
      svg += `<text x="${l.x + (l.w || 92) / 2}" y="${l.y + 22}" fill="#d9d4c7" font-size="13" text-anchor="middle">${h.num}</text>`;
      svg += `<text x="${l.x + (l.w || 92) / 2}" y="${l.y + 39}" fill="#9c988e" font-size="10" text-anchor="middle">${known ? h.family : '?'}</text>`;
      if (st.broken) svg += `<text x="${l.x + 6}" y="${l.y + 14}" font-size="10">🪟</text>`;
      svg += `</g>`;
    });
    let p = (W.mapPos || {})[S.loc];
    if (!p && curH) { const l = lots.find(l => l.house === curH); if (l) p = [l.x + (l.w || 92) / 2, l.y + (l.h || 54) - 8]; }
    if (p) svg += `<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="#e0b25c" stroke="#14161a" stroke-width="2"><animate attributeName="r" values="6;8;6" dur="1.6s" repeatCount="indefinite"/></circle>`;
    svg += `</svg>`;
    el.innerHTML = `<h3>Spiers Rd</h3>${svg}<div class="map-legend"><span style="--c:#23262d">unknown</span><span style="--c:#454a55">seen</span><span style="--c:#5a6b48">explored</span><span style="--c:#3c5a50">cleared</span><span style="--c:#7a3a32">window broken</span></div><p class="small">Click a house you've seen to walk there. Time passes on the way.</p>`;
  },
  travel(hid) {
    if (S.encounter || S.ended) return;
    const h = W.houses[hid]; const st = G.house(hid);
    if (!st.seen && !st.visited) { G.dim('You haven\'t seen that part of the street yet.'); return UI.flush(); }
    const target = h.street; // street room in front of the house
    const path = Panels.path(S.loc, target);
    if (!path) { G.dim('You can\'t see a way there from here.'); return UI.flush(); }
    if (!path.length) { G.dim(`You're already outside No. ${h.num}.`); return UI.flush(); }
    UI.echo(`(walk to No. ${h.num})`);
    for (const k of path) { A.go(k); if (S.encounter || S.ended) break; }
    UI.flush(); UI.refresh();
  },
  path(from, to) { // BFS over passable exits
    const q = [[from, []]], seen = { [from]: 1 };
    while (q.length) {
      const [r, p] = q.shift(); if (r === to) return p;
      const ex = W.rooms[r].exits;
      for (const k in ex) {
        const e = typeof ex[k] === 'string' ? { to: ex[k] } : ex[k];
        if ((e.cond && !e.cond(G)) || (e.hidden && e.hidden(G)) || seen[e.to]) continue;
        seen[e.to] = 1; q.push([e.to, [...p, k]]);
      }
    }
    return null;
  },
  board() {
    const el = $('#tab-board');
    const ids = Object.keys(S.clues).sort((a, b) => S.clues[a] - S.clues[b]);
    if (!ids.length) { el.innerHTML = '<h3>Clue Board</h3><p class="empty">Nothing pinned yet. Read things. Examine things. Notice things.</p>'; return; }
    const card = id => {
      const isDed = !!S.deds[id]; const c = isDed ? W.deductions.find(d => d.id === id) : W.clues[id];
      return `<div class="card ${isDed ? 'ded' : ''} ${Panels.sel.includes(id) ? 'sel' : ''}" onclick="Panels.pick('${id}')">${S.newClues[id] ? '<span class="new">NEW</span>' : ''}<b>${isDed ? '💡 ' : ''}${c.title}</b>${c.card || c.text}</div>`;
    };
    el.innerHTML = `<h3>Clue Board</h3><p class="small">Select two cards and connect them. Some pairs point to something bigger.</p>
      <div class="board-bar"><button id="btn-connect" ${Panels.sel.length === 2 ? '' : 'disabled'} onclick="Panels.connect()">Connect selected (${Panels.sel.length}/2)</button>
      <button onclick="Panels.sel=[];Panels.msg='';Panels.render()">Clear</button><span class="board-msg">${Panels.msg}</span></div>
      <div class="cards">${ids.map(card).join('')}</div>`;
    S.newClues = {}; $('#clue-count').textContent = '';
  },
  pick(id) {
    const i = Panels.sel.indexOf(id);
    if (i >= 0) Panels.sel.splice(i, 1); else { Panels.sel.push(id); if (Panels.sel.length > 2) Panels.sel.shift(); }
    Panels.msg = ''; Panels.render();
  },
  connect() {
    if (Panels.sel.length !== 2) return;
    const r = G.connect(Panels.sel[0], Panels.sel[1]);
    Panels.msg = r.ok ? 'A new deduction is pinned to the board.' : r.msg;
    if (r.ok) Panels.sel = [];
    UI.flush(); UI.refresh();
  },
  journal() {
    const el = $('#tab-journal');
    const goals = W.objectives.filter(o => !o.show || o.show(G));
    const visited = Object.keys(S.houses).filter(h => S.houses[h].visited).length;
    el.innerHTML = `<h3>What I need to do</h3>${goals.map(o => `<div class="journal-goal ${o.done(G) ? 'done' : ''}">${o.text}</div>`).join('') || '<p class="empty">…</p>'}
      <h3 style="margin-top:18px">Progress</h3><p class="small">Houses explored: ${visited} of ${Object.keys(W.houses).length} · Clues: ${Object.keys(S.clues).length - Object.keys(S.deds).length} · Deductions: ${Object.keys(S.deds).length}</p>
      <h3 style="margin-top:18px">My notes</h3><textarea id="notes" placeholder="Jot down codes, names, suspicions…">${esc(S.notes || '')}</textarea>`;
    $('#notes').oninput = e => { S.notes = e.target.value; };
  },
};
