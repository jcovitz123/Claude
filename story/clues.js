// ⚠️ SPOILERS — Spiers Rd story data: clues, deductions, goals, endings, shared helpers.
'use strict';

// ---------- shared helpers for story files ----------
const HEAVY = ['brick', 'crowbar', 'paver'];
const St = {
  heavy(G, tid) { return tid ? HEAVY.includes(tid) && G.has(tid) : HEAVY.find(h => G.has(h)); },
  breakWindow(G, tid, house, flag, text) {
    const tool = St.heavy(G, tid);
    if (!tool) { G.say('You\'d need something heavy to break it: a brick, a tool. Your elbow is not the answer.'); return; }
    if (G.flag(flag)) { G.dim('It\'s already broken.'); return; }
    G.set(flag); G.house(house).broken = true; G.pass(2);
    G.say(text || `You swing the ${W.things[tool].name}. The glass goes with a crash that seems to echo up and down the whole street. You clear the jagged edges as best you can.`);
    G.noise(3, 'That was loud. Anything listening heard it. And this house won\'t be safe to sleep in now.');
    if (Math.random() < 0.4) { G.stat('health', -8); G.warn('A sliver of glass opens a stinging cut along your forearm.'); }
  },
  door(id, name, loc, key, desc, extra = {}) {
    W.thing(Object.assign({ id, name, aliases: ['door', 'front door', 'lock', 'deadbolt'], loc, locked: true, key, desc,
      lockedMsg: 'Locked. A solid deadbolt. You\'ll need the key, or another way in.', unlockMsg: 'The key slides in and turns with a satisfying clunk. The door swings inward.',
      noBreak: 'You throw a shoulder into it. The door doesn\'t even rattle. Builder-grade doors, but premium deadbolts. Try a window, or find a key.', verbs: ['open'],
      on: { open(G) { if (G.ts(id).locked) { G.say(W.things[id].lockedMsg); return; } if (W.things[id].into) { G.pass(1); return A.enter(W.things[id].into); } G.dim('It\'s unlocked. Just go in.'); } } }, extra));
    if (typeof desc === 'string') W.things[id].desc = G => G.ts(id).locked ? desc : desc.replace(/ Locked\.$/, ' Unlocked. You can go in.');
  },
};

// ---------- clues ----------
[
  ['c_brochure', 'The Lull brochure', '"Every Spiers Rd home includes a complimentary Lull™ Restful Home System." Installed in every bedroom, free.'],
  ['c_lull', 'The Lull units', 'A white pebble on every nightstand, pulsing blue. No switch, no plug: hardwired into the wall. You feel it in your teeth more than you hear it.'],
  ['c_lull_inside', 'Inside a Lull', 'A speaker cone, far too big for a "white noise" device. Circuit board stamped: HALCYON ACOUSTIC · 19.0 Hz CARRIER.'],
  ['c_lanyard', 'The torn lanyard', 'A lanyard printed HALCYON · LULL DIVISION, its badge ripped away. It was under the sofa where you woke up.'],
  ['c_hotel', 'Hotel key card', 'Wayfarer Inn, Room 214, Calder Falls. It\'s in your pocket. People who live here don\'t stay in hotels.'],
  ['c_scar', 'The scar on my palm', 'A shiny, pale burn scar across your left palm. Old. You don\'t remember getting it.'],
  ['c_calibration', 'Calibration Night sign-up', 'Every household signed up for "Lull Calibration Night, Oct 3, 9 PM. ALL residents must be home." One name crossed out: Edna Pell, No. 6, DECLINED. Someone wrote "make her" beside it.'],
  ['c_memo_code', 'Carol\'s memo', '"Changed my garage code to the date of our big night, as promised. Easy to remember! — Carol W., HOA" '],
  ['c_phone_msg', 'The resident line', 'Every landline plays the same recording: "Spiers Rd is undergoing scheduled maintenance. Please remain in your home and rest."'],
  ['c_diary', 'Tess Okafor\'s diary', 'Her dad stood in the yard at 3 AM, eyes shut, humming. She cut the wires on her Lull. On Calibration Night she planned to wear foam earplugs and "pretend."'],
  ['c_slippers', 'Muddy slippers', 'The Okafors\' slippers are caked in grey mud, gritty with concrete dust. They\'ve been walking somewhere outside. More than once.'],
  ['c_19hz', 'Walt Brandt\'s notebook', '19 Hz: below hearing, felt not heard. It causes dread and fatigue. "It comes from the units AND from under the street. The whole road is a speaker."'],
  ['c_biscuit', 'Note on the Delgado fridge', '"Biscuit got out again at 2 AM. Found him at the end of the road scratching at the storm drain, whining. Something down there he wants."'],
  ['c_cars', 'Every car is still here', 'Every driveway on Spiers Rd still has its car. Nobody drove away.'],
  ['c_complaints', 'HOA complaint letters', 'Residents complained to Carol Whitfield about sleepwalking, oversleeping and humming. Carol stamped every one "NOT A HOA MATTER."'],
  ['c_phase2', 'Email from Halcyon', 'R. Vance to Carol: "After calibration, Phase Two: deep rest via the Commons conduits. The engineer who raised concerns has been removed from the project. Your cooperation will be remembered."'],
  ['c_schematic', 'Service conduit schematic', 'Every house on Spiers Rd has a hatch in its basement. Conduits run under the road to COMMONS STATION at the cul-de-sac.'],
  ['c_pell_lull', 'Edna\'s drowned Lull', 'Mrs. Pell pried her Lull out of the wall and drowned it in a bucket. She covered every window in foil.'],
  ['c_pell_diary', 'Edna Pell\'s diary', 'An engineer from Halcyon warned her: "Don\'t go to calibration. I\'m going to make this right." Kind eyes. A burn scar across the left palm.'],
  ['c_lease', 'Nakamura lease letter', 'Halcyon refused to let the Nakamuras out of their lease. "Clause 14: residents may not remove or disable the Lull unit." They were packing anyway.'],
  ['c_drawing', 'Aiko\'s drawing', 'A crayon drawing of Spiers Rd. Under the road, rows of stick people lying down, eyes shut. Caption: "EVERYBODY IS SLEEPING UNDER."'],
  ['c_kenlog', 'Ken Nakamura\'s maintenance log', '"Vance wants the 19.0 carrier running continuous after calibration. I asked what happens to the residents. He said: \'They rest.\' Getting my family out before the 3rd."'],
  ['c_footprints', 'Bare footprints at No. 8', 'Dozens of muddy bare footprints come in through the shattered back door, cross the house and go down to the basement.'],
  ['c_hatch', 'The hatch in the Hargroves\' basement', 'A steel hatch in the basement floor, bolted from BELOW. The footprints end at it. You can hear humming underneath. Lots of voices.'],
  ['c_gas_notice', 'The gas leak notice', 'Halcyon Utilities: "Gas main maintenance Oct 4–31. Residents will be temporarily relocated." There\'s a ROAD CLOSED barrier at the entrance.'],
  ['c_figure', 'The figures at night', 'At night, people walk Spiers Rd in pajamas, eyes closed, humming one note. They\'re strong. Light makes them flinch away.'],
  ['c_drain', 'The storm drain', 'Under the grate at the cul-de-sac: a concrete tunnel, a ladder, warm air, and humming. The silt at the bottom is full of bare footprints.'],
].forEach(([id, title, text]) => W.clue({ id, title, text }));

// ---------- deductions ----------
W.deductions = [
  { id: 'd_everyhome', title: 'A Lull in every home', pairs: [['c_lull', 'c_brochure'], ['c_lull', 'c_lull_inside']], text: 'Halcyon gave every house a "free" Lull and wired it into the walls so it couldn\'t be removed. Whatever happened here, it happened in every bedroom on Spiers Rd at once.' },
  { id: 'd_sleepwalk', title: 'They were sleepwalking', pairs: [['c_diary', 'c_slippers'], ['c_complaints', 'c_slippers'], ['c_diary', 'c_complaints']], text: 'Weeks before anyone vanished, the residents of Spiers Rd were walking in their sleep, outside, to the same place. Tess noticed. The adults didn\'t, or wouldn\'t.' },
  { id: 'd_code', title: 'Carol\'s garage code: 1003', pairs: [['c_memo_code', 'c_calibration']], text: '"The date of our big night." Calibration Night was October 3rd. The Whitfields\' garage code is <b>1003</b>.', onUnlock: G => G.set('know_code') },
  { id: 'd_sound', title: 'The sound is doing this', pairs: [['c_19hz', 'c_lull_inside'], ['c_19hz', 'c_pell_lull'], ['c_19hz', 'c_lull']], text: 'The Lull doesn\'t play white noise. It broadcasts a 19 Hz tone you feel but can\'t hear, and it puts people into a deep, obedient sleep. Edna and Walt both worked it out. Only Edna fought it.' },
  { id: 'd_drain', title: 'The mud comes from the drain', pairs: [['c_slippers', 'c_biscuit'], ['c_footprints', 'c_biscuit'], ['c_slippers', 'c_drain'], ['c_footprints', 'c_drain']], text: 'Grey mud with concrete grit, and a dog scratching at the storm drain at 2 AM. The sleepwalkers were going <b>down the storm drain</b> at the end of the road.' },
  { id: 'd_engineer', title: 'I am the engineer', pairs: [['c_pell_diary', 'c_scar'], ['c_pell_diary', 'c_lanyard']], text: 'A Halcyon engineer with a burn scar across the left palm warned Edna Pell and promised to "make this right." You have that scar. You had a Lull Division lanyard. <b>It was you.</b>', onUnlock: G => G.set('know_self') },
  { id: 'd_sleepers', title: 'The figures are the residents', pairs: [['c_figure', 'c_diary'], ['c_figure', 'c_slippers'], ['c_figure', 'c_complaints']], text: 'The people walking at night, eyes closed and humming, aren\'t strangers. They\'re the families of Spiers Rd, still asleep. They never left.', onUnlock: G => G.set('knows_walkers') },
  { id: 'd_beneath', title: 'They\'re under the street', pairs: [['c_schematic', 'c_hatch'], ['c_drawing', 'c_schematic'], ['c_drawing', 'c_hatch'], ['c_schematic', 'c_drain']], text: 'Service conduits connect every basement to the Commons Station. The hatches are bolted from below. By day, everyone on Spiers Rd is <b>down there</b>, under your feet.' },
  { id: 'd_coverup', title: 'The gas leak is a lie', pairs: [['c_phase2', 'c_gas_notice'], ['c_phone_msg', 'c_gas_notice'], ['c_kenlog', 'c_gas_notice']], text: 'Nobody was relocated. The "maintenance" barrier keeps outsiders out, and the phone recording keeps anyone awake inside. Halcyon planned this.' },
  { id: 'd_removed', title: 'They pulled me off the project', pairs: [['c_phase2', 'd_engineer'], ['c_hotel', 'd_engineer']], text: '"The engineer who raised concerns has been removed." You objected, so Halcyon cut you loose. You came back anyway, staying at the Wayfarer Inn, to stop it yourself. Something went wrong.' },
  { id: 'd_station', title: 'The Station controls it all', pairs: [['c_kenlog', 'c_schematic'], ['c_pell_diary', 'c_schematic'], ['c_kenlog', 'c_drain']], text: 'Every conduit runs to the Commons Station, and Ken Nakamura\'s log says the carrier is controlled from there. If the tone can be switched off, it happens inside that building.' },
];

// ---------- objectives / hints ----------
const visited = h => G => G.house(h).visited;
W.objectives = [
  { id: 'o_water', text: 'Find something to drink', done: G => G.flag('drank'), hints: ['You\'re in a model home. Model homes are built to impress buyers. Check the kitchen.', 'There\'s a water cooler in the model home kitchen. Type: <b>drink water cooler</b>.'] },
  { id: 'o_model', text: 'Search the model home for answers', done: G => G.hasClue('c_calibration') && G.hasClue('c_brochure'), hints: ['Sales offices keep paperwork. Search the sales desk.', 'Read the brochure on the coffee table, then search the desk in the Sales Office (north of the showroom).'] },
  { id: 'o_okafor', text: 'Find out why the door of No. 2 was left open', show: G => G.house('h2').seen, done: G => G.hasClue('c_diary'), hints: ['Teenagers hide things where parents won\'t look.', 'Upstairs at No. 2, examine Tess\'s bed. Something is under the mattress.'] },
  { id: 'o_shelter', text: 'Find somewhere safe to sleep before nightfall', show: G => G.minuteOfDay() > 16 * 60 || G.day() > 1, done: G => G.flag('slept'), hints: ['A bed, in a house with no broken windows. The model home\'s staged bedroom upstairs counts.', 'Go to a bedroom in a house you haven\'t broken into, and type <b>sleep</b>.'] },
  { id: 'o_brandt', text: 'Get into No. 3 (the Brandts)', show: G => G.house('h3').seen, done: visited('h3'), hints: ['Older couples love a tidy garden, and a spare key hidden in it.', 'Search the garden bed in front of No. 3. One of the rocks isn\'t a rock.'] },
  { id: 'o_light', text: 'Find a working flashlight', show: G => G.house('h4').seen, done: G => G.flag('flashlight_ready'), hints: ['A family with a garage full of tools. Their front door is locked, but what about the back?', 'The Delgados (No. 4) have a dog. Go through the side gate into their backyard (<b>go around back</b>) and search the doghouse for a key.', 'The flashlight is in the Delgado garage. The batteries are in their kitchen junk drawer. Use the batteries on the flashlight.'] },
  { id: 'o_code', text: 'Get into No. 5 (the Whitfields)', show: G => G.house('h5').seen, done: visited('h5'), hints: ['The garage has a keypad. Carol left a memo about her code somewhere official.', 'Find Carol\'s memo and the Calibration sign-up sheet (both in the model home sales desk). Connect them on the Clue Board.', 'The code is the date of Calibration Night: <b>enter 1003</b> at the keypad.'] },
  { id: 'o_pell', text: 'Get into No. 6 (Mrs. Pell)', show: G => G.house('h6').seen, done: visited('h6'), hints: ['The front is barricaded from inside. Look at the back of the house.', 'From the street outside No. 6, <b>go around back</b> to Mrs. Pell\'s garden, then <b>climb trellis</b>.'] },
  { id: 'o_nakamura', text: 'Get into No. 7 (the Nakamuras)', show: G => G.house('h7').seen, done: visited('h7'), hints: ['A realtor\'s lockbox hangs on the door. Realtors keep lockbox keys at the office.', 'The key cabinet in the model home Sales Office has a lockbox key. Use it on the lockbox at No. 7.'] },
  { id: 'o_who', text: 'Figure out who I am', show: G => G.hasClue('c_scar') || G.hasClue('c_pell_diary') || G.hasClue('c_lanyard'), done: G => G.hasDed('d_engineer'), hints: ['Look at yourself. Then find who else has noticed what you see.', 'Examine yourself (type <b>me</b>), then read Edna Pell\'s diary at No. 6.', 'On the Clue Board, connect "The scar on my palm" with "Edna Pell\'s diary".'] },
  { id: 'o_where', text: 'Figure out where everyone went', show: G => G.day() > 1 || Object.keys(S.clues).length > 6, done: G => G.hasDed('d_beneath'), hints: ['Follow the mud. Follow the footprints.', 'Look in the Hargroves\' basement (No. 8) and the Whitfields\' basement (No. 5, you\'ll need a light).', 'Connect the conduit schematic with the hatch in the Hargroves\' basement.'] },
  { id: 'o_station', text: 'Get inside the Commons Station', show: G => G.hasDed('d_beneath') || G.hasDed('d_station') || G.flag('saw_station'), done: G => G.flag('act1'), hints: ['Someone on Spiers Rd worked at the Station.', 'Ken Nakamura (No. 7) worked there. His desk drawer is locked; the key is somewhere a kid would keep treasures.', 'Break Aiko\'s piggy bank, unlock the study desk drawer, take the keycard and use it at the Station gate.'] },
];

// ---------- endings ----------
W.endings = {
  death_thirst: { kind: 'death', title: 'Dry', text: 'You sit down on a stranger\'s kitchen floor to rest for just a moment, and do not get up. Spiers Rd keeps its silence.' },
  death_hunger: { kind: 'death', title: 'Empty', text: 'Hunger hollowed you out house by house. In the end you\'re too weak to climb the stairs to look for more.' },
  death_wounds: { kind: 'death', title: 'Sweet Dreams', text: 'The humming fills your head until there\'s nothing else. When they carry you down the ladder, you don\'t struggle. You\'re finally, finally resting.' },
  end_joined: { kind: 'ending', title: 'ENDING: The Long Rest', text: 'You stop fighting. You fall into step beside them, close your eyes, and let the note carry you. Down the ladder. Into the warm dark. Into rows of quiet sleepers who make room for you. You were going to make this right. Maybe tomorrow. It\'s so easy to rest.' },
  end_left: { kind: 'ending', title: 'ENDING: The One Who Left', text: 'The Subaru tears through the barrier and the chain-link sings off the hood. You don\'t stop until the highway, and you don\'t stop until morning. The police in the next county are polite. Spiers Rd? Evacuated, a gas main, it was in the paper. You can\'t remember enough to make them believe you. Months later, in a rented apartment three states away, you wake at 3 AM and feel it in your teeth: a hum, coming from the new smart speaker your landlord installed. Free, in every unit.' },
  act1: { kind: 'act', title: 'END OF ACT ONE', text: 'The reader blinks green. Somewhere deep inside the Commons Station, a heavy bolt slides back, and the humming, the real humming, rolls up out of the dark to meet you.<br><br><i>Act Two, "The Station," comes in the next update. You can keep exploring Spiers Rd: there are clues you may have missed, and two endings you can already reach.</i>' },
};
