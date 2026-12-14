// ⚠️ SPOILERS — Houses 4–6: the Delgados, the Whitfields, Mrs. Pell.
'use strict';

// ===================== No. 4 — THE DELGADOS =====================
W.house({ id: 'h4', num: 4, family: 'Delgado', street: 'st_3', done: G => G.flag('flashlight_ready') && G.has('crowbar') });

W.room({ id: 'yard4', name: 'Delgado Backyard', outdoor: true, house: 'h4',
  desc: 'A kid-trampled lawn, a swing set, a plastic slide. A red <b>doghouse</b> with BISCUIT painted over the door, and a dog <b>bowl</b> beside it. The <b>back door</b> has a flap-style pet door in it. A gate leads out to the back fence path.',
  night: 'The swings move a little, though there\'s no wind.',
  exits: { out: { to: 'backpath', label: 'Back fence path', aliases: ['path', 'back path', 'back fence'] }, street: { to: 'st_3', label: 'Side gate to Spiers Rd', aliases: ['street', 'front', 'side gate', 'road', 'spiers rd'] },
    in: { to: 'h4_kitchen', label: 'Back door into the kitchen', aliases: ['back door', 'kitchen', 'door', 'house'], cond: G => !G.ts('backdoor4').locked, locked: 'The back door is locked.' } } });
W.thing({ id: 'doghouse', name: 'the doghouse', aliases: ['doghouse', 'dog house', 'kennel'], loc: 'yard4', container: true, short: 'doghouse', searchTime: 3,
  desc: 'A little red doghouse with shingles, a lot of love and a lot of chew marks. Empty. Biscuit is gone too.',
  searchText: 'You get down on your knees and reach inside. A chewed blanket, a squeaky hedgehog, and something jingling.' });
W.thing({ id: 'collar', name: 'a dog collar with keys', aliases: ['collar', 'dog collar', 'tag', 'dog tag', 'keys', 'key ring'], loc: 'doghouse', portable: true, chip: 'dog collar',
  desc: 'A blue dog collar with a bone-shaped tag: <b>BISCUIT · If found call Rafa</b>. Clipped to the ring: a house key. The Delgados hid their spare key on the dog. Pretty smart, until the dog leaves home.',
  onTake: G => G.dim('The key on the collar should fit the Delgados\' doors.') });
W.thing({ id: 'bowl', name: 'the dog bowl', aliases: ['bowl', 'dog bowl', 'water bowl', 'food bowl'], loc: 'yard4',
  desc: 'A steel bowl, full to the brim with kibble. Biscuit hasn\'t eaten in days. Wherever he went, he didn\'t come back to eat.' });
W.thing({ id: 'backdoor4', name: 'the Delgados\' back door', aliases: ['back door', 'door', 'pet door', 'dog door', 'flap'], loc: 'yard4', locked: true, key: 'collar', chip: 'back door',
  desc: 'A back door with a pet flap. You push the flap: just big enough for a beagle, not a person. The door itself is locked.',
  lockedMsg: 'Locked. The key would be with the family, or hidden somewhere a family hides keys.', unlockMsg: 'The key on Biscuit\'s collar turns the lock. You\'re in.',
  onUnlock: G => { G.ts('door_4').locked = false; }, noBreak: 'Solid door. And the glass in it is tiny.' });

W.room({ id: 'h4_kitchen', name: 'Delgado House — Kitchen', house: 'h4',
  desc: 'A chaotic, cheerful kitchen: a chore chart, a school-photo collage, mismatched mugs. A note is pinned to the <b>fridge</b> with a soccer-ball magnet. There\'s a <b>junk drawer</b> and a <b>pantry</b>. The back door leads out to the yard; the living room is west; a door to the garage is north.',
  exits: { out: { to: 'yard4', label: 'Back door to the yard', aliases: ['yard', 'back door', 'backyard', 'outside'] }, west: 'h4_living', north: 'h4_garage' } });
W.thing({ id: 'fridge_note', name: 'the fridge note', aliases: ['note', 'fridge', 'fridge note', 'magnet'], loc: 'h4_kitchen', clue: 'c_biscuit', chip: 'note on the fridge',
  desc: 'A note in a hurried hand.', read: 'Rafa —\nBiscuit got out AGAIN at 2am. Found him at the\nend of the road scratching at the storm drain\ngrate, whining his head off. Took me 20 min to\ndrag him home. Something down there he wants.\nRats?? Can you call the HOA (ugh, Carol) about it.\nAlso we need milk.\n  — M  ♡', hand: true });
W.thing({ id: 'junk4', name: 'the junk drawer', aliases: ['junk drawer', 'drawer'], loc: 'h4_kitchen', container: true, short: 'junk drawer', searchTime: 3,
  desc: 'A drawer that\'s been jammed shut by its own contents.', searchText: 'You yank it free. Coupons, a broken watch, birthday candles, soy sauce packets, and a blister pack of something useful.' });
W.thing({ id: 'batteries', name: 'a pack of D batteries', aliases: ['batteries', 'battery', 'd batteries', 'pack'], loc: 'junk4', portable: true, tag: 'power',
  desc: 'Four D-cell batteries, still sealed. Good for a big flashlight.',
  on: { use(G, tid) { if (tid === 'flashlight' || G.has('flashlight')) return W.things.flashlight.on.use_batteries(G); G.dim('You need something to put them in.'); } } });
W.thing({ id: 'pantry4', name: 'the pantry', aliases: ['pantry', 'cupboard', 'shelves'], loc: 'h4_kitchen', container: true, short: 'pantry', searchTime: 4,
  desc: 'Kid food, mostly.', searchText: 'Mac and cheese you can\'t cook, a giant bag of dog food, and a few things you can eat right now.' });
W.thing({ id: 'cereal', name: 'a box of cereal', aliases: ['cereal', 'cereal box', 'box', 'frosted'], loc: 'pantry4', portable: true,
  desc: 'Frosted Moon Puffs. A cartoon moon winks at you from the box. A little on the nose.', food: { food: 12, uses: 3, msg: 'You eat a handful of dry, sugary cereal. Your teeth hurt. Your stomach is grateful.' } });
W.thing({ id: 'juiceboxes', name: 'juice boxes', aliases: ['juice boxes', 'juice box', 'juice', 'apple juice'], loc: 'pantry4', portable: true,
  desc: 'Apple juice boxes. Three left.', food: { drink: true, water: 15, food: 3, uses: 3, msg: 'You stab the tiny straw in and drain a juice box in one long pull.' }, on: { drink: G => { G.set('drank'); return false; } } });
W.thing({ id: 'dogfood', name: 'a bag of dog food', aliases: ['dog food', 'kibble', 'bag'], loc: 'pantry4', portable: true,
  desc: 'Beef & Brown Rice kibble. Twenty pounds of it. Technically edible.', food: { food: 8, water: -4, uses: 5, msg: 'You eat a handful of dog food. It tastes exactly like you\'d think. You\'re not proud.' } });

W.room({ id: 'h4_living', name: 'Delgado House — Living Room', house: 'h4',
  desc: G => 'A family room taken over by kids: a fort of sofa cushions, a dog bed covered in fur, Lego everywhere, a TV on standby. ' + (G.flag('win_4') ? 'Broken glass glitters across the carpet under the shattered <b>picture window</b>.' : 'Sunlight pours through the big <b>picture window</b>.') + ' The kitchen is east. Stairs go up.',
  exits: { out: { to: 'st_3', label: 'Front door to Spiers Rd', aliases: ['out', 'outside', 'street', 'front door'], onGo: G => { G.ts('door_4').locked = false; } }, east: 'h4_kitchen', up: 'h4_up' } });
W.thing({ id: 'fort', name: 'the cushion fort', aliases: ['fort', 'cushions', 'cushion fort', 'blanket fort'], loc: 'h4_living', hide: true, container: true, short: 'fort', searchTime: 2,
  desc: 'A fort built from every cushion in the house and a bedsheet. A sign: NO GROWNUPS. You could hide in it, if you had to.',
  searchText: 'Inside: flashlight-shaped hollow in the blankets (no flashlight), comic books, and a drawing taped to the wall: a family, a dog, and a big blue circle over every bed with lines coming out of it.' });
W.thing({ id: 'tv4', name: 'the TV', aliases: ['tv', 'television', 'standby'], loc: 'h4_living', verbs: ['use'],
  desc: 'A big flatscreen, red standby light glowing.',
  on: { use(G) { G.pass(2); G.say('The screen blooms into the Halcyon Resident Channel: slow drone footage of Spiers Rd at dusk, soft piano, and scrolling text: <b>MAINTENANCE IN PROGRESS · PLEASE REMAIN IN YOUR HOME · REST WELL, SPIERS RD</b>. Every other channel is the same. You turn it off. The silence feels worse.'); } } });

W.room({ id: 'h4_garage', name: 'Delgado House — Garage', house: 'h4',
  desc: 'A minivan with a roof rack, bikes hanging from hooks, and a <b>workbench</b> with a pegboard of tools. Kids\' sports gear everywhere. The kitchen is south.',
  exits: { south: 'h4_kitchen' } });
W.thing({ id: 'workbench', name: 'the workbench', aliases: ['workbench', 'bench', 'pegboard', 'tools'], loc: 'h4_garage', container: true, short: 'workbench', open: false, searchTime: 4,
  desc: 'A pegboard with every tool outlined in marker. Most outlines have their tool. Two catch your eye.', searchText: 'You go through the pegboard and the drawers underneath.' });
W.thing({ id: 'crowbar', name: 'a crowbar', aliases: ['crowbar', 'pry bar', 'prybar', 'bar'], loc: 'workbench', portable: true, tag: 'tool / heavy',
  desc: 'Thirty inches of forged steel. Pries things open. Breaks things. Makes you feel a little braver.' });
W.thing({ id: 'flashlight', name: 'a big flashlight', aliases: ['flashlight', 'torch', 'light', 'maglite'], loc: 'workbench', portable: true, tag: 'light',
  desc: G => G.flag('flashlight_ready') ? `A heavy aluminium flashlight. Battery: about ${Math.round(S.battery / 60 * 10) / 10} hours. ${S.light ? 'It\'s on.' : 'It\'s off.'}` : 'A heavy aluminium flashlight, the kind security guards carry. You click it. Nothing. The battery compartment is empty: it takes D cells.',
  on: { use_batteries(G) { if (!G.has('batteries')) return G.dim('You need batteries.'); if (!G.has('flashlight')) return G.dim('Pick up the flashlight first.');
      G.remove('batteries'); G.set('flashlight_ready'); S.battery += 300; G.say('You thumb four D cells into the flashlight and screw the cap down. Click: a beam like a solid white bar. <i>(About 5 hours of light. It turns off on its own when you don\'t need it.)</i>', 'good'); } } });

W.room({ id: 'h4_up', name: 'Delgado House — Upstairs', house: 'h4',
  desc: 'Two kids\' rooms with names on the doors in wooden letters, MATEO and LUCIA, and the parents\' room. All three beds are empty and turned back. In every room, a <b>Lull</b> pulses blue. Lucia\'s bed has a pink <b>closet</b> beside it. Stairs go down.',
  exits: { down: 'h4_living' } });
W.thing({ id: 'lull4', name: 'the Lulls', aliases: ['lull', 'lulls'], loc: 'h4_up', clue: 'c_lull', glows: true,
  desc: 'Three rooms, three Lulls, pulsing in unison. In Lucia\'s room someone has stuck a unicorn sticker on hers, the way kids decorate things they love.' });
W.thing({ id: 'closet4', name: 'Lucia\'s closet', aliases: ['closet', 'pink closet', 'wardrobe'], loc: 'h4_up', container: true, short: 'closet', hide: true, searchTime: 2,
  desc: 'A pink closet full of tiny clothes. Big enough for a grown-up to crouch in.', searchText: 'Dresses, a Halloween costume (a bumblebee), and on the floor a battery-powered nightlight shaped like a moon. No batteries left in it. Lucia must have been scared of the dark.' });
W.thing({ id: 'bed4', name: 'the parents\' bed', aliases: ['bed', 'parents bed'], loc: 'h4_up', bed: true,
  desc: G => 'A big, soft bed. ' + (G.house('h4').broken ? 'But the picture window downstairs is broken. Anyone could walk in. Not a safe place to sleep.' : 'The house is locked up tight. You could sleep here.') });

// ===================== No. 5 — THE WHITFIELDS =====================
W.house({ id: 'h5', num: 5, family: 'Whitfield', street: 'st_5', done: G => G.hasClue('c_phase2') && G.hasClue('c_schematic') });

W.room({ id: 'h5_garage', name: 'Whitfield House — Garage', house: 'h5',
  first: 'The garage is spotless. The floor has been <i>painted</i>. Of course it has.',
  desc: 'Three bays. A white Escalade in one, a golf cart in another. Metal shelving holds an HOA <b>emergency supplies</b> stash, labelled and dated. A door leads into the house to the west.',
  exits: { out: { to: 'st_5', label: 'Out to Spiers Rd', aliases: ['out', 'outside', 'street', 'driveway'] }, west: 'h5_living' } });
W.thing({ id: 'supplies5', name: 'the emergency supplies', aliases: ['supplies', 'emergency supplies', 'shelves', 'shelving', 'stash'], loc: 'h5_garage', container: true, short: 'shelves', searchTime: 4,
  desc: 'Bins labelled HOA EMERGENCY RESERVE: FOR BOARD USE ONLY.', searchText: 'Carol was ready for anything, as long as it was only for Carol.' });
W.thing({ id: 'water_case', name: 'a case of bottled water', aliases: ['case of water', 'water', 'bottled water', 'case', 'bottles'], loc: 'supplies5', portable: true,
  desc: 'A shrink-wrapped case of Halcyon "Pure Rest" water.', food: { drink: true, water: 30, uses: 6, msg: 'You crack a bottle and drink half of it in one go, then finish it.' }, on: { drink: G => { G.set('drank'); return false; } } });
W.thing({ id: 'rations', name: 'emergency ration bars', aliases: ['ration bars', 'rations', 'ration', 'bars', 'emergency rations'], loc: 'supplies5', portable: true,
  desc: '3600-calorie emergency ration bars in silver foil. Lemon flavour, allegedly.', food: { food: 30, water: -3, uses: 4, msg: 'Dense, sweet, faintly lemon. It sits in your stomach like a brick. A good brick.' } });

W.room({ id: 'h5_living', name: 'Whitfield House — Great Room', house: 'h5',
  desc: 'Double-height ceilings, a white grand piano nobody plays, a wall of framed HOA awards and photos of Carol shaking hands with men in suits. A <b>portrait</b> of Carol and Doug over the fireplace. A door marked OFFICE to the north. A <b>basement</b> door to the south. The garage is east.',
  exits: { east: 'h5_garage', north: 'h5_office', down: { to: 'h5_basement', label: 'Basement', aliases: ['basement', 'basement door', 'downstairs'] } } });
W.thing({ id: 'portrait', name: 'the portrait', aliases: ['portrait', 'painting', 'carol', 'doug', 'awards', 'photos'], loc: 'h5_living',
  desc: 'An oil portrait: Carol, ash-blonde bob and a smile like a closed door, one hand on the shoulder of Doug, who looks like he\'s apologising for something. Among the award photos: Carol cutting a ribbon at the Commons Station beside a tall silver-haired man. The caption: <i>"With Richard Vance, Halcyon Director of Resident Wellness."</i>' });

W.room({ id: 'h5_office', name: 'Whitfield House — HOA Office', house: 'h5',
  desc: 'A home office run like a government department: a <b>filing cabinet</b>, a label maker, a <b>desk</b> with a printer, a laminated chart titled RESIDENT COMPLIANCE. The great room is south.',
  exits: { south: 'h5_living' } });
W.thing({ id: 'compliance', name: 'the compliance chart', aliases: ['chart', 'compliance chart', 'resident compliance'], loc: 'h5_office',
  desc: 'A grid of houses and dates with gold star stickers. Every house has a gold star for "Calibrated." No. 6, Pell, has a red X, and beside it in Carol\'s handwriting: <i>"Reported to R.V. 10/4. Handled?"</i>' });
W.thing({ id: 'filing', name: 'the filing cabinet', aliases: ['filing cabinet', 'cabinet', 'files', 'folders'], loc: 'h5_office', container: true, short: 'filing cabinet', searchTime: 5,
  desc: 'Four drawers, colour-coded labels.', searchText: 'Pool rules. Mailbox colour violations. Then a fat folder labelled "COMPLAINTS: LULL (IGNORE)."' });
W.thing({ id: 'complaints', name: 'a folder of complaints', aliases: ['complaints', 'folder', 'complaint letters', 'letters'], loc: 'filing', portable: true, clue: 'c_complaints', readTime: 3,
  desc: 'A folder of letters to the HOA, each stamped in red.',
  read: 'Ben Okafor, No. 2: "My daughter says she has seen residents walking in the street at night with their eyes closed…"\n   [NOT A HOA MATTER]\n\nRafael Delgado, No. 4: "Our dog keeps escaping and going to the storm drain. Something is down there…"\n   [NOT A HOA MATTER]\n\nWalter Brandt, No. 3: "I have measured a 19 Hz infrasonic tone from the Lull units AND from beneath the road surface…"\n   [NOT A HOA MATTER — Walt again]\n\nEdna Pell, No. 6: "An engineer from Halcyon TOLD ME TO MY FACE that these devices are not safe. I will not be calibrated, Carol, and you can\'t make me."\n   [Forwarded to R. Vance]' });
W.thing({ id: 'desk5', name: 'Carol\'s desk', aliases: ['desk', 'printer', 'carols desk', 'tray'], loc: 'h5_office', container: true, short: 'desk', searchTime: 3,
  desc: 'A glass desk with a printer and an in-tray.', searchText: 'Neatly squared papers. One printout is on the top of the tray, highlighted.' });
W.thing({ id: 'email', name: 'a printed email', aliases: ['email', 'printout', 'e mail', 'printed email', 'vance email'], loc: 'desk5', portable: true, clue: 'c_phase2', readTime: 3,
  desc: 'An email, printed and highlighted in yellow.',
  read: 'From: Richard Vance <r.vance@halcyonliving.com>\nTo: Carol Whitfield <hoa@spiersrd.org>\nDate: Sep 29\nSubject: RE: Calibration\n\nCarol,\n\nCalibration is confirmed for Oct 3, 9 PM. Please\nensure 100% attendance. Mrs. Pell is a concern;\nI\'ll send people.\n\nAfter calibration we move to Phase Two. Residents\nwill enter the continuous deep-rest cycle and be\nhoused via the Commons conduits. Daily needs are\nhandled. The gas maintenance notice covers us\nwith the county.\n\nRe: your question, the engineer who raised\nconcerns has been removed from the project and\nwill not be a problem.\n\nYour cooperation will be remembered when Phase\nThree begins. As promised, your household will\nbe scheduled last.\n\nRest well,\nR.V.' });

W.room({ id: 'h5_basement', name: 'Whitfield House — Basement Utility Room', house: 'h5', dark: true,
  darkDesc: 'Pitch black at the bottom of the stairs. The hum is very strong here: you feel it in your chest like a second heartbeat. You can\'t see a thing. You need a light.',
  desc: 'A bare concrete utility room: water heater, furnace, electrical panel. Set into the floor, a round steel <b>hatch</b> like a submarine door, with a wheel. A laminated <b>schematic</b> is bolted to the wall above it. The hum here is so strong you feel it in your sternum.',
  listen: 'Up through the hatch: a deep, slow pulse. And voices. Not talking. Humming.',
  exits: { up: 'h5_living' } });
W.thing({ id: 'schematic', name: 'the conduit schematic', aliases: ['schematic', 'diagram', 'map', 'plan', 'laminated schematic'], loc: 'h5_basement', clue: 'c_schematic',
  desc: 'HALCYON COMMONS: SERVICE CONDUIT LAYOUT, PHASE ONE. A plan of Spiers Rd from above. Every house has a red circle in its basement labelled "RESIDENT ACCESS HATCH." Dotted lines run from every hatch under the road to a large rectangle at the cul-de-sac: <b>COMMONS STATION — CONTROL / RESIDENT HOUSING L2–L3</b>. Resident housing. Under the road.' });
W.thing({ id: 'hatch5', name: 'the steel hatch', aliases: ['hatch', 'steel hatch', 'wheel', 'door'], loc: 'h5_basement', verbs: ['open', 'pry'],
  desc: 'A round steel hatch with a wheel lock. Stencilled: <b>RESIDENT ACCESS · OPENS FROM CONDUIT SIDE ONLY</b>. The wheel won\'t turn: it\'s locked from below.',
  on: { open(G) { G.say('You heave on the wheel until your palms burn. It doesn\'t move a millimetre. Locked from underneath.'); }, pry(G) { G.say('The crowbar finds no gap. This was built to keep something in, or out.'); } } });

// ===================== No. 6 — MRS. PELL =====================
W.house({ id: 'h6', num: 6, family: 'Pell', street: 'st_5', done: G => G.hasClue('c_pell_diary') && G.flag('cat') });

W.room({ id: 'yard6', name: 'Pell Backyard', outdoor: true, house: 'h6',
  desc: 'An overgrown English garden gone wild: roses, foxgloves, a birdbath full of leaves. A wooden <b>trellis</b> thick with climbing roses runs up the back wall to a second-floor <b>window</b>, the only window in the house without foil, standing open a few inches. The <b>back window</b> of the kitchen is foiled over. A gate leads to the back path.',
  night: 'The foiled kitchen window glints. The open window upstairs is a black slot.',
  exits: { out: { to: 'backpath', label: 'Back fence path', aliases: ['path', 'back path', 'back fence'] }, street: { to: 'st_5', label: 'Side gate to Spiers Rd', aliases: ['street', 'front', 'side gate', 'road', 'spiers rd'] },
    up: { to: 'h6_up', label: 'Climb the trellis', aliases: ['trellis', 'climb', 'upstairs window', 'open window'], cond: G => G.flag('climbed6'), locked: 'You\'d have to climb the trellis to reach that window.' },
    in: { to: 'h6_down', label: 'Through the broken kitchen window', aliases: ['broken window', 'kitchen window'], hidden: G => !G.flag('win_6') } } });
W.thing({ id: 'trellis', name: 'the rose trellis', aliases: ['trellis', 'roses', 'rose trellis', 'wall'], loc: 'yard6', verbs: ['climb'],
  desc: 'A sturdy wooden trellis, bolted to the wall, choked with old climbing roses. It goes right up to the open window. Thorns, though.',
  on: { climb(G) { G.set('climbed6'); G.pass(3); G.stat('health', -3); G.say('You climb, wincing, thorns snagging your sleeves and palms. The trellis creaks but holds. You push the window up and tumble inside onto a soft rug.'); A.enter('h6_up'); } } });
W.thing({ id: 'window6', name: 'the foiled kitchen window', aliases: ['back window', 'kitchen window', 'window', 'foil'], loc: 'yard6', verbs: ['break'], chip: 'kitchen window',
  desc: G => G.flag('win_6') ? 'Broken. Foil flaps in the hole.' : 'A ground-floor kitchen window, foil pressed against the inside. You could break it, but it\'d be loud, and there\'s a quieter way up that trellis.',
  on: { break(G, tid) { St.breakWindow(G, tid, 'h6', 'win_6'); } } });

W.room({ id: 'h6_up', name: 'Pell Cottage — Upstairs Sewing Room', house: 'h6',
  first: 'Silence. Real silence. You realise the ache in your teeth is gone. The foil. It works.',
  desc: 'A sewing room that doubles as a bedroom: a sewing machine, bolts of fabric, a narrow <b>bed</b> with a patchwork quilt. Every window but the one you came in through is lined with foil, and so are the walls, layered, crinkled, taped. In the corner, a steel <b>bucket</b>. A little <b>writing desk</b>. Stairs lead down.',
  listen: 'Nothing. No pressure, no ache. The foil walls drink up the hum. The first true quiet since you woke.',
  exits: { down: 'h6_down', out: { to: 'yard6', label: 'Climb back down the trellis', aliases: ['window', 'trellis', 'out', 'yard'] } } });
W.thing({ id: 'bucket', name: 'the bucket', aliases: ['bucket', 'water', 'pail', 'lull'], loc: 'h6_up', clue: 'c_pell_lull',
  desc: 'A steel bucket of murky water. At the bottom lies a Lull, its blue light long dead, a ragged stub of conduit and a few screws still attached. Mrs. Pell pried it out of the wall with a screwdriver and drowned it like a rat. A screwdriver lies beside the bucket.' });
W.thing({ id: 'pell_desk', name: 'the writing desk', aliases: ['desk', 'writing desk'], loc: 'h6_up', container: true, short: 'writing desk', searchTime: 3,
  desc: 'A little bureau with a fold-down lid.', searchText: 'Stamps, crossword books, a magnifying glass, and a diary bound in floral fabric, its last pages crowded with shaky handwriting.' });
W.thing({ id: 'pell_diary', name: 'Edna\'s diary', aliases: ['diary', 'edna diary', 'ednas diary', 'floral diary', 'journal'], loc: 'pell_desk', portable: true, clue: 'c_pell_diary', readTime: 5,
  desc: 'Floral fabric, a ribbon bookmark. EDNA M. PELL.',
  read: 'Sept 25 — A young engineer from Halcyon knocked today. Not like the salesmen. Kind eyes, tired eyes, and a shiny burn scar across the left palm. Asked whether I\'d been sleeping a great deal. I said, dear, I\'m 81, I don\'t sleep at all. We both laughed, and then they stopped laughing.\n\nThey said: "Mrs. Pell, don\'t let them calibrate your unit. Don\'t go to the meeting on the 3rd. It isn\'t what they say it is. I\'m going to make this right." Then they gave me a hug, which nobody has done since Harold.\n\nOct 3 — I did not go. Carol came at 8 with two men in grey jackets. I did not open. I pulled the Lull out of the wall and drowned it. I did the foil, the way they do on the radio programmes. Mittens thinks I\'ve lost my marbles.\n\nOct 5 — They\'re all outside tonight. All of them. In their nightclothes, eyes shut, standing in a ring on my lawn, humming at the house. Little Jonah Okafor holding his toy dinosaur. I didn\'t open.\n\nOct 7 — My engineer came back! Over the back fence at dusk, frightened and filthy. Said they\'d seen inside the Station, said there\'s a way to stop it, a master control, but they need to go back in. I gave them tea and Harold\'s good flashlight. They left the hotel card number for if I needed them, room 214.\n\nOct 8 — They haven\'t come back. The humming is louder. It\'s coming up through the floor now. I\'m so tired. I\'m 81 and I\'m so tired.\n\nIf anyone finds this: the engineer\'s name is ' + '\n\n(The rest of the page has been soaked by water from the bucket. The ink has run into a blue bloom. You can\'t read it.)' });
W.thing({ id: 'bed6', name: 'the narrow bed', aliases: ['bed', 'narrow bed', 'quilt', 'patchwork'], loc: 'h6_up', bed: true,
  desc: G => 'A narrow bed under a patchwork quilt, not slept in. Her slippers aren\'t beside it. ' + (G.house('h6').broken ? 'With the kitchen window broken, though, it doesn\'t feel safe.' : 'In this foil-lined room, with the trellis window latched behind you, you could sleep here, maybe better than anywhere on Spiers Rd.') });

W.room({ id: 'h6_down', name: 'Pell Cottage — Parlour & Kitchen', house: 'h6',
  desc: G => 'A cramped, cosy parlour of doilies and china dogs, every window foiled. The <b>front door</b> is barricaded with a sofa, a bookcase and a sewing chest stacked against it. In the kitchen nook, a <b>pantry</b> and a <b>kettle</b>. ' + (G.flag('cat') ? 'Mittens weaves between your ankles.' : 'Something small and grey flicks out of sight under the sofa: a <b>cat</b>.') + ' Stairs go up.' + (G.flag('win_6') ? ' Foil flaps around the broken window.' : ''),
  exits: { up: 'h6_up', out: { to: 'yard6', label: 'Out through the broken window', aliases: ['window', 'yard', 'out'], hidden: G => !G.flag('win_6') } } });
W.thing({ id: 'barricade', name: 'the barricade', aliases: ['barricade', 'front door', 'sofa', 'bookcase', 'door', 'chest'], loc: 'h6_down',
  desc: 'Edna pushed everything she could move against the front door. It\'s all still in place. She never went out this way. But her slippers are gone, and her bed wasn\'t slept in, and the house was sealed. You think of the hatch in the Whitfields\' basement, and look down at the floor.', noBreak: 'You\'d be all day moving that, and it\'s doing its job.' });
W.thing({ id: 'cat', name: 'Mittens the cat', chip: 'cat', aliases: ['cat', 'mittens', 'kitty', 'grey cat'], loc: 'h6_down', verbs: ['pet'], tag: 'companion', noTake: 'The cat looks at your hands, then at you, and backs further under the sofa. Food might work better than grabbing.',
  desc: G => G.flag('cat') ? 'Mittens: a fat grey cat with white paws, sharp green eyes and opinions. The only other living thing on Spiers Rd. Its ears swivel constantly toward the floor.' : 'Under the sofa: two green eyes and white paws. A grey cat, thin, watching you. It hisses softly. Its tag says MITTENS. It looks hungry.',
  on: { pet(G) { if (G.flag('cat')) return G.say('Mittens tolerates exactly three strokes, then bites you gently to make a point. Purring.'); G.say('You reach under the sofa. The cat flattens its ears and swats you. Fair enough. Maybe food first.'); },
    use_catfood(G) { if (G.flag('cat')) return G.dim('Mittens has eaten. Mittens would eat again, but has eaten.'); G.set('cat'); G.remove('catfood'); G.give('cat', true); G.pass(3);
      G.say('You crack the tin and set it on the floor. A long pause. Then the cat slinks out and eats like it hasn\'t in days. When it\'s finished, it sits, washes one white paw, and looks at you as if to say: <i>well? Where are we going?</i>', 'event');
      G.say('<b>Mittens will come with you.</b> Cats hear things you can\'t. She\'ll warn you when the sleepers are near.', 'good'); } } });
W.thing({ id: 'pantry6', name: 'Edna\'s pantry', aliases: ['pantry', 'cupboard', 'larder'], loc: 'h6_down', container: true, short: 'pantry', searchTime: 4,
  desc: 'A narrow larder.', searchText: 'Tea, honey, a jar of pickled onions, crackers, and a stack of cat food tins with a note taped to them: "Mittens: 1 tin, NOT 2, whatever she tells you."' });
W.thing({ id: 'catfood', name: 'a tin of cat food', aliases: ['cat food', 'tin', 'catfood', 'tuna'], loc: 'pantry6', portable: true,
  desc: 'A pull-tab tin of Ocean Feast cat food. Mittens\' favourite, by the scratches on the label.', food: { food: 6, msg: 'You eat cat food from a tin with your fingers. Mittens, wherever she is, would be appalled.' } });
W.thing({ id: 'honey', name: 'a jar of honey', aliases: ['honey', 'jar', 'jar of honey'], loc: 'pantry6', portable: true,
  desc: 'Local wildflower honey.', food: { food: 10, energy: 8, uses: 3, msg: 'You eat a spoonful of honey. Sugar hits your blood like sunlight.' } });
W.thing({ id: 'crackers6', name: 'a box of crackers', aliases: ['crackers', 'box of crackers', 'cracker'], loc: 'pantry6', portable: true,
  desc: 'Cream crackers.', food: { food: 10, water: -2, uses: 2, msg: 'Dry and plain. Food is food.' } });
W.thing({ id: 'kettle6', name: 'Edna\'s kettle', aliases: ['kettle', 'stove'], loc: 'h6_down',
  desc: 'A dented kettle, full. Edna was always ready for tea.', food: { drink: true, water: 25, uses: 2, msg: 'Cold, flat water from the kettle. You think of Edna making tea for a frightened engineer.' }, on: { drink: G => { G.set('drank'); return false; } } });
W.thing({ id: 'radio6', name: 'a battery radio', aliases: ['radio', 'transistor', 'battery radio', 'transistor radio'], loc: 'h6_down', portable: true, verbs: ['use'],
  desc: 'A battered transistor radio. On a strip of tape: "HAROLD\'S — DO NOT TOUCH."',
  on: { use(G) { G.pass(2); G.say('You click it on and roll the dial. Every station in range plays the same soft piano and a woman\'s voice: "…rest well, rest well…" Then one station, far down the band, just static, and in the static, very faint, Morse code? Three short, three long, three short. Then gone.'); G.set('heard_sos'); } } });
