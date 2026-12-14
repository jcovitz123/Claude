// Spiers Rd — boot.
'use strict';

const Main = {
  newGame() {
    S = newState(); Panels.sel = [];
    UI.closeModal(); $('#title-screen').classList.add('hidden'); UI.clearLog();
    if (W.intro) W.intro(G);
    A.enter(S.loc);
    UI.flush(); UI.tab('inv'); UI.refresh(); $('#cmd').focus();
  },
  init() {
    UI.curTab = 'inv';
    $('#btn-new').onclick = () => { if (!Save.meta('auto')) return Main.newGame();
      UI.modal('<h2>Start a new game?</h2><p>Your autosave will be overwritten. Numbered save slots are kept.</p><div class="row"><button onclick="Main.newGame()">Start new game</button><button onclick="UI.closeModal()">Cancel</button></div>'); };
    const cont = $('#btn-continue');
    if (!Save.meta('auto')) cont.disabled = true;
    cont.onclick = () => UI.doLoad('auto');
    $('#cmd-form').onsubmit = e => {
      e.preventDefault(); const v = $('#cmd').value.trim(); if (!v) return;
      UI.history.push(v); UI.hIdx = UI.history.length; $('#cmd').value = ''; UI.cmd(v);
    };
    $('#cmd').onkeydown = e => {
      if (e.key === 'ArrowUp' && UI.hIdx > 0) { UI.hIdx--; $('#cmd').value = UI.history[UI.hIdx]; e.preventDefault(); }
      if (e.key === 'ArrowDown') { UI.hIdx = Math.min(UI.history.length, UI.hIdx + 1); $('#cmd').value = UI.history[UI.hIdx] || ''; e.preventDefault(); }
    };
    document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => UI.tab(b.dataset.tab));
    $('#btn-hint').onclick = () => { if (S) UI.hint(); };
    $('#btn-save').onclick = () => { if (S) UI.saveMenu(); };
    $('#btn-load').onclick = () => UI.loadMenu();
    $('#modal').onclick = e => { if (e.target.id === 'modal' && !(S && S.ended)) UI.closeModal(); };
    document.addEventListener('click', e => { const m = $('#verb-menu'); if (!m.contains(e.target) && !e.target.closest('.chip,.inv-item')) m.classList.add('hidden'); });
  },
};
Main.init();
