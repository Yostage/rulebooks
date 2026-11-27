/* Chaos in the Old World — rules content.
   Source: Chaos in the Old World rulebook (Fantasy Flight Games, 2009; © Games Workshop).
   Base game only (no Horned Rat expansion). Rules text is adapted/summarized from the
   publisher's rulebook.
   Block types understood by the renderer (see app.js):
   p, h, ul, ol, steps, dl, table, note, example, faq, icons, divider */

Rulebooks.register({
  id: "cotow",
  title: "Chaos in the Old World",
  fullTitle: "Chaos in the Old World",
  tagline: "Four Ruinous Powers vie to corrupt the Old World, for 3–4 players",
  accent: "#6a3d9a",
  theme: { "--accent-ink": "#482868" },
  cover: "✷",
  imgBase: "assets/img/cotow/",
  glyphs: {
    khorne: "khorne.png",
    nurgle: "nurgle.png",
    tzeentch: "tzeentch.png",
    slaanesh: "slaanesh.png",
    event: "event.png",
    hero: "hero.png",
    noble: "noble.png",
    peasant: "peasant.png",
    skaven: "skaven.png",
    warpstone: "warpstone.png",
    comet: "comet.png",
    magic: "magic.png",
    "dial-counter": "dial-counter.png",
  },
  meta: [
    { label: "Players", value: "3–4" },
    { label: "Time", value: "1–2 hours" },
    { label: "Ages", value: "13+" },
    { label: "Designer", value: "Eric M. Lang" },
    { label: "Publisher", value: "Fantasy Flight Games" },
  ],
  blurb:
    "Each player is one of the four Ruinous Powers of Chaos — Khorne, Nurgle, Tzeentch, or Slaanesh — summoning cultists, warriors, and Greater Daemons to corrupt, dominate, and ruin the Old World. Win by victory points or by advancing your own Threat dial… but if the Old World holds out long enough, every god loses.",

  chapters: [
    /* ---------------------------------------------------------------- */
    {
      id: "intro",
      title: "Introduction",
      sections: [
        {
          id: "object",
          title: "Welcome to the Old World",
          summary: "The Ruinous Powers, and the two roads to victory.",
          blocks: [
            { t: "p", html: "In Warhammer's Old World, four Ruinous Powers — the gods of Chaos — have held sway for uncounted millennia. But even as they play their Great Game, the Old World resists their depredations with staunch resolve and mighty heroes." },
            { t: "icons", items: [
              { img: "khorne.png", term: "Khorne", def: "The Blood God, the Skulltaker, lusts for death and battle, delighting in fury and slaughter, rage and butchery." },
              { img: "nurgle.png", term: "Nurgle", def: "The Plaguelord, the Father of Corruption, luxuriates in filth and disease, spreading a tide of pus and pestilence across the land." },
              { img: "tzeentch.png", term: "Tzeentch", def: "The Changer of Ways, the Great Conspirator, architect of the fate of the universe, weaving strands of confusion and manipulation." },
              { img: "slaanesh.png", term: "Slaanesh", def: "The Prince of Pleasure and Pain, the Lord of Temptations, luring even the most steadfast to every seduction and excess." },
            ] },
            { t: "p", html: "Each player takes the role of one Ruinous Power (also called a Chaos Power, a Power, or a god), fighting to corrupt, dominate, or destroy the Old World." },
            { t: "note", variant: "golden", title: "Two roads to victory", text: "• <strong>Victory points.</strong> All four Powers score VP for corrupting and dominating the regions of the Old World. If any Power has <strong>50 VP</strong> at the end of a round, the game ends.<br>• <strong>Threat dial.</strong> Each Power has its own way of imposing its Threat on the Old World — Khorne kills, Tzeentch infests regions of magic and warpstone, and so on. Each Power advances its dial (one unit of advancement is a <strong>tick</strong>); turn it far enough and you win." },
            { t: "note", variant: "warn", title: "The Old World can win", text: "If no Power has won by the time the Old World deck runs out, the Old World is the victor and <strong>all four Ruinous Powers lose</strong>. See <a href=\"#/cotow/game-end\">Check for Game End</a>." },
          ],
        },
        {
          id: "components",
          title: "Components",
          summary: "What's in the box.",
          blocks: [
            { t: "ul", items: [
              "1 game board, 4 Threat dials (one per Power), 4 sets of two-part plastic connectors",
              "4 Power sheets (one per Power)",
              "196 cardboard tokens: 4 power markers, 4 victory point markers, 16 dial advancement counters, 116 corruption tokens (29 per Power), and 56 Old World tokens (6 Event, 4 Hero, 6 Noble, 20 Peasant, 6 Skaven, 14 Warpstone)",
              "149 cards: 96 Chaos cards (24 per Power), 20 upgrade cards (5 per Power), 5 ruination cards, 28 Old World cards",
              "5 dice",
              "45 plastic followers (see <a href=\"#/cotow/followers\">Followers</a>)",
            ] },
            { t: "note", variant: "note", title: "Attaching the Threat dials", text: "Before your first game, push one half of a connector pair through the board and the other through the dial, then press the halves together. Once attached, don't remove the dials. Put them in the right places: <strong>Khorne on top, Nurgle to the right, Tzeentch on the bottom, Slaanesh to the left</strong>." },
            { t: "h", text: "Unlimited supplies" },
            { t: "p", html: "If dial advancement counters, corruption tokens, or dice run out, substitute anything convenient (coins, or reroll and remember results) — these supplies are unlimited. <strong>Old World tokens are not:</strong> their quantities are deliberately fixed. If a type runs out, no more of it can be placed while that stockpile is empty." },
          ],
        },
        {
          id: "board",
          title: "The Game Board",
          summary: "The map, Threat dials, VP track, and Old World track.",
          blocks: [
            { t: "dl", items: [
              { term: "Old World map", def: "Nine regions where followers, Chaos cards, and corruption tokens are placed. Each region has a name and a number (its Resistance and Conquest Value); some are marked <strong>Populous</strong>. Arrows show the order in which regions are resolved." },
              { term: "Threat dials", def: "Track each Power's progress. The main window shows the benefits gained by turning the dial; the smaller window shows the Power's current <strong>Threat</strong> value. The colored track around each dial shows how far its main window must advance to win. (The black part of the track is just dead space.)" },
              { term: "Victory point track", def: "Each player moves their VP marker along it. Its length doesn't cap VP." },
              { term: "Old World deck & track", def: "A space for the Old World deck, and a two-space track where Old World cards are placed faceup to show the order they expire in." },
              { term: "Ruination cards", def: "A space for the stack of five ruination cards, used to mark ruined regions." },
            ] },
            { t: "h", text: "Map regions" },
            { t: "dl", items: [
              { term: "Name", def: "The region's name." },
              { term: "Populous tag", def: "If \"Populous\" appears, the region is Populous; otherwise it isn't. Populous has no effect of its own, but other effects refer to it." },
              { term: "Resistance & Conquest Value", def: "A single printed number serves as both the region's <strong>Resistance</strong> (how hard it is to dominate) and its <strong>Conquest Value</strong> (the VP for dominating it). Effects that modify one don't necessarily modify the other." },
              { term: "Chaos card spaces", def: "Two spaces per region — one on each side of its name label — where Chaos cards are played. 18 spaces in total." },
              { term: "Region area", def: "Everything inside the border, where followers and Old World tokens are placed." },
            ] },
            { t: "p", html: "Regions that share a border are <strong>adjacent</strong>." },
          ],
        },
        {
          id: "power-sheets",
          title: "Power Sheets & Markers",
          summary: "Your god's sheet, power points, and Threat.",
          blocks: [
            { t: "p", html: "Each Power sheet shows:" },
            { t: "ol", items: [
              "<strong>Name and title</strong> — the Power's unholy name and one of its epithets.",
              "<strong>Draw phase instruction</strong> — how many Chaos cards that Power draws each round.",
              "<strong>Threat dial advancement condition</strong> — when that Power gains a dial advancement counter.",
              "<strong>Round sequence reference</strong> — a summary of each phase.",
              "<strong>Flavor text</strong> — the Power's obsessions and influence.",
              "<strong>Old World token reference</strong> — the six token types and what they do.",
              "<strong>Power point track</strong> — tracks your power points during the summoning phase. One value is highlighted: your starting value each round.",
              "<strong>Follower statistics</strong> — for your Cultists, Warriors, and Greater Daemon: summoning <strong>cost</strong> (in the circle), <strong>attack</strong> (left of the axe), and <strong>defense</strong> (left of the shield).",
            ] },
            { t: "dl", items: [
              { term: "Power marker", def: "Moves along your power point track to show the power points you have left." },
              { term: "Victory point marker", def: "Moves along the board's VP track." },
              { term: ":dial-counter: Dial advancement counter", def: "Placed on your Threat dial each time you fulfill your dial advancement condition during a round." },
            ] },
          ],
        },
        {
          id: "cards-tokens",
          title: "Cards & Tokens",
          summary: "Chaos, upgrade, Old World, and ruination cards; corruption and Old World tokens.",
          blocks: [
            { t: "dl", items: [
              { term: "Chaos cards", def: "Each Power has its own 24-card deck that only that player uses, to dominate regions and carry out special activities. See <a href=\"#/cotow/chaos-cards\">Playing Chaos Cards</a>." },
              { term: "Upgrade cards", def: "Each Power has five: two <strong>Chaos Power upgrades</strong> (improving the Power's abilities) and three <strong>follower upgrades</strong> (improving follower statistics). Both sides look the same." },
              { term: "Old World cards", def: "Things that happen in the Old World; most spawn and move Old World tokens. Only some are used each game, depending on player count." },
              { term: "Ruination cards", def: "Mark regions the Powers have collectively ruined. Each shows its <strong>order number</strong> (1 is used first), the VP each <strong>ruiner</strong> scores, and a table of first- and second-place VP for each region." },
              { term: "Corruption tokens", def: "Placed in regions to show how much each Power has defiled them. Each Power has its own." },
            ] },
            { t: "h", text: "Old World tokens" },
            { t: "p", html: "Influences that come from the Old World itself rather than from the Powers:" },
            { t: "icons", items: [
              { img: "event.png", term: "Event", def: "No effect of its own; marks regions affected by the persistent effects of certain Old World cards. If no card on the Old World track defines it, it stays in place but does nothing until a new card does." },
              { img: "hero.png", term: "Hero", def: "The mightiest denizens of the Old World. In the end phase, the highest-Threat Power with figures in its region must remove one of them (see <a href=\"#/cotow/end-phase\">End Phase</a>)." },
              { img: "noble.png", term: "Noble", def: "The Old World's rulers. Each increases its region's <strong>Conquest Value</strong> by 1 (Resistance is unaffected)." },
              { img: "peasant.png", term: "Peasant", def: "Common folk. No effect of its own, but a legal target in battle; some Old World cards reward players who have claimed Peasants." },
              { img: "skaven.png", term: "Skaven", def: "The secretive rat-men. Each decreases its region's <strong>Resistance</strong> by 1 (Conquest Value is unaffected)." },
              { img: "warpstone.png", term: "Warpstone", def: "The strange substance of Chaos. Each counts as one corruption token when checking whether its region is ruined." },
            ] },
          ],
        },
        {
          id: "followers",
          title: "Followers",
          summary: "Cultists, Warriors, and Greater Daemons of each Power.",
          blocks: [
            { t: "p", html: "The plastic figures — called <strong>followers</strong> or <strong>figures</strong> — are the worshippers and champions of the Ruinous Powers: red for Khorne, green for Nurgle, blue for Tzeentch, and purple for Slaanesh. There are three classes, each with a Power-specific name:" },
            { t: "dl", items: [
              { term: ":khorne: Khorne", def: "Cultists: 4 Bloodsworn · Warriors: 6 Bloodletters · Greater Daemon: Bloodthirster" },
              { term: ":nurgle: Nurgle", def: "Cultists: 6 Lepers · Warriors: 5 Plaguebearers · Greater Daemon: Great Unclean One" },
              { term: ":tzeentch: Tzeentch", def: "Cultists: 8 Acolytes · Warriors: 3 Horrors · Greater Daemon: Lord of Change" },
              { term: ":slaanesh: Slaanesh", def: "Cultists: 6 Seductresses · Warriors: 3 Daemonettes · Greater Daemon: Keeper of Secrets" },
            ] },
            { t: "dl", items: [
              { term: "Cultists", def: "The least combat-worthy, but the only followers that place corruption tokens. All four Powers' Cultists share the same sculpt." },
              { term: "Warriors", def: "Relatively strong in battle for a relatively low cost." },
              { term: "Greater Daemon", def: "The most powerful follower in the game." },
            ] },
            { t: "p", html: "Each figure's cost, attack, and defense are on your Power sheet." },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- */
    {
      id: "setup-chapter",
      title: "Setup",
      sections: [
        {
          id: "setup",
          title: "Setting Up the Game",
          summary: "Eight steps to prepare the Old World.",
          blocks: [
            { t: "steps", items: [
              { n: "1", title: "Place the game board", html: "Place the board in the center of the table (attach the Threat dials if this is the first game). Set each Threat dial so its <strong>Start</strong> text shows in its main window (just above the three o'clock position)." },
              { n: "2", title: "Distribute sheets & arrange seating", html: "Give each player a Power sheet, by consensus or, failing that, randomly. With fewer than four players, return unused sheets to the box. Seat players so turns go clockwise in Power order: <strong>Khorne, Nurgle, Tzeentch, Slaanesh</strong> (skip any Power not in play)." },
              { n: "3", title: "Distribute Powers' components", html: "Give each player their Power's power marker, VP marker, corruption tokens, Chaos cards, upgrade cards, and followers. Return unused components to the box. Tuck your unused upgrade cards partway under an edge of your Power sheet so everyone can see which are not yet in play." },
              { n: "4", title: "Place power & VP markers", html: "Put your power marker on the highlighted space of your power point track, and your VP marker on the <strong>0</strong> space of the VP track." },
              { n: "5", title: "Common tokens, dice, ruination cards", html: "Sort the dial advancement counters and Old World tokens into piles by type within reach of all players, along with the dice. Stack the ruination cards in order — <strong>1 on top, 5 on the bottom</strong> — on their board space." },
              { n: "6", title: "Create the Old World deck", html: "Shuffle all Old World cards and deal a facedown deck of <strong>7 cards (4 players)</strong> or <strong>8 cards (3 players)</strong> onto its board space. Return the rest to the box unseen." },
              { n: "7", title: "Starting Old World tokens", html: "Mix together <strong>2 Noble, 3 Warpstone, and 4 Peasant</strong> tokens. Draw them randomly one at a time and place one in each region, in standard <a href=\"#/cotow/region-order\">region order</a>, so every region gets exactly one." },
              { n: "8", title: "Shuffle & draw Chaos cards", html: "Each player shuffles their Chaos cards into a deck, draws a hand of <strong>3</strong>, and keeps the deck near their Power sheet." },
            ] },
            { t: "p", html: "Play begins with the first round's Old World phase." },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- */
    {
      id: "round",
      title: "The Game Round",
      sections: [
        {
          id: "round-overview",
          title: "Round Overview",
          summary: "Six phases, always in order; Power order.",
          blocks: [
            { t: "p", html: "The game is played in rounds. Each round has six phases, always in this order:" },
            { t: "ol", items: [
              "<a href=\"#/cotow/old-world-phase\">Old World phase</a>",
              "<a href=\"#/cotow/draw-phase\">Draw phase</a>",
              "<a href=\"#/cotow/summoning\">Summoning phase</a>",
              "<a href=\"#/cotow/battle\">Battle phase</a>",
              "<a href=\"#/cotow/corruption\">Corruption phase</a> (domination step, then corruption step)",
              "<a href=\"#/cotow/end-phase\">End phase</a> (six steps)",
            ] },
            { t: "note", variant: "golden", title: "Power order", text: "Whenever the Powers' actions depend on each other, players act in Power order: <strong>Khorne, Nurgle, Tzeentch, Slaanesh</strong> — clockwise from the top, the same order as the dials on the board." },
          ],
        },
        {
          id: "old-world-phase",
          title: "1. Old World Phase",
          summary: "Draw an Old World card and resolve it.",
          blocks: [
            { t: "p", html: "Draw the top card of the Old World deck and immediately carry out its italicized instructions. The player with the <strong>lowest Threat</strong> carries them out and makes any decisions (such as where to place new tokens)." },
            { t: "p", html: "Unless the card says otherwise, then place it faceup in the <strong>\"1\"</strong> space of the Old World track. Any card already in space 1 moves to space 2; any card pushed out of space 2 is removed from play and returned to the box." },
            { t: "p", html: "Cards that say \"Discard this card instead of adding it to the Old World track\" go back to the box after their instructions are carried out; the track is unaffected." },
            { t: "h", text: ":comet: The Twin-tailed Comet" },
            { t: "p", html: "Some Old World cards bear the Twin-tailed Comet icon near their title. When a card is played that says \"Remove any Old World cards bearing the Twin-tailed Comet icon from the Old World track,\" remove those cards (to the box) <strong>before</strong> the new card is added to the track. They stop affecting the game, regardless of any Event tokens left on the board." },
            { t: "example", text: "\"Greenskins Invade\" (with the comet) is in space 1 and \"Warpstone Discovery\" in space 2. \"Norse Reavers\" is drawn, which removes comet cards, so \"Greenskins Invade\" goes back to the box, leaving space 1 empty. The rest of \"Norse Reavers\" is carried out, then it's added to space 1. Since space 1 was empty, nothing is pushed along: \"Warpstone Discovery\" stays in space 2." },
            { t: "p", html: "See <a href=\"#/cotow/old-world-cards\">Old World Cards</a> for immediate vs. persistent effects." },
          ],
        },
        {
          id: "draw-phase",
          title: "2. Draw Phase",
          summary: "Draw Chaos cards and reset your power points.",
          blocks: [
            { t: "p", html: "Each player draws Chaos cards from their own deck as their Power sheet instructs. If your deck runs out, shuffle your discards to form a new deck. You only ever draw from your own deck. There is <strong>no hand size limit</strong>." },
            { t: "p", html: "Each player also moves their power marker to the highlighted space of their power point track (or further, if upgrade cards give extra power points). Unused power points <strong>never</strong> carry over from the previous round." },
            { t: "p", html: "Players may do all this simultaneously." },
          ],
        },
        {
          id: "summoning",
          title: "3. Summoning Phase",
          summary: "Take turns summoning one follower or playing one Chaos card.",
          blocks: [
            { t: "p", html: "Players take turns in Power order, round and round. On your turn, either <strong>summon one follower</strong> or <strong>play one Chaos card</strong>, usually spending power points by moving your power marker left. Figures or cards that cost 0 don't move the marker." },
            { t: "p", html: "If you don't want to summon or play a card on your turn, move your power marker to <strong>0</strong>; your turn ends. While you have power points, you may keep acting each turn. Once your marker is on 0, your turns are skipped." },
            { t: "p", html: "The phase ends when every player's power marker is on 0." },
            { t: "h", text: "Summoning a follower" },
            { t: "ol", items: [
              "Choose one of your available figures.",
              "Pay its cost (you can't choose a figure you can't afford).",
              "Place it in a legal region.",
            ] },
            { t: "p", html: "You may choose a figure from your supply <strong>or one already on the board</strong> (to move it). Either way it is \"summoned\" — summon, place, and move all mean the same thing." },
            { t: "p", html: "<strong>Placement:</strong> the region must already contain one of your figures, or be adjacent to such a region. If you have no figures on the board, you may place in any region." },
            { t: "p", html: "If you pick up the last figure you have in a region, you may still count that region as occupied by you for this placement." },
            { t: "example", text: "Brian (Khorne) summons a Bloodsworn into Troll Country and moves his power marker one space (Bloodsworn cost 1). That's legal: he has a figure in adjacent Kislev, and enough power. He couldn't summon into Norsca (no figure there or adjacent), nor summon his Bloodthirster anywhere (too expensive). Then it's Nurgle's turn." },
          ],
        },
        {
          id: "chaos-cards",
          title: "Playing Chaos Cards",
          summary: "Card anatomy, card spaces, and how effects resolve.",
          blocks: [
            { t: "ol", items: [
              "Choose a card from your hand.",
              "Pay its cost (you can't choose a card you can't afford).",
              "Place it in an <strong>empty card space</strong> of any region and carry out its effect.",
            ] },
            { t: "p", html: "Each region has two card spaces. If both are full, you can't play a card there; if all 18 are full, you can't play a Chaos card at all. Chaos cards can be played to any region — you don't need figures there." },
            { t: "h", text: "Card anatomy" },
            { t: "dl", items: [
              { term: "Title", def: "The card's name." },
              { term: "Cost", def: "The power points to play it (sometimes modified by other effects). It is also what the card adds to your <strong>domination value</strong> in its region — and that is never modified." },
              { term: "Effect", def: "The card's text effect. \"You\" always means the player who played it." },
              { term: ":magic: Magic symbol", def: "If present, the card adds one magic symbol to its region while it's there. See <a href=\"#/cotow/magic-symbols\">Magic Symbols</a>." },
            ] },
            { t: "h", text: "How effects work" },
            { t: "ul", items: [
              "Some effects happen immediately, some persist while the card is in play, and some happen at a later time.",
              "If two cards in the same region would take effect simultaneously, the left-hand (eastern) card resolves first.",
              "Effects are <strong>mandatory</strong> if possible, unless the text says otherwise. (Tzeentch can't play <em>Teleport</em> to a region with a figure and then decline to move it — though playing it to an empty region is legal.)",
              "Two cards with the same name in one region are generally <strong>cumulative</strong> (two <em>Blood Frenzy</em> cards roll four dice), unless the effect obviously can't stack (two <em>Field of Carnage</em> or two <em>The Skull Throne</em> do nothing extra).",
            ] },
            { t: "note", variant: "note", title: "Cards with reminders", text: "Some cards suggest a memory aid, like placing a figure on the card. These aids are never rules: set them aside (or use a coin or other marker) when needed. For example, a Cultist protected by <em>Warp Shield</em> in the Empire and later moved to Estalia by <em>Teleport</em> stays protected, while the <em>Warp Shield</em> card stays in its Empire space." },
            { t: "example", text: "Brian (Khorne) pays 1 power to play <em>The Skull Throne</em> into an empty space in Kislev. He couldn't play <em>Reborn in Blood</em> (too expensive), nor play anything to Troll Country (both spaces full). His marker is now on 0, so his future turns this phase are skipped." },
          ],
        },
        {
          id: "battle",
          title: "4. Battle Phase",
          summary: "Roll attack dice region by region; 4+ hits, 6s explode.",
          blocks: [
            { t: "p", html: "Followers fight each other and Peasant tokens. Resolve battle region by region in standard <a href=\"#/cotow/region-order\">region order</a>, in every region where a player is entitled to roll dice and has at least one legal target." },
            { t: "p", html: "In each region, players act in Power order. Each player:" },
            { t: "ol", items: [
              "Rolls their battle dice, plus any extra dice from explosions.",
              "Assigns their hits to legal targets.",
            ] },
            { t: "h", text: "Battle dice" },
            { t: "p", html: "You roll dice equal to the total <strong>attack values</strong> of your figures in the region (tipped figures still count), plus any from cards or other effects. Many figures, especially Cultists, have attack 0. You must roll every die you're entitled to." },
            { t: "p", html: "Each <strong>4, 5, or 6</strong> is a hit. Each <strong>6 explodes</strong>: roll one more die immediately (which can hit and explode again). There's no limit to explosions." },
            { t: "h", text: "Assigning hits" },
            { t: "ul", items: [
              "After all your dice are rolled, announce a target for each hit: an enemy figure or a Peasant token in this region. You can't hit your own figures (unless another player controls them).",
              "When a figure has taken hits equal to or exceeding its <strong>defense</strong>, tip it over: it's killed, but stays on the board until everyone in the region has rolled.",
              "A Peasant takes one hit and is removed <strong>immediately</strong>, placed on the Power sheet of the player who killed it.",
              "You can't assign fewer hits to a figure than are needed to kill it, so players can't \"store up\" hits and gang up on one strong figure.",
              "Excess hits with no legal target are lost. If you have legal targets, you must assign hits — even to your own figures controlled by another player.",
            ] },
            { t: "p", html: "Once everyone has rolled and assigned hits, remove tipped figures and move on to the next region." },
            { t: "h", text: "Early hits & battle timing" },
            { t: "p", html: "Some cards and upgrades give dice \"at the beginning of battle,\" or (upgraded Bloodletters) \"before other figures roll their dice.\" Figures killed by early hits are <strong>removed immediately</strong>, so they never roll their own dice. Early hits <strong>do</strong> combine with the same player's regular hits later — an exception to the no-storing rule." },
            { t: "p", html: "\"Beginning of battle\" effects happen before anyone rolls regular dice in any region; \"end of battle\" effects happen after all dice in all regions." },
            { t: "note", variant: "note", title: "Six-only hits", text: "Slaanesh's Daemonette upgrade means they can only be damaged by 6s; results of 4 and 5 can't be assigned to them." },
            { t: "example", title: "Example: a three-way battle", text: "In Kislev, Brian (Khorne) has two Bloodletters, Maria (Nurgle) a Great Unclean One, and Alan (Tzeentch) two Acolytes. Brian rolls four dice (attack 2 each): 1, 3, 4, 6 — two hits, and the 6 explodes into a 5 for a third. Three hits tip the Great Unclean One (defense 3). Maria still rolls its three dice: 2, 4, 5 — she tips a Bloodletter and an Acolyte. Alan's remaining Acolyte has attack 0, so he rolls nothing. The tipped figures are removed, leaving one Bloodletter and one Acolyte." },
            { t: "example", title: "Example: early hits", text: "Khorne's <em>Blood Frenzy</em> dice roll 4 and 5: two hits on Nurgle's Great Unclean One — not enough to kill it (defense 3), but they carry over. In the main battle, the Bloodthirster's four dice roll 2, 3, 4, 5 for two more hits, killing it; Maria still rolls its three dice. Had the <em>Blood Frenzy</em> dice killed it outright, it would have been removed at once and rolled no dice." },
            { t: "example", title: "Example: fighting Peasants", text: "In the Border Princes, Khorne's lone Bloodletter faces two Peasants. Brian rolls 3 and 4: one hit kills a Peasant, which he places on his Power sheet." },
            { t: "example", title: "Example: a complicated fight", text: "In Estalia, Khorne has a Bloodletter and a Bloodsworn; Nurgle has a Great Unclean One, two Plaguebearers, and a Leper. Khorne played <em>Blood Frenzy</em> here, Nurgle played <em>Rain of Pus</em> (+1 defense to Nurgle figures). Beginning of battle: <em>Blood Frenzy</em> rolls 1 and 6, exploding into a 4 — two hits, which kill one Plaguebearer outright (removed immediately). Regular dice: the Bloodletter rolls two 4s. Those can't go on the Great Unclean One (not enough to kill it), so they kill the Leper (defense 2 here). Nurgle rolls three dice for the Great Unclean One and one for the surviving Plaguebearer: 1, 2, 3, 6, exploding into 6, then 4 — three hits. One tips the Bloodletter, one the Bloodsworn, and the third is wasted. Only the Great Unclean One survives; the Chaos cards stay until the end phase." },
          ],
        },
        {
          id: "corruption",
          title: "5. Corruption Phase",
          summary: "Domination step, then corruption step and ruination.",
          blocks: [
            { t: "p", html: "Two steps, each resolved region by region in standard <a href=\"#/cotow/region-order\">region order</a>: first <strong>domination</strong>, then <strong>corruption</strong>." },
            { t: "h", text: "Domination step" },
            { t: "note", variant: "golden", title: "Domination value", text: "<strong>Sum of your Chaos card costs in the region + number of your figures there</strong>" },
            { t: "ul", items: [
              "Count figures, not their costs: a Greater Daemon counts the same as a Cultist.",
              "Use each card's <strong>printed</strong> cost, even if you paid a different amount.",
              "The player with the highest domination value compares it to the region's <strong>Resistance</strong>. If it <strong>exceeds</strong> it (equal isn't enough), they immediately score VP equal to the region's <strong>Conquest Value</strong>.",
              "If two or more players tie for highest, nobody dominates and nobody scores — even if they all exceed the Resistance.",
              "Resistance and Conquest Value start equal but are modified independently: each Skaven lowers Resistance only; each Noble raises Conquest Value only.",
            ] },
            { t: "example", text: "In Kislev, Khorne has two Bloodsworn and <em>The Blood God's Call</em> (cost 2): domination 4. Nurgle has a Great Unclean One and <em>Plague Touch</em> (cost 0): domination 1. Khorne is highest, and 4 exceeds Kislev's Resistance of 3, so Khorne scores 3 VP (its Conquest Value)." },
            { t: "h", text: "Corruption step" },
            { t: "p", html: "In each region, every player places <strong>one corruption token per Cultist</strong> they have there. Then, before moving on, count all corruption tokens in the region (all players, plus Warpstone tokens). If the total is <strong>12 or more</strong>, the region is <strong>ruined</strong>:" },
            { t: "ul", items: [
              "Place the top ruination card (the next order number) on the region.",
              "Every player who placed at least one corruption token there <strong>this step</strong> immediately scores the \"ruiners\" VP shown on the card.",
              "More VP are scored for this region in the end phase.",
              "If no ruination cards remain (five regions already ruined), the region isn't ruined and nobody scores for it.",
            ] },
            { t: "example", text: "Estalia already has 4 Khorne, 5 Nurgle, and 1 Slaanesh corruption. This step Khorne and Tzeentch each have one Cultist there and Nurgle three, so they place 1, 1, and 3 tokens. The total is 15, so Estalia is ruined: it takes ruination card 1 (\"Ruiners score 3 points each\"). Khorne, Tzeentch, and Nurgle score 3 VP each. Slaanesh scores nothing — its token wasn't placed this step." },
          ],
        },
        {
          id: "end-phase",
          title: "6. End Phase",
          summary: "Clear cards, Heroes, Old World cards, ruin scoring, dials, game end.",
          blocks: [
            { t: "p", html: "Carry out these steps in order:" },
            { t: "steps", items: [
              { n: "1", title: "Remove Chaos cards", html: "Each player removes their Chaos cards from the board to their discard pile." },
              { n: "2", title: "Resolve Hero tokens", html: "For each :hero: Hero in a region, one at a time: the player with the <strong>greatest Threat</strong> who has at least one figure there must remove one of their figures in that region. If that removes a player's last figure there, later Heroes in the region may hit a different player." },
              { n: "3", title: "Resolve Old World cards", html: "Resolve effects on the Old World track that begin \"When Old World cards are resolved…\" — the card in space 1 before space 2." },
              { n: "4", title: "Score ruined regions", html: "For each ruination card placed this round (still faceup), in region order: the player with the <strong>most</strong> corruption tokens there scores the region's \"first\" value; the player with the <strong>second-most</strong> scores the \"second\" value. Then flip the ruination card facedown — the region is permanently ruined — and clear all its corruption tokens. (See ties below.)" },
              { n: "5", title: "Advance Threat dials", html: "Each player with at least one :dial-counter: counter on their dial advances it <strong>one tick</strong> and carries out the instruction revealed. The player with the <strong>most</strong> counters advances <strong>one more tick</strong> (no bonus if tied for most). Then return all counters to the stockpile." },
              { n: "6", title: "Check for game end", html: "See <a href=\"#/cotow/game-end\">Check for Game End</a>." },
            ] },
            { t: "h", text: "Ruin scoring ties" },
            { t: "ul", items: [
              "If only one player has corruption in the region, only the \"first\" value is scored.",
              "If players tie for most, add the \"first\" and \"second\" values and divide among the tied players (round down). Nobody else scores.",
              "If one player has the most and others tie for second, divide the \"second\" value among them (round down).",
            ] },
            { t: "example", title: "Example: scoring a ruin", text: "Estalia's ruination card is faceup. Nurgle has 8 corruption, Khorne 5, Tzeentch 1, Slaanesh 1. The card's Estalia values are 9 and 4: Nurgle scores 9, Khorne 4, the others nothing. The card is flipped facedown and all corruption is cleared." },
            { t: "example", title: "Example: advancing dials", text: "Khorne has 2 counters, Nurgle 1, Tzeentch 1, Slaanesh 0. Khorne, Nurgle, and Tzeentch each advance one tick: Khorne scores 4 VP, Nurgle 3 VP, Tzeentch places a Warpstone. Khorne has the most counters (untied), so advances a second tick and puts an upgrade card into play. All counters are cleared." },
          ],
        },
        {
          id: "game-end",
          title: "Check for Game End",
          summary: "Four conditions, checked in order.",
          blocks: [
            { t: "p", html: "At the end of each round, check these conditions <strong>in order</strong>. As soon as one is true, the game ends and later conditions are not checked (so a dial victory beats someone else's 50 VP)." },
            { t: "dl", items: [
              { term: "1. Maximum Threat", def: "If a player's dial shows <strong>\"Victory!\"</strong> in its main window, that player wins. If several do, the one with more VP wins; remaining ties share the victory." },
              { term: "2. Fifty victory points", def: "If a player has <strong>50+ VP</strong>, they win. If several do, the most VP wins; ties go to the highest Threat." },
              { term: "3. Five regions ruined", def: "The player with the most VP wins; ties go to the highest Threat." },
              { term: "4. Old World deck exhausted", def: "If no cards remain in the Old World deck, the Old World has weathered the war: <strong>all players lose</strong>." },
            ] },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- */
    {
      id: "other-rules",
      title: "Other Rules",
      sections: [
        {
          id: "threat",
          title: "Threat & Dial Advancement",
          summary: "Threat values, dial advancement counters, and dial instructions.",
          blocks: [
            { t: "h", text: "Threat" },
            { t: "p", html: "Each dial's small window shows a number: that Power's <strong>Threat</strong>. Rules and cards often single out the player with the highest or lowest Threat." },
            { t: "h", text: ":dial-counter: Dial advancement counters" },
            { t: "p", html: "Each Power has a unique dial advancement condition on its Power sheet. Every time you fulfill it, immediately place a counter on your Threat dial (anywhere that doesn't cover either window). You'll often collect several per round; they're cashed in during the end phase." },
            { t: "p", html: "A single event can't earn multiple counters by exceeding the condition. Khorne's condition is \"Kill 2+ enemy creatures in the same region\" — if Khorne kills four in one region, that's still one counter." },
            { t: "example", text: "The rulebook illustrates this with Slaanesh and the condition \"Place 2+ corruption tokens in the same region\" (your Power sheet has the definitive wording). In the corruption step, Slaanesh places 1 token in the Empire (no counter), 2 in Bretonnia (one counter), and 3 in Estalia (one counter) — two counters in total." },
            { t: "h", text: "Dial instructions" },
            { t: "p", html: "Carrying out a revealed instruction is mandatory, as far as possible (if there aren't enough Old World tokens to remove, remove as many as you can)." },
            { t: "dl", items: [
              { term: "Draw X Chaos Cards", def: "Draw that many cards from your deck." },
              { term: "Place X Nobles / Warpstone", def: "Place that many Noble or Warpstone tokens from the stockpile in any region(s)." },
              { term: "[Power] Start", def: "Marks where the dial begins. No effect." },
              { term: "[Power] Victory!", def: "That Power wins, subject to ties (see <a href=\"#/cotow/game-end\">Check for Game End</a>)." },
              { term: "Remove X Corruption", def: "Remove that many corruption tokens of any Power(s) from the board." },
              { term: "Remove X Old World Tokens", def: "Remove that many Old World tokens of any type(s) from the board." },
              { term: "Score X VP", def: "Score that many victory points." },
              { term: "Upgrade Card", def: "Put one of your not-yet-used upgrade cards into play (see <a href=\"#/cotow/upgrades\">Upgrade Cards</a>)." },
            ] },
          ],
        },
        {
          id: "old-world-cards",
          title: "Old World Cards",
          summary: "Immediate instructions vs. persistent effects.",
          blocks: [
            { t: "dl", items: [
              { term: "Immediate instructions", def: "<em>Italic</em> text, on every card, carried out when the card is drawn." },
              { term: "Persistent effects", def: "Non-italic text, on some cards. Carried out only while the card is on the Old World track. Unless the card says otherwise (\"While this card remains in play…\", \"At the beginning of the battle phase…\"), they resolve in the Old World cards step of the end phase." },
            ] },
            { t: "p", html: "Most Old World tokens enter play via Old World cards, but dial instructions and Chaos cards can also place, remove, and move them." },
          ],
        },
        {
          id: "ruined-regions",
          title: "Ruined Regions",
          summary: "What changes once a region is ruined.",
          blocks: [
            { t: "p", html: "A region with a ruination card (faceup or facedown) is ruined:" },
            { t: "ul", items: [
              "New Chaos cards can't be played there.",
              "New Old World tokens can't be placed there (existing ones aren't necessarily removed).",
              "No domination is checked or scored there.",
              "No corruption tokens are placed there.",
            ] },
            { t: "p", html: "Everything else is unchanged: battle still happens there, it's still adjacent to other regions, and it keeps its place in region order." },
          ],
        },
        {
          id: "control",
          title: "Control of Enemy Figures",
          summary: "Using another Power's followers.",
          blocks: [
            { t: "p", html: "When an effect gives you control of an enemy figure, for its duration the figure is treated as your color: you roll its battle dice, place corruption tokens of your color for it, and so on. It keeps its normal statistics — including its owner's upgrades." },
          ],
        },
        {
          id: "region-order",
          title: "Region Order",
          summary: "Norsca to the Badlands.",
          blocks: [
            { t: "p", html: "When something happens in several regions at once, resolve it region by region in this order (follow the arrows on the board from Norsca in the north to the Badlands in the south):" },
            { t: "ol", items: [
              "Norsca",
              "Troll Country",
              "Kislev",
              "The Empire",
              "Bretonnia",
              "Estalia",
              "Tilea",
              "The Border Princes",
              "The Badlands",
            ] },
            { t: "p", html: "Skip regions where the activity doesn't apply. Resolutions are <strong>not simultaneous</strong>: earlier regions can affect later ones. For example, if several regions are ruined in one phase, earlier regions get the earlier ruination cards — and if the cards run out, later regions aren't ruined at all." },
          ],
        },
        {
          id: "magic-symbols",
          title: "Magic Symbols",
          summary: "Icons that other effects count.",
          blocks: [
            { t: "icons", items: [
              { img: "magic.png", term: "Magic symbol", def: "Usually on Chaos cards. No effect of its own, but other effects count magic symbols in a region (such as Tzeentch's dial advancement condition). Some effects give figures magic symbols; such a figure \"has\" them wherever it goes, even with no icon shown." },
            ] },
          ],
        },
        {
          id: "contradictions",
          title: "Contradictory Effects",
          summary: "Disabling beats enabling.",
          blocks: [
            { t: "p", html: "When one effect enables something and another disables the same thing, the <strong>disabling effect wins</strong>." },
            { t: "example", text: "Khorne's <em>Battle Cry</em> says no corruption tokens may be placed in this region this round; Nurgle's <em>The Stench of Death</em> says to place two corruption tokens here if Nurgle dominates. With both in one region, Nurgle places none." },
          ],
        },
        {
          id: "upgrades",
          title: "Upgrade Cards",
          summary: "Follower and Chaos Power upgrades.",
          blocks: [
            { t: "p", html: "Each time your dial reveals <strong>Upgrade Card</strong>, choose one of your upgrade cards not yet in play and put it into play, announcing which:" },
            { t: "dl", items: [
              { term: "Follower upgrade", def: "Place it over the matching pre-printed follower statistics on your Power sheet (letting it stick out below). Its statistics and abilities replace the ones it covers." },
              { term: "Chaos Power upgrade", def: "Place it faceup next to your Power sheet, where everyone can see it's in play." },
            ] },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- */
    {
      id: "strategy",
      title: "Playing the Powers",
      sections: [
        {
          id: "playing-khorne",
          title: "Playing Khorne",
          summary: "The Blood God: battle and dial advancement.",
          blocks: [
            { t: "p", html: ":khorne: <em>No subtlety has Khorne. He has no yearning for beauty of form in his black heart, for he is the Blood God, the Skulltaker. Within his immortal frame there is room for rage alone, and slaughter is his only desire.</em>" },
            { t: "ul", items: [
              "Your key strength is battle: your Warriors roll two dice each, unique among the Powers.",
              "You win more easily by advancing your dial than by VP. Aim for two dial ticks every round.",
              "Spread out to kill enemies in as many regions as possible each round.",
              "Nurgle is usually the ripest target, then Slaanesh, then Tzeentch.",
            ] },
            { t: "dl", items: [
              { term: "vs. Nurgle", def: "His Cultists are easy targets, often in Populous regions. Deny him a strong foothold there, or he can score massively once regions start falling to ruin." },
              { term: "vs. Tzeentch", def: "He advances by corrupting regions with at least two Warpstone tokens and/or magic symbols, and must place two corruption tokens to earn a counter — killing one Tzeentch Cultist in such a region often foils him." },
              { term: "vs. Slaanesh", def: "He advances by corrupting regions with Noble and Hero tokens. Those are good places to battle him." },
            ] },
          ],
        },
        {
          id: "playing-nurgle",
          title: "Playing Nurgle",
          summary: "The Plaguelord: cheap figures and victory points.",
          blocks: [
            { t: "p", html: ":nurgle: <em>Nurgle is the Great Lord of Decay, who presides over physical corruption and morbidity. He is the father of all pestilence, for his immense frame is home to every disease known to mortals.</em>" },
            { t: "ul", items: [
              "Your key strength is cheap, plentiful figures. Your cards and dial help you dominate the best regions round after round, and keep them from being ruined too early.",
              "You win more easily by VP than by dial — but still try to score at least one dial advancement each round for its benefit.",
              "Concentrate on Populous regions, but beware placing lots of corruption in regions you can't also dominate.",
              "Avoid highly contested regions; score where others aren't looking.",
            ] },
            { t: "dl", items: [
              { term: "vs. Khorne", def: "Your low-defense figures are attractive targets. Don't spread them too widely — Khorne advances by killing in many different regions." },
              { term: "vs. Tzeentch", def: "Competing for regions with Warpstone and magic symbols is rarely worth it, unless they're high-value Populous regions." },
              { term: "vs. Slaanesh", def: "Competing for regions with Nobles and Heroes is rarely worth it, unless they're high-value Populous regions." },
            ] },
          ],
        },
        {
          id: "playing-tzeentch",
          title: "Playing Tzeentch",
          summary: "The Changer of Ways: card flow and flexibility.",
          blocks: [
            { t: "p", html: ":tzeentch: <em>Tzeentch is the Changer of Ways, the Weaver of All Fates, the Great Conspirator. He delights in the plotting and politicking of others, and favors the cunning over the strong, the manipulative over the violent.</em>" },
            { t: "ul", items: [
              "Your key strength is your Chaos deck: many free and low-cost cards, and your draw replaces everything you play each round — so play as many as you can.",
              "Watch the regions that start with Warpstone; they're key to early dial advancement.",
              "Conserve power early in the summoning phase with free and cheap cards. Make the others commit first.",
              "You can realistically win either way — keep your options open as long as you can.",
            ] },
            { t: "dl", items: [
              { term: "vs. Khorne", def: "He scores counters by killing in many regions. Don't give him easy targets." },
              { term: "vs. Nurgle", def: "Stronger at VP than dial; he can surge late, when regions start falling to ruin." },
              { term: "vs. Slaanesh", def: "He can win either way. Work out his plan early. He advances by corrupting regions with Hero or Noble tokens." },
            ] },
          ],
        },
        {
          id: "playing-slaanesh",
          title: "Playing Slaanesh",
          summary: "The Prince of Pleasure: flexibility and opportunism.",
          blocks: [
            { t: "p", html: ":slaanesh: <em>Slaanesh is master of cruel passions and hidden vices, and of terrible temptations. It is impossible for a mortal to look upon Slaanesh without losing his soul, for all who see Slaanesh become slaves to his slightest whim.</em>" },
            { t: "ul", items: [
              "Your key strength is flexibility: useful cards, a simple dial condition, and the ability to turn opponents' resources against them.",
              "Focus on Noble tokens early: enter those regions in force, or use <em>Dark Influence</em> to bring the tokens to regions where you're strong.",
              "Adapt: go for the dial if Nobles and Heroes appear early; go for VP if Khorne is strong or opponents leave valuable regions uncontested.",
              "Be opportunistic: use <em>Perverse Infiltration</em> for easy points as regions are ruined, and take control of key enemy Cultists for extra corruption and to swing close regions.",
            ] },
            { t: "dl", items: [
              { term: "vs. Khorne", def: "He scores counters by killing in many regions. Don't give him easy targets." },
              { term: "vs. Nurgle", def: "Stronger at VP than dial; he surges late as regions fall. Look for chances to hurt him and help yourself then." },
              { term: "vs. Tzeentch", def: "He can win either way; he advances by corrupting regions with at least two Warpstone tokens and/or magic symbols." },
            ] },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- */
    {
      id: "reference",
      title: "Reference",
      sections: [
        {
          id: "quick-reference",
          title: "Quick Reference",
          summary: "Round sequence, game end, and orders at a glance.",
          blocks: [
            { t: "h", text: "Round sequence" },
            { t: "dl", items: [
              { term: "1. Old World", def: "Lowest Threat draws and resolves an Old World card; add it to the track." },
              { term: "2. Draw", def: "Draw Chaos cards per your Power sheet; reset power to the highlighted value." },
              { term: "3. Summoning", def: "In Power order, summon one figure or play one Chaos card per turn until all power markers are on 0." },
              { term: "4. Battle", def: "Region by region: roll attack dice (4+ hits, 6s explode), assign hits, remove the dead." },
              { term: "5. Corruption", def: "Domination: highest value exceeding Resistance scores Conquest Value. Corruption: 1 token per Cultist; 12+ ruins the region." },
              { term: "6. End", def: "Clear Chaos cards → Heroes → Old World cards → score ruins → advance dials → check game end." },
            ] },
            { t: "h", text: "Game end (in order)" },
            { t: "ol", items: [
              "A dial shows \"Victory!\" → that player wins (ties: most VP).",
              "50+ VP → that player wins (ties: highest Threat).",
              "Five regions ruined → most VP wins (ties: highest Threat).",
              "Old World deck empty → all players lose.",
            ] },
            { t: "h", text: "Orders" },
            { t: "dl", items: [
              { term: "Power order", def: ":khorne: Khorne → :nurgle: Nurgle → :tzeentch: Tzeentch → :slaanesh: Slaanesh" },
              { term: "Region order", def: "Norsca → Troll Country → Kislev → The Empire → Bretonnia → Estalia → Tilea → The Border Princes → The Badlands" },
            ] },
          ],
        },
        {
          id: "glossary",
          title: "Glossary",
          summary: "Key terms.",
          blocks: [
            { t: "dl", items: [
              { term: "Adjacent", def: "Two regions that share a border." },
              { term: "Class", def: "A follower's category: Cultist, Warrior, or Greater Daemon." },
              { term: "Conquest Value", def: "How rewarding it is to dominate a region (VP scored)." },
              { term: "Cost", def: "The power points needed to summon a figure or play a Chaos card." },
              { term: "Domination value", def: "Your Chaos card costs plus your number of figures in a region." },
              { term: "Explosion", def: "A battle die result of 6, which grants one more die to roll." },
              { term: "Follower / figure", def: "A plastic playing piece of any class." },
              { term: "Hit", def: "A battle die result (normally 4, 5, or 6) that can, alone or with others, kill a figure." },
              { term: "Magic symbol", def: "An icon on certain Chaos cards (or granted by effects), counted by other effects." },
              { term: "Populous", def: "A region marked \"Populous\"; referred to by other effects." },
              { term: "Power order", def: "Khorne, Nurgle, Tzeentch, Slaanesh." },
              { term: "Power point", def: "The currency for playing Chaos cards, summoning figures, and some other actions." },
              { term: "Resistance", def: "How hard a region is to dominate." },
              { term: "Ruinous Powers", def: "The four gods of Chaos, collectively. Also Chaos Powers, Powers, or gods." },
              { term: "Summon", def: "To place a follower in a region, from your stockpile or from another region. Same as \"place\" or \"move.\"" },
              { term: "Threat", def: "The number in a Power's dial's small window." },
              { term: "Tick", def: "One step of Threat dial advancement." },
              { term: "Twin-tailed Comet", def: "An icon on certain Old World cards, referred to by other Old World cards." },
            ] },
          ],
        },
      ],
    },
  ],
});
