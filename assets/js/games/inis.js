/* Inis — rules content.
   Sources: Inis rulebook (Matagot, 2016, English edition) and the community-compiled
   "Inis Errata and FAQs v1.1" (entries confirmed by the designer or Matagot staff).
   Rules text is adapted/summarized from the publisher's rulebook. Where an FAQ entry
   showed the base text to be misleading, the fix is applied directly to the rules;
   the FAQ section remains a complete Q&A reference.
   Block types understood by the renderer (see app.js):
   p, h, ul, ol, steps, dl, table, note, example, faq, icons, divider */

Rulebooks.register({
  id: "inis",
  title: "Inis",
  fullTitle: "Inis",
  tagline: "Celtic card-drafting area control for 2–4 players",
  accent: "#9a2d27",
  theme: { "--accent-ink": "#6e1d19" },
  cover: "☘",
  imgBase: "assets/img/inis/",
  glyphs: {
    season: "season.png",
    triskel: "triskel.png",
    "triskel-mark": "triskel-mark.png",
    action: "action.png",
    advantage: "advantage.png",
    "epic-tale": "epic-tale.png",
    build: "build.png",
    move: "move.png",
    recruit: "recruit.png",
    clash: "clash.png",
  },
  meta: [
    { label: "Players", value: "2–4" },
    { label: "Time", value: "60–90 minutes" },
    { label: "Ages", value: "14+" },
    { label: "Designer", value: "Christian Martinez" },
    { label: "Publisher", value: "Matagot" },
  ],
  blurb:
    "In the age when history and legend were one, Celtic chieftains lead their clans across the sea to a newly discovered island. Settle the land, explore, raise Citadels and Sanctuaries, and win the favor of gods and heroes — every action comes from a card — until the assembly acclaims one of you Ard-Rí, the High King.",

  chapters: [
    /* ---------------------------------------------------------------- */
    {
      id: "intro",
      title: "Introduction",
      sections: [
        {
          id: "overview",
          title: "The High King of Inis",
          summary: "The story, the goal, and how a round works.",
          blocks: [
            { t: "p", html: "Inis takes place in the height of the ancient Celts, when history and legend are one and the same. You are chieftains leading your clans from Ireland to a newly discovered island. You settle the land, explore the surrounding area, harvest the mines, and raise Citadels and Sanctuaries. Bards recount the tales of gods and heroes, druids advise, and master craftsmen immortalize Celtic civilization." },
            { t: "p", html: "Each chieftain believes they have the most legitimate claim to the throne of this new island. Only time will tell who will ascend to become <strong>Ard-Rí</strong>, the High King of this new realm." },
            { t: "note", variant: "golden", title: "Goal of the game", text: "Become elected High King. Each round, players check whether someone has been elected. To be elected you must fulfill the <strong>most</strong> victory conditions:<br>• Be <strong>present in six or more territories</strong>.<br>• Be <strong>chieftain over a combined total of six or more opposing clans</strong>.<br>• Be <strong>present in territories with a combined total of six Sanctuaries</strong>.<br>See <a href=\"#/inis/victory-conditions\">Victory Conditions</a>." },
            { t: "h", text: "Overview" },
            { t: "p", html: "Each round has two phases:" },
            { t: "dl", items: [
              { term: "1. Assembly", def: "Players check for victory, determine who the chieftains are, and draft Action cards." },
              { term: "2. Season", def: "Players take turns playing cards from their hand." },
            ] },
            { t: "note", variant: "warn", title: "Everything is a card", text: "In Inis, the <strong>only</strong> way to perform any action — placing new clans, moving clans, building Sanctuaries, and so on — is by playing a card. Which cards you draft during the Assembly is essential to winning." },
          ],
        },
        {
          id: "components",
          title: "Components",
          summary: "What's in the box, and how the pieces behave.",
          blocks: [
            { t: "ul", items: [
              "16 territory tiles",
              "20 buildings: 10 Citadels (one of them the larger plastic Capital) and 10 Sanctuaries",
              "67 cards: 17 Action, 16 Advantage, 30 Epic Tale",
              "4 reference cards",
              "15 tokens & markers: 1 Brenn marker, 1 Flock of Crows token, 4 Pretender tokens, 8 Deed tokens, 1 Festival marker",
              "48 clan figures (12 in each of 4 colors)",
            ] },
            { t: "h", text: "Territories" },
            { t: "p", html: "A new territory is always placed adjacent to <strong>at least two</strong> territories (it may touch more). When a new territory is placed, take its matching Advantage card from the Advantage deck and place it faceup by the play area." },
            { t: "h", text: "Clans" },
            { t: "p", html: "Each figure is a <strong>clan</strong>. Each player has 12 figures of one color; the different sculpts have no effect on play. If all 12 of your figures are on the board, you can't place more clans until some return to your reserve." },
            { t: "h", text: "Buildings" },
            { t: "p", html: "There are two building types, <strong>Citadels</strong> and <strong>Sanctuaries</strong>. Buildings don't belong to any player. There's no limit to how many buildings a territory can contain, but the supply is finite: if no buildings of a type remain in the reserve, none of that type can be placed." },
            { t: "dl", items: [
              { term: "Citadels", def: "Protect clans during clashes: each Citadel holds one clan (see <a href=\"#/inis/clash-citadels\">Citadels step</a>). The larger Citadel is the <strong>Capital</strong>; it works like any other Citadel." },
              { term: "Sanctuaries", def: "Needed for one of the victory conditions. Placing a new Sanctuary also lets you draw an Epic Tale card." },
            ] },
            { t: "h", text: "Tokens & markers" },
            { t: "dl", items: [
              { term: "Brenn", def: "A temporary leader until a High King is elected. Chosen at random at the start of the game; during each Assembly the title passes to the Capital's chieftain. The Brenn organizes the Assembly, acts first in the Season, and wins ties for victory." },
              { term: "Flock of Crows", def: "Shows the direction of turn order: clockwise or counterclockwise. Tossed like a coin by the Brenn during each Assembly." },
              { term: "Pretender", def: "Taken when you meet at least one victory condition, to show you're a pretender to the throne. Only players with a Pretender token can claim victory during the Assembly." },
              { term: "Deed", def: "Earned through Action or Epic Tale cards. A Deed is a \"wild\" that supplements one victory condition (see <a href=\"#/inis/deeds\">Deeds</a>)." },
              { term: "Festival", def: "Used when the Festival Action card is played during the Season." },
            ] },
          ],
        },
        {
          id: "cards",
          title: "Cards",
          summary: "Action, Advantage, and Epic Tale cards; Season and Triskel timing.",
          blocks: [
            { t: "p", html: "Each card has a <strong>type</strong> (Action, Advantage, or Epic Tale), a <strong>timing icon</strong> (Season or Triskel), and an effect. Keep the cards in your hand secret, but how many cards you hold and their types (visible on the card backs) are public. Discard cards after playing them." },
            { t: "h", text: "Timing (icon in the top-left corner)" },
            { t: "p", html: "Every card has at least one timing icon; some have both." },
            { t: "icons", items: [
              { img: "season.png", term: "Season card", def: "Played during the Season phase, on your turn." },
              { img: "triskel.png", term: "Triskel card", def: "Played only at the specific timing printed on the card (marked :triskel-mark:), in response to an action." },
            ] },
            { t: "example", title: "Example: a card with both icons", text: "The Action card <em>Master Craftsman</em> has both timing icons. The Season icon corresponds to the effect on the left, and the Triskel icon to the effect on the right. To use the right-hand effect, you must meet its timing: \"After you play an Epic Tale card.\"" },
            { t: "h", text: "Card types (the card's color)" },
            { t: "p", html: "Each type is acquired, and kept, in its own way:" },
            { t: "icons", items: [
              { img: "action.png", term: "Action cards (green)", def: "<strong>Acquire:</strong> drafted during the Assembly at the start of each round. <strong>Keep:</strong> never kept from round to round — Action cards still in hand when the Season ends are discarded and shuffled back for the next round. They let you perform the important actions, like recruiting clans or placing Sanctuaries." },
              { img: "advantage.png", term: "Advantage cards (yellow)", def: "<strong>Acquire:</strong> during the Assembly, the chieftain of each territory takes its matching Advantage card. <strong>Keep:</strong> once in your hand, you keep it for the whole round until you play it — even if you stop being chieftain of that territory. Not kept from round to round, but you can hold the same card in back-to-back rounds as long as you stay chieftain." },
              { img: "epic-tale.png", term: "Epic Tale cards (red)", def: "<strong>Acquire:</strong> drawn when certain effects occur, such as the Bard Action card or placing a new Sanctuary. <strong>Keep:</strong> kept from round to round until played. They evoke the Celtic gods and heroes." },
            ] },
            { t: "h", text: "Effect icons (top-right corner)" },
            { t: "p", html: "These icons summarize a card's general effect:" },
            { t: "icons", items: [
              { img: "build.png", term: "Build", def: "Places Citadels or Sanctuaries." },
              { img: "move.png", term: "Move", def: "Moves clans." },
              { img: "recruit.png", term: "Recruit", def: "Places new clans." },
              { img: "clash.png", term: "Clash", def: "Playing the card may initiate a clash." },
            ] },
            { t: "p", html: "Action cards with a <strong>4</strong> in the bottom-right corner are used only in a 4-player game." },
            { t: "h", text: "Playing cards" },
            { t: "ul", items: [
              "You may play a card even if you can't do everything it says — with a partial effect, or no effect at all. It still counts as \"played.\" (You might do this deliberately instead of passing.)",
              "One or more Triskel cards can be played in response to the same action.",
              "If several players play Triskel cards in response to the same trigger, resolve the active player's card first (in a clash, the active player is the one performing the current maneuver), then the others in turn order.",
              "A Triskel card that says \"After you play a Season card…\" can't be played until the Season card's effect is fully resolved — including any clashes it initiated.",
              "When you play a card that says \"place 1 clan,\" take the clan from <strong>your own</strong> reserve.",
            ] },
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
          summary: "Build the starting island and place your first clans.",
          blocks: [
            { t: "steps", items: [
              { n: "1", title: "Remove 4-player cards", html: "In a 2- or 3-player game, return the Action cards with a <strong>4</strong> in the bottom-right corner to the box." },
              { n: "2", title: "Clans", html: "Each player chooses a color and places their 12 clan figures in front of them: this is their reserve." },
              { n: "3", title: "Tokens", html: "Place the Deed tokens, Pretender tokens, and Festival marker near the play area." },
              { n: "4", title: "Epic Tales", html: "Shuffle the Epic Tale cards into a facedown pile." },
              { n: "5", title: "Territory stack", html: "Shuffle the territory tiles into a facedown stack near the play area." },
              { n: "6", title: "Starting island", html: "Draw territory tiles equal to the number of players and place them faceup, interlocked, at the center of the play area. Each tile must be adjacent to at least two other tiles. Find the Advantage cards matching these territories and place them faceup near the play area; put the rest of the Advantage cards in a facedown pile." },
              { n: "7", title: "Brenn", html: "Give the Brenn marker to a random player." },
              { n: "8", title: "Capital", html: "The Brenn chooses one territory to be the Capital and places the plastic Capital and one Sanctuary there. (The Capital is a Citadel, so it can't go in the Swamp.)" },
              { n: "9", title: "Turn order", html: "The Brenn tosses the Flock of Crows token like a coin. The faceup side shows the direction of turn order for the start of the game." },
              { n: "10", title: "First clans", html: "Starting with the Brenn and going in the Flock of Crows direction, each player in turn places one clan in any territory, until every player has two clans on the board." },
              { n: "11", title: "First Advantage cards", html: "Give each territory's Advantage card to that territory's chieftain, if it has one." },
            ] },
            { t: "note", variant: "tip", title: "Discovery scenario (first game)", text: "For your first game, the rules are unchanged but set up like this:<br>1. Instead of drawing the starting territories, use: <strong>2 players</strong> — Valley and Cove; <strong>3 players</strong> — Valley, Cove, and Plains; <strong>4 players</strong> — Valley, Cove, Plains, and Hills.<br>2. Before building the territory stack, find Meadows, Misty Lands, Forest, Gates of Tír Na Nóg, Highlands, and Mountains. Shuffle these and place them facedown as the bottom of the stack.<br>3. Shuffle the remaining tiles and place them on top." },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- */
    {
      id: "play",
      title: "Playing the Game",
      sections: [
        {
          id: "chieftain",
          title: "Territory Chieftain",
          summary: "Who controls a territory — a concept used everywhere.",
          blocks: [
            { t: "p", html: "The player with the <strong>most clans</strong> in a territory is its <strong>chieftain</strong>. If there's a tie for most clans, the territory has no chieftain." },
            { t: "p", html: "You are <strong>present</strong> in a territory if you have one or more clans there." },
            { t: "example", text: "The Moor contains 4 green clans, 3 blue clans, and 2 white clans. Green has the most clans here, so green is the Moor's chieftain." },
          ],
        },
        {
          id: "assembly",
          title: "Phase 1: The Assembly",
          summary: "Brenn, victory check, Advantage cards, turn order, and the draft.",
          blocks: [
            { t: "p", html: "Complete these six steps in order:" },
            { t: "h", text: "Chieftains' business" },
            { t: "steps", items: [
              { n: "1", title: "Assign Brenn", html: "The chieftain of the Capital territory becomes the Brenn and takes the Brenn marker. If the Capital has no chieftain, the Brenn doesn't change — even if the current Brenn has no clans in the Capital. The Brenn can change <strong>only</strong> at this time, never during the Season." },
              { n: "2", title: "Check for victory", html: "See whether a player has won (see <a href=\"#/inis/end-of-game\">End of the Game</a>). Then all players return their Pretender tokens to the supply." },
              { n: "3", title: "Take Advantage cards", html: "The chieftain of each territory takes that territory's matching Advantage card. If a territory has no chieftain, its card stays faceup near the play area." },
            ] },
            { t: "h", text: "The oracles" },
            { t: "steps", items: [
              { n: "4", title: "Toss the Flock of Crows", html: "The Brenn tosses the Flock of Crows token like a coin (not simply turning it over). Any effect that refers to the \"next player\" or \"turn order\" uses the direction on its faceup side." },
            ] },
            { t: "h", text: "Season preparation" },
            { t: "steps", items: [
              { n: "5", title: "Deal Action cards", html: "<strong>4 players:</strong> the Brenn shuffles all 17 Action cards, randomly sets one aside facedown, and deals four to each player. <strong>3 players:</strong> the same, with the 13 cards left after removing the 4-player cards. <strong>2 players:</strong> see <a href=\"#/inis/two-player\">2-Player Rules</a>." },
              { n: "6", title: "Action card draft (3–4 players)", html: "1. Look at your four Action cards, <strong>hold one</strong>, and pass the other three to the next player (following the Flock of Crows).<br>2. Add your held card to the three passed to you. Look at all four, <strong>hold two</strong>, and pass the other two.<br>3. Add your two held cards to the two passed to you. Look at all four, <strong>hold three</strong>, and pass the last one." },
            ] },
            { t: "p", html: "At the end of the Assembly, each player has four Action cards in hand, and possibly some Advantage and Epic Tale cards." },
            { t: "note", variant: "note", title: "An unusual draft", text: "Unlike most drafting games, in Inis you can pass along a card you held earlier: the card you held in step 1 can be passed on in step 2. This lets you adapt and grab cards you see later that are more appealing." },
            { t: "example", text: "The Capital contains 1 orange clan and 1 white clan. With a tie for most clans, the Capital has no chieftain — so the blue player stays Brenn, even with no clans there." },
          ],
        },
        {
          id: "season",
          title: "Phase 2: The Season",
          summary: "Play cards, pass, or claim a Pretender token until everyone passes.",
          blocks: [
            { t: "p", html: "The Brenn begins the Season by playing the first card, which <strong>must</strong> be a Season card — the Brenn can't pass on the first turn of a round. The Brenn must lead!" },
            { t: "p", html: "Then, in turn order, each player does one of the following:" },
            { t: "ul", items: [
              "<strong>Play a Season card</strong>",
              "<strong>Pass</strong>",
              "<strong>Take a Pretender token</strong>",
            ] },
            { t: "p", html: "Play continues until all players have passed <strong>consecutively</strong>, which ends the Season. Then a new round begins with the Assembly." },
            { t: "h", text: "Play a Season card" },
            { t: "p", html: "A Season card :season: may be an Action :action:, Advantage :advantage:, or Epic Tale :epic-tale: card. Play it, resolve its effect, then discard it. Triskel cards :triskel: are discarded the same way:" },
            { t: "dl", items: [
              { term: ":action: Action", def: "Into a facedown discard pile. You may look through it only when an effect allows (such as the Druid card)." },
              { term: ":advantage: Advantage", def: "Placed facedown near the play area, card back up." },
              { term: ":epic-tale: Epic Tale", def: "Into a faceup discard pile that anyone may look through at any time." },
            ] },
            { t: "h", text: "Pass" },
            { t: "p", html: "Play no card. You can play cards again if the turn comes back to you." },
            { t: "note", variant: "warn", title: "Passing is risky", text: "Passing lets you delay decisions and save cards for later. But if you pass and every other player passes after you, the Season ends — and all unplayed Action cards are discarded." },
            { t: "h", text: "Take a Pretender token" },
            { t: "p", html: "You must meet <strong>at least one</strong> victory condition and not already have a Pretender token. Take a Pretender token from the supply and place it in front of you. You keep it until the Assembly, even if you later stop meeting any victory condition. You can take only one Pretender token per round (you can't take extra to keep them from opponents)." },
            { t: "example", text: "On his turn, the orange player takes a Pretender token because he meets one victory condition: he is present in three territories with a total of six Sanctuaries. At the next Assembly, orange will be among the players checked for victory." },
            { t: "h", text: "If you have no clans on the board" },
            { t: "p", html: "If you have no clans in any territory when your turn begins, discard a Deed token if you have one. Then (whether or not you discarded one) place a total of two clans in any territories. After that, take your turn as normal: play a Season card, pass, or take a Pretender token." },
          ],
        },
        {
          id: "end-of-season",
          title: "End of the Season",
          summary: "What you keep and what you discard.",
          blocks: [
            { t: "p", html: "When all players have passed consecutively, the Season ends:" },
            { t: "ul", items: [
              "Keep all :epic-tale: Epic Tale cards in your hand.",
              "Discard all :action: Action cards.",
              "If you hold an :advantage: Advantage card for a territory where you are no longer chieftain, place it faceup near the play area.",
              "If the Festival marker is in a territory, remove it and place it near the play area.",
              "Deed tokens are kept from round to round.",
            ] },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- */
    {
      id: "clashes",
      title: "Clashes",
      sections: [
        {
          id: "clash-start",
          title: "Starting a Clash",
          summary: "When clashes happen, and who the instigator is.",
          blocks: [
            { t: "p", html: "A <strong>clash</strong> occurs when one or more clans <strong>move</strong> into a territory where any opposing clans are already present. Some card effects cause clashes without any clans moving; these cards show the :clash: icon in the top-right corner." },
            { t: "p", html: "A clan that is <strong>placed</strong> in a territory (such as with the New Clans Action card) does <strong>not</strong> initiate a clash." },
            { t: "p", html: "The owner of the incoming clans is the <strong>instigator</strong>. When a card initiates the clash, the card says who the instigator is. The clans in the territory then settle their differences, aggressively or peacefully." },
            { t: "p", html: "Resolve a clash immediately, before continuing the round. If a single effect causes several clashes (such as the Migration Action card), the instigator chooses which one to resolve first, then which is next, and so on." },
            { t: "p", html: "A clash is resolved in two steps: <strong>1. Citadels</strong>, then <strong>2. Resolution</strong>." },
            { t: "note", variant: "note", title: "Festival", text: "If the Festival marker is in the clashing territory, the player who <strong>initiated</strong> the clash immediately loses one clan, before the Citadels step — even if the players then agree to end the clash peacefully. If that was the initiator's only clan, the clash continues as normal for the remaining players." },
            { t: "note", variant: "note", title: "Initiator vs. instigator", text: "These aren't always the same player. Some effects (like the Highlands Advantage card) change the <em>instigator</em> of a clash, but the Festival penalty still applies to the player who <em>initiated</em> it." },
          ],
        },
        {
          id: "clash-citadels",
          title: "Step 1: Citadels",
          summary: "Shelter clans from the fighting.",
          blocks: [
            { t: "p", html: "Clans can take shelter in the clashing territory's Citadels. A clan in a Citadel is protected and isn't involved in the clash in any way. When the clash ends, the clan leaves the Citadel." },
            { t: "p", html: "Starting with the player after the instigator and going in turn order, each player <strong>except the instigator</strong> may move one of their clans in the territory into an unoccupied Citadel. This can go around several times. When all Citadels are full or no one else wants to use them, go to the Resolution step." },
            { t: "p", html: "Each Citadel protects one clan only. The Capital is a Citadel like any other." },
            { t: "p", html: "Clans in the clashing territory that aren't in a Citadel are <strong>exposed</strong>." },
            { t: "example", text: "Turn order is green, blue, orange, white; the territory has three Citadels and green is the instigator. Blue shelters a clan in a Citadel, orange does the same, and white declines. Back to blue, who shelters another clan in the last Citadel. Now they move on to Resolution." },
          ],
        },
        {
          id: "clash-resolution",
          title: "Step 2: Resolution",
          summary: "Attack, withdraw, or play an Epic Tale, until peace or no exposed clans.",
          blocks: [
            { t: "p", html: "Starting with the instigator and going in turn order, each player with one or more exposed clans performs <strong>one maneuver</strong>. Keep taking turns until the clash ends." },
            { t: "note", variant: "golden", title: "Very important: peace", text: "<strong>Before each maneuver</strong>, the players with exposed clans may discuss and agree to end the clash immediately." },
            { t: "p", html: "If the clash hasn't ended, you <strong>must</strong> perform a maneuver; passing isn't an option during a clash. A clash with several players is every player for themselves: you may attack any opponent, not just the instigator. The three maneuvers are:" },
            { t: "h", text: "Attack" },
            { t: "p", html: "Choose an opponent with one or more exposed clans in the territory. That player chooses one:" },
            { t: "dl", items: [
              { term: "Discard an Action card", def: "Discard an :action: Action card from hand with no effect." },
              { term: "Remove an exposed clan", def: "Return one of their exposed clans to their reserve." },
            ] },
            { t: "p", html: "A player with no Action cards in hand must remove an exposed clan." },
            { t: "h", text: "Withdraw" },
            { t: "p", html: "Move one or more of your exposed clans to adjacent territories <strong>where you are chieftain</strong>. You may divide them among several such territories, including the one the instigator came from. Withdrawing doesn't initiate another clash. If you aren't chieftain of any adjacent territory, you can't withdraw." },
            { t: "h", text: "Epic Tale maneuver" },
            { t: "p", html: "Some Epic Tale cards with the :triskel: Triskel icon can be played \"as a maneuver.\" Like all Triskel cards, only at the timing and conditions printed on the card." },
            { t: "p", html: "After each maneuver (and any Triskel cards played in response), check whether the clash ends. If at least one exposed clan remains, the next player with exposed clans performs a maneuver." },
            { t: "note", variant: "note", title: "Removing a clan", text: "When a clan is removed, take it from the territory and return it to its owner's reserve; it can be used again. \"Remove\" and \"replace\" are different events: a replaced clan isn't considered removed, and cards that respond to one can't be used in response to the other." },
            { t: "note", variant: "note", title: "Multiple clashes from one move", text: "If one effect (such as Migration) moves your clans into several territories and starts several clashes, then while a clash waits to be resolved, the instigator may have the most clans there. While waiting, the instigator counts as that territory's chieftain — so they may withdraw into it, but other players can't." },
            { t: "example", text: "Turn order is green, blue, orange, white. Blue attacks orange; orange has no Action cards, so removes an exposed clan. Orange then withdraws his three remaining exposed clans to the Plains, an adjacent territory where he is chieftain. Before his maneuver, white asks whether everyone agrees to end the clash; green agrees but blue refuses, so white must maneuver. White attacks blue, who discards an Action card. Back to green, who plays the Epic Tale <em>Ogma's Eloquence</em> as a maneuver, which immediately ends the clash. All clans in Citadels return to the territory." },
          ],
        },
        {
          id: "clash-end",
          title: "End of the Clash",
          summary: "Peace or no exposed clans left.",
          blocks: [
            { t: "p", html: "A clash ends when <strong>all involved players agree</strong> to end it, or when there are <strong>no exposed clans</strong> left in the territory. Then all clans in Citadels are taken out and placed back in the territory." },
            { t: "p", html: "If only one player still has exposed clans, they alone decide: end the clash, or perform a maneuver (probably Withdraw). If they withdraw only some of their exposed clans, it's their turn again as the only player with exposed clans — at that point they really should end the clash." },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- */
    {
      id: "winning",
      title: "Winning",
      sections: [
        {
          id: "victory-conditions",
          title: "Victory Conditions",
          summary: "Territories, opposing clans, and Sanctuaries.",
          blocks: [
            { t: "p", html: "There are three victory conditions, and a player may meet several of them:" },
            { t: "dl", items: [
              { term: "Chieftain over six or more opposing clans", def: "Add up the opposing clans in all territories where you are chieftain. Six or more meets this condition." },
              { term: "Present with six or more Sanctuaries", def: "Add up the Sanctuaries in all territories where you have at least one clan (chieftain or not). Six or more meets this condition." },
              { term: "Present in six or more territories", def: "Count the territories where you have at least one clan (chieftain or not). Six or more meets this condition." },
            ] },
            { t: "p", html: "Only the <strong>number</strong> of conditions met matters, not by how much. A player present in eight territories and one present in six have both met the territories condition, equally." },
          ],
        },
        {
          id: "deeds",
          title: "Deeds",
          summary: "Wild tokens that top up a victory condition.",
          blocks: [
            { t: "p", html: "You gain Deed tokens from cards like Bard or Master Craftsman. Keep them in front of you, visible, from round to round. You lose them only when you're reduced to no clans on the board (see <a href=\"#/inis/season\">the Season</a>)." },
            { t: "p", html: "Each Deed is a <strong>wild</strong>: it adds 1 toward any one victory condition. Assign your Deeds freely each time you check for victory, but each Deed counts toward only one condition." },
            { t: "example", text: "Blue is present in four territories with a total of five Sanctuaries, and has two Deeds. He can meet only one condition: territories (4 + 2 Deeds) or Sanctuaries (5 + 1 Deed). With three Deeds, he would meet both." },
          ],
        },
        {
          id: "end-of-game",
          title: "End of the Game",
          summary: "Checking for a High King, and breaking ties.",
          blocks: [
            { t: "p", html: "Only during <strong>Step 2 of the Assembly</strong>, Check for Victory, do players check for a winner." },
            { t: "ul", items: [
              "If no player has a Pretender token, there's no winner — even if players currently meet victory conditions.",
              "Otherwise, check each player with a Pretender token. The one who meets the <strong>most</strong> victory conditions (at least one) wins!",
            ] },
            { t: "h", text: "Ties" },
            { t: "ul", items: [
              "If the Brenn is among the tied players, the Brenn wins.",
              "If the Brenn is not among them, there's no winner.",
            ] },
            { t: "p", html: "If there's no winner, return all Pretender tokens to the supply and continue with the rest of the Assembly." },
            { t: "example", text: "Orange, blue, and green each have a Pretender token. Orange and blue each meet two conditions; green is Brenn and meets one. Orange and blue are tied, and since neither is Brenn, there's no winner and the game continues. At the next Assembly, orange and green both have Pretender tokens and each meets one condition. Green is still Brenn, breaks the tie, and wins." },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- */
    {
      id: "variants",
      title: "2 Players",
      sections: [
        {
          id: "two-player",
          title: "2-Player Rules",
          summary: "A double draft of three cards each.",
          blocks: [
            { t: "p", html: "Remove the Action cards with a <strong>4</strong> in the bottom-right corner. The Flock of Crows isn't used, except to resolve the Gates of Tír Na Nóg territory effect." },
            { t: "p", html: "During the Assembly, replace Steps 5 and 6 with:" },
            { t: "steps", items: [
              { n: "1", title: "Set one aside", html: "Shuffle all Action cards and randomly set one aside facedown." },
              { n: "2", title: "Deal three", html: "The Brenn deals three cards facedown to each player." },
              { n: "3", title: "Hold one", html: "Look at your three cards, hold one, and pass the other two to your opponent." },
              { n: "4", title: "Hold two", html: "Look at your three cards, hold two, and pass the other one to your opponent." },
              { n: "5", title: "Set your cards aside", html: "Place your set of three cards facedown in front of you." },
              { n: "6", title: "Second draft", html: "The Brenn deals three more cards to each player, and you draft them the same way." },
            ] },
            { t: "p", html: "Each player ends with six Action cards from two drafts. The drafts are completely separate: cards from the first draft can't be exchanged during the second." },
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
          id: "terms",
          title: "Game Terms",
          summary: "Glossary of key terms.",
          blocks: [
            { t: "dl", items: [
              { term: "Clan", def: "One figure." },
              { term: "Chieftain", def: "The player with the most clans in a territory (no chieftain on a tie). Receives that territory's Advantage card during the Assembly." },
              { term: "Present", def: "You are present in a territory if you have one or more clans there." },
              { term: "Assembly", def: "At the start of each round, the chieftains gather to share out the responsibilities for the upcoming Season." },
              { term: "Brenn", def: "The tribe leader chosen to guide all the tribes onto the island; the highest authority until a High King is elected. Organizes the Assembly, acts first in the Season, and wins ties for victory. Random at the start; can change during the game." },
              { term: "Capital", def: "The territory chosen by the Brenn at the start of the game. At the start of each Assembly, the Capital's chieftain becomes the Brenn." },
              { term: "Citadel", def: "A fortified village. Clans can shelter in Citadels during clashes." },
              { term: "Sanctuary", def: "A place of worship. Needed for one victory condition; placing a new Sanctuary lets you draw an Epic Tale card." },
              { term: "Instigator", def: "The player who started a clash, typically by moving clans into a territory. Some effects can change who the instigator is." },
              { term: "Exposed", def: "A clan in the clashing territory that isn't in a Citadel." },
              { term: "Attack", def: "One of the maneuvers you can choose during a clash." },
              { term: "Deed", def: "A wild token that adds 1 toward one victory condition." },
            ] },
          ],
        },
        {
          id: "faq",
          title: "Errata & FAQ",
          summary: "Clarifications confirmed by the designer and Matagot.",
          blocks: [
            { t: "note", variant: "note", title: "Source", text: "From the community-compiled <em>Inis Errata and FAQs v1.1</em>; nearly all entries were confirmed by the designer or Matagot staff. General rules points are already folded into the rules above." },
            { t: "h", text: "General" },
            { t: "faq", items: [
              { q: "In a 4-player setup, can a territory touch more than two others?", a: "Yes. Territory tiles must touch at least two others, but may touch three." },
              { q: "In a 2-player game, are the two drafts connected?", a: "No. They are completely separate: the first three cards drafted are set aside and can't be exchanged during the second draft." },
              { q: "Can the Brenn pass on the first turn of a round?", a: "No. The Brenn must play a Season card on the very first turn of the round. The Brenn must lead!" },
              { q: "What if all the buildings of a type are on the board?", a: "There's a finite number of Sanctuaries and Citadels. If they're all on the board, no more can be placed." },
              { q: "Can the Capital be placed in the Swamp?", a: "No. The Capital is still a Citadel." },
              { q: "Can I play a card if I can't do everything it says?", a: "Yes. You can play a card with no effect or a partial effect, and it counts as \"played.\" For example: with Festival and no clan in reserve, you can still place the Festival marker where you are present with a Sanctuary; The Stone of Fal says \"place 2 clans\" but you can play it with one or none in reserve; with Warlord's Triskel effect, you can choose who performs the next maneuver even with no clan to place. You might choose to play a card you can't execute instead of passing." },
              { q: "In a clash with more than two players, who can I attack?", a: "Clashes are every player for themselves (1v1v1v1, not one-versus-all). You may attack an opponent who isn't the instigator." },
              { q: "How do Deeds work when checking for victory?", a: "Allocate them freely each time, but a single Deed can't complete multiple victory conditions at once." },
              { q: "Are Deeds lost at the end of the round?", a: "No. Deeds are kept from round to round. They're lost only if you are reduced to zero clans on the board." },
              { q: "The Epic Tale deck is empty and a player still holds The Dagda. What happens?", a: "Shuffle the Epic Tale discard pile to form a new draw pile." },
              { q: "Does anyone get Advantage cards in the first round?", a: "Yes. After setup, give Advantage cards to the chieftains of any territories." },
              { q: "Is the Flock of Crows flipped or tossed?", a: "During the Assembly it's tossed like a coin, not simply turned over. (The Morrigan is different — see below.)" },
              { q: "Can I take more than one Pretender token in a round to block my opponents?", a: "No. You can't take more than one Pretender token in a round." },
              { q: "Are \"initiator\" and \"instigator\" the same?", a: "Not always. See Highlands + Festival below." },
              { q: "Are \"remove\" and \"replace\" the same?", a: "No, they're different events. Cards that specify one can't be used in response to the other, and a clan that is replaced isn't considered removed." },
              { q: "Two players play Triskel cards in response to the same trigger. Which resolves first?", a: "The active player's card first. In a clash, the active player is the one performing the current maneuver. After that, resolve cards in turn order (Flock of Crows)." },
            ] },
            { t: "h", text: "Territory tiles" },
            { t: "faq", items: [
              { q: "Can the Morrigan trigger Tír Na Nóg?", a: "Under the original French rules, yes, if the order of play changes. The designers suggest ignoring this when playing in English." },
            ] },
            { t: "h", text: "Advantage cards" },
            { t: "faq", items: [
              { q: "Highlands + Festival: who loses a clan?", a: "Highlands lets you change the <em>instigator</em> of a clash, but Festival refers to the <em>initiator</em>. The player who initiated the clash loses a clan; Highlands doesn't change this." },
              { q: "Can Hills cancel Iron Mine?", a: "Yes. Both cards are then discarded." },
              { q: "Iron Mine against an opponent with no Action cards?", a: "Iron Mine is useless then; it doesn't make the opponent lose two clans." },
              { q: "Against Iron Mine, can I discard a second Action card instead of losing a clan?", a: "No." },
              { q: "Can Lost Vale move an opponent's clan?", a: "Yes. It can move a friendly or opposing clan." },
              { q: "Misty Lands + Meadows together?", a: "You choose among one more Epic Tale card (Meadows) but still keep only one (Misty Lands)." },
              { q: "Salt Mine and Cove: can I give back the card I just took?", a: "Yes. With both, you may return the card you just got, since it's already yours; you don't have to return a different card." },
              { q: "Stone Circle: whose clan is discarded to pay?", a: "It must be one of your own clans." },
              { q: "Stone Circle and The Dagda?", a: "Stone Circle lets you retrieve an Epic Tale card instead of discarding it, so it doesn't go to the discard pile — even when The Dagda is played." },
              { q: "What if the Swamp's effect is cancelled (e.g. by The Dagda)?", a: "It's still considered played, so cancelling it has no real effect." },
            ] },
            { t: "h", text: "Epic Tale cards" },
            { t: "faq", items: [
              { q: "Champion's Share vs. Cove?", a: "If Champion's Share is played earlier in the round than Cove, Cove's effect is nullified (though it can still be \"played\"). If Cove is played first, Champion's Share takes the newly set-aside card." },
              { q: "Dagda's Cauldron: what is the \"previous location\"?", a: "Where the clash just happened." },
              { q: "Deirdre's Beauty: can I use the card I just gained against its own clan removal?", a: "Yes. The card is in your hand before Deirdre's Beauty makes you remove a clan, so you can play it right away. For instance, The Dagda's Club lets you avoid removing the clan." },
              { q: "Lug Samildanach and Geis?", a: "Lug Samildanach can be used to keep a card that was just nullified by Geis." },
              { q: "Master Craftsman with no other cards in hand?", a: "You can still play it and draw an Epic Tale card." },
              { q: "Master Craftsman: which cards can I discard?", a: "Any — Advantage (yellow) and Epic Tale (red) cards can be discarded too." },
              { q: "Master Craftsman + Lug's Spear?", a: "Master Craftsman can be played after Lug's Spear to claim a Deed." },
              { q: "Does the Morrigan toss the Flock of Crows?", a: "No. Unlike the Assembly, the Morrigan simply turns it to the other side." },
              { q: "Can the Morrigan start a clash where I have no clans?", a: "Yes." },
              { q: "Tale of Cúchulain when there's only one opposing clan?", a: "You don't have to remove one of your own clans. The correct translation of \"Remove any 2 exposed clans\" is \"up to 2.\"" },
              { q: "The Battle of Moytura: where do clans come from?", a: "Clans are moved or added to the territory in conflict. Those that move come from adjacent territories." },
            ] },
            { t: "h", text: "Action cards" },
            { t: "faq", items: [
              { q: "Citadel: which Advantage cards can I take?", a: "A faceup Advantage card, or one in another player's hand." },
              { q: "Exploration: who places the new tile?", a: "The Brenn chooses the location of the new tile. The explorer chooses its orientation and places one of their clans." },
              { q: "Festival: does a peaceful clash avoid the lost clan?", a: "No. The initiator loses a clan before peace is discussed." },
              { q: "Festival: what if the initiator's only clan is lost?", a: "The clash continues as normal for the remaining players." },
              { q: "What exactly does Geis cancel?", a: "Only the effect/text of an opposing card. The card is still considered played and resolved, with no effect. Geis can't, for instance, block the discarding of an opponent's card." },
              { q: "New Alliance with no clan to replace with?", a: "You can't do the Replace action; you can't take away an opponent's clan with nothing to put in its place." },
              { q: "Warlord: how does the maneuver order continue?", a: "With players 1, 2, 3, 4: player 1 uses Warlord's Triskel effect after player 2's maneuver and chooses herself to go next. Players 3 and 4 are effectively skipped, and the following maneuver is player 2 again (order: 1, 2, 1, 2, 3, 4, …)." },
              { q: "Can Warlord trigger a clash with no opposing clans?", a: "Yes — for instance, to withdraw some or all of your clans to an adjacent territory where you are chieftain without triggering another clash." },
            ] },
          ],
        },
        {
          id: "legends",
          title: "The Legends",
          summary: "The Irish myths behind the Epic Tale cards.",
          blocks: [
            { t: "p", html: "Each Epic Tale card refers to an Irish Celtic legend:" },
            { t: "dl", items: [
              { term: "Diarmuid and Gráinne", def: "Gráinne is betrothed to Fionn mac Cumhaill, a great warrior older than her father. On the wedding day she convinces Diarmuid to elope, and Fionn pursues them endlessly." },
              { term: "Eriu", def: "The Tuatha Dé Danann promised the newly arrived Milesians to name the island after Eriu in exchange for her help. She is the goddess who personifies Ireland." },
              { term: "Battle Frenzy", def: "Some warriors, like Cúchulain, experienced warp spasms that distorted their bodies and gave them a frenzied fighting spirit." },
              { term: "Kernunos' Sanctuary", def: "Kernunos personifies savage people, nature, life, forests, and fertility — a mysterious god apart from the others." },
              { term: "The Otherworld", def: "Tír na nÓg, the land of gods, the dead, and endless joy; the realm of eternal youth where the gods took refuge. Some mortals have found their way in…" },
              { term: "Balor's Eye", def: "Balor, king of the Fomorians and demon of the Northern Islands, had an evil eye in his forehead that could smite his enemies." },
              { term: "The Battle of Moytura", def: "The devastating second battle of Moytura set the Tuatha Dé Danann against the Fomorians. Lug killed his grandfather Balor, and the Fomorians left Ireland." },
              { term: "Deirdre's Beauty", def: "Deirdre was loved by King Conchobar mac Nessa; her beauty caused many tragedies and massacres before she took her own life." },
              { term: "Tale of Cúchulain", def: "One of the greatest Celtic heroes, son of the god Lug, he defended Ulster single-handedly against Queen Maeve's champions, and rejected the advances of the Morrigan." },
              { term: "Dagda's Club", def: "With this weapon, the Dagda can kill — and restore life." },
              { term: "Dagda's Harp", def: "This divine harp plays all songs, especially those of sadness, laughter, and sleep. The Dagda plays it to give rhythm to nature and the four seasons." },
              { term: "Lug's Spear", def: "The spear of the god Lug ensures victory to whoever holds it." },
              { term: "Dagda's Cauldron", def: "This cauldron of abundance can feed all the tribes without running out, and can bring the dead back to life." },
              { term: "Tuan's Memory", def: "Tuan, a druid and hermit, survived for centuries by transforming into different animals. He was in Ireland before the Tuatha Dé Danann and the Fomorians, witnessed the five conquests, and spoke with St. Patrick. He is History's memory." },
              { term: "The Morrigan", def: "Goddess of war and sovereignty and the Dagda's wife. She sometimes appears as a raven." },
              { term: "Cathbad's Word", def: "Cathbad was a druid, prophet, and warrior — father of King Conchobar mac Nessa and tutor of Cúchulain." },
              { term: "The Champion's Share", def: "The best part of a banquet, reserved for the most prestigious warrior — and the cause of many arguments." },
              { term: "The Stone of Fal", def: "Brought to Ireland by the Tuatha Dé Danann, the stone was said to roar at the touch of a man worthy to rule." },
              { term: "Oengus's Ploy", def: "Oengus, son of the Dagda, took his father's castle by asking to live there \"day and night\" — meaning for all eternity." },
              { term: "Tailtu's Land", def: "Daughter of a Fir Bolg king, Tailtu cleared the forest for cultivation and died of exhaustion. Her adoptive son Lug founded the harvest festival, Lughnasadh, in her honor." },
              { term: "Breas' Tyranny", def: "Breas \"the Beautiful\" became king of the Tuatha Dé Danann when Nuada abdicated, but was greedy, hoarded his wealth, and despised the bards. He abdicated after a poet's terrible satire, then led the Fomorians to war against the Tuatha Dé Danann — a war that ended with the second battle of Moytura." },
              { term: "Ogma's Eloquence", def: "Ogma of the Tuatha Dé Danann is the master of eloquence and knowledge, a poet and warrior who invented Ogham, the sacred alphabet." },
              { term: "Streng's Resolve", def: "A Fir Bolg champion who cut off Nuada's hand in the first battle of Moytura. Facing defeat, he and three hundred survivors fought so fiercely that the Tuatha Dé Danann, out of respect, offered them Connacht in north-west Ireland." },
              { term: "The Dagda", def: "The good god, protector of tribes: druid, warrior, sage, harbinger of life and death, and master of time and the seasons." },
              { term: "Manannan's Horses", def: "Manannan mac Lir reigns over the seas and guards the frontier of the Otherworld. He made horses of sea-foam that galloped across the land, through shadows and mists." },
              { term: "Children of Dana", def: "The Tuatha Dé Danann came from the northern islands and settled Ireland, fighting the Fir Bolg and then the Fomorians. Later they withdrew to the Otherworld, making way for Men, the Milesians." },
              { term: "The Fianna", def: "A band of mythical warriors led by Fionn mac Cumhaill — one of the great Celtic heroes: warrior, poet, and unrivaled magician." },
              { term: "Maeve's Wealth", def: "Maeve, Queen of Connacht, shares her wealth with her people. She went to war against Conchobar mac Nessa, king of Ulster, to capture the Brown Bull of Cooley." },
              { term: "Lug Samildanach", def: "Lug of the Tuatha Dé Danann, related to the Fomorians through his grandfather Balor, is master of all arts and sciences. For this, Nuada let him lead the Tuatha Dé Danann in the second battle of Moytura." },
              { term: "Nuada Silverhand", def: "King of the Tuatha Dé Danann, he had to abdicate after losing his arm to Streng, and regained the throne when Dian Cécht made him a silver arm. Balor killed him in the second battle of Moytura." },
            ] },
          ],
        },
      ],
    },
  ],
});
