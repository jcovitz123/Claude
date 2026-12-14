// ⚠️ SPOILERS — Spiers Rd: the street, the entrance, the cul-de-sac, the back path.
'use strict';

W.start = { room: 'h1_show', time: 13 * 60 + 12, stats: { food: 50, water: 32, energy: 70, health: 78 } };

W.intro = G => {
  G.say('<i>…a sound like a held breath…</i>', 'dim');
  G.say('You open your eyes to a white ceiling and the smell of new carpet. You\'re lying on a rug. The back of your head throbs, slow and heavy, like a second heartbeat.');
  G.say('You sit up. You don\'t know this room. Worse: when you reach for how you got here, for yesterday, for <i>anything</i>, there\'s only a smooth blank wall where your memories should be.');
  G.say('Outside the window: a sunny afternoon, a neat street, perfect lawns. No cars moving. No voices. Nothing.', 'event');
  G.dim('Type <b>help</b> for commands, or click things below. Try <b>examine me</b>.');
};

W.selfDesc = G => {
  G.clue('c_scar');
  return 'Grey slacks, a pale blue button-down shirt with a coffee stain on the cuff: work clothes. Your shoes are scuffed and there\'s dried grey mud on the heels. A lump the size of an egg on the back of your skull, crusted with a little blood. Someone hit you, or you hit something.<br><br>Across your left palm runs an old burn scar, shiny and pale. You stare at it. It\'s your hand. You don\'t remember how it happened.' +
    (G.flag('know_self') ? '<br><br><i>The engineer. You. Whatever you came here to do, you haven\'t finished it.</i>' : '');
};

// ---------- your pockets ----------
W.thing({ id: 'phone', name: 'your phone', aliases: ['phone', 'cell', 'cellphone', 'smartphone', 'mobile'], loc: 'inv', portable: true, tag: 'dead',
  desc: 'A phone. Presumably yours, since it was in your pocket. The screen is cracked in a spiderweb from one corner. Dead battery. You hold the power button anyway: nothing. If you could charge it, it might tell you who you are.',
  on: { use(G) { G.say(G.flag('phone_charged') ? 'The battery is charging slowly. (You\'ll be able to unlock it in Act Two.)' : 'Dead. You need power, and a cable.'); } } });
W.thing({ id: 'keycard_hotel', name: 'a hotel key card', aliases: ['key card', 'hotel card', 'card', 'hotel key', 'wayfarer'], loc: 'inv', portable: true, clue: 'c_hotel',
  desc: 'A plastic hotel key card in a little paper sleeve: <b>WAYFARER INN · Calder Falls · Rm 214</b>. Check-in date smudged. So you\'re not from here. You were <i>visiting</i>.' });

// ---------- the entrance ----------
W.room({ id: 'gate', name: 'Spiers Rd — The Entrance', outdoor: true, sees: ['h1', 'h2'],
  desc: 'A stone entry wall with brass letters: <b>SPIERS RD · A Halcyon Living Community</b>. Fresh mulch, ornamental grasses. Just past it, the road out is closed off by a tall chain-link barrier topped with coils of razor wire, chained and padlocked, with a yellow sign. Beyond, the road curves into thick pine woods. A cluster of mailboxes stands by the wall. Spiers Rd runs south.',
  night: 'The brass letters gleam under a floodlight. The woods past the barrier are a solid wall of black.',
  listen: 'Wind in the pines beyond the fence. No traffic. You realise you haven\'t heard a single car since you woke.',
  exits: { south: 'st_1', out: { to: 'gate', label: 'Road out of town', aliases: ['road', 'leave', 'barrier'], cond: () => false, locked: 'The barrier is ten feet of chain-link and razor wire, chained shut. Woods on both sides fall away into a steep ravine. On foot, with a head injury? No. You\'d need something heavy to get through that, like a car.' } } });
W.thing({ id: 'barrier', name: 'the road barrier', aliases: ['barrier', 'fence', 'gate', 'sign', 'yellow sign', 'razor wire', 'padlock', 'chain'], loc: 'gate',
  desc: 'Chain-link, razor wire, a heavy padlock. The sign reads: <b>ROAD CLOSED · HALCYON UTILITIES · GAS MAIN REPAIR IN PROGRESS · NO ENTRY</b>. The fence posts are sunk in fresh concrete. Whoever closed this road wanted it closed. There are no workers. No equipment. No smell of gas.',
  noBreak: 'You rattle the chain. The razor wire sways above you. Not a chance on foot.', verbs: ['climb'],
  on: { climb(G) { G.say('You get a few feet up before the razor wire is right above you, glittering. You climb back down. No.'); }, pry(G) { G.say('The padlock is as big as your fist. The crowbar just skids off it.'); } } });
W.thing({ id: 'mailboxes', name: 'the mailbox cluster', aliases: ['mailboxes', 'mailbox', 'mail', 'boxes'], loc: 'gate', container: true, searchTime: 6,
  desc: 'A bronze cluster mailbox, one little door per house. Several are stuffed so full the doors won\'t close. Nobody has collected mail in days.',
  searchText: 'You go through the overstuffed boxes: catalogs, bills, a birthday card for "Jonah, 9!" that no one opened. And in every single box, the same official flyer.' });
W.thing({ id: 'gas_notice', name: 'a Halcyon Utilities flyer', aliases: ['flyer', 'notice', 'gas notice', 'utilities flyer', 'halcyon flyer'], loc: 'mailboxes', portable: true, clue: 'c_gas_notice',
  desc: 'An official-looking flyer, the same one in every mailbox.',
  read: 'HALCYON UTILITIES — RESIDENT NOTICE\n\nDear Spiers Rd Resident,\n\nScheduled gas main maintenance will take place\nOctober 4 – October 31.\n\nFor your safety, residents will be temporarily\nrelocated. Halcyon Living will arrange everything.\nYou do not need to take any action.\n\nPlease do not be alarmed by workers or by\nunusual sounds during this period.\n\nREST WELL, SPIERS RD.' });
W.thing({ id: 'welcome_sign', name: 'the entry wall', aliases: ['wall', 'entry wall', 'letters', 'brass letters', 'welcome sign'], loc: 'gate',
  desc: 'SPIERS RD, in brass. Underneath, smaller: <i>"Where every night is a good night."</i> A little logo of a crescent moon cradling a house.' });

// ---------- the street ----------
const streetCars = { id: 'cars', name: 'the cars in the driveways', aliases: ['cars', 'car', 'driveway', 'driveways', 'minivan', 'sedan'], loc: 'st_1', clue: 'c_cars',
  desc: 'A minivan at No. 2. A silver sedan at the model home, a Halcyon Living logo on the door. Looking down the road, every driveway has a car in it, some two. Dust and pine needles on the windshields. Wherever everyone went, they didn\'t drive.' };
W.thing(streetCars);

W.room({ id: 'st_1', name: 'Spiers Rd — Nos. 1 & 2', outdoor: true, sees: ['h1', 'h2', 'h3', 'h4'],
  desc: 'A wide, clean street of new houses in four shades of beige. To the west, <b>No. 1</b>: the Halcyon <b>Model Home</b> with a SALES OFFICE sign in the lawn. To the east, <b>No. 2</b>, a blue two-story with a basketball hoop. Its front door is standing <b>open</b>. The entrance is north. The road continues south.',
  night: 'Every streetlight is on, buzzing, too bright. Every window is dark. The open door of No. 2 is a black rectangle.',
  listen: 'A flag rope clinks against a pole somewhere. A wind chime. And beneath it, so low you might be imagining it, a hum you feel in your back teeth.',
  exits: { north: 'gate', south: 'st_3', west: { to: 'h1_show', label: 'No. 1 — Model Home', aliases: ['1', 'no 1', 'model home', 'model', 'sales office'] },
    east: { to: 'h2_living', label: 'No. 2 — Okafor house (door open)', aliases: ['2', 'no 2', 'okafor', 'blue house', 'open door'] } } });

W.room({ id: 'st_3', name: 'Spiers Rd — Nos. 3 & 4', outdoor: true, sees: ['h3', 'h4', 'h5', 'h6'],
  desc: 'To the west, <b>No. 3</b>: a tidy brick-fronted ranch with a front <b>garden bed</b> full of mums and river rocks, and a radio antenna on the roof. To the east, <b>No. 4</b>: a family house with a big front <b>picture window</b>, a chalk hopscotch grid on the driveway and a dog\'s chewed tennis ball on the step. A side gate leads round to No. 4\'s backyard. North and south, the street.',
  night: 'The antenna on No. 3 is a black spike against the sky. Something has scuffed through the hopscotch chalk.',
  exits: { north: 'st_1', south: 'st_5',
    west: { to: 'h3_hall', label: 'No. 3 — Brandt house', aliases: ['3', 'no 3', 'brandt', 'ranch'], cond: G => !G.ts('door_3').locked, locked: 'The Brandts\' front door is locked.' },
    east: { to: 'h4_living', label: 'No. 4 — Delgado house', aliases: ['4', 'no 4', 'delgado'], cond: G => !G.ts('door_4').locked, locked: 'The Delgados\' front door is locked.' },
    back: { to: 'yard4', label: 'Side gate to No. 4\'s backyard', aliases: ['around back', 'round back', 'back way', 'behind', 'backyard', 'back yard', 'side gate', 'gate', 'back delgado', 'back delgados', 'back delgado house', 'back delgados house', 'back no 4', 'back 4', 'delgado backyard'] },
    window: { to: 'h4_living', label: 'Climb through No. 4\'s broken window', aliases: ['broken window', 'through window'], hidden: G => !G.flag('win_4') } } });
St.door('door_3', 'the Brandts\' front door', 'st_3', 'key_3', 'A heavy oak door with a brass knocker shaped like a fox. A doormat says GO AWAY (politely). Locked.', { chip: 'No. 3 door', into: 'h3_hall' });
St.door('door_4', 'the Delgados\' front door', 'st_3', 'key_4', 'A red front door with a wreath of fake autumn leaves. A sticker on the glass: "Our dog is a good boy. Biscuit lives here!" Locked.', { chip: 'No. 4 door', into: 'h4_living' });
W.thing({ id: 'garden', name: 'the garden bed', aliases: ['garden', 'garden bed', 'flower bed', 'mums', 'rocks', 'river rocks', 'flowers'], loc: 'st_3', container: true, searchTime: 6,
  desc: 'Yellow and rust-coloured mums, carefully deadheaded, and a scatter of smooth river rocks. Someone here loved this garden. A border of old bricks edges it.',
  searchText: 'You crouch and sift through the rocks. Cool, smooth, real… and one that\'s too light, with a seam around its belly. A fake rock. Of course.' });
W.thing({ id: 'fake_rock', name: 'a fake rock', aliases: ['fake rock', 'hollow rock', 'rock'], loc: 'garden', container: true, portable: true, searchTime: 1,
  desc: 'A hollow plastic rock painted to look like granite. It twists open underneath.' });
W.thing({ id: 'key_3', name: 'a brass house key', aliases: ['brass key', 'brandt key', 'house key', 'key'], loc: 'fake_rock', portable: true,
  desc: 'A brass key with a bit of green tape on it, marked "W&M". Walt and Margaret?' });
W.thing({ id: 'brick', name: 'a loose brick', aliases: ['brick', 'loose brick'], loc: 'st_3', portable: true, tag: 'heavy',
  desc: 'An old red brick from the garden border, loose in its bed. Heavy. Good for breaking things you shouldn\'t.' });
W.thing({ id: 'window_4', name: 'No. 4\'s picture window', aliases: ['window', 'picture window', 'big window'], loc: 'st_3', chip: 'No. 4 window', verbs: ['break'],
  desc: G => G.flag('win_4') ? 'A jagged hole where the picture window was. You can climb through.' : 'A big plate-glass window. Through it: a living room, toys on the rug, a dog bed. Locked tight. You could break it, but it would be loud, and the house wouldn\'t be safe to sleep in afterwards.',
  on: { break(G, tid) { St.breakWindow(G, tid, 'h4', 'win_4'); } } });

W.room({ id: 'st_5', name: 'Spiers Rd — Nos. 5 & 6', outdoor: true, sees: ['h5', 'h6', 'h7', 'h8'],
  desc: 'To the west, <b>No. 5</b>, the biggest house on the road: white columns, a perfect lawn striped by a mower, a flagpole with a HALCYON LIVING banner, and a three-car <b>garage</b> with a <b>keypad</b>. A brass plaque: "C. WHITFIELD · HOA PRESIDENT." To the east, <b>No. 6</b>, an older-looking cottage with an overgrown hedge. Every one of its windows is covered from the inside with <b>tin foil</b>.',
  night: 'Moonlight hits the foil windows of No. 6 and they shine like blind eyes.',
  listen: 'The flag rope pings against the pole at No. 5. From No. 6, nothing at all. A cat, maybe? No, probably nothing.',
  exits: { north: 'st_3', south: 'st_7',
    west: { to: 'h5_garage', label: 'No. 5 — Whitfield garage', aliases: ['5', 'no 5', 'whitfield', 'garage', 'in', 'inside', 'garage door'], cond: G => G.flag('h5_open'), locked: 'The garage door is shut. There\'s a keypad beside it. The front door has a smart lock with no keyhole at all.' },
    east: { to: 'st_5', label: 'No. 6 — Pell cottage (front)', aliases: ['6', 'no 6', 'pell', 'cottage'], cond: () => false, locked: 'You try the front door of No. 6. It opens half an inch and hits something heavy: furniture shoved against it from inside. Through the gap you see tin foil. Mrs. Pell barricaded herself in. You could try round the back: <i>go around back</i>.' },
    back: { to: 'yard6', label: 'Round the back of No. 6', time: 6, aliases: ['around back', 'round back', 'back way', 'behind', 'backyard', 'back yard', 'back pell', 'back pells', 'back pell house', 'back pells house', 'back no 6', 'back 6', 'pell backyard', 'pells backyard', 'back cottage', 'back of cottage'],
      onGo: G => { G.dim('No gap in the hedge. You walk down to the cul-de-sac and follow the gravel path behind the back fences to Mrs. Pell\'s gate.'); } } } });
W.thing({ id: 'keypad', name: 'the garage keypad', aliases: ['keypad', 'pad', 'code', 'garage', 'garage door', 'buttons'], loc: 'st_5', verbs: ['use'], chip: 'garage keypad',
  desc: G => G.flag('h5_open') ? 'The garage door stands open. You can walk right in (west).' : 'A weatherproof keypad with a little glowing screen: <b>ENTER 4-DIGIT CODE</b>. The 1, 0 and 3 keys look slightly more worn than the others.',
  on: { open(G) { if (G.flag('h5_open')) { G.pass(1); return A.enter('h5_garage'); } G.say('The garage door is shut. The keypad wants a 4-digit code.'); },
    use(G) { if (G.flag('h5_open')) { G.pass(1); return A.enter('h5_garage'); } G.say('The screen waits: <b>ENTER 4-DIGIT CODE</b>. <i>(Type e.g. <b>enter 1234</b>.)</i>'); } } });
W.thing({ id: 'pell_front', name: 'No. 6\'s foil windows', aliases: ['foil', 'tin foil', 'foil windows', 'cottage', 'hedge', 'no 6'], loc: 'st_5', chip: 'No. 6 foil windows',
  desc: 'Every window of No. 6 is lined with kitchen foil, shiny side out, taped at the edges. On the front door, a laminated sign in shaky capitals: <b>NO HALCYON. NO SALESMEN. NO CAROL.</b>' });
W.thing({ id: 'w_front', name: 'the Whitfields\' smart lock', aliases: ['front door', 'smart lock', 'whitfield door'], loc: 'st_5', chip: 'No. 5 front door',
  desc: 'A sleek black door with a Halcyon smart lock: no keyhole, just a dead little camera lens. Forget the front. Try the garage.', noBreak: 'This door could stop a truck.' });

W.room({ id: 'st_7', name: 'Spiers Rd — Nos. 7 & 8', outdoor: true, sees: ['h7', 'h8'],
  desc: 'To the west, <b>No. 7</b>, a grey craftsman with a FOR SALE sign on the lawn and a realtor\'s <b>lockbox</b> on the door handle. A green <b>Subaru</b> sits in its driveway. To the east, <b>No. 8</b>: deflated balloons tied to the mailbox and a sagging banner. Its front door is <b>wide open</b>, and a side gate leads round the back. South, the road ends in a cul-de-sac.',
  night: 'The balloons at No. 8 bob in a breeze you can\'t feel. The open doorway breathes cold air.',
  exits: { north: 'st_5', south: 'cul',
    west: { to: 'h7_living', label: 'No. 7 — Nakamura house', aliases: ['7', 'no 7', 'nakamura', 'craftsman'], cond: G => G.flag('door7_open'), locked: 'Locked. The realtor\'s lockbox hangs on the handle.' },
    east: { to: 'h8_living', label: 'No. 8 — Hargrove house (door open)', aliases: ['8', 'no 8', 'hargrove', 'party house'] },
    back: { to: 'yard8', label: 'Side gate to No. 8\'s backyard', aliases: ['around back', 'round back', 'back way', 'behind', 'backyard', 'back yard', 'side gate', 'gate', 'back hargrove', 'back hargroves', 'back hargrove house', 'back hargroves house', 'back no 8', 'back 8', 'hargrove backyard'] } } });
W.thing({ id: 'lockbox', name: 'the realtor lockbox', aliases: ['lockbox', 'lock box', 'realtor box', 'box', 'door'], loc: 'st_7', chip: 'No. 7 lockbox', verbs: ['open'],
  desc: G => G.flag('door7_open') ? 'The lockbox hangs open and empty. The door of No. 7 is unlocked.' : 'A grey realtor\'s lockbox clamped to the door handle. It holds the house key for showings. It needs its own small key.',
  on: { open(G) { if (G.flag('door7_open')) return G.dim('Already open.'); if (!G.has('key_7')) return G.say('It needs a key. Realtors keep those at the office.'); W.things.lockbox.on.use_key_7(G); },
    use_key_7(G) { if (G.flag('door7_open')) return G.dim('Already open.'); G.set('door7_open'); G.pass(1); G.say('The little key fits. The lockbox drops open; inside is the house key. You unlock the door of No. 7.', 'good'); A.spent('key_7'); } } });
W.thing({ id: 'subaru', name: 'the green Subaru', aliases: ['subaru', 'car', 'green car', 'outback'], loc: 'st_7', verbs: ['open'],
  desc: G => G.flag('in_car') ? 'The engine purrs. Type <b>drive out</b> to smash through the barrier and leave Spiers Rd behind, or <b>get out</b>.' : 'A green Subaru Outback with a roof box and a TRUE NORTH ELEMENTARY bumper sticker. The back seats are folded down and packed with moving boxes and a booster seat. Locked. Someone was ready to leave.',
  on: { open(G) { G.say(G.has('car_keys') ? 'Use the car keys on it.' : 'Locked. The keys must be in the house.'); },
    use_car_keys(G) { G.set('in_car'); G.pass(1); G.say('You unlock the Subaru and slide in. It smells like juice boxes and pine air freshener. The engine turns over on the first try, loud as a gunshot in the quiet.', 'event');
      G.say('You could drive north and ram the barrier at the entrance. You could leave. Right now. <b>drive out</b> to go. <b>get out</b> to stay.', 'danger'); } } });
W.thing({ id: 'h8_banner', name: 'the party banner', aliases: ['banner', 'balloons', 'sign'], loc: 'st_7', chip: 'No. 8 banner',
  desc: 'A hand-painted banner on a bedsheet, sagging between two porch posts: <b>SWEET DREAMS SPIERS RD!! 🌙 CALIBRATION PARTY 10/3</b>. The balloons are silver moons.' });

// ---------- the cul-de-sac ----------
W.room({ id: 'cul', name: 'The Cul-de-sac', outdoor: true, sees: ['h7', 'h8'],
  first: G => { G.set('saw_station'); return 'Your skin prickles. The hum is stronger here. Not louder exactly; you feel it in your sternum, in the fillings of your teeth.'; },
  desc: 'Spiers Rd ends in a wide circle of asphalt. On the far side, behind a tall fence, squats a windowless concrete building with a humming transformer box: the <b>Commons Station</b>. A <b>gate</b> with a keycard reader. Near the curb, a large <b>storm drain</b>. A pocket park with a bench and a dry drinking fountain. Between the houses to the east, a gravel <b>back fence path</b> runs behind the backyards.',
  night: 'The Station is lit by one caged bulb over the gate. The storm drain exhales warm air that curls like breath in the cold.',
  listen: 'The hum. Here you can almost hear it: a pressure, a note just under the bottom of hearing. And from the drain, very faint, something like voices. Breathing? Many people breathing in time.',
  smell: 'Wet concrete, and warm air from the drain that smells, oddly, like a bedroom: laundry, sleep, people.',
  exits: { north: 'st_7', east: { to: 'backpath', label: 'Back fence path', aliases: ['path', 'back path', 'fence path', 'gravel path', 'backyards'] },
    station: { to: 'cul', label: 'Commons Station', aliases: ['station', 'commons', 'building', 'commons station'], cond: () => false, locked: G => G.flag('act1') ? 'The door stands open on the dark. Act Two, "The Station," arrives in the next update.' : 'The gate is locked. A keycard reader glows red beside it.' } } });
W.thing({ id: 'station_gate', name: 'the Station gate', aliases: ['gate', 'reader', 'keycard reader', 'card reader', 'station', 'commons station', 'building', 'fence'], loc: 'cul', chip: 'Station gate',
  desc: 'Eight-foot steel palisade fence. A sign: <b>HALCYON COMMONS UTILITY STATION · AUTHORIZED PERSONNEL ONLY · CONDUIT ACCESS L1–L3</b>. A card reader with a red LED. The building beyond has no windows, just one steel door and a vent stack breathing warm air.',
  on: { use_station_card(G) { if (G.flag('act1')) return G.dim('It\'s already open.'); G.set('act1'); G.pass(1); G.say('You press Ken Nakamura\'s card to the reader. A pause long enough to doubt. Then the LED blinks <b>green</b> and the gate clicks open.', 'good'); UI.showEnding('act1'); },
    climb(G) { G.say('Smooth steel posts, spiked tops. No.'); } }, verbs: ['climb'] });
W.thing({ id: 'drain', name: 'the storm drain', aliases: ['drain', 'storm drain', 'grate', 'sewer'], loc: 'cul', verbs: ['pry', 'listen'],
  desc: G => G.flag('drain_open') ? 'The grate lies to one side. A ladder descends into a concrete tunnel. Warm air, humming, and bare footprints in the silt below.' : 'A big rectangular storm drain grate, heavier than it looks. The edges are scraped bright, as if it\'s been lifted many times recently. Warm air rises from it. Around it, faint grey prints on the asphalt: bare feet.',
  listen: 'You kneel and put your ear near the grate. Under the rush of air: a low, steady hum, many voices humming the same note.',
  on: { pry(G, tid) { if (G.flag('drain_open')) return G.dim('It\'s already open.'); if (!G.has('crowbar')) return G.say('It\'s far too heavy to lift by hand. You\'d need a crowbar.');
      G.set('drain_open'); G.pass(3); G.say('You jam the crowbar under the edge and heave. The grate grinds aside. Below: an iron ladder down into a wide concrete tunnel, dimly lit by work lights strung along the ceiling. The silt on the floor is trampled with bare footprints, hundreds of them, all heading the same way: toward the Station.', 'event'); G.clue('c_drain'); },
    climb(G) { if (!G.flag('drain_open')) return G.dim('The grate is in the way.'); G.say('You get one foot on the top rung. The humming below swells, as if it noticed you, and your vision greys at the edges. You scramble back up, gasping. Not like this. Not without knowing what\'s down there, and how to stop it.', 'danger'); G.stat('health', -5); },
    break(G) { this.pry(G); } } });
W.thing({ id: 'bench', name: 'the park bench', aliases: ['bench', 'park', 'plaque', 'pocket park'], loc: 'cul',
  desc: 'A memorial bench with a small plaque: "In memory of the Founders\' vision. Halcyon Living, est. 2024." Someone has scratched underneath, in tiny letters: <i>it\'s under us</i>.' });
W.thing({ id: 'fountain', name: 'the drinking fountain', aliases: ['fountain', 'drinking fountain', 'water fountain'], loc: 'cul',
  desc: 'You press the button. A dry rattle. The water to the whole street must be off.' });

// ---------- the back fence path ----------
W.room({ id: 'backpath', name: 'Back Fence Path', outdoor: true, sees: ['h4', 'h6', 'h8'],
  desc: 'A gravel drainage path running behind the east-side houses, between their back fences and the woods. Gates open into the backyards of <b>No. 8</b>, <b>No. 6</b> and <b>No. 4</b>. A concrete culvert runs alongside, dry, half full of leaves.',
  night: 'The woods press close. Every gate is a dark gap. Something has trampled a trail through the wet grass toward the cul-de-sac.',
  listen: 'Pines creaking. Your own footsteps on gravel. Then you stop, and for just a moment the footsteps don\'t.',
  exits: { west: { to: 'cul', label: 'Back to the cul-de-sac', aliases: ['cul de sac', 'culdesac', 'back', 'out'] },
    yard8: { to: 'yard8', label: 'No. 8 backyard', aliases: ['8', 'no 8', 'hargrove'] },
    yard6: { to: 'yard6', label: 'No. 6 backyard (Pell)', aliases: ['6', 'no 6', 'pell'] },
    yard4: { to: 'yard4', label: 'No. 4 backyard (Delgado)', aliases: ['4', 'no 4', 'delgado'] } } });
W.thing({ id: 'paver', name: 'a paving stone', aliases: ['paver', 'paving stone', 'stone', 'slab'], loc: 'backpath', portable: true, tag: 'heavy', hidden: true, findable: true,
  desc: 'A square concrete paver, left over from somebody\'s patio. Heavy enough to go through a window.' });

// ---------- map layout ----------
W.mapLots = [
  { house: 'h1', x: 40, y: 50 }, { house: 'h2', x: 188, y: 50 }, { house: 'h3', x: 40, y: 150 }, { house: 'h4', x: 188, y: 150 },
  { house: 'h5', x: 40, y: 250 }, { house: 'h6', x: 188, y: 250 }, { house: 'h7', x: 40, y: 350 }, { house: 'h8', x: 188, y: 350 },
];
W.mapPos = { gate: [160, 40], st_1: [160, 77], st_3: [160, 177], st_5: [160, 277], st_7: [160, 377], cul: [160, 505], backpath: [298, 230] };
W.mapExtras = [
  { svg: '<rect x="214" y="478" width="96" height="50" rx="3" fill="#2a2a2e" stroke="#5a4a4a"/><text x="262" y="500" fill="#c9a2a2" font-size="10" text-anchor="middle">COMMONS</text><text x="262" y="514" fill="#c9a2a2" font-size="10" text-anchor="middle">STATION</text>', show: G => G.flag('saw_station') },
  { svg: '<rect x="118" y="530" width="16" height="9" fill="#111" stroke="#666"/><text x="126" y="552" fill="#777" font-size="9" text-anchor="middle">drain</text>', show: G => G.flag('saw_station') },
  { svg: '<line x1="298" y1="60" x2="298" y2="470" stroke="#6b6650" stroke-width="3" stroke-dasharray="3 5"/><text x="306" y="250" fill="#6b6650" font-size="9" transform="rotate(90 306 250)" text-anchor="middle">back fence path</text>', show: G => S.visited.backpath },
  { svg: '<rect x="120" y="30" width="80" height="8" fill="#555" /><text x="210" y="38" fill="#a88" font-size="9">barrier</text>', show: G => S.visited.gate },
];

// ---------- hooks ----------
W.preparse = (G, s) => {
  const code = s.match(/\b(\d{4})\b/);
  if (code && G.visible().includes('keypad')) {
    if (G.flag('h5_open')) { G.dim('The garage is already open.'); return true; }
    G.pass(1);
    if (code[1] === '1003') { G.set('h5_open'); G.say('You tap 1-0-0-3. The screen flashes <b>WELCOME HOME, CAROL</b>, and the middle garage door rumbles up on its track.', 'good'); }
    else { G.say(`You tap ${code[1].split('').join('-')}. The screen flashes <b>INCORRECT</b> and beeps, very loudly.`); G.noise(1); }
    return true;
  }
  if (G.flag('in_car')) {
    if (/drive|ram|leave|escape|go/.test(s) && !/get out|stay/.test(s)) { G.end('end_left'); return true; }
    if (/get out|stay|exit|out/.test(s)) { G.set('in_car', false); G.say('You turn off the engine. The silence rushes back in. Not yet. Not without knowing.'); return true; }
  }
  return false;
};
W.afterEncounter = G => G.clue('c_figure');
