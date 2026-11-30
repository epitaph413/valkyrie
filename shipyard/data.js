/* Valkyrie Shipyard: numbers from the game (0.26.0), designs from the ship style guide. */
const YD = {
"races": {
"pell": {
"bloc": "concord",
"t": 0,
"name": "Pell Commons",
"col": "#9fd7f0",
"sig": 1.1,
"jump": 1.1,
"regen": 0,
"kind": "rail",
"cdM": 1.05,
"reach": 1,
"msl": null,
"pd": {
"n": 1,
"rate": 0.28,
"range": 100
},
"quiet": false,
"tier": "5th Tier"
},
"tessari": {
"bloc": "concord",
"t": 1,
"name": "Tessari Reefs",
"col": "#ff9fb0",
"sig": 1,
"jump": 1,
"regen": 0.5,
"kind": "maser",
"cdM": 1.05,
"reach": 1,
"msl": {
"salvo": 3,
"ammo": 12,
"cd": 12,
"dmg": 11,
"max": 140,
"name": "spines"
},
"pd": {
"n": 1,
"rate": 0.3,
"range": 110
},
"quiet": false,
"tier": "4th Tier"
},
"ilk": {
"bloc": "concord",
"t": 2,
"name": "Ilk Collective",
"col": "#5fd8cf",
"sig": 0.9,
"jump": 0.9,
"regen": 0,
"kind": "maser",
"cdM": 0.95,
"reach": 1,
"msl": null,
"pd": {
"n": 3,
"rate": 0.4,
"range": 130
},
"quiet": false,
"tier": "3rd Tier"
},
"myrr": {
"bloc": "concord",
"t": 3,
"name": "Myrr Choir",
"col": "#b79cff",
"sig": 0.7,
"jump": 0.85,
"regen": 0,
"kind": "maser",
"cdM": 0.95,
"reach": 1.3,
"msl": null,
"pd": {
"n": 2,
"rate": 0.4,
"range": 120
},
"quiet": true,
"tier": "2nd Tier"
},
"seraphine": {
"bloc": "concord",
"t": 4,
"name": "Seraphine Lattice",
"col": "#f1d98e",
"sig": 0.75,
"jump": 0.8,
"regen": 0.4,
"kind": "maser",
"cdM": 0.85,
"reach": 1.35,
"msl": {
"salvo": 4,
"ammo": 16,
"cd": 10,
"dmg": 12,
"max": 190,
"name": "seeds"
},
"pd": {
"n": 3,
"rate": 0.45,
"range": 140
},
"quiet": true,
"tier": "Apex"
},
"dustborn": {
"bloc": "dominion",
"t": 0,
"name": "Dustborn conscripts",
"col": "#c98a4b",
"sig": 1.3,
"jump": 1.3,
"regen": 0,
"kind": "rail",
"cdM": 1.1,
"reach": 1,
"msl": null,
"pd": null,
"quiet": false,
"tier": "5th Tier"
},
"krell": {
"bloc": "dominion",
"t": 1,
"name": "Krell Tide",
"col": "#9cd26a",
"sig": 1,
"jump": 1,
"regen": 1.3,
"kind": "maser",
"cdM": 1.15,
"reach": 0.9,
"msl": {
"salvo": 4,
"ammo": 16,
"cd": 13,
"dmg": 6,
"max": 120,
"name": "spores"
},
"pd": {
"n": 1,
"rate": 0.22,
"range": 100
},
"quiet": false,
"tier": "4th Tier"
},
"grael": {
"bloc": "dominion",
"t": 2,
"name": "Grael Bastions",
"col": "#b9b2a2",
"sig": 1.15,
"jump": 1.2,
"regen": 0,
"kind": "rail",
"cdM": 1.05,
"reach": 1.05,
"msl": {
"salvo": 3,
"ammo": 12,
"cd": 13,
"dmg": 12,
"max": 150,
"name": "missiles"
},
"pd": {
"n": 2,
"rate": 0.35,
"range": 120
},
"quiet": false,
"tier": "3rd Tier"
},
"vashkar": {
"bloc": "dominion",
"t": 3,
"name": "Vashkar Hegemony",
"col": "#e0684a",
"sig": 1,
"jump": 0.9,
"regen": 0,
"kind": "rail",
"cdM": 1,
"reach": 1.05,
"msl": {
"salvo": 3,
"ammo": 9,
"cd": 13,
"dmg": 12,
"max": 160,
"name": "missiles"
},
"pd": {
"n": 1,
"rate": 0.35,
"range": 110
},
"quiet": false,
"tier": "2nd Tier"
},
"vorrakai": {
"bloc": "dominion",
"t": 4,
"name": "Vorrakai Autarchy",
"col": "#ff4d6d",
"sig": 0.8,
"jump": 0.8,
"regen": 0,
"kind": "rail",
"cdM": 0.85,
"reach": 1.3,
"msl": {
"salvo": 5,
"ammo": 20,
"cd": 10,
"dmg": 12,
"max": 200,
"name": "lances"
},
"pd": {
"n": 3,
"rate": 0.45,
"range": 140
},
"quiet": false,
"tier": "Apex"
},
"void": {
"bloc": "void",
"t": 1,
"name": "Void fauna",
"col": "#a48cff",
"sig": 0.65,
"jump": 1.1,
"regen": 1,
"kind": "maser",
"cdM": 1.1,
"reach": 0.95,
"msl": {
"salvo": 4,
"ammo": 16,
"cd": 12,
"dmg": 8,
"max": 130,
"name": "barbs"
},
"pd": null,
"quiet": true,
"tier": "Older than names"
}
},
"classes": {
"picket": {
"name": "Picket",
"len": 26,
"struct": 90,
"cruise": 34,
"flee": 62,
"turn": 0.9,
"accel": 12,
"sig": 0.8,
"range": 1150,
"guns": 1,
"gun": 0.75,
"msl": false,
"pdMul": 1,
"damp": {
"s": 0.45,
"r": 1100
},
"bounty": 800,
"armor": 1,
"blurb": "Fast eyes. Sweeps often, projects a light damping field, calls friends.",
"charge": 6,
"spool": 8
},
"frigate": {
"name": "Frigate",
"len": 34,
"struct": 150,
"cruise": 28,
"flee": 50,
"turn": 0.6,
"accel": 9,
"sig": 1,
"range": 1050,
"guns": 2,
"gun": 1,
"msl": true,
"pdMul": 1,
"damp": null,
"bounty": 1500,
"armor": 1,
"blurb": "The all-rounder: two gun batteries, a jump drive that spools in reasonable time.",
"charge": 9,
"spool": 12
},
"destroyer": {
"name": "Destroyer",
"len": 52,
"struct": 240,
"cruise": 25,
"flee": 42,
"turn": 0.42,
"accel": 7,
"sig": 1.15,
"range": 1100,
"guns": 2,
"gun": 1.6,
"msl": true,
"pdMul": 1.5,
"damp": {
"s": 0.8,
"r": 1500
},
"bounty": 3000,
"armor": 0.85,
"blurb": "Heavy guns and a strong damping field, but a jump drive that takes half a minute to spool.",
"charge": 12,
"spool": 16
},
"carrier": {
"name": "Star carrier",
"len": 64,
"struct": 300,
"cruise": 22,
"flee": 40,
"turn": 0.35,
"accel": 6,
"sig": 1.3,
"range": 1200,
"guns": 1,
"gun": 0.5,
"msl": false,
"pdMul": 2,
"damp": null,
"bounty": 3500,
"armor": 1,
"blurb": "Carries strike craft and jumps quickly and often. Barely armed itself.",
"charge": 5,
"spool": 6
},
"capital": {
"name": "Capital ship",
"len": 120,
"struct": 1000,
"cruise": 18,
"flee": 30,
"turn": 0.22,
"accel": 4,
"sig": 1.7,
"range": 1600,
"guns": 4,
"gun": 1.9,
"msl": true,
"pdMul": 3,
"damp": {
"s": 1.2,
"r": 2400
},
"bounty": 15000,
"armor": 0.15,
"blurb": "An apex flagship twelve kilometres long: four gun batteries, a hangar, a damping field no one jumps out of. Only the Seraphine and the Vorrakai build them.",
"charge": 20,
"spool": 30
},
"craft": {
"name": "Strike craft",
"len": 6,
"struct": 14,
"cruise": 50,
"flee": 60,
"turn": 1.5,
"accel": 28,
"sig": 0.5,
"range": 700,
"guns": 1,
"gun": 0.4,
"msl": false,
"pdMul": 0,
"damp": null,
"bounty": 0,
"armor": 1,
"blurb": null,
"charge": null,
"spool": null
},
"base": {
"name": "Fleet base",
"len": null,
"struct": 6000,
"cruise": null,
"flee": null,
"turn": null,
"accel": null,
"sig": 6,
"range": 9000,
"guns": 0,
"gun": null,
"msl": null,
"pdMul": null,
"damp": {
"s": 1.6,
"r": 4500
},
"bounty": 0,
"armor": 0.25,
"blurb": null,
"charge": null,
"spool": null
},
"pds": {
"name": "Planetary defence station",
"len": null,
"struct": 130,
"cruise": null,
"flee": null,
"turn": null,
"accel": null,
"sig": 1.2,
"range": 3400,
"guns": 1,
"gun": null,
"msl": null,
"pdMul": null,
"damp": null,
"bounty": 1200,
"armor": 0.8,
"blurb": null,
"charge": null,
"spool": null
},
"station": {
"name": "Station",
"len": null,
"struct": null,
"cruise": null,
"flee": null,
"turn": null,
"accel": null,
"sig": null,
"range": null,
"guns": null,
"gun": null,
"msl": null,
"pdMul": null,
"damp": null,
"bounty": null,
"armor": null,
"blurb": null,
"charge": null,
"spool": null
}
},
"lore": {
"seraphine": "The Concord's apex race: benign overlords who lead the federation from the Lattice Throne. Energy, gravity and space manipulation; parts held by fields rather than hulls; autonomous fleets whose strike craft are drones. Every ship expensive and hard to kill.",
"myrr": "The Concord's engineers and scientists, governed by a council called the Choir. Violet engineered crystal, faceted shards at odd angles, almost no lights: precision instruments.",
"ilk": "Explorers and traders who adapt other races' technology. White needles, teal bands, cargo modules and long-range sensors, with other races' parts neatly grafted on with teal collars.",
"tessari": "Builders, farmers and fixers. Warm salmon and industrial: open truss frames, crane arms, farm drums with green-lit windows and repair drones. Their cutting torches are their guns.",
"pell": "Young, low-tech and numerous. Pale blue-grey, cheap, sturdy and earnest: fuel tanks, trusses and habitat drums out in the open, built in numbers.",
"vorrakai": "The Dominion's apex race, ruled by the Autarch and organised in military houses. Massive and closed; light only leaks through the cracks. Black armour, red seams, blade fins and clustered engines.",
"vashkar": "The Dominion's shipwrights: naval, disciplined and modular. The same missile pod, turret and engine repeat across hulls like a catalogue, and their hulls are the pattern the Grael and Krell fly.",
"grael": "Soldiers and occupiers on Vashkar hulls: grey slab armour, yellow slit windows, troop pods and landing barges.",
"krell": "Miners on Vashkar hulls: olive drab, harsh green work lights, ore pods and drill heads. Their drills are their guns.",
"dustborn": "Salvagers in revolt, flying cast-off Vashkar hulls: rust, missing plates, strapped-on engines, hazard stripes, and a white resistance ring painted over Dominion insignia.",
"void": "Animals, not ships, from the Old Void: hide that drinks light, violet lamps, pale cyan eyes. They hunt by emissions, are hostile to everyone, and never run or surrender."
},
"design": {
"seraphine": {
"picket": [
"Lattice lance",
"A spear through an open gold octahedral cage; the cage holds the sensor core."
],
"frigate": [
"Wings, two pairs",
"The all-rounder."
],
"destroyer": [
"Six wings",
"Three pairs of swept plates layered like feathers, gun batteries at the wing roots."
],
"carrier": [
"Spear and halo",
"One bold gold ring amidships; drones launch from the halo."
],
"capital": [
"Halo, wings and cage",
"A caged core of light. Everything the Seraphine build, at once."
],
"craft": [
"Gold-edged dart",
"An autonomous drone: one feather off the wings."
]
},
"vorrakai": {
"picket": [
"Black blade",
"Knife-thin hull, long back-swept fins: fast and hard to see."
],
"frigate": [
"Talon",
"Forward-swept claws round a red weapon focus."
],
"destroyer": [
"Heavy talon",
"A gun platform with blade fins."
],
"carrier": [
"Dreadnought carrier",
"The armoured spine is a launch deck, with ventral hangar slots."
],
"capital": [
"Dreadnought",
"The Autarch's flagship."
],
"craft": [
"Two-clawed talon",
"A tiny strike craft."
]
},
"myrr": {
"picket": [
"Shard",
"A small lone sliver of crystal."
],
"frigate": [
"Shard and satellites",
"A crystal with satellite crystals."
],
"destroyer": [
"Tuning fork",
"Two crystal tines; the maser fires down the gap."
],
"carrier": [
"Geode",
"Crystals round a glowing core; craft launch from between them."
],
"craft": [
"Splinter",
"A single crystal splinter."
]
},
"vashkar": {
"picket": [
"Arrowhead",
"Small and fast."
],
"frigate": [
"Gun keel",
"One turret on a keel."
],
"destroyer": [
"Gun keel, spinal",
"A full spinal railgun."
],
"carrier": [
"Hammerhead",
"The crossbar is the flight deck."
],
"craft": [
"Small arrowhead",
"The fleet's strike craft."
]
},
"ilk": {
"picket": [
"Scout",
"A needle with a big forward sensor dish and long-range tanks."
],
"frigate": [
"Adapted",
"An Ilk hull carrying other races' parts."
],
"destroyer": [
"Adapted, armed",
"More borrowed weapons."
],
"carrier": [
"Long-hauler",
"A needle spine with hangar modules in the cargo slots."
],
"craft": [
"Small needle",
"A light strike craft."
]
},
"grael": {
"picket": [
"Slab arrowhead",
"A small Vashkar arrowhead with slab armour."
],
"frigate": [
"Bastion",
"A Vashkar gun keel clad in slabs."
],
"destroyer": [
"Heavy bastion",
"More slabs, bigger guns."
],
"carrier": [
"Troop carrier",
"A Vashkar arrowhead with racks of drop pods."
],
"craft": [
"Drop-ship",
"An assault drop-ship."
]
},
"tessari": {
"picket": [
"Survey tender",
"A small survey frame."
],
"frigate": [
"Repair tug",
"A stout hull ringed with repair drones and arms."
],
"destroyer": [
"Construction tender",
"An open truss with guns on the crane arms."
],
"carrier": [
"Farm ship",
"A spine of drums, the drums doubling as hangars."
],
"craft": [
"Repair drone",
"Built to fix, armed anyway."
]
},
"krell": {
"picket": [
"Prospector",
"A small Vashkar arrowhead."
],
"frigate": [
"Mining rig",
"A gun keel with a huge drill head: its maser."
],
"destroyer": [
"Excavator",
"A hammerhead with grab claws and charge racks."
],
"carrier": [
"Ore hauler",
"An arrowhead towing ore pods that hold craft."
],
"craft": [
"Mining drone",
"A drone with a drill."
]
},
"pell": {
"picket": [
"Tank stack",
"A small stack of fuel tanks."
],
"frigate": [
"Armed tank stack",
"Clustered tanks on a truss, crew capsule forward."
],
"destroyer": [
"Defence monitor",
"One big gun on a simple hull with radiator panels."
],
"carrier": [
"Troop drum",
"A fat habitat drum with docking collars; craft launch from the collars."
],
"craft": [
"Shuttle-fighter",
"Stubby and brave."
]
},
"dustborn": {
"picket": [
"Patched arrowhead",
"A small cast-off Vashkar hull."
],
"frigate": [
"Patched arrowhead",
"A chunk missing, an extra engine strapped on."
],
"destroyer": [
"Stripped keel",
"An open frame where plating was, and a salvaged turret."
],
"carrier": [
"Salvage hauler",
"A hammerhead with a claw where the crossbar was; craft are salvage skiffs."
],
"craft": [
"Welded skiff",
"Whatever flies."
]
},
"void": {
"picket": [
"Mote",
"A flat drifting hunter with rippling wings and trailing tendrils. Hunts in shoals."
],
"destroyer": [
"Stalker",
"A long segmented eel with a plated, spined back, mandibles and two spitting glands. Carries a lamp sac."
],
"capital": [
"Maw",
"A leviathan with a throat you could fly a frigate into, rows of lamps, a gravity frill that holds ships in place, and brood sacs. Carries three lamp sacs."
],
"craft": [
"Brood",
"Small fast darts a Maw sheds when it feeds."
]
}
},
"eng": {
"pell": "#bfefff",
"tessari": "#ffb0d0",
"ilk": "#9ff8ff",
"myrr": "#d0b8ff",
"seraphine": "#fff4d8",
"dustborn": "#ffb070",
"krell": "#b4ff80",
"grael": "#ffd07a",
"vashkar": "#ffb36b",
"vorrakai": "#ff4050",
"void": "#a48cff",
"static": "#7fd3e6"
},
"statics": [
{
"file": "static_station.glb",
"title": "Tarsis Ring",
"sub": "Orrin Compact free port",
"text": "The only station in the war: a fortified free port with bastions, gun turrets and a turning habitat ring. Both powers keep liaisons here, and every captain docks here.",
"race": "static"
},
{
"file": "vashkar_base.glb",
"title": "Vashkar fleet base",
"sub": "The Anchorage",
"text": "A Vashkar fleet base: docks, cranes and a damping core. It does not move, and it does not need to.",
"race": "vashkar"
},
{
"file": "vashkar_pds.glb",
"title": "PDS gun platform",
"sub": "Point defence station",
"text": "Vashkar point-defence platforms that ring their bases and shoot down anything small.",
"race": "vashkar"
},
{
"file": "static_rocks.glb",
"title": "Asteroids",
"sub": "14 rocks: eight big, six small",
"text": "The rocks every field in the galaxy is built from, with craters, rims and baked regolith. Each field tints them its own way.",
"race": "static"
},
{
"file": "static_warden.glb",
"title": "Architect warden",
"sub": "One of eight round the Old Void",
"text": "An obsidian pylon sunk in the well of a dead star, split along its faces, with violet light in the seams and two rings of fragments turning round it. In the game it glows brighter the stronger it is.",
"race": "void"
},
{
"file": "static_gate.glb",
"title": "The Elysian Gate",
"sub": "First Architect work",
"text": "A broken ring of twelve obsidian arcs with an iris of eight blades round a core of violet light, more than a thousand kilometres across in the game. It wakes as the cage round the Old Void weakens.",
"race": "void"
},
{
"file": "static_works_yard.glb",
"title": "Shipyard",
"sub": "Strategic installation",
"race": "static",
"text": "A slipway fourteen kilometres long: two truss rails, six gantry arches with crane trolleys, and a hull half-plated in the cradle. Each power has six. Wreck one and its capital ships come slower for about two hours."
},
{
"file": "static_works_foundry.glb",
"title": "Foundry",
"sub": "Strategic installation",
"race": "static",
"text": "A furnace drum ringed with lit slag ports, fed whole rocks through the funnel at the bow, with two stacks and radiator vanes. Each power has five. Wreck one and that side's holds recover slower."
},
{
"file": "static_works_depot.glb",
"title": "Supply depot",
"sub": "Strategic installation",
"race": "static",
"text": "A spindle with three racks of containers, fuel spheres at each end and lit docking arms. Each power has ten. Wreck one and the attacks it supplies come rarer and weaker."
}
]
};
