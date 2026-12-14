// ⚠️ SPOILERS — Houses 1–3: the Model Home, the Okafors, the Brandts.
'use strict';

// ===================== No. 1 — THE MODEL HOME =====================
W.house({ id: 'h1', num: 1, family: 'Model Home', street: 'st_1', done: G => G.hasClue('c_calibration') && (G.has('key_7') || G.flag('door7_open')) });

W.room({ id: 'h1_show', name: 'Model Home — Showroom', house: 'h1',
  desc: 'A living room staged to sell a life: a white sofa nobody has ever sat on, a fake fireplace with LED flames, a coffee table with a fan of brochures, and a huge framed <b>photo</b> of a laughing family. The <b>rug</b> where you woke up has a dark smudge on it. The front door (east) opens onto the street. A doorway north reads SALES OFFICE. The kitchen is west. Stairs go up.',
  listen: 'The LED fireplace makes a faint electrical tick. Upstairs, a softer sound, like a refrigerator, but not quite.',
  exits: { east: { to: 'st_1', label: 'Out to Spiers Rd', aliases: ['out', 'outside', 'street', 'front door'] }, north: 'h1_office', west: 'h1_kitchen', up: 'h1_bed' } });
W.thing({ id: 'rug', name: 'the rug', aliases: ['rug', 'carpet', 'smudge', 'stain', 'blood', 'floor'], loc: 'h1_show',
  desc: 'A cream wool rug. Near one corner, a dark smudge the size of a coin: dried blood. Probably yours, judging by your head. There are scuff marks across it as if something, or someone, was dragged in from the front door. Faint grey grit in the fibres.' });
W.thing({ id: 'sofa', name: 'the white sofa', aliases: ['sofa', 'couch', 'cushions', 'cushion', 'under sofa'], loc: 'h1_show', container: true, short: 'sofa', searchTime: 3,
  desc: 'Bright white, still with the store crease in the cushions. Something has slipped half underneath it.',
  searchText: 'You run your hand under the cushions, then flat along the carpet beneath. Your fingers close on a cord.' });
W.thing({ id: 'lanyard', name: 'a torn lanyard', aliases: ['lanyard', 'badge holder', 'strap', 'cord'], loc: 'sofa', portable: true, clue: 'c_lanyard', clueOn: 'take',
  desc: 'A blue lanyard printed <b>HALCYON · LULL DIVISION</b> over and over. The clip at the end is snapped: someone yanked the badge off it hard. It smells faintly of your own aftershave.',
  onTake: G => G.clue('c_lanyard') });
W.thing({ id: 'photo1', name: 'the framed photo', aliases: ['photo', 'photograph', 'picture', 'family', 'frame'], loc: 'h1_show',
  desc: 'A stock-photo family laughing around a kitchen island. In the corner, a small Halcyon logo and the tagline: <i>"At Halcyon, everyone sleeps soundly."</i> The same family is on the brochures. Not real people. Nobody real ever lived in this house.' });
W.thing({ id: 'brochure', name: 'a glossy brochure', aliases: ['brochure', 'brochures', 'pamphlet', 'leaflet'], loc: 'h1_show', portable: true, clue: 'c_brochure',
  desc: 'Thick glossy card. HALCYON LIVING: SPIERS RD.',
  read: 'HALCYON LIVING · SPIERS RD\n"Where every night is a good night."\n\n✓ 38 thoughtfully designed homes (Phase One: 8 now selling!)\n✓ Award-winning schools nearby\n✓ Private Commons Utility Station: quiet, efficient,\n  invisible\n✓ EVERY HOME INCLUDES a complimentary Lull™\n  Restful Home System, professionally installed in\n  each bedroom.\n\n"Since we moved to Spiers Rd, we sleep like babies.\n We just… rest." — The Hargroves, No. 8\n\nLull™ is a product of the Halcyon Acoustic Lull\nDivision. Device must remain installed per lease.' });

W.room({ id: 'h1_office', name: 'Model Home — Sales Office', house: 'h1',
  desc: 'A converted den with a glass <b>sales desk</b>, two leather chairs, and a wall-mounted <b>key cabinet</b>. A <b>computer</b> monitor glows on the desk. A framed site plan on the wall shows Spiers Rd: eight houses built, thirty more marked "PHASE TWO." The showroom is south.',
  exits: { south: 'h1_show' } });
W.thing({ id: 'sales_desk', name: 'the sales desk', aliases: ['desk', 'sales desk', 'drawer', 'drawers'], loc: 'h1_office', container: true, short: 'desk', searchTime: 5,
  desc: 'A glass-topped desk with two drawers. A business card holder: <i>Rebecca Lund, Sales, Halcyon Living</i>.',
  searchText: 'You pull the drawers out one by one: pens, a stapler, a stack of lease addenda, mints. Then the papers worth reading.' });
W.thing({ id: 'clipboard', name: 'a clipboard sign-up sheet', aliases: ['clipboard', 'sign up sheet', 'sign-up sheet', 'signup', 'sheet', 'calibration sheet'], loc: 'sales_desk', portable: true, clue: 'c_calibration', chip: 'clipboard',
  desc: 'A clipboard with a sign-up sheet.',
  read: 'LULL™ CALIBRATION NIGHT\nFriday, October 3rd · 9:00 PM\nALL RESIDENTS MUST BE HOME AND IN BED.\nYour Lull will be tuned to your household.\n\nNo. 1  — (model)            n/a\nNo. 2  — Okafor (4)          ✓ B. Okafor\nNo. 3  — Brandt (2)          ✓ M. Brandt\nNo. 4  — Delgado (4)         ✓ R. Delgado\nNo. 5  — Whitfield (2)       ✓ C. Whitfield\nNo. 6  — Pell (1)        ̶E̶.̶ ̶P̶e̶l̶l̶  DECLINED\n                       (in red pen:) make her\nNo. 7  — Nakamura (3)        ✓ K. Nakamura\nNo. 8  — Hargrove (2)        ✓ K. Hargrove 🎉' });
W.thing({ id: 'memo', name: 'a sticky memo', aliases: ['memo', 'sticky note', 'note', 'sticky', 'post it'], loc: 'sales_desk', portable: true, clue: 'c_memo_code', hand: true, chip: 'sticky memo',
  desc: 'A lilac sticky note with an HOA letterhead.',
  read: 'Becca —\nChanged my garage code to the date of\nour big night, as promised. Easy to\nremember! Pop by for the Calibration\nwelcome baskets whenever.\n   — Carol W. (HOA) ♡' });
W.thing({ id: 'directory', name: 'a resident directory', aliases: ['directory', 'resident directory', 'list', 'residents'], loc: 'sales_desk', portable: true,
  desc: 'A laminated card listing the residents of Spiers Rd.',
  read: 'SPIERS RD RESIDENT DIRECTORY (Phase One)\n\n2  Okafor: Ben, Adaeze, Tess (16), Jonah (9)\n3  Brandt: Walt & Margaret (retired)\n4  Delgado: Rafael, Marisol, Mateo (11), Lucia (7)\n      + Biscuit (dog)\n5  Whitfield: Carol (HOA President) & Doug\n6  Pell: Edna (+ Mittens)\n7  Nakamura: Ken (Halcyon Facilities), Hana,\n      Aiko (8)\n8  Hargrove: Dev & Kayla\n\nQuestions? Call the Halcyon Resident Line: 0' });
W.thing({ id: 'key_cabinet', name: 'the key cabinet', aliases: ['key cabinet', 'cabinet', 'keys', 'hooks', 'key box'], loc: 'h1_office', container: true, short: 'key cabinet', searchTime: 2,
  desc: 'A steel key cabinet with numbered hooks, 1 to 38. Hooks 2 through 8 are empty except one.',
  searchText: 'Rows of empty hooks. Someone collected nearly every key. Only one tag remains, swinging on hook 7.' });
W.thing({ id: 'key_7', name: 'a small lockbox key', aliases: ['lockbox key', 'small key', 'key 7', 'tagged key', 'key'], loc: 'key_cabinet', portable: true,
  desc: 'A small key on a paper tag: <b>#7 — LOCKBOX — Nakamura (listing)</b>. A realtor\'s key.' });
W.thing({ id: 'computer', name: 'the computer', aliases: ['computer', 'monitor', 'screen', 'pc', 'screensaver'], loc: 'h1_office', verbs: ['use'],
  desc: 'A screensaver drifts across the monitor: <b>REST WELL, SPIERS RD</b>, the letters fading in and out like breathing. The power works. Interesting.',
  on: { use(G) { G.say('You wiggle the mouse. A login screen: HALCYON LIVING SALES PORTAL. Username, password. You type "admin" / "admin" for the hell of it. <i>Incorrect.</i> Then a pop-up: <b>SYSTEM NOTICE: Resident Phase Two active. Sales portal suspended.</b>'); G.pass(2); } } });

W.room({ id: 'h1_kitchen', name: 'Model Home — Kitchen', house: 'h1',
  desc: 'A showpiece kitchen: quartz island, pendant lights, a bowl of glossy <b>fruit</b> too perfect to be real. A <b>water cooler</b> stands in the corner with a half-full jug. A big stainless <b>fridge</b>. The showroom is east.',
  exits: { east: 'h1_show' } });
W.thing({ id: 'fruit', name: 'the bowl of fruit', aliases: ['fruit', 'bowl', 'apple', 'apples', 'banana', 'bananas', 'grapes'], loc: 'h1_kitchen',
  desc: 'Apples, pears, a perfect bunch of grapes. You pick up an apple. Light as air. Plastic. Of course.',
  food: { fake: 'You bite down on plastic. Your teeth squeak. It\'s fake. Your stomach growls in protest.' } });
W.thing({ id: 'cooler', name: 'the water cooler', aliases: ['water cooler', 'cooler', 'water', 'jug', 'water jug'], loc: 'h1_kitchen',
  desc: G => { const u = (G.ts('cooler').uses || 0); return u >= 5 ? 'The jug is empty. A last drop clings to the tap.' : `A water cooler with a stack of paper cones. The jug is ${['half', 'nearly half', 'a third', 'a quarter', 'almost'][u]} full.`; },
  food: { drink: true, water: 35, uses: 5, msg: 'You fill a paper cone and gulp it, then another and another. Cold, clean water. It might be the best thing you\'ve ever tasted.' },
  on: { drink(G) { if ((G.ts('cooler').uses || 0) >= 5) return G.say('The jug is empty.'); G.set('drank'); return false; } } });
W.thing({ id: 'fridge1', name: 'the fridge', aliases: ['fridge', 'refrigerator', 'freezer'], loc: 'h1_kitchen', container: true, short: 'fridge', searchTime: 1,
  desc: 'A big stainless fridge, humming.', searchText: 'Mostly staged: empty shelves lit like a museum. But on the door…' });
W.thing({ id: 'water1', name: 'a bottle of water', aliases: ['bottle of water', 'water bottle', 'bottle', 'bottled water'], loc: 'fridge1', portable: true,
  desc: 'A bottle of Halcyon-branded spring water. "Pure Rest."', food: { drink: true, water: 30, msg: 'You drain the bottle. Cold and clean.' }, on: { drink: G => { G.set('drank'); return false; } } });
W.thing({ id: 'crackers1', name: 'a sleeve of crackers', aliases: ['crackers', 'sleeve of crackers', 'cracker'], loc: 'fridge1', portable: true,
  desc: 'Water crackers from a cheese-plate display. Stale, but real.', food: { food: 12, water: -3, msg: 'Dry, salty, stale. You eat every one.' } });

W.room({ id: 'h1_bed', name: 'Model Home — Staged Bedroom', house: 'h1',
  desc: 'A dreamy bedroom in grey and white: a king <b>bed</b> with a dozen throw pillows, a reading nook, a <b>closet</b>. On the nightstand sits a smooth white pebble about the size of a grapefruit, pulsing soft blue, slow as sleep: a <b>Lull</b>. Stairs lead down.',
  listen: 'The Lull. You don\'t hear it, not really. You feel it: a pressure behind your eyes, a faint ache in your back teeth, a heaviness that makes the bed look very, very inviting.',
  exits: { down: 'h1_show' } });
W.thing({ id: 'bed1', name: 'the king bed', aliases: ['bed', 'king bed', 'pillows', 'pillow'], loc: 'h1_bed', bed: true,
  desc: 'Crisp linen, a mountain of pillows. You could sleep here. The front door has a deadbolt you can turn from inside: this house is safe, as long as no windows get broken.' });
W.thing({ id: 'lull1', name: 'the Lull unit', aliases: ['lull', 'lull unit', 'pebble', 'device', 'white pebble', 'nightstand'], loc: 'h1_bed', clue: 'c_lull', verbs: ['break', 'listen'], glows: true,
  desc: G => G.flag('lull1_broken') ? 'The Lull lies in pieces: a cracked white shell, a speaker cone far too large for a "white noise machine," and a circuit board.' : 'A Lull™ Restful Home System. Smooth white plastic, warm to the touch, pulsing blue. There\'s no switch. No plug either: a flexible conduit runs from its base straight into the wall. It isn\'t meant to be turned off.',
  listen: 'You hold it close to your ear. Nothing. And yet your jaw aches and your eyelids droop. It\'s making a sound you can\'t hear.',
  on: { break(G, tid) { if (G.flag('lull1_broken')) return G.dim('It\'s already broken.');
      G.set('lull1_broken'); G.pass(2); G.say(`You ${St.heavy(G, tid) ? 'bring the ' + W.things[St.heavy(G, tid)].name + ' down on it' : 'wrench it off the wall and slam it on the floor'}. The shell cracks. The blue light dies. And the pressure behind your eyes, the one you hadn't noticed, is suddenly <i>gone</i>, like a held breath let out. Inside: a speaker cone the size of your palm, and a circuit board stamped <b>HALCYON ACOUSTIC · 19.0 Hz CARRIER · UNIT 0001</b>.`, 'event');
      G.clue('c_lull'); G.clue('c_lull_inside'); },
    use(G) { G.say('There are no controls. It pulses on, regardless.'); } } });
W.thing({ id: 'closet1', name: 'the closet', aliases: ['closet', 'wardrobe'], loc: 'h1_bed', container: true, short: 'closet', hide: true, searchTime: 2,
  desc: 'A walk-in closet. Deep enough to hide in.', searchText: 'Empty hangers, and folded on a shelf, a Halcyon Living polo shirt and a fleece blanket. Staging props.' });

// ===================== No. 2 — THE OKAFORS =====================
W.house({ id: 'h2', num: 2, family: 'Okafor', street: 'st_1', done: G => G.hasClue('c_diary') && G.hasClue('c_slippers') });

W.room({ id: 'h2_living', name: 'Okafor House — Living & Dining', house: 'h2',
  first: 'The front door was standing open. Inside, everything is perfectly, horribly normal.',
  desc: 'A lived-in family room: sneakers kicked off by the door, a basketball, a sofa with a dent where someone always sits. The <b>dining table</b> is set for four: plates of spaghetti gone hard and grey, forks laid down neatly beside them, chairs pushed in. A <b>landline phone</b> on a side table. Family <b>photos</b> climb the stairs. The kitchen is north, the bedrooms up.',
  smell: 'Old tomato sauce, gone sour. And something sweeter underneath: laundry soap, shampoo. Family smells.',
  exits: { west: { to: 'st_1', label: 'Out to Spiers Rd', aliases: ['out', 'outside', 'street'] }, north: 'h2_kitchen', up: 'h2_hall' } });
W.thing({ id: 'table2', name: 'the dining table', aliases: ['table', 'dining table', 'plates', 'spaghetti', 'dinner', 'chairs'], loc: 'h2_living',
  desc: 'Four plates, each half-eaten. Forks set down neatly beside them. The chairs pushed in. Not knocked over: <i>pushed in</i>. As if all four of them stood up at the same moment, politely, in the middle of dinner, tucked in their chairs, and walked out of the front door without closing it.' });
W.thing({ id: 'landline', name: 'the landline phone', aliases: ['phone', 'landline', 'telephone', 'receiver', 'handset'], loc: 'h2_living', verbs: ['use'], clue: 'c_phone_msg', clueOn: 'use', chip: 'landline phone',
  desc: 'A cordless landline in its cradle, green light on. It works?',
  on: { use(G) { G.pass(2); G.say('You lift the receiver. No dial tone. A soft click, then a woman\'s voice, warm and slow, a recording:'); G.doc('"Hello, Spiers Rd resident. You\'ve reached the Halcyon Living Resident Line. Spiers Rd is currently undergoing scheduled maintenance. There is nothing to worry about. Please remain in your home… and rest. Rest well, Spiers Rd."'); G.say('You dial 911. Click. The same recording starts again from the beginning. Every number does the same.', 'event'); G.clue('c_phone_msg'); } } });
W.thing({ id: 'photos2', name: 'the family photos', aliases: ['photos', 'photo', 'pictures', 'family photos'], loc: 'h2_living',
  desc: 'The Okafors: a tall dad with a big laugh, a mom in scrubs, a little boy missing his front teeth, and a teenage girl with braids who is clearly too cool to smile and smiling anyway. TESS, 16TH BIRTHDAY says one frame.' });

W.room({ id: 'h2_kitchen', name: 'Okafor House — Kitchen', house: 'h2',
  desc: 'A busy family kitchen. Kids\' drawings on the <b>fridge</b> along with a <b>calendar</b>. A deep <b>pantry</b> cupboard. A <b>junk drawer</b> hangs half open. The tap drips once, then stops: the water\'s off. The living room is south.',
  exits: { south: 'h2_living' } });
W.thing({ id: 'calendar2', name: 'the fridge calendar', aliases: ['calendar', 'fridge', 'drawings'], loc: 'h2_kitchen',
  desc: 'An October calendar under a pizza magnet. Soccer practices, a dentist appointment. Sep 22, in mom\'s handwriting: <i>"Tess, Dr. Amin re: sleepwalking??"</i> crossed out, rewritten as <i>"Dr. Amin re: TESS sleepwalking"</i>. Oct 3, circled three times in purple: <b>CALIBRATION NIGHT, 9PM, EVERYONE HOME!!</b> Every day after that is blank.' });
W.thing({ id: 'pantry2', name: 'the pantry', aliases: ['pantry', 'cupboard', 'cupboards', 'shelves'], loc: 'h2_kitchen', container: true, short: 'pantry', searchTime: 4,
  desc: 'A walk-in pantry.', searchText: 'Cereal, rice, spices, pasta you can\'t cook without water. You take what you could actually eat.' });
W.thing({ id: 'beans', name: 'a can of beans', aliases: ['beans', 'can of beans', 'can', 'baked beans'], loc: 'pantry2', portable: true,
  desc: 'Baked beans in a pop-top can. No opener needed.', food: { food: 25, water: -2, msg: 'Cold beans, straight from the can, eaten with your fingers. Glorious.' } });
W.thing({ id: 'granola', name: 'a box of granola bars', aliases: ['granola', 'granola bars', 'granola bar', 'bars', 'box'], loc: 'pantry2', portable: true,
  desc: 'Chocolate chip granola bars. Four left.', food: { food: 12, uses: 4, msg: 'You eat a granola bar in four bites.' } });
W.thing({ id: 'juice2', name: 'a carton of orange juice', aliases: ['juice', 'orange juice', 'oj', 'carton'], loc: 'pantry2', portable: true,
  desc: 'A shelf-stable carton of orange juice.', food: { drink: true, water: 25, food: 5, uses: 2, msg: 'Warm orange juice. Sweet and wonderful.' }, on: { drink: G => { G.set('drank'); return false; } } });
W.thing({ id: 'junk2', name: 'the junk drawer', aliases: ['junk drawer', 'drawer'], loc: 'h2_kitchen', container: true, short: 'junk drawer', searchTime: 3,
  desc: 'Every kitchen has one.', searchText: 'Rubber bands, takeout menus, dead pens, birthday candles, a tangle of cables.' });
W.thing({ id: 'charger', name: 'a phone charging cable', aliases: ['charger', 'cable', 'charging cable', 'phone charger', 'cord'], loc: 'junk2', portable: true,
  desc: 'A charging cable that looks like it\'d fit your phone. You need a working outlet and some time. (Your phone comes into play in Act Two.)' });

W.room({ id: 'h2_hall', name: 'Okafor House — Upstairs Hall', house: 'h2',
  desc: 'A carpeted hall. Three doors: one covered in dinosaur stickers (<b>Jonah</b>), one with a hand-lettered sign, KNOCK. SERIOUSLY. (<b>Tess</b>), and the <b>parents\'</b> room at the end. Stairs go down.',
  exits: { down: 'h2_living', jonah: { to: 'h2_hall', label: 'Jonah\'s room', aliases: ['jonah', 'dinosaur door', 'jonahs room'], cond: () => false, locked: 'You open the door. A small room, glow-in-the-dark stars, a bed with the covers thrown back. His stuffed triceratops is gone from the pillow. There\'s nothing else here except a little mud on the carpet by the bed. You close the door gently.' },
    tess: { to: 'h2_tess', label: 'Tess\'s room', aliases: ['tess', 'tess room', 'tesss room', 'knock'] }, parents: { to: 'h2_master', label: 'Parents\' bedroom', aliases: ['parents', 'master', 'master bedroom', 'parents room'] } } });

W.room({ id: 'h2_tess', name: 'Okafor House — Tess\'s Room', house: 'h2',
  desc: 'Posters of bands you don\'t recognise. A desk buried in AP Bio notes. An unmade <b>bed</b>. On the nightstand, a <b>Lull</b> with its blue light dead: its conduit has been sliced clean through. On the <b>desk</b>, a pair of scissors and an open box.',
  exits: { out: { to: 'h2_hall', label: 'Back to the hall', aliases: ['hall', 'back'] } } });
W.thing({ id: 'tess_bed', name: 'Tess\'s bed', aliases: ['bed', 'mattress', 'under mattress', 'tess bed'], loc: 'h2_tess', bed: true,
  desc: G => { if (!G.flag('found_diary')) { G.set('found_diary'); G.reveal('diary'); return 'Rumpled sheets, a fuzzy blanket. When you sit on the edge, something stiff crinkles under the mattress. You lift the corner: a <b>notebook</b>, hidden the way every teenager hides a diary.'; } return 'Rumpled sheets, a fuzzy blanket. This room\'s Lull is dead. It would be a good place to sleep.'; } });
W.thing({ id: 'diary', name: 'Tess\'s diary', aliases: ['diary', 'notebook', 'journal', 'tess diary'], loc: 'h2_tess', hidden: true, portable: true, clue: 'c_diary', readTime: 4,
  desc: 'A composition notebook covered in band stickers. PRIVATE!!! THIS MEANS YOU JONAH.',
  read: 'Sept 14\nWoke up at 3am to pee and Dad was standing in the backyard. Just standing. Eyes shut. Humming. I said DAD and he didn\'t even turn around. This morning he didn\'t remember. Mom said I dreamed it.\n\nSept 21\nMom was out there too. And Mr. Delgado. And THE HARGROVES. Like eight people walking down the middle of the road in their pajamas toward the end of the street. All humming the same note. I filmed it but my phone just shows black and a noise like wind.\n\nSept 28\nIt\'s the Lull. I KNOW it is. The nights I sleep at Priya\'s I feel normal. Here I sleep 12 hours and wake up with a headache like my brain is full of sand.\n\nSept 30\nI cut the wire on mine with Mom\'s fabric scissors. MOM FREAKED. Said it\'s in the lease, Clause 14 or whatever, Halcyon will fine us. She was so mad. But her eyes looked weird. Glassy.\n\nOct 3\nCalibration tonight. Everyone has to be home, in bed, by 9. I asked to stay at Priya\'s and Halcyon CALLED THE HOUSE and said "no exceptions." Who does that??\n\nSo here\'s the plan. I\'m putting in the good earplugs (the orange foam ones) and pretending to sleep. If I\'m right about the sound, maybe the foam helps. If I\'m wrong, whatever, I get a weird night.\n\nIf I\'m right and someone finds this: it\'s the sound. Cover your ears.\n— T' });
W.thing({ id: 'tess_desk', name: 'Tess\'s desk', aliases: ['desk', 'scissors', 'box', 'notes'], loc: 'h2_tess', container: true, short: 'desk', searchTime: 3,
  desc: 'AP Bio notes, highlighted in four colours. Fabric scissors. An open box of foam earplugs.', searchText: 'Under the notes: a printout from a forum, "infrasound and sleep," highlighted. In the box, a few pairs of earplugs are left.' });
W.thing({ id: 'earplugs', name: 'orange foam earplugs', aliases: ['earplugs', 'ear plugs', 'foam', 'plugs'], loc: 'tess_desk', portable: true, tag: 'wearable',
  desc: G => G.flag('earplugs') ? 'You\'re wearing them. The world is muffled and the pressure in your teeth is a little duller.' : 'Orange foam earplugs, still in their wrapper. "If I\'m right about the sound, maybe the foam helps."',
  on: { use(G) { if (G.flag('earplugs')) return G.dim('You\'re already wearing them.'); G.set('earplugs'); G.say('You roll the foam tight and push the earplugs in. The world goes soft and far away. The ache in your back teeth dulls, just a little. <i>(The humming should hit you less hard now.)</i>', 'good'); } } });
W.thing({ id: 'lull_tess', name: 'Tess\'s dead Lull', aliases: ['lull', 'dead lull', 'wire', 'conduit'], loc: 'h2_tess', clue: 'c_lull',
  desc: 'A Lull unit, dark. Its conduit has been snipped clean through with scissors, wires splayed like a cut flower stem. Standing near it, you feel… lighter. Clearer. Whatever the Lull in the next room is doing to you, this one has stopped.' });

W.room({ id: 'h2_master', name: 'Okafor House — Parents\' Bedroom', house: 'h2',
  desc: 'A big bed, covers neatly turned back as if someone made it after getting up. A <b>Lull</b> on each nightstand, both pulsing blue in perfect sync. By the bed, two pairs of <b>slippers</b>. The <b>window</b> looks south down Spiers Rd toward the cul-de-sac.',
  listen: 'Two Lulls. The pressure is thick enough here that you yawn without meaning to.',
  exits: { out: { to: 'h2_hall', label: 'Back to the hall', aliases: ['hall', 'back'] } } });
W.thing({ id: 'slippers', name: 'two pairs of slippers', aliases: ['slippers', 'slipper', 'mud', 'shoes'], loc: 'h2_master', clue: 'c_slippers',
  desc: 'His: plaid. Hers: grey felt. The soles of both pairs are caked in dried grey mud, gritty with something that glints: concrete dust. The mud is layered, old and new. They\'ve walked somewhere outside, in their slippers, more than once.' });
W.thing({ id: 'lull2', name: 'the twin Lulls', aliases: ['lull', 'lulls', 'twin lulls', 'pebbles'], loc: 'h2_master', clue: 'c_lull', glows: true,
  desc: 'Two Lull units pulsing blue in exact unison, like two heartbeats synced. Hardwired into the wall. Being near them makes your head swim.' });
W.thing({ id: 'window2', name: 'the bedroom window', aliases: ['window', 'view'], loc: 'h2_master',
  desc: 'From up here you can see the whole of Spiers Rd: eight houses, eight cars, eight perfect lawns, and at the end the cul-de-sac and a squat grey concrete building behind a fence. Faint grey tracks, like a path worn by many feet, lead across the lawns toward it.' });

// ===================== No. 3 — THE BRANDTS =====================
W.house({ id: 'h3', num: 3, family: 'Brandt', street: 'st_3', done: G => G.hasClue('c_19hz') && G.has('can_opener') });

W.room({ id: 'h3_hall', name: 'Brandt House — Den', house: 'h3',
  first: 'Lavender and pipe tobacco. A grandfather clock ticks in the hall, the first steady sound you\'ve heard all day.',
  desc: 'A cosy den crammed with a lifetime: bookcases, a recliner, a crocheted afghan, and a <b>desk</b> covered in electronics, dominated by an old <b>ham radio</b>. A camp <b>cot</b> has been set up against the wall, with a pillow stuffed into the heating <b>vent</b> above it. The kitchen is north, the bathroom and bedroom down the hall to the west.',
  exits: { east: { to: 'st_3', label: 'Out to Spiers Rd', aliases: ['out', 'outside', 'street'] }, north: 'h3_kitchen', west: 'h3_bed', bathroom: { to: 'h3_bath', label: 'Bathroom', aliases: ['bath', 'bathroom'] } } });
W.thing({ id: 'radio', name: 'the ham radio', aliases: ['radio', 'ham radio', 'dial', 'receiver', 'set'], loc: 'h3_hall', verbs: ['use', 'listen'],
  desc: 'A serious amateur radio rig, decades old, lovingly kept. Call sign taped to it: <b>W8BRT</b>. Beside it, a microphone and a pair of big headphones. It\'s on: needles twitching.',
  listen: 'Static. Underneath it, a slow pulse: wum… wum… wum… like a heartbeat at rest.',
  on: { use(G) { G.pass(5); G.say('You put on the headphones and sweep the dial. Static, static, nothing on the emergency bands at all. Strange. Then, on a frequency marked in pencil "← UNDER THE STREET?", the needle jumps. A pulse, slow and deep, and under it, so faint you can barely make it out: dozens of voices, humming one note.'); G.say('You try the microphone: "Hello? Is anyone out there?" Static. Then, very faintly, a click, as if someone, somewhere, keyed a mic and said nothing.', 'event'); G.set('radio_click'); } } });
W.thing({ id: 'walt_desk', name: 'Walt\'s desk', aliases: ['desk', 'electronics', 'papers', 'walt desk'], loc: 'h3_hall', container: true, short: 'desk', searchTime: 4,
  desc: 'Soldering iron, oscilloscope, a seismic microphone in a padded case, and a leather notebook.', searchText: 'Spare valves, ham radio logbooks going back to 1979, and the leather notebook, its pages full of tiny, careful handwriting.' });
W.thing({ id: 'walt_notebook', name: 'Walt\'s leather notebook', aliases: ['notebook', 'leather notebook', 'walt notebook', 'log'], loc: 'walt_desk', portable: true, clue: 'c_19hz', readTime: 4,
  desc: 'Walter Brandt, Bell Telephone (ret.), Acoustics. Recent entries.',
  read: 'Sep 2 — Rigged the seismic mic in the bedroom. There IS a tone off the Lull. 19.0 Hz, steady as a heartbeat. Below hearing; you don\'t hear 19 Hz, you FEEL it. Old research says infrasound near 19 Hz causes dread, fatigue, pressure in the chest, even grey shapes at the edge of vision. "The fear frequency," they called it.\n\nSep 14 — Margaret slept 14 hours. Doesn\'t remember waking in the night, but there was grass on her feet.\n\nSep 20 — Sleeping on the cot in the den now, door shut, pillow in the vent. Clear head for the first time in weeks.\n\nSep 29 — The tone is stronger at night, and it isn\'t only the units. I put the mic on the den floor: it\'s coming up from UNDER THE STREET as well. Some kind of array in the conduits. The whole road is a speaker.\n\nOct 1 — Wrote to Carol Whitfield. She says I\'m "not a team player." Margaret says I\'m frightening the neighbours.\n\nOct 3 — Calibration tonight. Margaret insists we do it together, like everything for 51 years. I can\'t talk her out of it and I can\'t leave her.\n\nI love you, Mags. I\'ll stay with you.' });
W.thing({ id: 'cot', name: 'the camp cot', aliases: ['cot', 'camp bed', 'vent', 'pillow'], loc: 'h3_hall', bed: true,
  desc: 'An army-surplus cot, made up with hospital corners. A pillow is jammed hard into the heating vent above it. Walt was hiding from the sound in his own den. It looks like a good, safe place to sleep: door shut, vent stuffed, no Lull.' });

W.room({ id: 'h3_kitchen', name: 'Brandt House — Kitchen', house: 'h3',
  desc: 'A spotless kitchen with flowered curtains, a cookie jar shaped like an owl, and a <b>pantry</b>. Labelled jars line the counter. A <b>kettle</b> sits on the stove. The den is south.',
  exits: { south: 'h3_hall' } });
W.thing({ id: 'pantry3', name: 'the pantry', aliases: ['pantry', 'cupboard', 'shelves', 'cookie jar', 'owl'], loc: 'h3_kitchen', container: true, short: 'pantry', searchTime: 4,
  desc: 'Margaret\'s pantry: neatly organised.', searchText: 'Everything faces label-out. Tomato soup, chicken noodle, sardines, a tin of shortbread, and on a hook, a sturdy old can opener.' });
W.thing({ id: 'can_opener', name: 'a can opener', aliases: ['can opener', 'opener', 'tin opener'], loc: 'pantry3', portable: true, tag: 'tool',
  desc: 'A chunky hand-crank can opener. Worth its weight in gold now.' });
W.thing({ id: 'soup', name: 'two cans of soup', aliases: ['soup', 'cans of soup', 'can of soup', 'tomato soup', 'chicken soup', 'cans'], loc: 'pantry3', portable: true,
  desc: 'Tomato and chicken noodle. Old-fashioned cans: you\'ll need a can opener.', food: { food: 22, water: 8, uses: 2, needs: 'can_opener', needsMsg: 'Old-fashioned cans with no pull tab. You need a can opener.', msg: 'You crank open a can and drink cold soup straight from it. Salty, thick, perfect.' } });
W.thing({ id: 'shortbread', name: 'a tin of shortbread', aliases: ['shortbread', 'tin', 'cookies', 'biscuits'], loc: 'pantry3', portable: true,
  desc: 'Scottish shortbread in a tartan tin.', food: { food: 10, uses: 3, msg: 'Buttery, crumbly shortbread. For a moment you feel almost human.' } });
W.thing({ id: 'kettle', name: 'the kettle', aliases: ['kettle', 'stove'], loc: 'h3_kitchen',
  desc: 'A whistling kettle, cold. You lift it: heavy. Full of water, filled before the tap was shut off.',
  food: { drink: true, water: 30, uses: 2, msg: 'You drink straight from the spout. Flat, room-temperature water. Delicious.' }, on: { drink: G => { G.set('drank'); return false; } } });

W.room({ id: 'h3_bath', name: 'Brandt House — Bathroom', house: 'h3',
  desc: 'Pink tiles, a fluffy toilet seat cover, a <b>medicine cabinet</b> with a mirror. The den is back east.',
  exits: { out: { to: 'h3_hall', label: 'Back to the den', aliases: ['den', 'back'] } } });
W.thing({ id: 'medcab', name: 'the medicine cabinet', aliases: ['medicine cabinet', 'cabinet', 'mirror'], loc: 'h3_bath', container: true, short: 'medicine cabinet', searchTime: 3,
  desc: G => 'A mirrored cabinet. In the mirror: you. Pale, stubbled, a bruise climbing your neck. You don\'t recognise your own face. That\'s the worst thing so far.',
  searchText: 'Denture cream, reading glasses, a dozen prescription bottles. A white tin with a red cross on it.' });
W.thing({ id: 'firstaid', name: 'a first aid kit', aliases: ['first aid kit', 'first aid', 'medkit', 'kit', 'bandages'], loc: 'medcab', portable: true, tag: 'medical',
  desc: 'Bandages, antiseptic, gauze. A proper kit.',
  food: { either: true, health: 35, msg: 'You clean and bandage your wounds and the lump on your head. It stings, then it feels much better.', time: 10 } });
W.thing({ id: 'painkillers', name: 'a bottle of painkillers', aliases: ['painkillers', 'pills', 'aspirin', 'ibuprofen', 'bottle'], loc: 'medcab', portable: true, tag: 'medical',
  desc: 'Ibuprofen. Your head would thank you.', food: { health: 10, energy: 5, uses: 3, msg: 'You dry-swallow two. In twenty minutes the throbbing in your skull backs off a little.' } });
W.thing({ id: 'toilet3', name: 'the toilet', aliases: ['toilet', 'toilet tank', 'tank', 'cistern'], loc: 'h3_bath',
  desc: 'A toilet with a fluffy pink cover. The tank behind it is full of clean water. Desperate times.',
  food: { drink: true, water: 20, uses: 1, msg: 'You lift the lid of the tank and drink with cupped hands. The water is clean, technically. You try not to think about it.' }, on: { drink: G => { G.set('drank'); return false; } } });

W.room({ id: 'h3_bed', name: 'Brandt House — Bedroom', house: 'h3',
  desc: 'Twin beds pushed together under a quilt. Margaret\'s side: a romance novel with a bookmark, reading glasses, a <b>Lull</b>. Walt\'s side: untouched, cold. A <b>wedding photo</b> on the dresser. The den is east.',
  exits: { east: 'h3_hall' } });
W.thing({ id: 'wedding', name: 'the wedding photo', aliases: ['wedding photo', 'photo', 'picture', 'dresser'], loc: 'h3_bed',
  desc: 'Black and white, 1974. A skinny young man with big ears and a girl with a beehive and a wicked grin, sprinting out of a church under a shower of rice. On the back: <i>"Walt & Mags. Forever, and then some."</i>' });
W.thing({ id: 'lull3', name: 'Margaret\'s Lull', aliases: ['lull', 'pebble', 'unit'], loc: 'h3_bed', clue: 'c_lull', glows: true,
  desc: 'Pulsing blue by Margaret\'s reading glasses. Her side of the bed is turned back. Walt\'s is turned back too. He stayed with her.' });
