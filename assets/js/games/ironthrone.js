/* Game of Thrones: The Iron Throne — rules content.
   Source: Game of Thrones: The Iron Throne, Rules of Play (Fantasy Flight Games, 2016).
   Base game only. Rules text is adapted/summarized from the publisher's rulebook.
   Block types understood by the renderer (see app.js):
   p, h, ul, ol, steps, dl, note, example, faq, icons, divider */

Rulebooks.register({
  id: "ironthrone",
  title: "The Iron Throne",
  fullTitle: "Game of Thrones: The Iron Throne",
  tagline: "Negotiation, alliance, and betrayal for 3–5 players",
  accent: "#4a5868",
  theme: { "--accent-ink": "#2f3a46" },
  cover: "♛",
  imgBase: "assets/img/ironthrone/",
  glyphs: {
    challenger: "challenger.png",
    defender: "defender.png",
    power: "power.png",
    influence: "influence.png",
  },
  meta: [
    { label: "Players", value: "3–5" },
    { label: "Time", value: "30–60 minutes" },
    { label: "Ages", value: "18+" },
    { label: "Designers", value: "Bill Eberle, Peter Olotka, Greg Olotka & Justin Kemppainen" },
    { label: "Publisher", value: "Fantasy Flight Games" },
  ],
  blurb:
    "King Robert is dead and the succession is in dispute. Houses Baratheon, Lannister, Stark, Targaryen, and Tyrell scheme, bargain, and betray in a series of encounters — the first to spread all their influence over the other houses claims the Iron Throne.",

  chapters: [
    /* ---------------------------------------------------------------- */
    {
      id: "intro",
      title: "Introduction",
      sections: [
        {
          id: "overview",
          title: "The Game of Thrones",
          summary: "The story, and what you're trying to do.",
          blocks: [
            { t: "p", html: "<em>\"When you play the game of thrones, you win or you die. There is no middle ground.\"</em> — Cersei Lannister" },
            { t: "p", html: "King Robert is dead. The succession is in dispute. The Great Houses of the Seven Kingdoms stand at the brink of war, each poised to claim supremacy or collapse into ruin. House Baratheon, House Lannister, House Stark, House Targaryen, and House Tyrell compete for the ultimate prize in Westeros: the Iron Throne." },
            { t: "p", html: "Each of the three to five players controls one Great House, using the cunning, honor, and brutality of its infamous characters to gain power and control over the other houses. Each turn, characters from the houses clash; the winners spread their influence through the realm." },
            { t: "note", variant: "golden", title: "Goal", text: "Spread your <strong>influence</strong> to the other houses. The game ends when someone has spread all five influence tokens, or when every character of one house is dead. The player with the most influence on other players' boards wins. See <a href=\"#/ironthrone/winning\">Winning the Game</a>." },
          ],
        },
        {
          id: "components",
          title: "Components",
          summary: "What's in the box.",
          blocks: [
            { t: "ul", items: [
              "100 plastic power markers",
              "25 influence tokens (5 per house)",
              "5 influence boards (1 per house)",
              "125 house cards (25 per house)",
              "18 event cards (3 per house, plus 3 special)",
              "25 character tokens (5 per house)",
              "25 leader sheets (5 per house)",
            ] },
            { t: "h", text: "House decks" },
            { t: "p", html: "Each house deck has <strong>4 truce cards</strong>, <strong>10 character cards</strong> (two per character), and <strong>11 hostility cards</strong> with values 1–8, 10, 12, and 20." },
          ],
        },
        {
          id: "key-concepts",
          title: "Power & Influence",
          summary: "The two key concepts.",
          blocks: [
            { t: "icons", items: [
              { img: "power.png", term: "Power", def: "The political and physical strength of a character. Each character token starts with 4 power. The more power a character has, the stronger it is in encounters; a character with <strong>no power immediately dies</strong>. Each leader sheet also starts with 4 power — the house's reserve. Power moves back and forth between sheet and characters as they win or lose." },
              { img: "influence.png", term: "Influence", def: "The threads of control the houses hold over each other. You start with five influence tokens on your influence board. Win encounters to spread them to other houses' boards; spreading all five ends the game." },
            ] },
          ],
        },
        {
          id: "discussion",
          title: "Open Discussion",
          summary: "Beg, promise, threaten, bribe — within three rules.",
          blocks: [
            { t: "p", html: "<em>\"Power resides where men believe it resides. It's a trick, a shadow on the wall.\"</em> — Varys" },
            { t: "p", html: "Every phase can involve discussion. Players can beg, plead, promise, threaten, bribe, and otherwise try to sway each other's decisions — which cards to play, whom to support, whom to gang up on, alliances, betrayals. Discussion can be a very large part of the game." },
            { t: "note", variant: "warn", title: "Table talk rules", text: "• Discussion is allowed in any phase, as long as <strong>all players can hear it</strong>.<br>• Promises are <strong>non-binding</strong> — except that what the two active players agree during a <a href=\"#/ironthrone/encounter\">truce</a> must be carried out as agreed.<br>• You may <em>claim</em> to have particular cards or hostages, but you may not directly <strong>show</strong> them to other players." },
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
          summary: "Houses, leaders, influence, power, and the event deck.",
          blocks: [
            { t: "steps", items: [
              { n: "1", title: "Choose houses", html: "Each player chooses a Great House — Lannister, Stark, Baratheon, Targaryen, or Tyrell — and collects its components (marked with its sigil or colors): 5 character tokens, 1 influence board, 5 leader sheets, 5 influence tokens, and its 25-card house deck." },
              { n: "2", title: "Choose leaders", html: "Each player shuffles their leader sheets and draws two, secretly chooses one as their leader, and then everyone reveals. Return to the box the character token matching your chosen leader, and your unchosen leader sheets." },
              { n: "3", title: "Prepare house components", html: "Shuffle your house deck and place it, your leader sheet, and your four remaining character tokens in your play area. Draw a starting hand of <strong>5 cards</strong>." },
              { n: "4", title: "Prepare influence boards", html: "Place your influence board in the common play area with your five influence tokens on its five spaces." },
              { n: "5", title: "Prepare power", html: "Place <strong>4 power</strong> on each of your character tokens, and <strong>4 power</strong> on your leader sheet." },
              { n: "6", title: "Event deck & first player", html: "Shuffle together the three event cards of each house in play plus the three special event cards to form the event deck. Choose a random first player." },
            ] },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- */
    {
      id: "turn",
      title: "Playing a Turn",
      sections: [
        {
          id: "turn-overview",
          title: "Turn Overview",
          summary: "One encounter per turn, in four phases.",
          blocks: [
            { t: "p", html: "Each turn centers on one <strong>encounter</strong>: a clash between houses and characters, anything from a hard-line negotiation or subtle political maneuvering to all-out battle." },
            { t: "p", html: "Each encounter has two <strong>active players</strong>: the :challenger: <strong>challenger</strong> (the player whose turn it is) and the :defender: <strong>defender</strong>. Each picks a character to take part; then the other players may support one side with a character of their own. Finally each active player secretly chooses a house card. The cards plus the power on the participating characters decide who wins: winners may spread influence, losers lose power and risk their characters' deaths." },
            { t: "ol", items: [
              "<a href=\"#/ironthrone/preparation\">Preparation</a>",
              "<a href=\"#/ironthrone/support\">Support</a>",
              "<a href=\"#/ironthrone/encounter\">Encounter</a>",
              "<a href=\"#/ironthrone/resolution\">Resolution</a>",
            ] },
            { t: "p", html: "At the <strong>start of any turn</strong>, any players may release or torment hostages they hold (see <a href=\"#/ironthrone/hostages\">Hostages</a>)." },
          ],
        },
        {
          id: "preparation",
          title: "1. Preparation",
          summary: "Find the defender, draw, distribute power, choose characters.",
          blocks: [
            { t: "steps", items: [
              { n: "1", title: "Draw an event", html: "The challenger draws the top card of the event deck, which says who the defender is this turn." },
              { n: "2", title: "Draw a card", html: "The challenger and defender each draw one card from their house deck." },
              { n: "3", title: "Distribute power", html: "The challenger and defender each distribute 1 power from their leader sheet to one of their character tokens." },
              { n: "4", title: "Choose characters", html: "The challenger chooses one of their characters to participate, then the defender does. Push each chosen token forward and turn it so its :challenger: challenger or :defender: defender icon faces the common play area, showing which side it's on." },
            ] },
            { t: "h", text: "Event cards" },
            { t: "dl", items: [
              { term: "House events", def: "\"The player controlling House Stark is the defender. If you control House Stark, choose a player. That player is the defender instead.\" (Each house has three.)" },
              { term: "Influential (special)", def: "\"The player who has spread the most influence (other than you) is the defender. If there is a tie, you choose among the tied players.\"" },
            ] },
          ],
        },
        {
          id: "support",
          title: "2. Support",
          summary: "The other players may back a side.",
          blocks: [
            { t: "p", html: "Starting to the left of the challenger and going clockwise, each other player may <strong>offer support</strong> to the challenger or the defender — or stay out of the encounter." },
            { t: "p", html: "To offer support, choose one of your character tokens, push it toward the common play area, and turn it so the same :challenger: or :defender: icon faces the center as the active player you're supporting." },
            { t: "p", html: "That active player may <strong>accept or decline</strong>. If accepted, your character joins their side and stays in position; if declined, it returns to its normal position. Either way, each player can offer support <strong>only once per turn</strong>." },
            { t: "note", variant: "tip", title: "Choosing sides", text: "<em>\"Chaos isn't a pit. Chaos is a ladder.\"</em> — Petyr Baelish<br>Every supporter on the winning side gets the <strong>same rewards</strong> as the active player — including spreading influence — so think hard before helping a rival toward victory. Supporters on the losing side suffer the same penalties too." },
          ],
        },
        {
          id: "encounter",
          title: "3. Encounter",
          summary: "Hostility, truce, or betrayal.",
          blocks: [
            { t: "p", html: "The challenger and defender each secretly place one house card from their hand facedown — usually a <strong>hostility</strong> or <strong>truce</strong> card. A <strong>character card</strong> may also be placed facedown; it then counts as a hostility card with a value of <strong>0</strong> (character cards are usually played for their text instead — see <a href=\"#/ironthrone/character-cards\">Character Cards</a>)." },
            { t: "p", html: "Before placing, the active players usually discuss their intentions — honorable or otherwise. They might \"agree\" a truce is best for everyone, but either could be bluffing. Then both cards are revealed, giving one of three outcomes:" },
            { t: "h", text: "Hostility (both reveal hostility)" },
            { t: "p", html: "Characters scheme against or assault each other. Each side adds its hostility card's value to the <strong>power on all of that side's participating characters</strong>. The higher total <strong>wins</strong>; the lower total <strong>loses</strong>. On a <strong>tie, both sides lose</strong>." },
            { t: "example", title: "Example: hostility", text: "House Lannister wins with 12 power + a 5 hostility card = 17. House Stark, supported by House Baratheon, loses with 10 + 2 + 4 = 16." },
            { t: "h", text: "Truce (both reveal truce)" },
            { t: "p", html: "The two houses talk peacefully. The two active players negotiate openly, and each may bargain for one or more of these from the other:" },
            { t: "ul", items: [
              "Spreading <strong>one</strong> influence token.",
              "Taking up to <strong>two hostages</strong>.",
              "Moving up to <strong>three power</strong> from one active player's leader sheet to the other's.",
            ] },
            { t: "p", html: "The deal can be one-sided or an equal exchange. If <strong>anything</strong> changes hands, there's no winner or loser and no rewards or penalties. If <strong>nothing</strong> changes hands, all players on both sides — supporters included — <strong>lose</strong> and suffer penalties." },
            { t: "ul", items: [
              "Each kind of request can be resolved only once by each active player.",
              "Supporters may join the discussion as table talk, but can't request or receive anything.",
              "The truce deal counts as resolved during the resolution phase, for game effects.",
            ] },
            { t: "h", text: "Betrayal (one hostility, one truce)" },
            { t: "p", html: "One side offers peace while the other takes advantage. The side that revealed the <strong>hostility card wins</strong>, regardless of power or values, and the other side loses. But the betrayed player — who revealed the truce — gets special compensation in hostages (see <a href=\"#/ironthrone/resolution\">Resolution</a>)." },
          ],
        },
        {
          id: "resolution",
          title: "4. Resolution",
          summary: "Rewards, penalties, hostages, and end of turn.",
          blocks: [
            { t: "h", text: "Winning the encounter" },
            { t: "p", html: "In a hostility or betrayal outcome, everyone on the winning side gets the same reward, depending on the side:" },
            { t: "dl", items: [
              { term: ":challenger: Challenger wins", def: "Each player on the challenger's side <strong>spreads one influence</strong> to the defender." },
              { term: ":defender: Defender wins", def: "Each player on the defender's side <strong>draws two cards</strong> and <strong>distributes two power</strong> from their leader sheet to any of their character tokens." },
            ] },
            { t: "h", text: "Losing the encounter" },
            { t: "p", html: "Each player on the losing side, whichever side it was, removes <strong>half the power</strong> from their participating character, <strong>rounded up</strong>, and places it on their leader sheet. A character left with no power immediately dies (see <a href=\"#/ironthrone/character-death\">Character Death</a>)." },
            { t: "h", text: "Taking hostages" },
            { t: "p", html: "After rewards and penalties:" },
            { t: "dl", items: [
              { term: "Hostility outcome", def: "The <strong>winning active player</strong> chooses any one player on the losing side and takes <strong>one hostage</strong> from them." },
              { term: "Betrayal outcome", def: "The <strong>losing active player</strong> (who revealed the truce) takes <strong>one hostage from each player</strong> on the winning side." },
            ] },
            { t: "h", text: "End of the turn" },
            { t: "ul", items: [
              "Return all participating characters to their normal positions.",
              "Put all played and revealed cards in their own discard piles.",
              "Each player with fewer than five house cards in hand draws up to five.",
              "The next player clockwise becomes the challenger and begins a new turn.",
            ] },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- */
    {
      id: "winning-chapter",
      title: "Winning",
      sections: [
        {
          id: "winning",
          title: "Winning the Game",
          summary: "Spreading influence, and how the game ends.",
          blocks: [
            { t: "p", html: "Each time you <strong>spread influence</strong>, move one of your own influence tokens from your board to the board of the player you're spreading influence to. A board can hold any number of other houses' tokens, including several from the same house. (The icons under the tokens on each board have no game function; they just help track progress.)" },
            { t: "p", html: "The game ends when either:" },
            { t: "ul", items: [
              "One or more players have spread <strong>all five</strong> of their influence tokens, or",
              "<strong>All four characters</strong> of a single house are dead.",
            ] },
            { t: "note", variant: "golden", title: "Winner", text: "The player with the <strong>most influence on other players' boards</strong> wins. Tied players share the victory." },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- */
    {
      id: "additional",
      title: "Additional Rules",
      sections: [
        {
          id: "leaders",
          title: "Leader Abilities",
          summary: "Your leader's game-changing ability.",
          blocks: [
            { t: "p", html: "Each leader has an important ability that can substantially change how you play: some modify hostility values, give card draw, let you take hostages, or alter how an encounter is resolved. Each ability states exactly when it can be used and what it does. Using a leader ability is <strong>always optional</strong>." },
            { t: "example", title: "Example leader abilities", text: "<strong>Eddard Stark — Honorable:</strong> After house cards are revealed, if there is a betrayal outcome and you are an active player, resolve a truce outcome instead.<br><strong>Cersei Lannister — Leverage:</strong> Before a player offers support, if you have influence over that house and you are an active player, choose 1 character in that house; that character is forced to support you." },
          ],
        },
        {
          id: "character-cards",
          title: "Character Cards",
          summary: "Special effects tied to your characters.",
          blocks: [
            { t: "p", html: "Each house deck contains character cards showing a character, their name, and text giving a useful advantage." },
            { t: "ul", items: [
              "You may play a character card for its effect, at its stated timing, only while the <strong>matching character is participating</strong> in the encounter.",
              "A card matching your <strong>leader</strong> can be played while <strong>any</strong> of your characters is participating.",
              "As an active player, you may instead place any character card facedown in the encounter phase — it needn't match anything — and it counts as a <strong>hostility card of value 0</strong>.",
            ] },
            { t: "example", title: "Example character card", text: "<strong>Tyrion Lannister — Instinct for Politics:</strong> After house cards are revealed: choose 1 active player that revealed a hostility card. If that player has a higher value hostility card in their hand, they discard the revealed card and replace it with the higher value card." },
          ],
        },
        {
          id: "withdrawing",
          title: "Withdrawing",
          summary: "Supporters leaving an encounter.",
          blocks: [
            { t: "p", html: "Some effects make a supporting player <strong>withdraw</strong>. That player returns their character to its normal position, discards any cards they played, and no longer participates: they get no rewards or penalties. Effects can never allow or force an <strong>active</strong> player to withdraw." },
          ],
        },
        {
          id: "character-death",
          title: "Character Death",
          summary: "Characters with no power die.",
          blocks: [
            { t: "p", html: "If a character has no power on it, it <strong>dies</strong>: flip its token facedown. It can no longer participate in encounters, and cards matching it can't be used for their text." },
            { t: "ul", items: [
              "A <strong>leader can't die</strong>.",
              "If a character dies during an encounter it's in, its player is still involved and can still get rewards or penalties — but the character no longer participates, so its cards can't be played for their text.",
              "Power can't be placed on a dead character.",
              "Cards of dead characters can still be placed facedown by an active player as a value-0 hostility card.",
            ] },
          ],
        },
        {
          id: "hostages",
          title: "Hostages",
          summary: "Taking, releasing, and tormenting hostages.",
          blocks: [
            { t: "p", html: "Taking a hostage means taking and holding one of another player's house cards. Take it from one of:" },
            { t: "ul", items: [
              "The top of that player's house deck.",
              "Their hand, at random.",
              "The hostages they've already taken.",
            ] },
            { t: "p", html: "Place it facedown in your play area. You may look at your own hostages at any time; others can see which house each came from, but not its face. If you take a hostage of your <strong>own</strong> house, it returns to your hand." },
            { t: "ul", items: [
              "If an effect stops an active player receiving rewards, they can't take a hostage.",
              "If an effect stops a player suffering penalties, they can't be chosen to give up a hostage.",
            ] },
            { t: "h", text: "Releasing or tormenting" },
            { t: "p", html: "Hostages aren't used for their values or text. Instead, at the <strong>start of any turn</strong>, any players may release or torment any number of their hostages:" },
            { t: "dl", items: [
              { term: "Release", def: "Return the card to its owner's hand, then draw one card from your own house deck." },
              { term: "Torment", def: "Put the card in its owner's discard pile, with an effect based on its type:<br>• <strong>Leader</strong> (a character card matching that house's leader): immediately return 4 power from that leader sheet to the game box.<br>• <strong>Character</strong> (matching a faceup character token): remove 4 power from that character, placing it on that house's leader sheet.<br>• <strong>Hostility or truce</strong>: choose one character in that house and remove 1 power from it, placing it on <strong>your</strong> leader sheet." },
            ] },
            { t: "note", variant: "tip", title: "Leverage", text: "The threat of releasing or tormenting hostages is strong leverage. Use it to get players to support a side, stay out of an encounter, play (or not play) a card — or any other scheme you can concoct." },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- */
    {
      id: "clarifications",
      title: "Clarifications",
      sections: [
        {
          id: "conflicts",
          title: "Conflict Resolution",
          summary: "Contradictions and simultaneous effects.",
          blocks: [
            { t: "ul", items: [
              "If this rulebook and a game component contradict each other, the <strong>component</strong> wins.",
              "If effects happen at the same time, resolve <strong>leader abilities first</strong>. Other conflicting effects resolve in clockwise order starting with the challenger; if that doesn't work, the challenger decides the order.",
            ] },
          ],
        },
        {
          id: "clarify-power",
          title: "Power & House Cards",
          summary: "Distributing and removing power; hand and deck.",
          blocks: [
            { t: "h", text: "Power" },
            { t: "ul", items: [
              "To <strong>distribute</strong> power, take it from your leader sheet and place it on any of your character tokens — split however you like, and not necessarily on a participating character.",
              "You can't take power from another player's leader sheet, unless an effect specifically allows it.",
              "Power <strong>removed from a character</strong> goes to its leader sheet. Power <strong>removed from a leader sheet</strong> goes back to the game box for the rest of the game.",
              "A character can hold any amount of power.",
              "With no power on your leader sheet, you can't distribute power.",
            ] },
            { t: "h", text: "House cards" },
            { t: "ul", items: [
              "There's no hand size limit. At the end of each turn, draw up to five.",
              "If your house deck runs out, immediately shuffle your discard pile into a new deck.",
              "If you must play a house card but have none (such as the encounter's facedown card), draw and play the top card of your deck.",
              "You can take other houses' cards as hostages, but can't use their encounter options or text.",
            ] },
          ],
        },
        {
          id: "participate",
          title: "Participating",
          summary: "Who counts as participating, and when.",
          blocks: [
            { t: "p", html: "The <strong>participating players</strong> are the two active players and any supporters whose support was accepted. The characters they selected participate too." },
            { t: "ul", items: [
              "Players and characters participate from the start of the encounter phase until the end of the turn.",
              "Characters who withdraw no longer participate.",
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
          summary: "The turn at a glance.",
          blocks: [
            { t: "p", html: "<strong>Start of turn:</strong> any player may release or torment hostages." },
            { t: "dl", items: [
              { term: "1. Preparation", def: "Challenger draws an event card to find the defender. Each active player draws one house card and distributes one power from their leader sheet. Challenger, then defender, chooses a participating character." },
              { term: "2. Support", def: "Each other player may offer one character to either side; the active player accepts or declines." },
              { term: "3. Encounter", def: "Each active player places one card facedown (character cards = hostility 0), then reveal.<br>• <strong>Hostility:</strong> power + hostility value; higher wins, tie = both lose.<br>• <strong>Truce:</strong> open bargaining (1 influence, up to 2 hostages, up to 3 leader-sheet power); no deal = everyone loses.<br>• <strong>Betrayal:</strong> hostility side wins; truce side takes hostages." },
              { term: "4. Resolution", def: "<strong>Challenger wins:</strong> each on that side spreads 1 influence to the defender.<br><strong>Defender wins:</strong> each on that side draws 2 and distributes 2 power.<br><strong>Losers:</strong> remove half the participating character's power, rounded up.<br><strong>Hostages:</strong> hostility — winning active player takes 1 from a loser; betrayal — losing active player takes 1 from each winner.<br>Then everyone draws up to five cards." },
            ] },
          ],
        },
        {
          id: "glossary",
          title: "Glossary",
          summary: "Key terms.",
          blocks: [
            { t: "dl", items: [
              { term: "Active players", def: "The challenger and the defender." },
              { term: ":challenger: Challenger", def: "The player whose turn it is." },
              { term: ":defender: Defender", def: "The player chosen by the event card." },
              { term: "Distribute", def: "Move power from your leader sheet to your character tokens." },
              { term: "Encounter", def: "The clash at the heart of each turn." },
              { term: "Hostage", def: "Another player's house card that you hold, to release or torment later." },
              { term: ":influence: Influence", def: "Tokens you spread to other houses' boards; most influence wins." },
              { term: "Participating", def: "The active players, accepted supporters, and their selected characters." },
              { term: ":power: Power", def: "A character's strength (0 = dead) or a house's reserve on its leader sheet." },
              { term: "Spread influence", def: "Move one of your influence tokens to another player's board." },
              { term: "Supporter", def: "A non-active player whose offered character was accepted." },
            ] },
          ],
        },
      ],
    },
  ],
});
