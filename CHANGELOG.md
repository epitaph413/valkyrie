# Changelog

What changed in each version of Valkyrie, newest first. Dates are Brisbane time.

## 0.26.0 (2026-11-30): Sabotage

- **Every strategic asset is a real installation now.** Each shipyard, foundry and supply depot has its own site in its system (plot a jump to it like any other site). Three new Blender models:
  - **Shipyard:** a slipway fourteen kilometres long, with two truss rails, six gantry arches with crane trolleys, and a hull half-plated in the cradle.
  - **Foundry:** a furnace drum ringed with lit slag ports, fed whole rocks through a funnel at the bow, with two stacks and radiator vanes.
  - **Supply depot:** a spindle with three racks of containers, fuel spheres at each end, and lit docking arms.
  - They are industrial and nobody's in particular; the owner's colours hang on them in lights. Two gun platforms and a picket guard each one, and the installation has two batteries of its own.
- **Wreck one** (bring its structure down, or breach its reactor) and it counts for no one for about two hours of war:
  - a **depot** gone no longer supplies the attacks within two lanes of it;
  - a **shipyard** gone makes second capital ships less likely and holding fleets slower to rebuild;
  - a **foundry** gone makes that side's holds recover slower.
- **What it pays:** the other power pays a bounty when you dock (about ¢5,000 to ¢8,000, more for higher-tier owners) and +1,000 standing or more. The owner takes 2,000 standing off you. Infamy too.
  - If you are on good terms with the owner, its guards leave you alone until you open fire.
  - In disable mode the gunner goes for the power plant first, to darken both batteries.
- **The powers raid each other** near the front, about once every half hour of war. Some raids succeed, and some are beaten off. Gateways are harder to raid.
- **Where you see it:**
  - On the maps, a wrecked asset's badge is crossed out in red.
  - The War tab's Strategic assets box lists what is wrecked and for how long.
  - Pick a system to see its installation, or how long its rebuild has left.
  - Wrecks, beaten-off raids and rebuilds come to you in the war news.
- **Sabotage contracts** on the Tarsis board, one on every board: wreck a named installation of the other side for the bounty, standing and a part.
- **Balance:** the war is unchanged, measured over 12 hours with the raids on. A battle every 13.4 minutes, defenders won 34 of 54, a front change every 36 minutes and a breach every 18.5.
- **Fixed:** a part won from a board contract crashed the receipt at the dock (since 0.23.0).
- **The Shipyard** (main menu, the website and the program of its own) has the three installations.
- **Multiplayer:** protocol 15, so everyone needs 0.26.0. Friends in a hosted game see the wrecks and rebuilds too.

## 0.25.1 (2026-11-30): Main menu and Shipyard

- **The Shipyard is on the main menu** of the app (Host a game, Join a game, Play solo, Shipyard). It shows every ship and station in the war in 3D: each one's design, its numbers in the game, the systems you can target, and true-scale line-ups by race or by class. The models are the game's own. **Main menu** (or F10, or Esc) takes you back.
- **A Main menu button in the game:** in Orders (Help), and at the station under Report a problem.
  - Leaving mid-sortie asks first, because what you have aboard isn't banked until you dock.
  - Hosts are asked first too, as before, because leaving ends the game for everyone.
  - F10 still works.
- The Shipyard is also still a program of its own (`Shipyard\Valkyrie Shipyard.exe`), and it's on the website.
- **Multiplayer:** protocol 14, unchanged, but the app checks versions, so everyone should update to 0.25.1 together.

## 0.25.0 (2026-11-30): A bigger war

- **150 systems**, up from 72. All the old systems keep their places, so saved wars carry over.
  - **The Crown** (north): the Reach front runs on past Elysian. Seraphine and Myrr worlds face Vorrakai war-houses and the Vashkar forge at Crownforge across two lanes. The Free Companies' Polestar sits at the top of the map.
  - **The heartlands:** the Dominion's yards and foundries in the east (Hammerfall, Forgeheart, Crucible, Yard's End), and the Concord's quiet worlds in the west (Reefheart, Tallyhall, Ledger, Seedvault).
  - **The Far Shore** (south): Pell and Dustborn have gone round the Old Void the long way and met again beyond it, at Brinkfall, Shorelight, Ash Gate and Sundown. Lastshore (Outer Collective) is at the bottom of the map.
  - New free worlds: Polestar, The Crossing, Farport, Halcyon, Galehaven and Lastshore. 136 relays now.
- **Jump lanes.** 274 lanes link the systems, and fleets only travel along them.
  - The war can reach a system only down a lane. It can pass through a free port or Elysian on the way, but never through the Old Void.
  - The map draws every lane; front lanes burn.
  - Your own drive jumps anywhere in its range as before, and now also **down any lane from where you are, however long**. Every system can be reached from Tarsis on a starter drive.
- **Gateways** (dotted rings on the map): 16 systems that hold the lanes behind them. They are fortified: their holds recover to 75% instead of 60%, and they defend better. Attackers want them more. When one falls, the news says the way is open.
- **Strategic assets** (Y, F and D badges on the map). Each power starts with 6 shipyards, 5 foundries and 10 supply depots, none of them in a capital, so all of them can change hands.
  - **Shipyards** build capital ships and holding fleets. Each one lost: second capital ships 5% less likely, holding fleets rebuilt 10% slower. Each one gained: the reverse.
  - **Foundries** arm the fleets. Each one lost: holds recover 12% slower, and battles fought while you are away go a little worse.
  - **Depots** supply attacks. An attack needs one of its side's depots, or a capital, within two lanes of the target. Supplied attacks come more often and bring a second capital ship more often. Unsupplied ones are rarer and likelier to fail.
  - Take a system and what is in it changes hands with it; the news says so.
- **The War tab** has a Strategic assets box: who holds how many, and what the losses are costing each side. Pick a system to see its lanes, its asset and whether it is a gateway.
- **Intelligence:** relays and network ships keep more reports, so they still have room for fleet and patrol reports on a map twice the size. The intelligence save is bigger too, about 2.3 MB.
- **Bigger maps:** the galaxy pane in the jump plot and the War tab map are larger. Relays and network ships show once you zoom in, so the whole galaxy stays readable.
- **War balance for the bigger map:** a defeat now costs 50–80 hold (was 45–75), and a won defence adds 12 (was 15). Measured over a 12-hour run:
  - a battle every ~13 minutes, and defenders win about two in three;
  - a system changes hands every 35–40 minutes, in all four theatres: the Crown, the Elysian Front, the Ashen Frontier and the Far Shore;
  - breaches and the cage are unchanged (one every ~19 minutes).
- **Multiplayer:** protocol 14, so everyone needs 0.25.0.

## 0.24.0 (2026-11-30): Lamplighters

- **Void-grown parts.** What you strip from fauna wrecks is grown, not built, and comes off under its own name. Four of them beat anything built of the same tier:
  - **Lamp-eye** (sensors): sees as well inside the cage as out of it. Every other sensor works at 70% in the deep void.
  - **Glow-lance** (maser): trips and burns a fifth harder.
  - **Gravity frill** (damping projector, from stalkers and Maws): grips 30% harder and reaches 60 km further.
  - **Lightless hide** (stealth skin): half as quiet again.

  The rest (fin muscle, void bladder, barb sacs, void hide, brood sac) work like ordinary 4th-tier parts. A void-grown part can be mended with an ordinary one of the same type and tier, but is never used up mending one. Nobody can fly a fauna's nerve-knot: it sells as scrap.
- **Lamp sacs.** A stalker carries one and a Maw three: the light they hunt by is the same light the wardens drink. Lamps are stripped first. Unused, the Orrin buy them for ¢500 each.
- **Relight the cage.** Take lamps to a warden's pylon. Where you arrive in its exclusion zone, it can be anywhere from 30 to 190 km away. Within 30 km of it, slow down and press **G**:
  - every lamp settles that warden by 5%;
  - the Orrin **Lamplighters** pay ¢900 a lamp when you dock.

  A stronger cage means fewer breaches, for everyone.
- **Give a Gate shard to a warden** (G twice, since there is no getting it back): that warden +40%, every other warden +8%, and +2,000 Concord standing, because the Seraphine notice.
- **The Elysian Gate** now hangs in the sky at Elysian: a broken ring of twelve obsidian arcs more than a thousand kilometres across, with an iris of eight blades round a core of violet light. It is a new Blender model, `models/static_gate.glb`. It wakes as the cage weakens: the weaker the wardens, the brighter its core.
- **Wardens show their strength:** a warden's pylon glows brighter as it mends and flares when you feed it.
- **Friends in a hosted game** now see the wardens and the Gate too. Before, only the host did.
- **Lamplighters' contracts** on the Tarsis board. In the void slot, every other pair of boards: pour 2–4 lamps into a named warden. The reward is a void-grown lamp-eye, gravity frill, lightless hide or glow-lance, on top of ¢1,200 a lamp.
- **Multiplayer:** protocol 13, so everyone needs 0.24.0.

## 0.23.0 (2026-11-27): The Tarsis board

- **The mission board rotates.** Every two hours of real time the Orrin post a fresh board at Tarsis, with a countdown to the next one. Every captain sees the same board, so friends in a hosted game can hunt the same target.
- **Seven contracts on each board:**
  - a **hunt** in each of five tiers, I to V. Tier I targets are 5th-tier ships within 9 light years; tier V targets are 2nd-tier or Apex ships anywhere. Each hunt is a named ship of a rotating race and class, at a real site in its home space, working for the power opposed to whoever posted it.
  - a **cull** in the Old Void: kill 4–6 fauna in one exclusion zone or deep system. Progress carries over between sorties.
  - an **operation**, alternating between two kinds: wreck 3–5 enemy ships at flash points, or make a clean tap of one of the enemy's relays (a military or strategic one, for more pay).
- **Conditions** roll on each hunt, making it harder and paying more:
  - **Wingmates:** one or two escorts fly with her.
  - **Up-armoured:** half as much structure again.
  - **Runs silent:** quiet and hard to find.
  - **Skittish:** she breaks off and jumps early.
  - **Swift bonus:** a quarter more if you finish within 20 minutes of launching.

  Capturing a hunt target pays half as much again, as before.
- **Rewards rotate too.** On top of the pay and standing, each contract carries one of:
  - a salvaged part from the target's own race
  - a Sanctuary seal or a Writ of plunder for your next sortie
  - two hours of the Orrin war wire
  - a cash bonus
- **Elite bounty of the week.** It runs Monday to Monday (UTC): an Apex or 2nd-tier destroyer or carrier with wingmates and armour, and the biggest purse on the board.
- **Taking contracts:**
  - A contract you have taken is honoured until you finish or drop it, even after the board moves on. It is marked "from an earlier board".
  - Three contracts at a time, standing orders included.
  - Hunt targets show on the map like any other contract, and the launch briefing lists board contracts aboard.
- **Standing orders:** the old hand-placed contracts stay below the board, unchanged.
- **Multiplayer:** protocol 12, so everyone needs 0.23.0.

## 0.22.0 (2026-11-27): Old Void, New Threats

- **A bigger galaxy:** 72 systems, up from 32.
  - Every race has two or three more systems. The Concord grows west and north, and the Dominion east and north.
  - Four new neutral worlds: Farhaven (Outer Collective), Lastlight (independent), Ironvale (Free Companies) and Sable (the Unaligned).
  - 58 relays now, and the front is much longer.
  - Every system can still be reached on a starter drive. All the old systems keep their places, so saved wars carry over.
- **The Old Void.** A dark about sixteen light years across in the south, where nobody can hold ground. Its skies have almost no stars.
  - Eight **Architect wardens** stand round it, each in its own exclusion zone, at First Fence, Pale Fence, Quietus, Sentinel Deep, Last Ward, Hush, Graveline and Lockstone. Together they are the cage.
  - Inside are five deep systems: Umbra, Stillwater, Nadir, Gloam, and the Hollow, where something the size of a moon is breathing in the dark.
- **Void fauna**, hostile to everyone, quiet, and they never run or surrender:
  - **motes**, hunting in shoals
  - **stalkers**, long eels with mandibles and spitting glands
  - **Maws**, leviathans with a gravity frill that holds you in place, which shed **brood**

  They live in every exclusion zone and deep system, and come back 15 minutes after you clear them. Inside the cage your sensors work at 70%. All of them are new Blender models: mote, stalker, Maw, brood and the warden pylon.
- **Breaches.** Every battle the war fights drains the wardens, because the waking Elysian Gate draws its power down the same network.
  - A weakened warden lets fauna **breach** into the inhabited system next door, where they attack its holding fleet. This happens about every 18 minutes of play, sooner as the cage weakens.
  - If the fauna win, the hold there drops 18–32% and the warden loses 4. No one gains ground, but the next attack finds the system weaker.
  - If the fleet wins, the warden gains 6.
  - Powers keep heavier fleets by a failing warden, and a warden below 40 flickers back very slowly.
  - Measured over 12-hour runs: fauna win about a third of breaches, and the cage drifts down slowly without collapsing.
- **Rewards.** The Orrin pay ¢1,000 to any captain present when a breach is shut. They also pay a bounty on every fauna kill: ¢150 a mote, ¢600 a stalker, ¢4,000 a Maw. A kill in an exclusion zone lets that warden settle.
- **Where to see it:**
  - Breaches are public news, carried like any other report. The wire and the Orrin traders bring them to Tarsis.
  - The map shows the dark, the cage, each warden's percentage, and breaches (BREACH, SHUT or OVERRUN).
  - The War tab has a **cage** panel.
- **War balance on the bigger map** (12-hour runs):
  - a battle every ~14 minutes, and defenders win ~60%;
  - a system changes hands every 40–60 minutes of play.
  - Holds now recover by themselves only up to 60%.
- Multiplayer protocol 11: everyone needs 0.22.0.

## 0.21.0 (2026-11-25): a second sortie, and a war that moves

- **Second sortie (relays)**, a new tutorial at the station. It takes you to the nearest relay that will talk to you:
  1. See how old your picture of the war is in the War tab.
  2. Jump to the relay and sync with it.
  3. Watch the map catch up.
  4. Tap the relay for what it keeps back.
  5. Sell that to the Orrin broker at Tarsis.

  It pays ¢300. Like the first sortie, you can skip, end or replay it.
- **Relays and neutral captains.** A power's relays, star carriers, couriers, pickets and construction ships now leave a captain in good standing (Neutral or better, not provoked) alone. Contacts label them *Neutral*, not *Ally*.
  - At Neutral, relays share public news only: who holds what, the battles, and the relays.
  - From Known (1,000 standing), they share everything.
  - Below Known you can tap them. The Target window offers **Tap relay** on any relay that won't share everything.
- **The Orrin war wire** (War tab, ¢200 for an hour of flying):
  - Five Orrin correspondents' cutters watch the front and race home to Tarsis with whatever flares up, including fleets they see massing.
  - Subscribers hear it as soon as a cutter docks, docked or anywhere in the Tarsis system. Everyone else gets it from the free port ten minutes later.
  - In long test runs a subscriber's first word of a battle came a median 6½ minutes after it started (often during the massing). Without the wire it was 16½ minutes.
- **Orrin traders** now swap public news with every relay they pass, so Tarsis hears of every battle. There are four traders now.
- **The front moves.** The numbers were checked in 12-hour runs of the real game. Before this version no system changed hands in eight hours.
  - Holds recover by themselves only up to 70%, at a quarter point a minute. Higher than that takes won defences, which now add 15, not 25.
  - A defeat costs 45 to 75.
  - Attackers go for the systems their reports say are weakest, and more often bring a second capital ship.
  - A defending command sends its reserve only to a battle where its side is outnumbered.
  - Results: a battle about every 15 minutes of play, and defenders win about 6 in 10. A system changes hands about once every 80 minutes of play, more often in the first hours of a contested system.
- **Faster network.** Battle results now count as urgent news for couriers and star carriers, and star carriers fly faster (85 s a hop plus 10 s a light year).
- **The Orrin broker** buys real intelligence: fleets ¢300, Remnants ¢400, network ships ¢45 and holding fleets ¢30 each, scaled by freshness and trust. Installations are public news and are worth nothing now. A clean tap typically sells for ¢900–1,800.
- Tapping odds are unchanged. Silent, for 45 seconds, the chance of being caught is:
  - local relay: 7%
  - regional: 10%
  - military: 16%
  - strategic: 18%

  Loud, it is 36–74%.
- Every tuning number now lives in one `BAL` table in the source.
- Network protocol 10, unchanged.

## 0.20.1 (2026-11-25): problem reports are live

- **Report a problem** (in Orders and at the station) now sends the report straight to the developer through the
  game's Formspree form. Save as a file and Copy still work, and nothing is sent unless you press Send report.
- If you put an email address in the name box, it becomes the reply-to address, so the developer can write back.
- If a report can't be sent, the dialog says why (Formspree's own message, or no connection).
- Network protocol 10, unchanged: 0.20.0 and 0.20.1 can play together.

## 0.20.0 (2026-11-24): builders, spies, and fleets you can see coming

- **Relays are built.** Every ten minutes or so each power's high command picks one project:
  - rebuild a destroyed relay (destroyed relays no longer reappear on their own);
  - raise a listening post at the Elysian Gate, a military relay over the dead star that whoever loses a battle there loses with it;
  - upgrade a front-line local relay to military, while it has fewer than four military relays;
  - upgrade a local relay to regional where no hub is within three hops.

  A construction ship (Tessari for the Concord, Krell for the Dominion) flies out from the nearest strategic relay and builds for five minutes. Destroy it and the project fails. An upgraded relay brings its ships: a courier for a military relay, a star carrier for a regional one.
- **Pay for one yourself.** At the War tab, pick a system of a power that trusts you (Trusted, 3,000 standing):
  - local → military, ¢50,000
  - local → regional, ¢40,000
  - rebuild, ¢25,000
  - an Elysian listening post, ¢80,000

  Their construction ship does the work, and when it is built you gain 1,500 standing. Lose the ship and the money is gone.
- **Leaks.** Myrr guild brokers at Descant sell Concord reports to the Dominion, and Dustborn cells at Cinderhome pass Dominion reports to the Concord, every ten to twenty minutes. Each leak is carried by a blockade runner you can intercept. Leaked reports arrive marked as leaks.
- **Tap a relay.** Target a relay of a power that won't talk to you, press **Tap relay**, and stay within 80 km for 45 seconds. Running Silent makes it far less likely they notice. Bigger relays watch harder. If they catch you, every gun of theirs there turns on you and standing drops. A clean tap copies everything the relay holds.
- **Plant a false report** in a relay you have just tapped: tell them a front system of the other side is strongly or barely held. The lie spreads through their network like any report and steers where they attack next, until a true report overtakes it (about half an hour).
- **The Orrin broker** at Tarsis (War tab) buys your reports on either power: fleets, holding fleets, network ships, relays and Remnants. Fresh reports pay more, and anything tapped or pulled from a data core pays half again.
- **Attack fleets mass where you can see them.** For four minutes before a flash point, the attackers' capital groups and escorts gather in one of their systems next to the target, at its picket or in its rock field. Fly in and you'll see them. Break their capital ships and the attack never comes; kill escorts and they don't arrive.
- **The Orrin traders are real ships** (Ilk-built freighters) you can meet in any system they pass through. They are neutral until fired on.
- **Friends keep their picture.** In a hosted game the host saves each friend's intelligence by captain name, and gives it back when they rejoin, even after the host restarts.
- Network protocol 10: everyone needs 0.20.0 to play together.

## 0.19.0 (2026-11-24): nothing is known until it is carried

- **Information travels like cargo.** Every relay station, star carrier, picket, courier, trader and captain keeps
  its own intelligence database. A record is what one observer saw at one moment: who held a system and how firmly,
  a battle and its result, a fleet massing, a holding fleet's size, a relay up or down, an enemy carrier or picket
  sighted. Records move only when two holders meet, newest wins (a doubtful report counts as ten minutes older), and
  nothing is ever broadcast. Each record keeps when it was first seen, when last confirmed, who saw it, how many hands
  it has passed through, whether it has been passed on, and how far to trust it.
- **27 relay stations**, one in every system the two powers hold, each a real station you can fly to (and shoot):
  - **Local** (11): connects its own system; sync only at the relay itself.
  - **Regional** (6): Ilkmere, Hearthfall, Descant; Graelhold, Cinderhome, Ascendancy. Each runs a regional star
    carrier round the local relays near it.
  - **Strategic** (4): Lattice Throne, Choir's Veil; Vorrak Prime, Vashkar March. High command, linked by long-haul
    star carriers; pickets are built here.
  - **Military** (6): Radiance, Spindrift, Lanternrest; Rampart, Veyr, Slagreach. Pickets report here first, a courier
    rides anything urgent to high command, and they can order reinforcements.
  - The free ports (Tarsis, Brasshold, Driftmark, Meridian) trade public news only, carried by two Orrin traders.
- **Ships of the networks**, each a real ship that moves system to system on its own: 8 long-haul and 6 regional star
  carriers, 6 couriers, 9 pickets. They avoid enemy space and battles where they can, can be intercepted on the way,
  and turn up in front of you. A destroyed one loses everything it carried; strip its wreck and you get its data core.
  Lost ships are rebuilt at their home relay after 10 to 20 minutes.
- **Pickets** sit in the other side's border systems, watching. When they see something urgent (above all a fleet
  massing for an attack) they run for the nearest military relay at once.
- **It changes the war.** Attacks now mass for four minutes in a neighbouring system first. A defender brings a
  second capital group at the start only if its command already heard about the massing fleet; otherwise the second
  group comes only when a battle report reaches one of its strategic or military relays, and then has to fly there.
  Attackers choose targets by what their own command believes each system's hold to be. A side whose network is in
  pieces wins fewer of the battles fought while you are away. A captured relay hands its whole database to the side
  that took it.
- **Your own picture.** Your map and the War tab show what you know, never the truth: who holds each system as last
  reported, with how old that is and who said so; battles as reported (BATTLE or WRECKS, with their age); relays by
  type; network ships seen. Old news is drawn dashed and faded. Comms only announces a battle or a change of hands
  when you see it yourself or a report reaches you.
- **The War tab** adds an Intelligence table of every record you hold, marked **Observed**, **Recent**,
  **Outdated**, **Historical** or **Unconfirmed**, with age, source, hands and trust; and the relay networks as far as
  you know them. Old records are kept, never deleted.
- **Syncing is automatic.** Fly into range of a relay of a power that trusts you (standing 0 or better) and you swap
  reports; they pay in standing for news of the other side (up to +150 a visit). Docking at Tarsis swaps public news.
- In a hosted game each captain has their own picture, kept by the host and sent to them alone.
- Network protocol 9: everyone needs 0.19.0 to play together.

## 0.18.0 (2026-11-24): a galaxy at war

- **32 systems instead of five.** Every race has its own territory: two to four systems each, one of them a
  capital that never falls. There are neutral systems too: Tarsis, the Free Companies at Brasshold, the Outer
  Collective at Driftmark and independent Meridian. The Elysian Gate's dead star is in the north, held by no one.
  All 32 can be reached from Tarsis on the Magpie's starting 6.5 ly drive, a few hops at a time.
- **The front moves.** Flash points now burn wherever Concord space meets Dominion space, not at four fixed
  places. Every system has a hold. A battle the defenders win shores it up; one they lose knocks it down, and at
  zero the system changes hands, to the race whose space the attack came from, with a new holding fleet. A side
  that has lost ground brings its second capital ship more often.
- **You can push it.** Fight with a side at a flash point, or wreck a system's holding fleet: each holding ship
  lost costs that system 12% of its hold. Holding fleets rebuild eight minutes after the last one goes.
- **The war goes on while you are away**: another battle somewhere on the front for every twenty minutes, up to
  ten. When you launch, comms tells you what changed hands.
- **The three great fronts** from the lore are on the map: the Ashen Frontier, where the Dominion is winning; the
  Elysian Front round the Gate, where flash points wake the Remnants more often; and the Celestial Reach, where
  the Seraphine keep their best ships.
- **A new galaxy map**: each race's space tinted in its colour, the front line burning between the two powers,
  capitals marked. Drag to pan, scroll or use the buttons to zoom. Pick a system to see who holds it, its hold,
  what it borders and its holding fleet.
- **A War tab at the station**: the same map, how many systems each race holds (and how that has changed), and
  news from the front. The station board tells you when systems have changed hands since you last looked.
- In a hosted game everyone sees the host's war. Network protocol 8: everyone needs 0.18.0 to play together.

## 0.17.0 (2026-11-23): a clearer first flight, dropped links, better reports

- **The first sortie brings the cockpit in a few windows at a time.** Finding her shows only the scanner,
  contacts, comms and the speed and sensor orders. The Target window and gunnery orders arrive when you go after
  her, your own systems when she starts shooting back, and the rest after that. Each new window is outlined for a
  moment, and the tutorial card says in a line what it is for. Ending or finishing the tutorial shows everything;
  free flight and multiplayer are unchanged.
- **Seen: how old your picture of a ship is**, now up front. The Target window leads with it in big type, with how
  far she has moved at her last speed since that light left her. The box around her in the view carries it, and
  Contacts has a new **Seen** column. Blue is fresh, yellow is 3 s or older, red is 10 s or older or a lost track.
- **Dropped connections.** If a friend's link drops mid-sortie, the host holds their ship for 90 seconds and the
  friend's game reconnects by itself (it tries every few seconds), back in the same ship with the same orders.
  If they don't return in time their ship goes home. Friends waiting at the station see the host come back after
  the host closes and reopens the game. Tested: drop and rejoin, orders after rejoining, the grace running out,
  the host leaving and returning.
- **Problem reports.**
  - The game keeps the end of its log in the browser's storage, so a report made after a crash includes the session that crashed.
  - A start-up that never draws its first frame is noticed next time: the station says so and offers a report.
  - After two failed start-ups in a row, the game starts with safe graphics (smaller planet maps and the older planets) until a start-up works.
  - In the app, reports also include the app's own log of crashes it saw from outside the game page (graphics process, game page, freezes).
  - The report dialog now says plainly what a report contains, what it never contains and where it goes, and has a box to leave captain names out.
- **The app** moved from Electron 33 to Electron 45 (a current Chromium, with the security fixes since). Its build
  tools were updated too: `npm audit` reports no known vulnerabilities. The app also turns off Electron features
  it does not use (running as plain Node, Node options, the debugger port) and only loads its own packed files.
- **What's new** at the station shows this list once after an update; **CHANGELOG.md** has every version.
- **Packaging:** SHA-256 fingerprints of the downloads (SHA256SUMS.txt), the code-signing warning and how to get
  past it explained in Start here and Read me, copyright and description in the exe's properties, and a fix for
  the Read me repeating its last line.
- Network protocol 7: everyone needs 0.17.0 to play together.

## 0.16.2 (2026-11-23): set your own Follow distance

Next to Follow in the Target window there is a box: type any
distance in km (0.4, 3, 250...) and press Enter. Follow then holds you that far off her. Leave it blank for automatic
(just inside gun range, as before). It is kept with your career, and works for friends in a hosted game too.

## 0.16.1 (2026-11-23): Windows black-screen fix

- on Windows the app went black on Host or Solo: the planet painter's shader took the graphics
  driver over 45 seconds to compile. Its noise now comes from a small 3D texture, and each planet type has its own
  shader; on an RTX 3080 Ti each compiles in under 0.2 s.

## 0.16.0 (2026-11-23): new skies

- **Planets are painted on the graphics card** when you arrive, at 2048 by 1024, and drawn with their own lighting:
  a soft day/night line, relief you can see in the low sun, sun glint on oceans, clouds that drift and throw shadows,
  city lights on the night side of Tarsis II, glowing cracks and seas on the lava worlds, red-brown cracks on the ice
  worlds, crater fields on the rocky ones, storms and shearing bands on the gas giants, and a thin atmosphere at the
  rim. Rings have gaps, are shadowed by their planet and shadow it in turn. The maps are freed when you leave a system.
- **The star** has a streaming corona and lens streaks, and faint lens ghosts when it is on screen (hidden when a
  planet or a rock is in the way).
- **The galaxy:** a warm core, red and teal glowing gas along the band, dark dust lanes and filaments, distant
  galaxies as small smudges, and many more faint stars.
- **Asteroids from Blender:** a new set of 14 rocks (eight big, six small) with craters, rims and baked regolith
  replaces the old noise rocks. Each field keeps its tint. The model is `models\Asteroids\static_rocks.glb`; the
  scene is `static_rocks.blend` next to it, and the script is `source\blender\tarsis\asteroids.py`.
- Multiplayer protocol 6, unchanged. Everyone should still update to 0.16.2 so you all see the same skies.

## 0.15.1 (2026-11-23): the new Tarsis Ring

- Tarsis Ring rebuilt in Blender as a fortified free port (bastions, gun turrets, a turning habitat ring,
  21 lights): `models\Tarsis Ring`.

## 0.15.0 (2026-11-23): the shard rings, and infamy

- **A Gate shard aboard rings on every jump**, fitted or in the hold, and the apex powers hear it. Resonance (shown
  in the Ship window) climbs about 22% a jump and slowly with time in space; docking at the Ring halves it, and a shard
  left in your stores does not ring. After each jump, the louder it is, the likelier someone follows (about 20 to 45
  seconds later):
  - **Seraphine Wardens** hail first, with a 30-second answer box on screen: **Hand it over** (Concord standing
    +2,500, they leave, and a worn Myrr loaner jump drive goes in its socket so you are not stranded) or **Refuse**
    (they attack). Firing on them is also an answer.
  - **A Vorrakai hunt** does not hail. If they wreck you while they are still in the fight, they cut the shard out of
    the wreck before the tug arrives.
  - The party grows with the resonance, from a picket and a frigate up to a destroyer with escorts. The shard
    ignores 65% of their damping, so jumping clear is usually possible.
- **Three buyers at the Ring** (top of the Missions tab while you own a shard): the Seraphine Envoy (¢60,000 and
  +3,000 Concord standing), a Vorrakai broker (¢120,000, +3,000 Dominion, −1,500 Concord) and a Myrr guild factor
  (¢180,000, no standing either way: nobody will know).
- **Infamy** (top of the station): kills and captures add to it, more for bigger and higher-tier ships; a Remnant
  brought down adds 30 and a beaten hunt 10 to 12. Ranks: Nobody, Noticed (15), Notorious (50), Feared (120),
  Dreaded (250), Legend (500).
- **Ships talk on COMMS** when they engage you, when they are losing and when they strike. Each race has its own
  voice: Vorrakai arrogant, Grael by-the-book, Vashkar engineers, Krell miners, Dustborn bitter salvagers, Seraphine
  serene and condescending, Myrr precise, Ilk transactional, Tessari practical, Pell young and nervous. Whether they
  sneer or beg depends on their class, their tier against your guns, their race's temper and your infamy. Until you
  are Notorious they call you "salvager" or "scrap-picker"; after that they know your ship's name.
- **Fear changes fights:** a ship that is scared of you starts with less nerve and strikes sooner.
- Multiplayer protocol 6: everyone needs 0.15.0.

## 0.14.0 (2026-11-22): the Remnants

- **Some flash points now have a Remnant lying between the fleets**: a First Architect machine from the lore, a dark
  octahedral lattice with four lance blades, an eye, a damping ring and two great rings turning around it. About half of
  all flash points have one.
- **It is dormant, and it drinks.** Every shot fired near it and every ship that dies feeds it, and it charges slowly
  on its own while the war is there (the same way the war is waking the Elysian Gate). Its charge shows in the Target
  window and the contacts list; sensors warn at about 35%, 70% and 90%. Shooting it while it sleeps feeds it too: on the
  Disable rules the gunner holds fire on it.
- **Filled, it wakes.** Its plates open and the light comes through, its damping field comes up (no one jumps out near
  it) and its four lance nodes burn whatever is loudest within 280 km: Concord, Dominion or you. A lance burns through
  up to three systems. Run silent and slow and it may pass you over; you get a warning, and a couple of seconds, when it
  turns on you.
- **Both fleets turn on it.** Masers do not trip Architect work. Its Heart and the Gate shard are warded while its lance
  nodes stand, and damaged nodes re-knit unless destroyed outright: bring all four down and it collapses. Sometimes the
  fleets win; sometimes it burns them and goes quiet again, and is still there.
- **The prize: the Gate shard**, cut from the wreck: a jump drive with 40% more range that **ignores 65% of any damping
  field**. The wreck also gives Architect lances (masers that trip and burn 30% harder), an Architect eye (sensors),
  the Stillness ring (damping projector) and lattice plate (armour). On the Magpie they hang as the actual pieces.
  An ordinary part of the same type and tier can mend an Architect one; an Architect part is never used up mending an
  ordinary one.
- Unwatched, a Remnant still wakes in the background, and ops reports the gravimetric spike from wherever you are.
- Multiplayer protocol 5: everyone needs 0.14.0.

## 0.13.0 (2026-11-22): every ship redesigned, and the bridge decides your hull

- **All 55 ship models are new**, built to the ship style guide (in the project: "Ship style guide") and the setting
  lore. The old models were the game's box-and-cylinder shapes with detail painted on; these are designed hulls:
  - Dominion: the Vashkar build its hardware, so the Grael (slab-armoured bastions, a troop carrier with drop pods),
    Krell (mining rigs, an excavator, an ore hauler) and Dustborn (patched and stripped cast-offs, a broken white ring
    painted over Dominion marks) all fly Vashkar-pattern hulls. The Vorrakai are black armour with red light leaking
    from the seams: blades, talons and dreadnoughts.
  - Concord: every member builds its own way. Pell tank stacks and troop drums, Tessari work ships with torch-arms
    and farm drums, Ilk needles carrying other races' parts, Myrr crystal (the destroyer is a tuning fork), and the
    Seraphine: pearl daggers with gold feather wings, a halo carrier and a caged-core capital.
  - Every targetable system is a real part in the right place, so called shots hit what you see.
- **Bridges are a part now, and the bridge you fit decides your hull.** Strip a bridge from a picket, frigate,
  destroyer or carrier (a capital's only sells) and fit it: you fly that ship's hull at full size. Bigger hulls are
  tougher (destroyer +45% hull, carrier +60%) and hold more (+3 and +5 bays) but are slower, turn worse and are easier
  to spot; a picket hull is the reverse. A higher-tier bridge brings a sharper crew: 6% tighter gunnery and better
  tracking per tier. The human bridge keeps the Magpie-class cutter.
- **Fitted parts are the actual pieces cut from their makers' models**, on the classic cutter and on alien hulls
  alike; a slot fitted with a human part keeps that hull's own system.
- **Name your ship** at the top of the Fitting bay. "Magpie" is now the class.
- **Network protocol 4:** host and friends need 0.13.0.

## 0.12.2 (2026-11-22): first sortie, part comparison, bug reports

- **First sortie (tutorial).** Play solo and press **First sortie** at the station (new captains are offered it in
  the Captain's notes). Eight steps against a lone Dustborn deserter near the ring: undock, find her, go quiet and close
  in, call a shot on her power, make her strike, strip her, take it home, refit. Each step finishes when you do it, the
  buttons it means light up, and it can be skipped, ended or replayed. No standing changes; ¢500 when you finish.
- **Part comparison in the Fitting bay.** Every part in stores shows its numbers next to the fitted part's (damage,
  reload, range, sensor quality, jump range, tear risk and so on, from the same formulas the ship flies with), marked
  better or worse, plus who made it, exactly what it takes to restore it, and what it is worth.
- **Report a problem** (in Orders and at the station): say what went wrong and press Send. The report carries the
  game's own flight recorder (errors, network events, frame times), the version, the multiplayer state and the
  graphics card, and the player can read all of it first. If the game hits an error it offers a report by itself.
  Reports go through a Formspree form, so the address they arrive at is never in the game. Until the form is set up,
  Send is replaced by Save as a file and Copy.
- **Polish:** version and network protocol shown in Orders, at the station and on the report; `Start here.html` works
  offline (fonts built in), has a Hosting section (Tailscale or playit.gg) and proper table headers;
  `THIRD-PARTY-NOTICES.txt` lists the licences for three.js, Electron and the fonts; the gunner now says "She has
  struck. Holding fire" instead of "No target with a track" over a beaten ship.

## 0.12.1 (2026-11-20): strike craft fixed

- **Your gunner now fights strike craft on its own.** Before, it only shot the ship you had selected, so a carrier's
  craft could pick the Magpie apart (in testing: dead in about 70 seconds, no craft hit). Now the maser pulses at any
  hostile craft in reach, whatever you have selected, while the railgun stays on your target. Same test: alive after
  three minutes with every craft shot down.
- **Craft masers are light weapons now:** a hit trips the system it strikes for one second, instead of five, and no
  longer shuts down the power buses behind it (which kept both your guns dark).
- **A fitted point-defence turret reaches craft where they circle** (about 23 km, at reduced odds), not just missiles.

## 0.12.0 (2026-11-19): clearer controls and easier joining

- **The key guide is rewritten** in the game (How it works), in the friends' `Read me.txt` and in `Start here.html`:
  grouped by flying, chasing, sensors, gunnery, salvage and view, with what each key actually does (what Silent,
  Active and Ping change, what each gunnery rule lets your gunner do, when a micro-jump works, that 1 is Stop and also
  breaks off a chase).
- **Test connection** on the Join screen checks the host before joining and says exactly what's wrong: wrong name,
  no answer (asleep, wrong network or firewall), PC answered but nobody hosting, can't reach that network, not a
  Valkyrie server, different versions, game full, or host not in the game yet. Join runs the same check.
- **The host's station screen** shows the server status (running, captains aboard, accepting players, version), each
  address with a **Copy address** button, and **Copy join details**: the address, version and steps, ready to paste
  into a message.
- Hosts now answer a small status page (`/valk-status`) so the test can see the version, the host and the head count.

## 0.11.1 (2026-11-19): Follow toggle

The Target window has a **Follow** button under the track bar. Press it (or P) and
the helm closes on your target and holds at gun range; it lights up and shows the distance it is holding. Press it
again (or P) to break off at your current speed. It works for friends in multiplayer too.

## 0.11.0 (2026-11-19): Blender models

- **Every ship has a Blender model.** All ten races' pickets, frigates, destroyers, carriers and strike craft, both
  capitals, Tarsis Ring, the Vashkar fleet base and its PDS guns: 55 models. Same designs as before, now with
  chamfered edges, smooth organic hulls, baked shading and each race's own skin (lit window runs, circuits, rust and
  hazard paint, coral, hide, crystal, filigree, red veins). Systems are still separate parts that scorch and blow off.
- **Where they show.** In `Valkyrie Host.exe`, the friends' `Valkyrie.exe`, the browser version through the server,
  and the web version. Opening `play\Valkyrie Space Prototype.html` straight from the file can't load them (browsers
  block that), so it shows the built-in models. Each model loads the first time that ship appears; ships switch over
  as it arrives.
- **The files.** `models` holds each race's `.glb` (what the game loads) and `.blend` (open in Blender to edit; the
  procedural materials are kept inside). Comparison sheets are in `docs\models`, and `docs\shipyard\Valkyrie
  Shipyard.html` has a switch between the Blender and original models. See `models\About these models.txt`.
- **The Magpie** (your ship) keeps its built-in model, because it is put together from the parts you fit.

## 0.10.0 (2026-11-19): the cockpit

- **Elite Dangerous layout, EVE Online glass.** Amber holographic text on smoked glass with cut corners. Amber is the
  interface, cyan is you and your allies, red is hostile, violet is damping fields. Pictures are in `docs\cockpit`.
- **Windows.** Contacts and Navigation (tabs) and Comms on the left; Systems on the right; a console of Target,
  Scanner and Ship along the bottom, with Orders beneath. Drag any window by its title bar, collapse it with –,
  and it stays where you put it next time. **Reset layout** (in Orders) puts everything back. Side windows lean in
  like Elite's panels. On small screens the windows lock into a compact layout.
- **Overview.** Every contact in one table, nearest first: stance mark, name, type, range and state (charging,
  spooling, field, wreck, ally). Click a row to target.
- **Scanner.** Elite's ellipse, ship-relative with ahead at the top. Stalks show height; filled marks are above you,
  hollow ones below. Wheel or −/+ changes the range; click a mark to target it.
- **Holograms.** The target is drawn in light, as seen from your ship, with each system coloured by its state and
  destroyed ones gone. Your own ship shows in cyan with its systems as coloured points.
- **Throttle, navigation, station.** A throttle bar beside the scanner; a Navigation tab listing every place in the
  system (flash points included); the station as Elite-style services down the left; the map, launcher and the
  friends' Start here page in the same colours. Allies in the view are small cyan marks, named only up close.

## 0.9.0 (2026-11-19): capital ships and flash points

- **Two capital ships, one per apex species.** The Seraphine Lattice cathedral and the Vorrakai dreadnought, each
  12 km long, with four gun batteries (the aft pair on the aft bus), missiles, heavy point defence, a hangar of strike
  craft and a damping field about 240 km across. Their systems are armoured to match, so they take minutes to bring down.
- **Flash points.** Four border sites (Kessan Gap, Ilkmere Verge, March Frontier, Veil Breach) where the war flares
  up, one at a time. Each side brings one or two capitals, never more, and every capital brings an escort group of a
  destroyer, two frigates and a picket from its side's races. The comms announce it; the map marks it.
- **Fleets fight each other.** Concord and Dominion ships target, shoot, launch missiles and craft, and shoot down
  each other's missiles. Ships finish off or chase down the broken, and the beaten side runs for it.
- **Your side.** A side that trusts you at least as much as the other (and isn't negative) treats you as an ally:
  its ships are tagged green and leave you alone. The other side shoots at you as well as its real enemy. Fire on an
  ally and that side turns on you. Standing with the winner rises if you were there and on their side.
- **Wreck fields.** The beaten fleet's wrecks stay for salvage until the victors move on; then the war moves to
  another flash point. With nobody present, battles are fought in the background, a round at a time.
- `tests/space-v9-*.js` cover the battles, the background war, multiplayer and the station notice.

## 0.8.0 (2026-11-18): the shipyard

- **Every race rebuilt, every class distinct.** Each of the ten races now builds its own picket, frigate, destroyer,
  carrier and strike craft, with the same look as before in more detail. Pickets carry a long sensor spar; destroyers
  a prow ram, belt armour and heavier guns; carriers a lit recovery bay. Pictures of every race are in `docs\shipyard`.
- **Systems you can see and break.** Every system you can target (bridge, sensors, guns, missiles, point defence,
  reactor, jump drive, drive, damper, hangar, buses) is a separate part of the model, built where the hit model puts
  it. Below 40% it goes scorched black; destroyed, it blows off the hull; stripped, it is gone.
- **Stations too.** Tarsis Ring, the Vashkar base at the Anchorage and its PDS guns were rebuilt the same way.
- **Salvaged parts match.** An alien part fitted to the Magpie is now the same part its makers bolt on their own ships.

## 0.7.0 (2026-11-18)

- **Chase a ship.** Left-click her and the helm closes to gun range and holds there. Press 4 to swing round under
  her stern at flank, V to keep after her while jinking across incoming slugs, 1 to break off. P chases your current target.
- **Salvage runs.** Left-click a wreck: the Magpie flies over, slows and strips her. Shift + right-click more wrecks to
  queue them; the run ends when the queue is empty or the hold is full.
- **Stars and planets are places.** In the jump plot, pick "Fly close to" a star or a planet (or click it on the system map).
  You arrive at a close pass of the star or in low orbit, and the body fills the sky. Gravity wells damp wormholes like a
  projector: about 0.28 at a star's corona and 0.19 in low orbit, so leaving carries tear risk. The Ring's tugs keep its corridor calm.
- **A Frankenstein ship.** Every alien part you fit is drawn on the Magpie in its makers' style: Krell flesh, Seraphine gold
  crystal, Vorrakai black blades, and so on.
- **Shipwright commissions and transmog.** At Trusted rank each power offers a commission (the Flesh-Wright in Kessan b's
  well for the Concord, the Coral Wright above Ilkmere a for the Dominion). Complete one and the fitting bay lets you restyle
  any slot in that power's looks, or human ones, as long as you have salvaged that look for that slot before. Looks only.

## 0.6.0 (2026-11-17)

The oldest friends zip still on the drive. Its notes were not kept.
