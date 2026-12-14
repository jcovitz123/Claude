// ⚠️ SPOILERS — Houses 7–8: the Nakamuras, the Hargroves.
'use strict';

// ===================== No. 7 — THE NAKAMURAS =====================
W.house({ id: 'h7', num: 7, family: 'Nakamura', street: 'st_7', done: G => G.has('station_card') });

W.room({ id: 'h7_living', name: 'Nakamura House — Living Room', house: 'h7',
  first: 'Echoes. Half the furniture is gone, or boxed.',
  desc: 'A living room halfway through being packed: <b>moving boxes</b> stacked and labelled in neat marker (KITCHEN, AIKO\'S TOYS, KEN\'S OFFICE), rolled-up rugs, a lamp with no shade. A <b>letter</b> lies on top of one box. The kitchen is north. A hallway leads west to the <b>study</b>. Stairs go up.',
  exits: { east: { to: 'st_7', label: 'Out to Spiers Rd', aliases: ['out', 'outside', 'street'] }, north: 'h7_kitchen', west: { to: 'h7_study', label: 'Study', aliases: ['study', 'office', 'hallway'] }, up: 'h7_kid' } });
W.thing({ id: 'boxes7', name: 'the moving boxes', aliases: ['boxes', 'moving boxes', 'box'], loc: 'h7_living', container: true, short: 'boxes', searchTime: 6,
  desc: 'Taped, labelled, ready to go. The tape gun is still sitting on top of the last one, as if someone set it down mid-strip.', searchText: 'You slit a few open. Dishes wrapped in newspaper, books, winter coats. In one marked FIRST NIGHT: toothbrushes, pajamas, and snacks.' });
W.thing({ id: 'snacks7', name: 'a bag of trail mix', aliases: ['trail mix', 'snacks', 'nuts', 'bag'], loc: 'boxes7', portable: true,
  desc: 'A big resealable bag of trail mix from the FIRST NIGHT box.', food: { food: 14, water: -2, uses: 3, msg: 'Peanuts, raisins, chocolate. You pick out the chocolate first, every time.' } });
W.thing({ id: 'lease_letter', name: 'a letter from Halcyon', aliases: ['letter', 'lease letter', 'halcyon letter', 'lease'], loc: 'h7_living', portable: true, clue: 'c_lease',
  desc: 'Halcyon Living letterhead.',
  read: 'HALCYON LIVING — RESIDENT SERVICES\nSeptember 30\n\nDear Mr. and Mrs. Nakamura,\n\nWe have received your request to terminate your\nlease at No. 7 Spiers Rd. Unfortunately we are\nunable to process this request at this time.\n\nPer Clause 14, residents may not remove, disable,\nor relocate the Lull™ unit, and all households\nmust complete Calibration on October 3.\n\nYour request will be reconsidered following\nCalibration. We are confident that after\nCalibration you will no longer wish to leave.\n\nRest well,\nResident Services' });

W.room({ id: 'h7_kitchen', name: 'Nakamura House — Kitchen', house: 'h7',
  desc: 'Half-packed: cabinet doors open on empty shelves. A <b>fruit bowl</b> on the counter. By the back door, a <b>key hook</b> shaped like a fish. A height chart pencilled on the door frame: AIKO 5, AIKO 6, AIKO 7, AIKO 8. The living room is south.',
  exits: { south: 'h7_living' } });
W.thing({ id: 'apples', name: 'a bowl of apples', aliases: ['apples', 'apple', 'fruit bowl', 'bowl', 'fruit'], loc: 'h7_kitchen', portable: true, chip: 'apples',
  desc: 'Real apples, this time. A little soft. You check twice.', food: { food: 9, water: 6, uses: 4, msg: 'A real apple. You check before you bite. Soft, sweet, real.' } });
W.thing({ id: 'keyhook', name: 'the fish key hook', aliases: ['key hook', 'hook', 'fish', 'keys'], loc: 'h7_kitchen', container: true, short: 'key hook', open: true,
  desc: 'A wooden fish with brass hooks for fins.' });
W.thing({ id: 'car_keys', name: 'the Subaru keys', aliases: ['car keys', 'subaru keys', 'keys', 'key fob', 'fob'], loc: 'keyhook', portable: true,
  desc: 'A Subaru key fob on a ring with a tiny plastic sushi keychain. The car outside has a full tank: they were ready to drive.' });

W.room({ id: 'h7_kid', name: 'Nakamura House — Aiko\'s Room', house: 'h7',
  desc: 'The only room not packed. A bed shaped like a race car, glow stars, a bookshelf, a <b>piggy bank</b> shaped like a cat on the shelf. A <b>Lull</b> on the nightstand wearing a knitted hat someone made for it. Crayon <b>drawings</b> cover one wall. Stairs lead down.',
  exits: { down: 'h7_living' } });
W.thing({ id: 'drawing', name: 'the crayon drawings', aliases: ['drawings', 'drawing', 'crayon', 'wall', 'pictures'], loc: 'h7_kid', clue: 'c_drawing',
  desc: 'A gallery of crayon art. A house. A cat. A smiling sun. Then the newest one, in black and grey and blue: Spiers Rd, eight houses in a row, and underneath the road, in a long brown tunnel, rows and rows of stick people lying down with their eyes drawn as straight lines. A big blue circle at one end with lines coming out of it. Across the top, in careful capitals: <b>EVERYBODY IS SLEEPING UNDER</b>. And in the corner, smaller: <i>"I dont want to go under. —Aiko"</i>' });
W.thing({ id: 'piggy', name: 'the cat piggy bank', aliases: ['piggy bank', 'piggy', 'bank', 'cat bank', 'ceramic cat'], loc: 'h7_kid', verbs: ['break', 'shake'],
  desc: G => G.flag('piggy_broken') ? 'Ceramic shards of a smiling cat.' : 'A ceramic cat with a coin slot in its head. You shake it: coins, and something that clinks differently, heavier. There\'s no plug in the bottom. You\'d have to break it.',
  on: { shake(G) { G.say('Clink clink clink… clunk. Coins, and something small and metal.'); },
    break(G) { if (G.flag('piggy_broken')) return G.dim('Already broken.'); G.set('piggy_broken'); G.place('desk_key', 'h7_kid'); G.pass(1);
      G.say('Sorry, Aiko. You drop the cat on the floor and it bursts into shards. Quarters everywhere, a folded five, a shark tooth, and a small brass key on a pink ribbon. A note in grown-up handwriting is tied to the ribbon: <i>"Aiko, if anything happens, give this to someone you trust. Love, Papa."</i>', 'event'); },
    open(G) { this.break(G); } } });
W.thing({ id: 'desk_key', name: 'a small brass key on a ribbon', aliases: ['brass key', 'small key', 'desk key', 'ribbon', 'key'], loc: null, portable: true,
  desc: '"Aiko, if anything happens, give this to someone you trust. Love, Papa." A small brass desk key.' });
W.thing({ id: 'lull7', name: 'Aiko\'s Lull', aliases: ['lull', 'hat', 'knitted hat'], loc: 'h7_kid', clue: 'c_lull', glows: true,
  desc: 'A Lull in a tiny knitted hat with cat ears. Aiko dressed it up. Under the hat, it pulses blue, like all the others.' });
W.thing({ id: 'bed7', name: 'the race car bed', aliases: ['bed', 'race car bed', 'car bed'], loc: 'h7_kid', bed: true,
  desc: 'A bed shaped like a red race car. Too short for you, but it\'s a bed, the door downstairs locks, and the house is sealed.' });

W.room({ id: 'h7_study', name: 'Nakamura House — Study', house: 'h7',
  desc: 'Ken Nakamura\'s study: the only room still fully furnished, as if he couldn\'t bear to pack it. A wall of binders labelled HALCYON COMMONS — FACILITIES. A <b>desk</b> with a locked top <b>drawer</b>. A framed photo of Ken in a hard hat in front of a big grey building. The living room is east.',
  exits: { east: 'h7_living' } });
W.thing({ id: 'drawer7', name: 'the locked drawer', aliases: ['drawer', 'desk drawer', 'locked drawer', 'desk', 'top drawer'], loc: 'h7_study', container: true, locked: true, key: 'desk_key', short: 'drawer', searchTime: 2,
  lockedMsg: 'The top drawer is locked. A small brass keyhole. Something a dad might hide a spare for, somewhere safe.', unlockMsg: 'The ribbon key turns. The drawer slides open.',
  noBreak: 'Solid oak. You\'d wreck it before it gave.',
  on: { pry(G) { if (!G.has('crowbar')) return false; G.say('You jam the crowbar in. The oak groans, but holds: it\'s a seriously well-made desk. There must be a key somewhere.'); } },
  desc: 'A heavy oak desk. Most drawers hold pens and Post-its. The top one is locked.', searchText: 'Inside: Ken\'s work stuff, carefully arranged.' });
W.thing({ id: 'station_card', name: 'a Commons Station keycard', aliases: ['keycard', 'key card', 'station card', 'card', 'access card', 'id', 'badge'], loc: 'drawer7', portable: true, tag: 'key',
  desc: 'A white plastic keycard on a clip with a photo ID: <b>KEN NAKAMURA · FACILITIES · HALCYON COMMONS STATION · ACCESS: L1</b>. Ken smiles in the photo like it\'s his first day.' });
W.thing({ id: 'kenlog', name: 'Ken\'s maintenance log', aliases: ['log', 'maintenance log', 'logbook', 'ken log', 'notebook'], loc: 'drawer7', portable: true, clue: 'c_kenlog', readTime: 3,
  desc: 'A waterproof field notebook: COMMONS STATION — MAINT.',
  read: 'Sep 12 — Carrier test, conduit array A. Residents on\nthe east side reported "vivid dreams." Vance pleased.\n\nSep 26 — The Lull Division engineer (the one who\nalways asked questions) was walked out by security\ntoday. Vance says they "didn\'t share the vision."\nThey slipped me a note on the way out: "Get your\nfamily out before the 3rd."\n\nOct 1 — Vance wants the 19.0 carrier running\nCONTINUOUS after calibration. Master control is on\nL1, behind the blue door. I asked what happens to\nthe residents. He smiled and said: "They rest, Ken."\n\nOct 2 — Lease denied. Doesn\'t matter. Car\'s packed.\nWe leave tonight after Aiko\'s asleep.\n\nOct 2, 11pm — Hana won\'t get in the car. She says\nwhy would we leave, we\'re so happy here. Her eyes\nare wrong. I can\'t leave without her.\n\nIf you\'re reading this, Aiko gave you the key.\nBlue door. Shut it off.' });

// ===================== No. 8 — THE HARGROVES =====================
W.house({ id: 'h8', num: 8, family: 'Hargrove', street: 'st_7', insecure: true, done: G => G.hasClue('c_hatch') && G.hasClue('c_footprints') });

W.room({ id: 'h8_living', name: 'Hargrove House — Open-plan Living', house: 'h8',
  first: 'Cold air. The back of the house is open to the yard. This house is not safe at night.',
  desc: 'A party frozen in place: silver moon balloons, paper plates, a cheese board gone hard, a playlist paused on a big TV. At the back, the glass <b>slider</b> to the yard has been shattered, the glass sprayed <i>inward</i> across the floor. Across the floorboards, grey <b>footprints</b>. The kitchen island has a <b>cooler</b> beside it. A door leads down to the <b>basement</b>.',
  exits: { west: { to: 'st_7', label: 'Out to Spiers Rd', aliases: ['out', 'outside', 'street', 'front door'] }, east: { to: 'yard8', label: 'Through the broken slider to the yard', aliases: ['slider', 'yard', 'backyard', 'back'] }, down: { to: 'h8_basement', label: 'Basement', aliases: ['basement', 'basement door', 'downstairs'] } } });
W.thing({ id: 'footprints', name: 'the muddy footprints', aliases: ['footprints', 'prints', 'mud', 'tracks', 'feet', 'footprint'], loc: 'h8_living', clue: 'c_footprints',
  desc: 'Bare footprints in dried grey mud. Dozens of them, adults and at least one small child, overlapping. They come in through the broken slider, cross the living room in a straight line without detouring around the furniture (one set walks right over the coffee table) and go down the basement stairs. None come back up.' });
W.thing({ id: 'cooler8', name: 'the party cooler', aliases: ['cooler', 'ice chest', 'drinks'], loc: 'h8_living', container: true, short: 'cooler', searchTime: 2,
  desc: 'A big blue cooler. The ice melted long ago.', searchText: 'Lukewarm water sloshes around the cans.' });
W.thing({ id: 'soda', name: 'cans of soda', aliases: ['soda', 'cans', 'can', 'pop', 'cola', 'sodas'], loc: 'cooler8', portable: true,
  desc: 'Lemon-lime soda. Three cans.', food: { drink: true, water: 18, energy: 4, uses: 3, msg: 'Warm, flat-ish, sugary. It\'s wet and it\'s caffeine. You\'ll take it.' }, on: { drink: G => { G.set('drank'); return false; } } });
W.thing({ id: 'chips', name: 'a bag of tortilla chips', aliases: ['chips', 'tortilla chips', 'crisps', 'bag of chips'], loc: 'h8_living', portable: true,
  desc: 'A half-full bag of tortilla chips, clipped shut.', food: { food: 10, water: -3, uses: 2, msg: 'Stale but salty. You eat them in fistfuls.' } });
W.thing({ id: 'party_tv', name: 'the paused playlist', aliases: ['tv', 'television', 'playlist', 'music', 'speakers'], loc: 'h8_living', verbs: ['use'], chip: 'big TV',
  desc: 'The TV shows a paused playlist: "CALIBRATION PARTY 🌙✨". The next song is "Enter Sandman." Dev Hargrove has a sense of humour, or had.',
  on: { use(G) { G.noise(2); G.say('You hit play. Metal guitar EXPLODES through the speakers at full volume, shocking in the silence. You scramble to stop it. Your heart is hammering. Anything nearby definitely heard that.', 'warn'); G.pass(1); } } });
W.thing({ id: 'photo8', name: 'a party Polaroid', aliases: ['polaroid', 'photo', 'picture', 'photograph'], loc: 'h8_living', portable: true, hidden: true, findable: true,
  desc: 'A Polaroid from the party, Oct 3. Everyone from Spiers Rd crammed onto the Hargroves\' sofa in pajamas, holding up mugs of something, laughing. Carol Whitfield front and center in a silk robe. At the very edge of the frame, by the door, half turned away: someone in work clothes, holding a lanyard. Their face is blurred. They\'re looking at their left hand.' });

W.room({ id: 'yard8', name: 'Hargrove Backyard', outdoor: true, house: 'h8',
  desc: 'A hot tub with its cover off, filmed with leaves. String lights. A deck with the shattered <b>slider</b> gaping into the house. A trail of trampled grass runs from the back gate straight to the slider: the sleepers came this way. The gate opens onto the back fence path.',
  night: 'The hot tub bubbles quietly, still running. Steam curls off it. The broken slider is a black mouth.',
  exits: { out: { to: 'backpath', label: 'Back fence path', aliases: ['path', 'back path', 'back fence'] }, street: { to: 'st_7', label: 'Side gate to Spiers Rd', aliases: ['street', 'front', 'side gate', 'road', 'spiers rd'] }, in: { to: 'h8_living', label: 'Through the slider into the house', aliases: ['slider', 'house', 'inside'] } } });
W.thing({ id: 'slider', name: 'the shattered slider', aliases: ['slider', 'glass', 'door', 'broken glass', 'sliding door'], loc: 'yard8',
  desc: 'A sliding glass door, smashed from outside. Something walked straight into it without stopping, and kept walking. There\'s no blood. Just grey mud on the frame at the height of a hand, as if it was pushed, slowly, until it broke.' });
W.thing({ id: 'hottub', name: 'the hot tub', aliases: ['hot tub', 'tub', 'jacuzzi', 'spa'], loc: 'yard8',
  desc: 'Leaves float on the water. It\'s still faintly warm: the Commons power runs everything. You do not drink hot-tub water. Some lines you won\'t cross.', food: { fake: 'You look at the leaves, the scum, the floating dead moth. No. Absolutely not.' } });

W.room({ id: 'h8_basement', name: 'Hargrove House — Basement', house: 'h8',
  desc: 'A half-finished basement: a home gym, a dartboard, a mini fridge, a bare bulb that still works. The footprints come down the stairs and cross the concrete in a straight line to a round steel <b>hatch</b> in the floor, where they stop. Smears of mud ring the hatch lid.',
  listen: 'You kneel by the hatch. Through the steel: a hum, deep and slow. Under it, faint, a hundred people breathing in unison. And something else, very faint, a child crying? No. It stops.',
  exits: { up: 'h8_living' } });
W.thing({ id: 'hatch8', name: 'the steel hatch', aliases: ['hatch', 'steel hatch', 'wheel', 'lid'], loc: 'h8_basement', clue: 'c_hatch', verbs: ['open', 'pry', 'listen'],
  desc: 'A round steel hatch with a wheel lock: <b>RESIDENT ACCESS · OPENS FROM CONDUIT SIDE ONLY</b>. Bolted from below. The footprints end right at its edge. They went down through it, and someone, or something, sealed it after them.',
  listen: 'Humming. Breathing. Many people, in perfect unison, just below your knees.',
  on: { open(G) { G.say('You strain at the wheel. It won\'t budge. Bolted from below.'); G.clue('c_hatch'); }, pry(G) { G.say('Nowhere for the crowbar to bite. Whatever is down there, you\'ll have to get in another way.'); G.clue('c_hatch'); } } });
W.thing({ id: 'minifridge', name: 'the mini fridge', aliases: ['mini fridge', 'fridge', 'minifridge'], loc: 'h8_basement', container: true, short: 'mini fridge', searchTime: 1,
  desc: 'A little black fridge, humming.', searchText: 'Sports drinks, of all things.' });
W.thing({ id: 'sportsdrink', name: 'sports drinks', aliases: ['sports drink', 'sports drinks', 'gatorade', 'electrolyte'], loc: 'minifridge', portable: true,
  desc: 'Blue electrolyte drinks, cold. Two bottles.', food: { drink: true, water: 28, energy: 6, uses: 2, msg: 'Ice-cold and electric blue. Your whole body seems to drink it.' }, on: { drink: G => { G.set('drank'); return false; } } });
