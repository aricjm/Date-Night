const categories = [
  { id: "home", name: "At Home", shortName: "At Home", emoji: "🕯️", color: "#3a222b", wheelColor: "#8a2e45", text: "#f8ebe4", description: "Dim the lights and stay in", wheelLines: ["AT", "HOME"] },
  { id: "out", name: "Out", shortName: "Out", emoji: "🌃", color: "#241e30", wheelColor: "#31456b", text: "#f4efe8", description: "Leave the house together", wheelLines: ["OUT", "TONIGHT"] },
  { id: "kitchen", name: "Kitchen", shortName: "Kitchen", emoji: "🍷", color: "#33241c", wheelColor: "#7a4324", text: "#f8efe4", description: "Cook, sip, and linger", wheelLines: ["COOK", "& SIP"] },
  { id: "heat", name: "Heat", shortName: "Heat", emoji: "🔥", color: "#3a1c22", wheelColor: "#a12d3c", text: "#fbe8e4", description: "Close, slow, and intentional", wheelLines: ["TURN", "IT UP"] },
  { id: "play", name: "Play", shortName: "Play", emoji: "♠️", color: "#2a2236", wheelColor: "#4a3268", text: "#f6eef8", description: "Games with a little bite", wheelLines: ["PLAY", "DIRTY"] },
  { id: "adventure", name: "Adventure", shortName: "Adventure", emoji: "🗺️", color: "#1e2a24", wheelColor: "#2f5644", text: "#eef6f0", description: "Somewhere you haven't been", wheelLines: ["GO", "SOMEWHERE"] },
  { id: "unwind", name: "Unwind", shortName: "Unwind", emoji: "🛁", color: "#2c2230", wheelColor: "#5c3a58", text: "#f8eef4", description: "Warm, quiet, skin-close", wheelLines: ["SLOW", "DOWN"] },
  { id: "escape", name: "Escape", shortName: "Escape", emoji: "✈️", color: "#262230", wheelColor: "#3d3a62", text: "#f3f0f8", description: "A bigger night, or a night away", wheelLines: ["GET", "AWAY"] }
];

function dateNight(category, idea) {
  const [id, title, emoji, time, minutes, vibe, description, materials, steps, tip] = idea;
  return { id, category, title, emoji, time, minutes, vibe, description, materials, steps, tip };
}

const activities = [
  ...[
    ["phones-away", "Phones in a Drawer", "📵", "90 min", 90, "Easy", "Put both phones in a drawer and give the whole evening to each other.", ["Nothing to buy"], ["Agree on a time, then put both phones in a drawer, face down, silent.", "Pour a drink or make tea and sit somewhere you actually face each other.", "Start with one question: what has felt good lately, and what have you missed.", "Let the conversation wander. If it gets quiet, that can stay.", "Take the phones out only when the time you chose is over."], "If something urgent could come up, one phone can stay in another room on loud for calls only."],
    ["living-room-picnic", "Living Room Picnic", "🧺", "2 hr", 120, "Cozy", "Spread a blanket on the floor, light a few candles, and eat like the room is a private restaurant.", ["Blanket", "Candles or dim lamps", "Something easy to share", "A playlist"], ["Clear a patch of floor and lay the blanket down.", "Set the food out in small shared plates instead of two separate dinners.", "Kill the overhead lights. Candles or one lamp is enough.", "Put on a slow playlist and eat without a show in the background.", "Stay on the blanket after the food is gone."], "Keep candles on a stable surface, away from the blanket."],
    ["first-date-replay", "Replay Your First Date", "💌", "Evening", 180, "Romantic", "Rebuild the night you first went out, as close as memory allows, at home.", ["Notes from what you remember", "A drink or snack from that night", "The song you associate with then"], ["Each of you writes what you remember from the first date before you compare notes.", "Recreate one detail: the drink, the outfit, the song, or the seat you took.", "Tell the version you remember, including the part you were nervous about.", "Name one thing you know now that you wish you had said then.", "End with a kiss that is not in a hurry."], "Memory will not match. The mismatch is part of the fun."],
    ["love-note-hunt", "Hidden Notes", "✉️", "45 min", 45, "Easy", "Write short notes and hide them where the other person will find them tonight.", ["Paper", "A pen"], ["Each of you writes three short notes. One sweet, one specific, one a little wicked.", "Hide them in places the other person will actually pass tonight.", "Hunt at the same time, reading each note out loud when you find it.", "Keep the last note until you are close, on the couch or in bed.", "Leave one note where it will be found tomorrow morning."], "Specific beats generic. A detail only the two of you know lands harder."],
    ["slow-kitchen-dance", "Kitchen Slow Dance", "💃", "30 min", 30, "Romantic", "One song, then another, in the kitchen with the lights low.", ["A playlist", "Nothing to buy"], ["Dim the kitchen lights and start a short slow playlist.", "Dance close enough that talking is optional.", "Trade who leads halfway through.", "Stay for one more song after you think you are done.", "Don't turn the bright lights back on right away."], "Shoes off. The floor is the dance floor."],
    ["photo-booth", "After-Dark Photo Booth", "📸", "40 min", 40, "Playful", "Take a short series of portraits of each other, only for the two of you.", ["A phone camera", "One lamp", "Something you like wearing"], ["Set one lamp so the light hits from the side, not from above.", "Take turns as photographer. Ten frames each, then stop.", "Include one serious portrait, one laugh, and one that feels like a secret.", "Look at them together and keep only the ones you both like.", "Save a shared album and delete the rest."], "These stay between you unless you both say otherwise."],
    ["same-couch-show", "One Episode, Then Us", "🛋️", "2 hr", 120, "Cozy", "Watch exactly one episode of something you both like, then turn it off and stay.", ["A show you both actually want", "A blanket", "Drinks (optional)"], ["Pick the episode before you sit down so you are not scrolling.", "Phones stay off the couch.", "Watch it together, close enough to touch.", "When the credits roll, turn the screen off.", "Spend the next half hour on the couch without putting anything else on."], "The rule is one episode. Renegotiate only out loud."],
    ["breakfast-in-bed-plan", "Tomorrow Morning, Planned Tonight", "☕", "20 min", 20, "Easy", "Decide tonight what tomorrow morning will feel like, then protect it.", ["Nothing to buy"], ["Decide a wake time that is later than usual.", "Choose who makes coffee and what you will eat.", "Put the phones to charge outside the bedroom.", "Name one thing you want the morning to include, even if it is only staying in bed.", "Leave a note on the coffee maker so the plan survives the night."], "A small plan you keep is better than a big one you skip."]
  ].map(idea => dateNight("home", idea)),
  ...[
    ["new-reservation", "Somewhere New", "🍽️", "Evening", 180, "Dressy", "Eat somewhere neither of you has been, and dress like it matters.", ["A reservation", "Outfits you feel good in"], ["Pick a place neither of you has tried. One of you chooses, the other books.", "Get ready in the same room and tell each other what looks good.", "Leave early enough that the drive is not rushed.", "At the table, order one thing to share and one thing that is just yours.", "Walk a block after dinner before you get back in the car."], "If the place is a miss, the night is not. Get dessert somewhere else."],
    ["two-stop-drinks", "Two Stops Only", "🍸", "2 hr", 120, "Dressy", "One cocktail bar, then one more. No third stop, no agenda after.", ["Two spots within a short walk or drive", "Cash or a card"], ["Choose two places before you leave. A favorite and a new one, or two new ones.", "Order something you do not usually get.", "At the first stop, ask one question you have not asked in a while.", "Walk or drive to the second stop and sit closer than you did at the first.", "Go home while you still want another round."], "Decide who is driving before the first drink, and stick to it."],
    ["dessert-only", "Dessert, Nothing Else", "🍫", "90 min", 90, "Easy", "Skip dinner out. Dress up, share one serious dessert, and go home.", ["A bakery, hotel bar, or restaurant that takes dessert seriously"], ["Pick a place known for one dessert, not a whole menu.", "Share it. One fork each, or one spoon.", "Talk about a night you still think about.", "Leave before you order a second thing.", "Take the long way home."], "Going out does not have to be a production to feel like a date."],
    ["night-drive", "Night Drive", "🌙", "75 min", 75, "Easy", "Drive with a playlist and no destination for a while.", ["A car", "A playlist one of you made", "Nothing to buy"], ["One person drives. The other owns the music.", "No navigation for the first twenty minutes.", "Talk, or don't. The point is the dark and the company.", "Stop once, somewhere with a view, a parking lot, or a quiet street.", "Drive home when the playlist ends."], "If you stop, choose a place that feels safe to linger."],
    ["dressed-up-walk", "Dressed Up, Nowhere Fancy", "👠", "90 min", 90, "Dressy", "Wear something you want to be seen in, then walk and get one drink.", ["An outfit", "A neighborhood you can walk"], ["Get ready as if the reservation is somewhere expensive.", "Walk a neighborhood you like, slowly.", "Stop for one drink or a coffee and sit where you can watch people.", "Tell each other what you noticed, including about each other.", "Go home still dressed up and leave the clothes on a little longer."], "The outfit is for each other more than for the room."],
    ["live-music", "Live Music Night", "🎷", "Evening", 180, "Dressy", "See something live, even a small bar set, and stay through the last song.", ["Tickets or a bar with music", "Earplugs (optional)"], ["Pick a show that ends at a human hour.", "Arrive in time to get a spot where you can stand or sit together.", "Put phones away while the set is on.", "After, name the song or moment you want to remember.", "Get food on the way home if you are hungry. The night can stay small."], "Check the volume and the venue so the night stays enjoyable."],
    ["sunset-lookout", "Sunset, Then Dinner", "🌇", "Evening", 150, "Romantic", "Watch the light change somewhere outside, then eat.", ["A viewpoint, roof, or west-facing spot", "A dinner plan after"], ["Leave so you arrive before the light is gone.", "Stand close and watch it without documenting all of it.", "Say one thing you are looking forward to with each other.", "Go to dinner while the sky is still in your head.", "Order something you will want to share."], "A parking lot with a view counts if that is what you have."],
    ["late-food-hall", "Food Hall, Late", "🍜", "2 hr", 120, "Playful", "Split up, each pick a plate the other person did not expect, and trade bites.", ["A food hall or night market"], ["Set a budget and a meeting table.", "Separate for ten minutes and choose for each other.", "Trade plates, or at least the first three bites.", "People-watch and invent a story about one other couple.", "Pick one thing to come back for next time."], "Choosing for each other is the date. The food is the excuse."]
  ].map(idea => dateNight("out", idea)),
  ...[
    ["new-recipe", "A Recipe Neither of You Knows", "🍝", "2 hr", 120, "Cozy", "Cook one new recipe together and eat it at the table, not the couch.", ["Ingredients for one new recipe", "Wine, a cocktail, or sparkling water", "Candles (optional)"], ["Choose the recipe in the afternoon so shopping is not the date.", "Split the work: one chops, one cooks, both taste.", "Put on music and keep phones out of the kitchen.", "Set the table before you plate, even if it is only two plates and a candle.", "Eat slowly and leave the dishes until after."], "Pick a recipe with enough steps to share, not a project that takes all night."],
    ["steak-and-a-bottle", "Steak and a Bottle", "🥩", "2 hr", 120, "Dressy", "Cook a better-than-usual dinner and open something you have been saving.", ["Steaks or a dinner you both love", "A bottle you have been saving", "A simple side"], ["Take the meat out early so it is not cold in the pan.", "One of you cooks, the other sets the table and pours.", "Eat in the dining spot, not in front of a screen.", "Talk about a trip you want, or a night you want to repeat.", "Save the last sip for after the plates are cleared."], "A great dinner at home can outdo a restaurant if you let it."],
    ["fondue-or-chocolate", "Chocolate, Shared", "🍫", "60 min", 60, "Spicy", "Melt chocolate, dip fruit, and feed each other without making it cute.", ["Dark chocolate", "Fruit", "A small pot", "Something to dip"], ["Melt the chocolate slowly so it stays glossy.", "Cut the fruit and set it between you.", "Take turns feeding each other. Hands, not a playlist of jokes.", "Leave a little chocolate and come back to it later if you want.", "Kiss before you do the dishes."], "Hot chocolate stays on the fruit, not on skin that will mind it. Cool it first if you get ideas."],
    ["pizza-from-scratch", "Pizza at the Counter", "🍕", "90 min", 90, "Playful", "Make two small pizzas. Each of you designs one half of the night.", ["Dough, sauce, cheese, a few toppings", "A hot oven"], ["Buy dough if you do not want a project. The date is the building.", "Each person tops their own, including one topping the other must try.", "Eat at the counter, standing or on stools, close.", "Rate them honestly and steal from the better one.", "Save one slice for tomorrow if you can stand to."], "Oven heat is the only heat you need to manage. The rest can be easy."],
    ["cocktail-lab", "Two-Drink Lab", "🍹", "75 min", 75, "Playful", "Make two drinks you have never made and keep the winner.", ["A base spirit or zero-proof stand-in", "Citrus", "Something sweet", "Ice", "Glasses"], ["Look up two simple recipes before you start, then close the tab.", "One of you shakes or stirs, the other garnishes.", "Taste together and decide which one gets a second round.", "Give the winner a name that is a private joke.", "Stop at two if you are driving anywhere later. Zero-proof counts as a full win."], "Measure the first round. Improvise the second only if the first was good."],
    ["blind-tasting", "Blind Taste Test", "👁️", "45 min", 45, "Playful", "Blindfold one of you and taste three things. Then switch.", ["A soft blindfold or scarf", "Three small bites or sips", "Nothing else required"], ["Set out three small tastes: chocolate, cheese, fruit, or three coffees.", "One person wears the blindfold. The other offers each taste slowly.", "Guess, then hear what it actually was.", "Switch roles.", "Keep the blindfold nearby if the night wants to continue."], "Say what is coming close to someone's mouth. Surprise is fun. A shock is not."],
    ["breakfast-for-dinner", "Breakfast for Dinner", "🥞", "60 min", 60, "Cozy", "Make a late, indulgent breakfast and eat it in robes or soft clothes.", ["Eggs, bread, fruit, or pancakes", "Good coffee or tea", "Soft clothes"], ["Change into something soft before you cook.", "Make a breakfast that feels slightly too nice for a Tuesday.", "Eat whenever it is ready, even if that is 8 p.m.", "Leave one candle on.", "Decide that the rest of the night stays low and close."], "Syrup on the plates is plenty. The robes are the dress code."],
    ["counter-tapas", "Tapas at the Counter", "🫒", "90 min", 90, "Romantic", "Several small plates, made in waves, eaten as they are ready.", ["Three or four easy small plates", "Olives, bread, or something salty to start", "A drink"], ["Start with something salty you do not have to cook.", "Cook the rest in waves so you are eating the whole time.", "Stay at the counter instead of moving to the table.", "Feed each other the best bite of each plate.", "Stop cooking while you are still enjoying it."], "Small plates keep you in the kitchen together instead of one person serving the other."]
  ].map(idea => dateNight("kitchen", idea)),
  ...[
    ["massage-trade", "Massage, Then Switch", "🤲", "50 min", 50, "Spicy", "A real massage, twenty minutes each, with oil and no punchline.", ["Massage oil or lotion", "A warm room", "A towel", "Low music"], ["Warm the room and dim everything overhead.", "One of you lies down. The other uses slow hands for twenty minutes.", "Ask what pressure feels good and then do that.", "Switch, and do not rush the second turn because the first felt good.", "Stay close after. The massage does not have to lead anywhere, and it can."], "Check in once, then trust the answer. Stop or change anything that is not welcome."],
    ["wear-it-for-me", "Wear It for Me", "🖤", "Evening", 120, "Spicy", "Get dressed, or undressed, in something that makes you feel like a problem.", ["An outfit, lingerie, or nothing fussy", "A little time alone to get ready", "Music"], ["Split up for twenty minutes and get ready without an audience.", "Meet in the room you chose, lights already low.", "Look at each other before anyone talks.", "Say what you like, specifically.", "Let the rest of the night be unscripted."], "The point is feeling wanted. Go as far as you both want and no further."],
    ["twenty-minute-rule", "Twenty Minutes, No Agenda", "💋", "20 min", 20, "Spicy", "Kiss, touch, and stay in it for twenty minutes with nowhere else to be.", ["A timer", "Nothing to buy"], ["Set a timer for twenty minutes and put the phone face down.", "Start with kissing and agree the timer is a floor, not a finish line.", "If clothes come off, they come off because you want them to.", "When the timer goes, you can stop, keep going, or start it again.", "Say one true thing after."], "Either of you can pause or stop at any point. That is part of the plan, not a failure."],
    ["shower-together", "Shower, Lights Low", "🚿", "30 min", 30, "Spicy", "Share a shower with the bathroom already warm and the lights low.", ["Towels", "A warm bathroom", "Music in another room (optional)"], ["Warm the bathroom before you get in.", "Wash each other's hair or shoulders, slowly.", "Talk less than you think you should.", "Dry each other off after.", "Do not immediately put on the clothes you wore all day."], "Hot water and a slippery floor deserve a little care. Hold on to each other."],
    ["three-wants", "Three Things I Want", "📝", "30 min", 30, "Spicy", "Each of you writes three things you want tonight, then you trade lists.", ["Paper", "A pen", "Privacy while you write"], ["Split up and write three wants. They can be tender, specific, or filthy.", "Trade papers and read them without performing a reaction.", "Each of you picks one thing from the other's list to offer.", "Do those, or save one for later and say when.", "Keep the lists if you want a map for another night."], "Write what you actually want. A honest small thing beats a performed bold one."],
    ["yes-no-maybe", "Yes, No, Maybe", "✅", "40 min", 40, "Spicy", "Go through a short list of ideas and sort them into yes, no, and maybe later.", ["A shared note or a piece of paper", "Nothing to buy"], ["Write ten ideas down together, from kissing in the kitchen to a night away.", "Each of you marks yes, no, or maybe, privately first.", "Compare. A no is closed. A maybe needs a conversation, not pressure.", "Pick one yes and do it tonight or put it on the calendar.", "Save the maybes somewhere you will see them."], "A no does not need a defense. Treat it like useful information."],
    ["slow-song-closer", "One Song, Closer", "🎶", "15 min", 15, "Romantic", "Play one slow song and dance until it ends, closer than a party would allow.", ["One song you both love", "Nothing to buy"], ["Pick the song before you press play.", "Stand up. Shoes off.", "Hands where you both like them.", "Do not talk over the song unless you need to.", "When it ends, stay in the hold for a moment."], "If one song is not enough, play it again. That still counts as the date."],
    ["unscripted-after", "Leave the Rest Unscripted", "🌙", "Evening", 180, "Spicy", "Do the small setup, then stop following instructions and pay attention to each other.", ["Low light", "A made bed or a clear couch", "Water nearby"], ["Make the bed or clear the couch before you start.", "Put water on the nightstand and phones in another room.", "Agree on a word that means pause.", "Start with the thing you already know you both want.", "Follow what is happening instead of a plan."], "Sexy is attention. Check in with a look or a question when you are unsure."]
  ].map(idea => dateNight("heat", idea)),
  ...[
    ["two-truths-desire", "Two Truths and a Desire", "🃏", "40 min", 40, "Playful", "Two true stories and one thing you want. The other person guesses the want.", ["Nothing to buy"], ["Each of you prepares two short true stories and one desire.", "Share all three in a straight face.", "The other guesses which one is the desire.", "If they guess right, they choose a kiss. If they miss, you demonstrate.", "Play until the desires are no longer hypothetical."], "Keep the stories kind. The heat can be in the desire, not in embarrassing each other."],
    ["cards-and-kisses", "Cards, With Stakes", "♥️", "45 min", 45, "Playful", "Play any card game you know. The loser of each hand pays in a kiss or a dare.", ["A deck of cards"], ["Shuffle and pick a game you can play without looking up rules for twenty minutes.", "Before the first hand, agree on the stake: a kiss, a question, or a small dare.", "Play a few hands. Collect the stakes immediately.", "Raise the stake once, if you both want to.", "Abandon the game when it is no longer the interesting part."], "Dares stay inside what you already know is welcome. No surprise humiliation."],
    ["would-you-rather", "Would You Rather, After Dark", "😈", "30 min", 30, "Spicy", "A short round of choices that are about the two of you, not about celebrities.", ["Nothing to buy"], ["Take turns asking a would-you-rather that is about tonight, travel, or desire.", "Answer first, then say why.", "Steal a question and turn it into a plan if you both like it.", "Skip any question that does not feel good. No explanation required.", "End by picking the answer you most want to make real."], "Questions about the two of you will always beat questions about strangers."],
    ["playlist-swap", "Songs That Feel Like Us", "🎧", "50 min", 50, "Romantic", "Each of you plays three songs and says what they have to do with the two of you.", ["Three songs each", "A speaker"], ["Pick the songs before you sit down.", "Play one, then talk before the next.", "Say whether it is about the beginning, the middle, or something you want.", "Build one shared playlist from the songs that survive.", "Slow-dance the last one."], "The explanation matters more than the taste. Let a song be earnest."],
    ["question-jar", "The Question Jar", "🫙", "45 min", 45, "Easy", "Write questions, pull them one at a time, and answer without deflecting.", ["Paper", "A bowl or jar", "A pen"], ["Each of you writes five questions, folds them, and drops them in.", "Draw one at a time. Either of you may answer, then the other adds.", "Include at least two questions that are not safe small talk.", "If a question is too much tonight, put it back and draw another.", "Leave the unanswered ones in the jar for another night."], "Answer the question that was asked. Charming dodges can wait."],
    ["house-scavenger", "House Scavenger Hunt", "🔍", "40 min", 40, "Playful", "A short list of finds around the house, with a prize at the end.", ["A short list", "A prize you choose"], ["Write six clues that lead through rooms you both use.", "Hide one note that is just a compliment.", "Hunt together, not against each other.", "The last clue leads to a prize: a drink, a dance, or something waiting in the bedroom.", "Do the prize. Finding it is not the end."], "Keep the clues findable. Frustration is not the mood."],
    ["cook-off", "Compliment Cook-Off", "👩‍🍳", "75 min", 75, "Playful", "Each of you makes one small dish. The only scores are specific compliments.", ["Two simple things to cook", "Plates"], ["Set a thirty-minute timer.", "Cook at the same time, in the same kitchen, without sabotaging each other.", "Taste both and give three specific compliments each.", "Declare a winner only if it makes you both laugh.", "Eat the rest together."], "Keep it light. The flirt is in the attention, not the scoreboard."],
    ["strip-the-day", "Lose a Layer", "👕", "30 min", 30, "Spicy", "A short game where each round costs one comfortable layer. Stop whenever you want.", ["A simple game: dice, cards, or trivia", "Clothes you do not mind losing"], ["Agree on the end point before you start. It can be 'shirts' or 'we decide in the moment.'", "Play a tiny game. The loser removes one layer.", "You can also pay by answering a question instead of removing anything.", "Either person can end the game and keep the clothes that are left.", "The person with more layers left chooses what happens next."], "Opting out of a round is always allowed. The game only works if it stays fun."]
  ].map(idea => dateNight("play", idea)),
  ...[
    ["new-neighborhood", "A Neighborhood You Don't Know", "🚶", "2 hr", 120, "Easy", "Walk a neighborhood you do not usually walk, and stop when something looks good.", ["Comfortable shoes", "A little cash or a card"], ["Pick a neighborhood neither of you haunts.", "Walk without a restaurant locked in.", "Stop at the first place that smells or looks right.", "Point out one thing you would come back for.", "Talk about a place you used to walk when you were newer to each other."], "Leave the route loose. The discovery is the date."],
    ["class-together", "Take a Class", "🏺", "Evening", 150, "Playful", "Book something you are both bad at: pottery, dance, tasting, or a workshop.", ["A booked class", "Clothes you can move or spill in"], ["Book it ahead so the night is decided.", "Go in expecting to be beginners.", "Flirt with the mess. Help each other.", "After, get food and tell the truth about whose piece was worse.", "Put the result somewhere you will see it, even if it is ridiculous."], "Choose a class with a finish time so the night still has an after."],
    ["hike-then-dinner", "Outside, Then a Table", "🥾", "Half day", 240, "Adventure", "A walk or hike while there is still light, and a real dinner after.", ["Shoes", "Water", "A dinner reservation or a plan"], ["Pick a trail or a long park loop that matches the energy you have.", "Leave phones in pockets except for one photo.", "Talk about something that is not logistics.", "Change or freshen up before dinner if you need to.", "Eat somewhere that feels like a reward."], "Check daylight and the weather. A cold, dark trail is a different date."],
    ["thrift-outfits", "Dress Each Other", "👗", "2 hr", 120, "Playful", "Go to a thrift store and pick one full outfit for each other to wear out after.", ["A thrift store", "A small budget", "A drink plan after"], ["Set a budget and a time limit.", "Split up and build an outfit for the other person.", "Try them on. Veto only if it truly will not be worn.", "Wear the outfits to one drink or dessert.", "Decide what comes home and what goes back."], "The joke outfits are fun until they are not. Leave room for one beautiful choice."],
    ["stargazing", "Stars, or the Best Dark You Can Find", "✨", "90 min", 90, "Romantic", "Go where the sky is darker, lie back, and stay until you are cold or close.", ["A blanket", "Layers", "A dark spot, a roof, or a field", "Nothing else required"], ["Check that the night is clear enough to bother.", "Bring one blanket and lie so you can share it.", "Find three things in the sky, even if one of them is a plane.", "Say something you do not usually say in the living room.", "Go home before you are miserable. Warmth is part of the seduction."], "Tell someone your plan if you are heading somewhere remote."],
    ["market-then-cook", "Market, Then Cook", "🥕", "Half day", 240, "Cozy", "Buy food together with no full menu, then cook what you carried home.", ["A market", "A loose idea of dinner"], ["Walk the market and choose what looks good, not what matches a recipe.", "Give each person one wild-card ingredient.", "Go home and invent the meal from what you bought.", "Open a drink while you cook.", "Eat it even if it is odd. The shopping was the date."], "Hungry shopping leads to chaos. Eat a small bite while you are there."],
    ["loser-plans-next", "A Petty Competition", "🎳", "2 hr", 120, "Playful", "Bowl, play mini golf, or shoot pool. The loser plans the next date.", ["A booking or a walk-in spot"], ["Pick a game that is silly more than serious.", "Talk a little trash and then play.", "The loser owes a date within two weeks and has to pick it.", "The winner buys the snack.", "Put the next date on the calendar before you get home."], "If you both play badly, you both win. Still make the loser choose."],
    ["sunrise-or-sunset-walk", "Golden Hour Walk", "🌅", "60 min", 60, "Romantic", "Walk while the light is doing something beautiful, and hold hands the whole way.", ["Shoes", "A short route", "Nothing to buy"], ["Leave so you catch the light, morning or evening.", "Hold hands even when it is logistically annoying.", "Leave the podcast and the errands out of it.", "Stop once and look at each other, not only at the view.", "Get coffee or a drink at the end."], "Twenty good minutes outside beat an hour of rushing."]
  ].map(idea => dateNight("adventure", idea)),
  ...[
    ["bath-and-music", "A Bath and a Playlist", "🛁", "60 min", 60, "Romantic", "Run a bath, put music on low, and get in together or take turns washing.", ["A bathtub, or a long shower if you do not have one", "A towel", "Music", "Something that smells good (optional)"], ["Start the water before you are ready so you are not waiting cold.", "Phones stay out of the bathroom.", "Get in and do almost nothing for a while.", "Wash each other's shoulders, hair, or feet.", "Get out before the water turns lukewarm and go straight to something soft."], "If there is no tub, a long warm shower with the door closed still counts."],
    ["foot-rub-and-a-show", "Foot Rub, One Show", "🦶", "90 min", 90, "Cozy", "Trade a real foot rub during one episode, then turn the screen off.", ["Lotion (optional)", "A show you both tolerate", "A couch"], ["Start the episode only after you are settled.", "One person gets the first half. Switch at the midpoint.", "Pressure should feel good, not like a dare.", "When the episode ends, the screen goes off.", "Stay on the couch or move to bed without starting another episode."], "Ask before you use lotion, and before you move higher than the ankle."],
    ["good-sheets", "Good Sheets, Nothing Scheduled", "🛏️", "Evening", 150, "Cozy", "Change the sheets, lower the lights, and give the night no job.", ["Clean sheets", "Low light", "Water"], ["Change the sheets together. That is part of the date.", "Open a window for a minute or light something that smells clean.", "Get in earlier than usual.", "Talk, read, touch, or sleep. All of it counts.", "Leave tomorrow morning a little empty on purpose."], "Rest can be intimate. You do not have to turn it into a performance."],
    ["long-talk-in-bed", "A Long Talk in Bed", "💬", "60 min", 60, "Romantic", "Get in bed before you are tired and talk until the conversation changes the night.", ["A made bed", "Nothing to buy"], ["Get in bed while you are still awake.", "Start with a question that is not about the calendar.", "Face each other, or let one of you lie on the other's chest.", "Follow the interesting thread instead of fixing a problem.", "Stop talking when touching says more."], "If a hard topic shows up, you can name it and choose to finish it another time."],
    ["stretch-together", "Stretch, Then Stay", "🧘", "30 min", 30, "Easy", "A short stretch on the floor, close enough to be aware of each other.", ["A mat or a rug", "Comfortable clothes", "Nothing to buy"], ["Put phones away and get on the floor.", "Follow a short stretch you already know, or make one up.", "Help each other only when asked.", "End lying down, looking at the ceiling or at each other.", "Do not immediately stand up and start chores."], "Nothing heroic. The point is the pace."],
    ["masks-and-a-confession", "Face Masks and a Confession", "🧖", "40 min", 40, "Playful", "Put masks on, set a timer, and tell each other one thing you have not said.", ["Two face masks, or a warm washcloth", "A timer"], ["Put the masks on and set a timer for the boring number on the package.", "While you wait, each of you tells one true thing you have been keeping.", "It can be desire, gratitude, or a small fear.", "The other person only has to say thank you.", "Rinse, then kiss carefully so you do not taste the mask."], "A confession is not a complaint about each other unless you both want that conversation."],
    ["read-and-touch", "Read in the Same Room", "📖", "70 min", 70, "Cozy", "Read your own books close enough that your legs touch.", ["Two books, or one book read aloud", "A couch or bed", "A drink"], ["Pick the spot and get the drinks first.", "Read quietly for a while with some part of you touching.", "If one of you wants, read a page out loud.", "Close the books before you are sick of them.", "Let the quiet be the foreplay or the whole night."], "This is a date even if nobody performs. Proximity is the plan."],
    ["sleep-in-pact", "The Sleep-In Pact", "😴", "Overnight", 600, "Cozy", "Protect tomorrow morning. No alarms you do not need, and no plans before noon.", ["Nothing to buy"], ["Look at tomorrow and cancel or move anything that is not real.", "Set one alarm only if life requires it, and make it late.", "Put phones to charge outside the room.", "Decide who gets up first for water or coffee, if either of you does.", "Treat the morning as part of tonight."], "A pact only works if you both defend it. Tell anyone who needs to know."]
  ].map(idea => dateNight("unwind", idea)),
  ...[
    ["one-night-away", "One Night Away", "🏨", "Overnight", 900, "Overnight", "Book one night somewhere else, even if it is twenty minutes from home.", ["A booking", "Overnight bags", "One dinner plan"], ["Pick a place for the room, not for a packed itinerary.", "Pack something you want the other person to see.", "Leave home with enough time to arrive before you are tired.", "Eat one good meal and ignore the rest of the city's to-do list.", "Sleep there. The other bed is the point."], "A nearby hotel counts. Distance is optional. Absence from the house is not."],
    ["vacation-meal", "A Meal from a Trip", "🍝", "2 hr", 120, "Romantic", "Cook or order the meal you still talk about from a trip, and play the songs from then.", ["The recipe or a takeout plan", "Photos from the trip (optional)", "The playlist"], ["Choose the trip before you choose the food.", "Put one photo out, not a whole scroll.", "Eat it slowly and tell one story from that trip the other person might have forgotten.", "Name the next place you want to eat this again.", "Leave the dishes and put the playlist back on."], "You are trying to borrow a feeling, not stage a perfect replica."],
    ["mystery-departure", "We Leave at Seven", "🎒", "Evening", 240, "Adventure", "One of you plans the whole night and tells the other only when to be ready.", ["A plan one of you keeps secret", "A hint about what to wear"], ["The planner gives a time and a dress code, nothing else.", "The other person gets ready without guessing out loud the whole time.", "Reveal the plan in the car or at the door.", "Include one small thing the other person once said they wanted.", "End the night by telling them what you noticed."], "A mystery is a gift, not a test. Pick something you are confident they will like."],
    ["staycation-checklist", "Hotel Rules at Home", "🛎️", "Evening", 180, "Romantic", "Run the house like a hotel for one night: robes, a menu, no chores in sight.", ["Robes or soft clothes", "A short room-service menu", "Fresh towels", "A do-not-disturb sign, or a note"], ["Do the reset before the date starts: dishes, bed, lights.", "Write a three-item room-service menu and take each other's order.", "Phones go in a drawer. Chores are closed.", "Serve the food like you are showing off.", "Turn the sign around only in the morning."], "Do the cleaning earlier. The date starts when the work is already done."],
    ["plan-the-trip", "Plan a Real Trip", "🗺️", "70 min", 70, "Easy", "Open a shared note and actually plan a trip far enough to get excited.", ["A shared note", "A budget you both know", "Nothing to buy tonight"], ["Pick a season and a number of nights.", "Each of you adds one non-negotiable.", "Choose a neighborhood to stay in, not ten attractions.", "Save one photo and one restaurant.", "Put a date on the calendar to book it, even if you do not book tonight."], "Stop while it still feels like desire, before it turns into a spreadsheet fight."],
    ["far-picnic", "A Picnic That Feels Far", "🧺", "2 hr", 140, "Romantic", "Drive somewhere that feels like you left town, even if you did not, and eat outside.", ["A picnic", "A blanket", "A destination that is not your usual park"], ["Pack food that is good cold, plus something to drink.", "Drive far enough that the way home feels like a return.", "Eat without a table if you can.", "Stay after the food for a walk or a long sit.", "Play one song in the car that belongs to the two of you."], "Check bathrooms, weather, and daylight before you commit to the spot."],
    ["sunrise-coffee-out", "Sunrise Coffee, Out", "☕", "90 min", 90, "Easy", "Get up, leave the house, and drink the first coffee somewhere that is not your kitchen.", ["An early alarm", "A café, diner, or thermos and a view"], ["Set the alarm and put it across the room so you both get up.", "Do not open email.", "Go to a place with a window, a counter, or a view.", "Sit on the same side if you can.", "Come home and get back in bed if the day allows."], "This only works if tonight's bedtime is part of the plan."],
    ["bag-by-the-door", "Bags by the Door", "🧳", "Overnight", 800, "Overnight", "Pack a small bag in the afternoon so the night can become a stay without a scramble.", ["Overnight bags packed early", "A flexible booking or a ready home plan"], ["Pack before evening, including the thing you hope gets seen.", "Decide the trigger: if you are both still awake and wanting to go, you go.", "If you stay home, use the bag as a costume change and run the hotel rules anyway.", "Either version ends with breakfast together.", "Tell each other which version you hope happens."], "Have the booking cancelable, or be honestly happy with the at-home version."]
  ].map(idea => dateNight("escape", idea))
];

const emojiGroups = [
  { id: "faces", name: "Faces", emoji: "😀 😃 😄 😁 😆 😅 😂 🙂 🙃 😉 😊 😇 🥰 😍 🤩 😘 😋 😛 😜 🤪 😎 🤓 🧐 🤗 🤭 🤫 🤔 🫡 🤐 🤨 😐 😑 😶 😏 😒 🙄 😬 😮‍💨 😌 😔 😪 🤤 😴 😷 🤒 🤕 🤢 🤮 🥵 🥶 🥳 🥺 😭 😢 😤 😠 😡 🤯 😳 🫣 🫢 🤭 🤠 🥸 👻 💩 👽 🤖 🎃" },
  { id: "people", name: "People", emoji: "👶 🧒 👧 👦 👩 👨 🧑 👵 👴 🧓 👩‍👧 👨‍👧 👩‍👦 👨‍👦 👩‍👩‍👧 👨‍👩‍👧 👩‍👩‍👦 👨‍👨‍👧 👋 🤚 🖐️ ✋ 🖖 👌 🤏 ✌️ 🤞 🤟 🤘 🤙 👈 👉 👆 👇 ☝️ 👍 👎 ✊ 👊 🤛 🤜 👏 🙌 👐 🤲 🙏 💪 🦾 🫶 👀 👁️ 👄 👅 🧠 🦷 🦴 👂 👃" },
  { id: "animals", name: "Animals", emoji: "🐵 🐒 🦍 🦧 🐶 🐕 🦮 🐕‍🦺 🐩 🐺 🦊 🦝 🐱 🐈 🐈‍⬛ 🦁 🐯 🐅 🐆 🐴 🫎 🫏 🐎 🦄 🦓 🦌 🦬 🐮 🐂 🐃 🐄 🐷 🐖 🐗 🐽 🐏 🐑 🐐 🐪 🐫 🦙 🦒 🐘 🦣 🦏 🦛 🐭 🐁 🐀 🐹 🐰 🐇 🐿️ 🦫 🦔 🦇 🐻 🐻‍❄️ 🐨 🐼 🦥 🦦 🦨 🦘 🦡 🐾 🦃 🐔 🐓 🐣 🐤 🐥 🐦 🐧 🕊️ 🦅 🦆 🦢 🦉 🦩 🦚 🦜 🪽 🐸 🐊 🐢 🦎 🐍 🐲 🐉 🦕 🦖 🐳 🐋 🐬 🦭 🐟 🐠 🐡 🦈 🐙 🐚 🪸 🦀 🦞 🦐 🦑 🪼 🐌 🦋 🐛 🐜 🐝 🪲 🐞 🦗 🪳 🕷️ 🕸️ 🦂 🦟 🪰 🪱" },
  { id: "nature", name: "Nature", emoji: "🌵 🎄 🌲 🌳 🌴 🪵 🌱 🌿 ☘️ 🍀 🎍 🪴 🎋 🍃 🍂 🍁 🪺 🪹 🍄 🪷 🌾 💐 🌷 🌹 🥀 🪻 🌺 🌸 🌼 🌻 🌞 🌝 🌛 🌜 🌚 🌕 🌖 🌗 🌘 🌑 🌒 🌓 🌔 🌙 🌎 🌍 🌏 🪐 💫 ⭐ 🌟 ✨ ⚡ ☄️ 💥 🔥 🌈 ☀️ 🌤️ ⛅ 🌥️ ☁️ 🌦️ 🌧️ ⛈️ 🌩️ 🌨️ ❄️ ☃️ ⛄ 🌬️ 💨 🌪️ 🌫️ 🌊 💧 💦 ☔ ☂️ 🌂 🌡️ 🌀" },
  { id: "food", name: "Food", emoji: "🍏 🍎 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🫐 🍈 🍒 🍑 🥭 🍍 🥥 🥝 🍅 🫒 🥑 🍆 🥔 🥕 🌽 🌶️ 🫑 🥒 🥬 🥦 🧄 🧅 🍄 🥜 🌰 🫘 🍞 🥐 🥖 🫓 🥨 🥯 🥞 🧇 🧀 🍖 🍗 🥩 🥓 🍔 🍟 🍕 🌭 🥪 🌮 🌯 🫔 🥙 🧆 🥚 🍳 🥘 🍲 🫕 🥣 🥗 🍿 🧈 🧂 🥫 🍱 🍘 🍙 🍚 🍛 🍜 🍝 🍠 🍢 🍣 🍤 🍥 🥮 🍡 🥟 🥠 🥡 🦪 🍦 🍧 🍨 🍩 🍪 🎂 🍰 🧁 🥧 🍫 🍬 🍭 🍮 🍯 🍼 🥛 ☕ 🫖 🍵 🧃 🥤 🧋 🧉 🍶 🍺 🍻 🥂 🍷 🥃 🧊" },
  { id: "activities", name: "Activities", emoji: "⚽ 🏀 🏈 ⚾ 🥎 🎾 🏐 🏉 🥏 🎱 🪀 🏓 🏸 🏒 🏑 🥍 🏏 🪃 🥅 ⛳ 🪁 🏹 🎣 🤿 🥊 🥋 🎽 🛹 🛼 🛷 ⛸️ 🥌 🎿 ⛷️ 🏂 🪂 🏋️ 🤸 🤼 🤽 🤾 🧘 🛀 🛌 🏃 🚶 🕺 💃 🕴️ 👯 🧖 🎪 🎨 🖌️ 🖍️ 🧵 🪡 🧶 🪢 🎭 🩰 🎤 🎧 🎼 🎹 🥁 🪘 🪇 🎷 🎺 🪗 🎸 🪕 🎻 🪈 🎲 ♟️ 🎯 🎳 🎮 🕹️ 🎰 🧩 🧸 🪅 🪩 🎟️ 🎫 🎉 🎊 🎈 🎀 🪄 🎁 🏆 🥇 🥈 🥉 🏅 🏵️ 🎖️" },
  { id: "travel", name: "Travel", emoji: "🚗 🚕 🚙 🚌 🚎 🏎️ 🚓 🚑 🚒 🚐 🛻 🚚 🚛 🚜 🛵 🏍️ 🛺 🚲 🛴 🛹 🛼 🚏 🛣️ 🛤️ ⛽ 🛞 🚨 🚥 🚦 🚧 ⚓ 🛟 ⛵ 🛶 🚤 🛳️ ⛴️ 🚢 ✈️ 🛩️ 🛫 🛬 🪂 💺 🚁 🚟 🚠 🚡 🛰️ 🚀 🛸 🏠 🏡 🏘️ 🏚️ 🏢 🏬 🏫 🏥 🏦 🏛️ 🏟️ 🏰 🏯 🗼 🗽 ⛪ 🕌 🛕 🕍 ⛩️ 🕋 🌋 🗻 🏕️ 🏖️ 🏜️ 🏝️ 🏞️ 🌅 🌄 🌠 🎇 🎆 🌇 🌆 🏙️ 🌃 🌉 🌌" },
  { id: "objects", name: "Objects", emoji: "⌚ 📱 📲 💻 ⌨️ 🖥️ 🖨️ 🖱️ 🖲️ 🕹️ 💽 💾 💿 📀 📼 📷 📸 📹 🎥 📽️ 🎞️ 📞 ☎️ 📟 📠 📺 📻 🎙️ 🎚️ 🎛️ 🧭 ⏱️ ⏲️ ⏰ 🕰️ ⌛ ⏳ 📡 🔋 🪫 🔌 💡 🔦 🕯️ 🪔 🧯 🛢️ 💸 💵 💴 💶 💷 🪙 💰 💳 💎 ⚖️ 🪜 🧰 🪛 🔧 🔨 ⚒️ 🛠️ ⛏️ 🪚 🔩 ⚙️ 🪝 🧲 🪜 🧪 🧫 🧬 🔬 🔭 📡 💊 🩹 🩺 🩻 🩼 🚪 🪞 🪟 🛏️ 🛋️ 🪑 🚽 🪠 🚿 🛁 🪤 🪒 🧴 🧷 🧹 🧺 🧻 🪣 🧼 🫧 🪥 🧽 🧯 🛒 🚬 🪦 🪧" },
  { id: "symbols", name: "Symbols", emoji: "❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🤎 🩷 🩵 🩶 💔 ❤️‍🔥 ❤️‍🩹 ❣️ 💕 💞 💓 💗 💖 💘 💝 💟 ☮️ ✝️ ☪️ 🕉️ ☸️ ✡️ 🔯 🕎 ☯️ ☦️ 🛐 ⛎ ♈ ♉ ♊ ♋ ♌ ♍ ♎ ♏ ♐ ♑ ♒ ♓ 🆔 ⚛️ 🪯 ☢️ ☣️ 📴 📳 🈶 🉐 🈹 🈚 🈲 🅰️ 🅱️ 🆎 🅾️ 🆑 🆘 ❌ ⭕ 🛑 ⛔ 📛 🚫 💯 💢 ♨️ 🚷 🚯 🚳 🚱 🔞 📵 🚭 ❗ ❕ ❓ ❔ ‼️ ⁉️ 🔅 🔆 🔱 ⚜️ 🔰 ♻️ ✅ ☑️ ✔️ ❎ 🌐 💠 🔘 🔴 🟠 🟡 🟢 🔵 🟣 ⚫ ⚪ 🟤 🔺 🔻 🔸 🔹 🔶 🔷 🔳 🔲 ⭐ 🌟 ✨ 🎵 🎶 🔔 🔕" },
  { id: "in-app", name: "In this app", emoji: [...new Set([...categories.map(category => category.emoji), ...activities.map(activity => activity.emoji)])].join(" ") }
];

let selectedAvatar = "💋";
let selectedEmoji = "💋";
let selectedEmojiGroup = "all";
let emojiSearchQuery = "";

function getAvailableEmojis() {
  return [...new Set(emojiGroups.flatMap(group => group.emoji.split(" ")))];
}

function updateAvatarDisplay() {
  document.getElementById("home-avatar").textContent = selectedAvatar;
  document.getElementById("current-avatar").textContent = selectedAvatar;
}

function saveAvatar(emoji) {
  selectedAvatar = emoji;
  selectEmoji(emoji);
  updateAvatarDisplay();
  try {
    localStorage.setItem("afterDarkAvatar", emoji);
    document.getElementById("settings-status").textContent = "Avatar saved on this device.";
  } catch (error) {
    document.getElementById("settings-status").textContent = "Avatar changed for now, but couldn't be saved on this device.";
    console.error("Could not save the selected avatar.", error);
  }
}

function renderEmojiFilters() {
  const groups = [{ id: "all", name: "All" }, ...emojiGroups.map(group => ({ id: group.id, name: group.name }))];
  document.getElementById("emoji-filters").innerHTML = groups.map(group =>
    `<button class="emoji-filter ${selectedEmojiGroup === group.id ? "active" : ""}" type="button" data-emoji-group="${group.id}" aria-pressed="${selectedEmojiGroup === group.id}">${group.name}</button>`
  ).join("");
}

function renderEmojiGrid() {
  const query = emojiSearchQuery.trim().toLocaleLowerCase();
  const groups = emojiGroups.map(group => ({ ...group, emojis: group.emoji.split(" ") }));
  let matches = groups
    .filter(group => selectedEmojiGroup === "all" || group.id === selectedEmojiGroup)
    .flatMap(group => group.emojis.map(emoji => ({ emoji, group: group.name })));
  matches = [...new Map(matches.map(item => [item.emoji, item])).values()];
  if (query) {
    matches = matches.filter(({ emoji, group }) => {
      const activityNames = activities.filter(activity => activity.emoji === emoji).map(activity => activity.title);
      const categoryNames = categories.filter(category => category.emoji === emoji).map(category => category.name);
      return `${emoji} ${group} ${activityNames.join(" ")} ${categoryNames.join(" ")}`.toLocaleLowerCase().includes(query);
    });
  }
  document.getElementById("emoji-count").textContent = `${matches.length} ${matches.length === 1 ? "emoji" : "emojis"}`;
  document.getElementById("emoji-grid").innerHTML = matches.map(({ emoji, group }) =>
    `<button class="emoji-option ${selectedEmoji === emoji ? "selected" : ""}" type="button" data-emoji="${emoji}" aria-label="Choose ${emoji} as your mark" aria-pressed="${selectedEmoji === emoji}" title="${group}">${emoji}</button>`
  ).join("");
  document.getElementById("emoji-grid").classList.toggle("empty", matches.length === 0);
  if (matches.length === 0) document.getElementById("emoji-grid").innerHTML = `<p class="emoji-empty">No emojis found. Try another search.</p>`;
}

function selectEmoji(emoji) {
  selectedEmoji = emoji;
  document.getElementById("emoji-preview").textContent = emoji;
  document.getElementById("emoji-selection-label").textContent = `${emoji} selected`;
  document.getElementById("copy-emoji-button").disabled = false;
  document.getElementById("use-avatar-button").disabled = false;
  renderEmojiGrid();
}

function initializeSettings() {
  try {
    const savedAvatar = localStorage.getItem("afterDarkAvatar");
    if (savedAvatar && getAvailableEmojis().includes(savedAvatar)) {
      selectedAvatar = savedAvatar;
    }
  } catch (error) {
    document.getElementById("settings-status").textContent = "Saved settings aren't available in this browser; you can still choose an avatar for this visit.";
    console.error("Could not load the saved avatar.", error);
  }
  try {
    const savedBlocks = localStorage.getItem("afterDarkActivityBlocks");
    if (savedBlocks) {
      const parsedBlocks = JSON.parse(savedBlocks);
      if (!Array.isArray(parsedBlocks.categories) || !Array.isArray(parsedBlocks.activities)) {
        throw new Error("Saved activity blocks have an invalid format.");
      }
      blockedCategories = new Set(parsedBlocks.categories.filter(categoryId => categoryById[categoryId]));
      const activityIds = new Set(activities.map(activity => activity.id));
      blockedActivities = new Set(parsedBlocks.activities.filter(activityId => activityIds.has(activityId)));
    }
  } catch (error) {
    document.getElementById("settings-status").textContent = "Couldn't load saved activity blocks; you can still manage them for this visit.";
    console.error("Could not load saved activity blocks.", error);
  }
  try {
    const savedActivityState = localStorage.getItem("afterDarkActivityState");
    if (savedActivityState) {
      const parsedState = JSON.parse(savedActivityState);
      if (!Array.isArray(parsedState.favorites) || !Array.isArray(parsedState.done)) {
        throw new Error("Saved activity status has an invalid format.");
      }
      const activityIds = new Set(activities.map(activity => activity.id));
      favoriteActivities = new Set(parsedState.favorites.filter(activityId => activityIds.has(activityId)));
      completedActivities = new Set(parsedState.done.filter(activityId => activityIds.has(activityId)));
    }
  } catch (error) {
    document.getElementById("settings-status").textContent = "Couldn't load saved favorites and activity history; you can still update them for this visit.";
    console.error("Could not load saved activity status.", error);
  }
  try {
    const savedWheelPrefs = localStorage.getItem("afterDarkWheelPrefs");
    if (savedWheelPrefs) {
      const parsedPrefs = JSON.parse(savedWheelPrefs);
      if (typeof parsedPrefs.sound === "boolean") wheelSoundEnabled = parsedPrefs.sound;
      if (typeof parsedPrefs.celebration === "boolean") wheelCelebrationEnabled = parsedPrefs.celebration;
      if (typeof parsedPrefs.skipDone === "boolean") wheelSkipDone = parsedPrefs.skipDone;
      if (typeof parsedPrefs.noSuppliesOnly === "boolean") wheelNoSuppliesOnly = parsedPrefs.noSuppliesOnly;
    }
  } catch (error) {
    console.error("Could not load saved wheel preferences.", error);
  }
  selectedEmoji = selectedAvatar;
  syncWheelPrefControls();
  updateAvatarDisplay();
  renderEmojiFilters();
  renderEmojiGrid();
  selectEmoji(selectedEmoji);
  renderBlockedCategories();
  renderBlockedActivityCategoryOptions();
  renderBlockedActivityOptions();
  drawWheel();
  renderFilters();
  renderActivities();
}

const categoryById = Object.fromEntries(categories.map(category => [category.id, category]));
for (const activity of activities) {
  const categoryName = categoryById[activity.category].name;
  activity._searchText = [activity.title, activity.description, ...activity.materials, ...activity.steps, categoryName].join(" ").toLowerCase();
  activity._blockSearchText = [activity.title, activity.description, ...activity.materials, categoryName].join(" ").toLowerCase();
}
const wheel = document.getElementById("wheel");
const context = wheel.getContext("2d");
const spinButton = document.getElementById("spin-button");
const spinStatus = document.getElementById("spin-status");
const homeCategories = document.getElementById("home-categories");
const filterContainer = document.getElementById("category-filters");
const searchInput = document.getElementById("activity-search");
let selectedCategory = "all";
const activeQuickFilters = new Set();
const libraryPageSize = 36;
let libraryRenderLimit = libraryPageSize;
let currentActivity = null;
let wheelRotation = 0;
let spinning = false;
let wheelSoundEnabled = true;
let wheelCelebrationEnabled = true;
let wheelSkipDone = false;
let wheelNoSuppliesOnly = false;
const recentSpunIds = [];
let wheelAudioContext = null;
let spinTickFrame = null;
let celebrationCleanupTimer = null;
let blockedCategories = new Set();
let blockedActivities = new Set();
let favoriteActivities = new Set();
let completedActivities = new Set();
const favoritesFilter = "favorites";

function isQuickActivity(activity) {
  return Number.isFinite(activity.minutes) && activity.minutes <= 90;
}

function isNoSuppliesActivity(activity) {
  return activity.materials.every(item => {
    const text = item.toLowerCase();
    return text.includes("(optional)") || /\b(nothing to buy|nothing else required|just the two of you)\b/.test(text);
  });
}

function isActivityBlocked(activity) {
  return blockedCategories.has(activity.category) || blockedActivities.has(activity.id);
}

function getAvailableActivities() {
  return activities.filter(activity => !isActivityBlocked(activity));
}

function getWheelActivities() {
  return getAvailableActivities().filter(activity => {
    if (wheelSkipDone && completedActivities.has(activity.id)) return false;
    if (wheelNoSuppliesOnly && !isNoSuppliesActivity(activity)) return false;
    return true;
  });
}

function saveActivityState() {
  try {
    localStorage.setItem("afterDarkActivityState", JSON.stringify({
      favorites: [...favoriteActivities],
      done: [...completedActivities]
    }));
  } catch (error) {
    document.getElementById("settings-status").textContent = "Activity status changed for now, but couldn't be saved on this device.";
    console.error("Could not save favorites and activity history.", error);
  }
}

function getActivityStateBadges(activity) {
  const badges = [];
  if (favoriteActivities.has(activity.id)) badges.push('<span class="activity-state-badge favorite-badge" title="Favorite" aria-label="Favorite">♥</span>');
  if (completedActivities.has(activity.id)) badges.push('<span class="activity-state-badge done-badge" title="Done before" aria-label="Done before">✓</span>');
  return badges.join("");
}

function updateResultActivityState() {
  if (!currentActivity) return;
  document.getElementById("result-state-indicators").innerHTML = getActivityStateBadges(currentActivity);
}

function toggleActivityState(activityId, state) {
  const stateSet = state === "favorite" ? favoriteActivities : completedActivities;
  if (stateSet.has(activityId)) stateSet.delete(activityId);
  else stateSet.add(activityId);
  saveActivityState();
  renderFilters();
  renderActivities({ resetLimit: false });
  updateResultActivityState();
  updateActivityDialogState(activityId);
  if (state === "done" && wheelSkipDone) {
    drawWheel();
    updateSpinAvailability();
  }
}

function updateActivityDialogState(activityId) {
  const favoriteButton = document.querySelector(`[data-activity-state="favorite"][data-activity-id="${activityId}"]`);
  const doneButton = document.querySelector(`[data-activity-state="done"][data-activity-id="${activityId}"]`);
  const isFavorite = favoriteActivities.has(activityId);
  const isDone = completedActivities.has(activityId);
  if (favoriteButton) {
    favoriteButton.classList.toggle("active", isFavorite);
    favoriteButton.setAttribute("aria-pressed", String(isFavorite));
    favoriteButton.setAttribute("aria-label", isFavorite ? "Remove from favorites" : "Add to favorites");
    favoriteButton.title = isFavorite ? "Favorited" : "Add to favorites";
    favoriteButton.innerHTML = isFavorite ? "&#9829;" : "&#9825;";
  }
  if (doneButton) {
    doneButton.classList.toggle("active", isDone);
    doneButton.setAttribute("aria-pressed", String(isDone));
    doneButton.setAttribute("aria-label", isDone ? "Mark as not done" : "Mark as done");
    doneButton.title = isDone ? "Done before" : "Mark as done";
    doneButton.innerHTML = "&#10003;";
  }
}

function renderBlockedCategories() {
  document.getElementById("blocked-categories").innerHTML = categories.map(category => {
    const count = activities.filter(activity => activity.category === category.id).length;
    const isBlocked = blockedCategories.has(category.id);
    return `<label class="blocked-category"><input type="checkbox" data-block-category="${category.id}" ${isBlocked ? "checked" : ""}><span><b>${category.emoji} ${category.name}</b><small>${isBlocked ? `All ${count} activities blocked` : `Block all ${count} activities`}</small></span></label>`;
  }).join("");
}

function renderBlockedActivityCategoryOptions() {
  const select = document.getElementById("block-activity-category");
  select.innerHTML = `<option value="all">All categories</option>` + categories.map(category =>
    `<option value="${category.id}">${category.emoji} ${category.name}</option>`
  ).join("");
}

function renderBlockedActivityOptions() {
  const query = document.getElementById("block-activity-search").value.trim().toLowerCase();
  const categoryId = document.getElementById("block-activity-category").value;
  const hint = document.getElementById("blocked-activity-hint");
  const results = document.getElementById("blocked-activity-results");
  if (categoryId === "all" && query.length < 2) {
    hint.textContent = "Choose a category or type at least 2 letters to find activities.";
    results.innerHTML = "";
    return;
  }
  const matches = activities.filter(activity => {
    if (categoryId !== "all" && activity.category !== categoryId) return false;
    return !query || activity._blockSearchText.includes(query);
  });
  const shown = matches.slice(0, 60);
  hint.textContent = matches.length > 60
    ? `Showing 60 of ${matches.length} matches. Add a search term to narrow the list.`
    : `${matches.length} ${matches.length === 1 ? "activity" : "activities"} found. Check an activity to block it.`;
  results.innerHTML = shown.map(activity => {
    const category = categoryById[activity.category];
    const categoryBlocked = blockedCategories.has(activity.category);
    return `<label class="blocked-activity"><input type="checkbox" data-block-activity="${activity.id}" ${blockedActivities.has(activity.id) ? "checked" : ""}><span><b>${activity.emoji} ${activity.title}</b><small>${category.name}${categoryBlocked ? " · category is blocked too" : ` · ${activity.materials.length} to bring`}</small></span></label>`;
  }).join("");
}

function updateSpinAvailability() {
  const hasAvailableActivity = getAvailableActivities().length > 0;
  const hasWheelActivity = getWheelActivities().length > 0;
  spinButton.disabled = spinning || !hasWheelActivity;
  if (!hasAvailableActivity && !spinning) {
    spinStatus.textContent = "Every date is blocked. Open settings and let a few back in.";
  } else if (!hasWheelActivity && !spinning) {
    spinStatus.textContent = "No ideas match your wheel filters in Settings. Adjust them to spin again.";
  } else if (hasWheelActivity && (spinStatus.textContent.startsWith("Every date is blocked.") || spinStatus.textContent.startsWith("No ideas match your wheel filters"))) {
    spinStatus.textContent = "A fun surprise is just a spin away!";
  }
}

function saveActivityBlocks() {
  try {
    localStorage.setItem("afterDarkActivityBlocks", JSON.stringify({
      categories: [...blockedCategories],
      activities: [...blockedActivities]
    }));
    document.getElementById("settings-status").textContent = "Activity blocks saved on this device.";
  } catch (error) {
    document.getElementById("settings-status").textContent = "Blocks changed for now, but couldn't be saved on this device.";
    console.error("Could not save activity blocks.", error);
  }
  if (currentActivity && isActivityBlocked(currentActivity)) {
    currentActivity = null;
    document.getElementById("idea-result").classList.add("hidden");
    document.getElementById("idea-empty").classList.remove("hidden");
    document.getElementById("idea-empty").querySelector("p").textContent = "That date is blocked. Spin again.";
  }
  if (selectedCategory !== "all" && selectedCategory !== favoritesFilter && blockedCategories.has(selectedCategory)) {
    selectedCategory = "all";
  }
  renderCategories();
  renderFilters();
  renderActivities();
  renderBlockedCategories();
  renderBlockedActivityOptions();
  drawWheel();
  updateSpinAvailability();
}

function drawWheel() {
  const size = wheel.width;
  const center = size / 2;
  const radius = size / 2 - 12;
  const wheelActivities = getWheelActivities();
  const wheelCategories = categories.filter(category =>
    wheelActivities.some(activity => activity.category === category.id)
  );
  const slice = wheelCategories.length ? (Math.PI * 2) / wheelCategories.length : 0;
  context.clearRect(0, 0, size, size);
  wheel.setAttribute(
    "aria-label",
    wheelCategories.length
      ? `Wheel with ${wheelCategories.length} available ${wheelCategories.length === 1 ? "date category" : "date categories"}: ${wheelCategories.map(category => category.name).join(", ")}.`
      : "The wheel has no dates left. Open settings and unblock a category."
  );
  if (!wheelCategories.length) {
    context.beginPath();
    context.arc(center, center, radius, 0, Math.PI * 2);
    context.strokeStyle = "#e9e1d7";
    context.lineWidth = 5;
    context.stroke();
    context.fillStyle = "#e7d2cb";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "600 19px 'Outfit', 'Segoe UI', sans-serif";
    context.fillText("No dates", center, center - 10);
    context.font = "14px 'Outfit', 'Segoe UI', sans-serif";
    context.fillText("available", center, center + 16);
    return;
  }
  wheelCategories.forEach((category, index) => {
    const start = -Math.PI / 2 + index * slice;
    const end = start + slice;
    context.beginPath();
    if (wheelCategories.length === 1) {
      context.arc(center, center, radius, 0, Math.PI * 2);
    } else {
      context.moveTo(center, center);
      context.arc(center, center, radius, start, end);
      context.closePath();
    }
    context.fillStyle = category.wheelColor;
    context.fill();
    if (wheelCategories.length > 1) {
      context.strokeStyle = "#fffdf9";
      context.lineWidth = 5;
      context.stroke();
    }
    const mid = wheelCategories.length === 1 ? -Math.PI / 2 : start + slice / 2;
    context.save();
    context.translate(center + Math.cos(mid) * radius * (wheelCategories.length === 1 ? .6 : .68), center + Math.sin(mid) * radius * (wheelCategories.length === 1 ? .6 : .68));
    context.rotate(mid + Math.PI / 2);
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = `${wheelCategories.length > 6 ? 23 : 30}px 'Apple Color Emoji', 'Segoe UI Emoji', sans-serif`;
    context.fillText(category.emoji, 0, -13);
    context.fillStyle = category.text;
    context.font = wheelCategories.length > 6 ? "700 10px 'Outfit', 'Segoe UI', sans-serif" : "700 13px 'Outfit', 'Segoe UI', sans-serif";
    const labelLines = category.wheelLines || [category.shortName.toUpperCase()];
    labelLines.forEach((line, lineIndex) => context.fillText(line, 0, 9 + lineIndex * (wheelCategories.length > 6 ? 12 : 15)));
    context.restore();
  });
  context.beginPath();
  context.arc(center, center, radius, 0, Math.PI * 2);
  context.strokeStyle = "#fffdf9";
  context.lineWidth = 7;
  context.stroke();
}

function renderCategories() {
  homeCategories.innerHTML = categories.map(category => {
    const count = getAvailableActivities().filter(activity => activity.category === category.id).length;
    const status = count ? `${count} available ideas` : "Blocked in settings";
    return `<button type="button" class="category-card" data-category="${category.id}" style="background:${category.color};border-color:${category.color}"><span class="category-emoji" aria-hidden="true">${category.emoji}</span><strong>${category.name}</strong><small>${status} · ${category.description}</small></button>`;
  }).join("");
}

function renderFilters() {
  const availableActivities = getAvailableActivities();
  const allCount = availableActivities.length;
  const favoriteCount = availableActivities.filter(activity => favoriteActivities.has(activity.id)).length;
  filterContainer.innerHTML = `<button type="button" class="filter-chip ${selectedCategory === "all" ? "active" : ""}" data-filter="all">All ideas <span>(${allCount})</span></button><button type="button" class="filter-chip ${selectedCategory === favoritesFilter ? "active" : ""}" data-filter="${favoritesFilter}">♥ Favorites <span>(${favoriteCount})</span></button>` +
    categories.map(category => {
      const count = availableActivities.filter(activity => activity.category === category.id).length;
      return `<button type="button" class="filter-chip ${selectedCategory === category.id ? "active" : ""}" data-filter="${category.id}">${category.emoji} ${category.shortName} <span>(${count})</span></button>`;
    }).join("");
  const mobileCategorySelect = document.getElementById("mobile-category-filter");
  if (mobileCategorySelect) {
    mobileCategorySelect.innerHTML = `<option value="all">All ideas (${allCount})</option><option value="${favoritesFilter}">♥ Favorites (${favoriteCount})</option>` +
      categories.map(category => {
        const count = availableActivities.filter(activity => activity.category === category.id).length;
        return `<option value="${category.id}">${category.emoji} ${category.name} (${count})</option>`;
      }).join("");
    mobileCategorySelect.value = selectedCategory;
  }
}

function renderQuickFilters() {
  document.querySelectorAll("[data-quick-filter]").forEach(button => {
    button.setAttribute("aria-pressed", String(activeQuickFilters.has(button.dataset.quickFilter)));
  });
  const hasActiveFilters = selectedCategory !== "all" || activeQuickFilters.size > 0 || searchInput.value.trim().length > 0;
  document.getElementById("clear-filters-button")?.classList.toggle("hidden", !hasActiveFilters);
}

function debounce(fn, wait = 140) {
  let timerId = null;
  return (...args) => {
    if (timerId) clearTimeout(timerId);
    timerId = window.setTimeout(() => fn(...args), wait);
  };
}

function renderActivities({ resetLimit = true } = {}) {
  if (resetLimit) libraryRenderLimit = libraryPageSize;
  const query = searchInput.value.trim().toLowerCase();
  const filtered = getAvailableActivities().filter(activity => {
    const matchesCategory = selectedCategory === "all"
      || (selectedCategory === favoritesFilter ? favoriteActivities.has(activity.id) : activity.category === selectedCategory);
    const matchesQuick = (!activeQuickFilters.has("not-done") || !completedActivities.has(activity.id))
      && (!activeQuickFilters.has("quick") || isQuickActivity(activity))
      && (!activeQuickFilters.has("no-supplies") || isNoSuppliesActivity(activity));
    return matchesCategory && matchesQuick && (!query || activity._searchText.includes(query));
  });
  const shown = filtered.slice(0, libraryRenderLimit);
  const remaining = filtered.length - shown.length;
  renderQuickFilters();
  document.getElementById("library-count").textContent = remaining > 0
    ? `Showing ${shown.length} of ${filtered.length} dates`
    : `${filtered.length} ${filtered.length === 1 ? "date" : "dates"}`;
  document.getElementById("no-results").classList.toggle("hidden", filtered.length > 0);
  document.querySelector("#no-results p").textContent = selectedCategory === favoritesFilter && !query && activeQuickFilters.size === 0
    ? "Tap the heart on a date to save it here."
    : "Try another search, clear a quick filter, or choose a different category.";
  document.getElementById("activity-grid").classList.toggle("hidden", filtered.length === 0);
  const moreContainer = document.getElementById("library-more");
  const loadMoreButton = document.getElementById("load-more-button");
  if (moreContainer && loadMoreButton) {
    moreContainer.classList.toggle("hidden", remaining <= 0);
    if (remaining > 0) {
      const nextBatch = Math.min(libraryPageSize, remaining);
      loadMoreButton.textContent = `Show ${nextBatch} more (${remaining} remaining)`;
    }
  }
  document.getElementById("activity-grid").innerHTML = shown.map(activity => {
    const category = categoryById[activity.category];
    const stateBadges = getActivityStateBadges(activity);
    const stateSummary = [favoriteActivities.has(activity.id) ? "favorite" : "", completedActivities.has(activity.id) ? "done before" : ""].filter(Boolean).join(", ");
    return `<article class="activity-card" tabindex="0" role="button" data-activity="${activity.id}" aria-label="Open ${activity.title}${stateSummary ? `, ${stateSummary}` : ""}"><div class="card-art" style="background:${category.color}" aria-hidden="true">${activity.emoji}<span class="activity-state-indicators">${stateBadges}</span></div><div class="card-content"><span class="category-pill" style="background:${category.color}">${category.emoji} ${category.name}</span><h3>${activity.title}</h3><p>${activity.description}</p><div class="card-meta"><span>◷ ${activity.time}</span><span>${activity.vibe}</span></div></div></article>`;
  }).join("");
}

function showView(name) {
  document.querySelectorAll(".view").forEach(view => view.classList.toggle("active", view.id === `${name}-view`));
  document.querySelectorAll(".nav-link").forEach(button => button.classList.toggle("active", button.dataset.view === name));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openLibrary(category = "all", query = "") {
  selectedCategory = category;
  searchInput.value = query;
  renderFilters();
  renderActivities();
  showView("library");
}

function renderIdea(activity) {
  currentActivity = activity;
  const category = categoryById[activity.category];
  document.getElementById("idea-empty").classList.add("hidden");
  document.getElementById("idea-result").classList.remove("hidden");
  const pill = document.getElementById("result-category");
  pill.textContent = `${category.emoji} ${category.name}`;
  pill.style.background = category.color;
  document.getElementById("result-art").textContent = activity.emoji;
  document.getElementById("result-art").style.background = category.color;
  document.getElementById("result-title").textContent = activity.title;
  document.getElementById("result-description").textContent = activity.description;
  document.getElementById("result-time").textContent = `◷ ${activity.time}`;
  document.getElementById("result-age").textContent = `♡ ${activity.vibe}`;
  document.getElementById("result-grownup").textContent = "Just the two of you";
  updateResultActivityState();
  spinStatus.textContent = `Tonight's ${category.name.toLowerCase()} date is ready.`;
}

function syncWheelPrefControls() {
  const quickToggle = document.getElementById("wheel-sound-toggle");
  const soundCheckbox = document.getElementById("pref-wheel-sound");
  const celebrationCheckbox = document.getElementById("pref-wheel-celebration");
  const skipDoneCheckbox = document.getElementById("pref-wheel-skip-done");
  const noSuppliesCheckbox = document.getElementById("pref-wheel-no-supplies");
  if (quickToggle) {
    const label = wheelSoundEnabled ? "Mute wheel sound" : "Unmute wheel sound";
    const title = wheelSoundEnabled ? "Wheel sound on (click to mute)" : "Wheel sound off (click to unmute)";
    quickToggle.setAttribute("aria-pressed", String(wheelSoundEnabled));
    quickToggle.setAttribute("aria-label", label);
    quickToggle.setAttribute("title", title);
  }
  if (soundCheckbox) soundCheckbox.checked = wheelSoundEnabled;
  if (celebrationCheckbox) celebrationCheckbox.checked = wheelCelebrationEnabled;
  if (skipDoneCheckbox) skipDoneCheckbox.checked = wheelSkipDone;
  if (noSuppliesCheckbox) noSuppliesCheckbox.checked = wheelNoSuppliesOnly;
}

function saveWheelPrefs(showStatus = true) {
  syncWheelPrefControls();
  try {
    localStorage.setItem("afterDarkWheelPrefs", JSON.stringify({
      sound: wheelSoundEnabled,
      celebration: wheelCelebrationEnabled,
      skipDone: wheelSkipDone,
      noSuppliesOnly: wheelNoSuppliesOnly
    }));
    if (showStatus) {
      document.getElementById("settings-status").textContent = "Wheel preferences saved on this device.";
    }
  } catch (error) {
    if (showStatus) {
      document.getElementById("settings-status").textContent = "Preferences updated for now, but couldn't be saved on this device.";
    }
    console.error("Could not save wheel preferences.", error);
  }
}

function getWheelAudioContext() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  try {
    // Apply a playback session only after the user explicitly starts or enables sound.
    // This lets iOS play effects while Silent Mode is on.
    if (navigator.audioSession && navigator.audioSession.type !== "playback") {
      try { navigator.audioSession.type = "playback"; } catch (error) { /* Browser does not allow changing the session type. */ }
    }
    if (!wheelAudioContext || wheelAudioContext.state === "closed") wheelAudioContext = new AudioCtx();
    if (wheelAudioContext.state !== "running") {
      wheelAudioContext.resume().catch(error => console.warn("Could not resume sound playback.", error));
    }
    return wheelAudioContext;
  } catch (error) {
    console.error("Audio playback isn't available in this browser.", error);
    return null;
  }
}

function playWheelTick() {
  if (!wheelSoundEnabled) return;
  const audioCtx = getWheelAudioContext();
  if (!audioCtx) return;
  try {
    const now = audioCtx.currentTime;
    const oscillator = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(700, now);
    oscillator.frequency.exponentialRampToValueAtTime(300, now + 0.028);
    gain.gain.setValueAtTime(0.13, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
    oscillator.connect(gain);
    gain.connect(audioCtx.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.075);
  } catch (error) {
    console.error("Could not play wheel tick.", error);
  }
}

const categoryMelodies = {
  home: { type: "sine", gain: 0.05, notes: [[392, 0, 0.36], [493.88, 0.16, 0.4], [587.33, 0.34, 0.5]] },
  out: { type: "triangle", gain: 0.045, notes: [[349.23, 0, 0.18], [440, 0.12, 0.2], [523.25, 0.26, 0.36]] },
  kitchen: { type: "sine", gain: 0.05, notes: [[440, 0, 0.16], [554.37, 0.12, 0.18], [659.25, 0.28, 0.4]] },
  heat: { type: "sine", gain: 0.05, notes: [[311.13, 0, 0.34], [369.99, 0.16, 0.36], [466.16, 0.34, 0.5]] },
  play: { type: "triangle", gain: 0.045, notes: [[392, 0, 0.12], [493.88, 0.1, 0.12], [587.33, 0.2, 0.14], [493.88, 0.32, 0.28]] },
  adventure: { type: "sine", gain: 0.045, notes: [[329.63, 0, 0.2], [440, 0.14, 0.22], [554.37, 0.32, 0.4]] },
  unwind: { type: "sine", gain: 0.038, notes: [[349.23, 0, 0.46], [329.63, 0.24, 0.5], [293.66, 0.5, 0.6]] },
  escape: { type: "sine", gain: 0.045, notes: [[293.66, 0, 0.28], [370, 0.16, 0.3], [440, 0.36, 0.48]] }
};

function playCelebrationChime(categoryId) {
  if (!wheelSoundEnabled) return;
  const audioCtx = getWheelAudioContext();
  if (!audioCtx) return;
  try {
    const melody = categoryMelodies[categoryId] || categoryMelodies.home;
    const startTime = audioCtx.currentTime;
    melody.notes.forEach(([frequency, offset, duration, slideTo]) => {
      const noteStart = startTime + offset;
      const oscillator = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      oscillator.type = melody.type;
      oscillator.frequency.setValueAtTime(frequency, noteStart);
      if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(slideTo, noteStart + duration * 0.85);
      gain.gain.setValueAtTime(0.0001, noteStart);
      gain.gain.linearRampToValueAtTime(Math.min(melody.gain * 2.2, 0.14), noteStart + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + duration);
      oscillator.connect(gain);
      gain.connect(audioCtx.destination);
      oscillator.start(noteStart);
      oscillator.stop(noteStart + duration + 0.02);
    });
  } catch (error) {
    console.error("Could not play celebration chime.", error);
  }
}

function getCurrentWheelDegrees() {
  const transform = getComputedStyle(wheel).transform;
  if (!transform || transform === "none") return 0;
  try {
    const matrix = new DOMMatrix(transform);
    return Math.atan2(matrix.b, matrix.a) * (180 / Math.PI);
  } catch (error) {
    return 0;
  }
}

function trackSpinTicks(sliceDegrees, startRotation) {
  if (spinTickFrame) cancelAnimationFrame(spinTickFrame);
  let lastRaw = getCurrentWheelDegrees();
  let trackedRotation = startRotation;
  let lastTickIndex = Math.floor(trackedRotation / sliceDegrees);
  function step() {
    if (!spinning) return;
    const raw = getCurrentWheelDegrees();
    const delta = ((raw - lastRaw + 540) % 360) - 180;
    if (delta > 0) trackedRotation += delta;
    lastRaw = raw;
    const tickIndex = Math.floor(trackedRotation / sliceDegrees);
    if (tickIndex > lastTickIndex) {
      lastTickIndex = tickIndex;
      playWheelTick();
    }
    spinTickFrame = requestAnimationFrame(step);
  }
  spinTickFrame = requestAnimationFrame(step);
}

function triggerCelebration() {
  const layer = document.getElementById("celebration-layer");
  const result = document.getElementById("idea-result");
  if (!layer || !result) return;
  if (celebrationCleanupTimer) clearTimeout(celebrationCleanupTimer);
  layer.innerHTML = "";
  result.classList.remove("celebrating");
  if (!wheelCelebrationEnabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  void result.offsetWidth;
  result.classList.add("celebrating");
  const colors = ["#e07a86", "#d4b483", "#f3e0d4", "#a12d3c", "#c9a0b0", "#f6efe6"];
  const shapes = ["dot", "ribbon", "spark"];
  const sparks = ["✦", "♥", "♡"];
  const pieces = [];
  for (let i = 0; i < 24; i++) {
    const angle = (Math.PI * 2 * i) / 24 + (Math.random() - 0.5) * 0.25;
    const distance = 75 + Math.random() * 115;
    const tx = Math.round(Math.cos(angle) * distance);
    const ty = Math.round(Math.sin(angle) * distance - 18);
    const rot = Math.round((Math.random() - 0.5) * 420);
    const delay = Math.round(Math.random() * 140);
    const duration = Math.round(950 + Math.random() * 400);
    const color = colors[i % colors.length];
    const shape = shapes[i % shapes.length];
    const style = `--tx:${tx}px;--ty:${ty}px;--rot:${rot}deg;--delay:${delay}ms;--duration:${duration}ms;${shape === "spark" ? `color:${color}` : `background:${color}`}`;
    const symbol = shape === "spark" ? sparks[i % sparks.length] : "";
    pieces.push(`<span class="confetti-piece confetti-${shape}" style="${style}">${symbol}</span>`);
  }
  layer.innerHTML = pieces.join("");
  celebrationCleanupTimer = window.setTimeout(() => {
    layer.innerHTML = "";
    result.classList.remove("celebrating");
  }, 1500);
}

function spinWheel() {
  if (spinning) return;
  const wheelActivities = getWheelActivities();
  const availableCategories = categories.filter(category =>
    wheelActivities.some(activity => activity.category === category.id)
  );
  if (!availableCategories.length) {
    updateSpinAvailability();
    return;
  }
  spinning = true;
  spinButton.disabled = true;
  spinStatus.textContent = "Finding tonight…";
  if (wheelSoundEnabled) {
    getWheelAudioContext();
    playWheelTick();
  }
  const category = availableCategories[Math.floor(Math.random() * availableCategories.length)];
  const categoryIndex = availableCategories.indexOf(category);
  const categoryOptions = wheelActivities.filter(activity => activity.category === category.id);
  const freshOptions = categoryOptions.filter(activity => !recentSpunIds.includes(activity.id));
  const options = freshOptions.length ? freshOptions : categoryOptions;
  const activity = options[Math.floor(Math.random() * options.length)];
  recentSpunIds.push(activity.id);
  if (recentSpunIds.length > 8) recentSpunIds.shift();
  const sliceDegrees = 360 / availableCategories.length;
  const targetDegrees = availableCategories.length === 1 ? 0 : 360 - (categoryIndex + .5) * sliceDegrees;
  const currentDegrees = ((wheelRotation % 360) + 360) % 360;
  const extraDegrees = 360 * (5 + Math.floor(Math.random() * 3));
  const startRotation = wheelRotation;
  wheelRotation += extraDegrees + ((targetDegrees - currentDegrees + 360) % 360);
  wheel.style.transform = `rotate(${wheelRotation}deg)`;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReducedMotion) trackSpinTicks(sliceDegrees, startRotation);
  window.setTimeout(() => {
    if (spinTickFrame) {
      cancelAnimationFrame(spinTickFrame);
      spinTickFrame = null;
    }
    renderIdea(activity);
    spinning = false;
    drawWheel();
    updateSpinAvailability();
    playCelebrationChime(activity.category);
    triggerCelebration();
  }, prefersReducedMotion ? 60 : 4450);
}

function showActivity(activityId) {
  clearInterval(timerInterval); timerInterval = null; timerRemaining = 1200;
  const activity = activities.find(item => item.id === activityId);
  if (!activity) return;
  const category = categoryById[activity.category];
  const content = document.getElementById("dialog-content");
  content.innerHTML = `<div class="dialog-art" style="background:${category.color}" aria-hidden="true">${activity.emoji}</div><div class="dialog-category-row"><span class="category-pill" style="background:${category.color}">${category.emoji} ${category.name}</span><div class="activity-state-controls"><button type="button" class="activity-state-button state-icon-button favorite-icon-button" data-activity-state="favorite" data-activity-id="${activity.id}" aria-pressed="false"></button><button type="button" class="activity-state-button state-icon-button done-icon-button" data-activity-state="done" data-activity-id="${activity.id}" aria-pressed="false"></button></div></div><h2 id="dialog-title">${activity.title}</h2><p class="dialog-description">${activity.description}</p><div class="dialog-meta"><span>◷ ${activity.time}</span><span>♡ ${activity.vibe}</span><span>Just the two of you</span></div><h3>What you'll want</h3><ul class="materials-list">${activity.materials.map(item => `<li>${item}</li>`).join("")}</ul><h3>How the night goes</h3><ol class="steps-list">${activity.steps.map(step => `<li>${step}</li>`).join("")}</ol><div class="grownup-tip"><strong>A note for you two:</strong> ${activity.tip}</div><section class="activity-timer" aria-label="Date timer"><div class="timer-heading"><div><span class="mini-label">UNHURRIED</span><p>Set a timer for the part you do not want to rush</p></div><strong class="timer-display" id="timer-display" aria-live="polite">20:00</strong></div><div class="timer-presets" aria-label="Timer length"><button type="button" data-timer-minutes="20" class="active">20 min</button><button type="button" data-timer-minutes="45">45 min</button><button type="button" data-timer-minutes="90">90 min</button></div><div class="timer-actions"><button type="button" class="primary-button" id="timer-start">Start timer</button><button type="button" class="activity-state-button" id="timer-reset">Reset</button><button type="button" class="sound-toggle-button timer-chime-toggle" id="timer-chime-toggle" aria-pressed="true" aria-label="Mute date timer chime" title="Date timer chime on (click to mute)"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H3v6h3l5 4V5z" fill="currentColor" stroke="none"/><path class="speaker-waves" d="M15.5 8.8a4.5 4.5 0 0 1 0 6.4M18.3 6.2a8 8 0 0 1 0 11.6"/><g class="mute-mark" stroke="#dc4c4c" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><line x1="5" y1="5" x2="19" y2="19"/></g></svg></button></div><p class="timer-status" id="timer-status" aria-live="polite">Ready when you are.</p></section>`;
  updateActivityDialogState(activity.id);
  renderTimer();
  const dialogTitle = content.querySelector("#dialog-title");
  if (dialogTitle) dialogTitle.tabIndex = -1;
  document.getElementById("activity-dialog").showModal();
  dialogTitle?.focus({ preventScroll: true });
}

let timerRemaining = 1200;
let timerInterval = null;
let timerChimeEnabled = localStorage.getItem("afterDarkTimerChime") !== "false";
function renderTimer() {
  const display = document.getElementById("timer-display");
  if (!display) return;
  display.textContent = `${String(Math.floor(timerRemaining / 60)).padStart(2, "0")}:${String(timerRemaining % 60).padStart(2, "0")}`;
  const start = document.getElementById("timer-start");
  if (start) start.textContent = timerInterval ? "Pause timer" : "Start timer";
  const chime = document.getElementById("timer-chime-toggle");
  if (chime) { const label = timerChimeEnabled ? "Mute activity timer chime" : "Unmute activity timer chime"; chime.setAttribute("aria-pressed", String(timerChimeEnabled)); chime.setAttribute("aria-label", label); chime.setAttribute("title", timerChimeEnabled ? "Activity timer chime on (click to mute)" : "Activity timer chime off (click to unmute)"); }
}
function playTimerChime() {
  if (!timerChimeEnabled) return;
  try {
    const audio = new (window.AudioContext || window.webkitAudioContext)();
    [659.25, 783.99, 987.77].forEach((frequency, index) => {
      const oscillator = audio.createOscillator(); const gain = audio.createGain();
      oscillator.type = "sine"; oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, audio.currentTime + index * 0.18);
      gain.gain.exponentialRampToValueAtTime(0.18, audio.currentTime + index * 0.18 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + index * 0.18 + 0.55);
      oscillator.connect(gain); gain.connect(audio.destination);
      oscillator.start(audio.currentTime + index * 0.18); oscillator.stop(audio.currentTime + index * 0.18 + 0.58);
    });
    window.setTimeout(() => audio.close(), 1100);
  } catch (error) { /* Audio may be unavailable; the visual timer still works. */ }
}
const shortcutHint = document.getElementById("search-shortcut-hint");
if (shortcutHint && !/(Mac|iPhone|iPad|iPod)/i.test(navigator.platform || navigator.userAgent)) {
  shortcutHint.textContent = "Ctrl K";
}
renderCategories();
initializeSettings();
updateSpinAvailability();

document.querySelectorAll(".nav-link").forEach(button => button.addEventListener("click", () => {
  if (button.dataset.view === "library") openLibrary();
  else showView("home");
}));
document.querySelectorAll("[data-view='library'].subtle-link").forEach(button => button.addEventListener("click", () => openLibrary()));
document.getElementById("back-to-wheel-button").addEventListener("click", () => showView("home"));
homeCategories.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (button) openLibrary(button.dataset.category);
});
filterContainer.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  selectedCategory = button.dataset.filter;
  renderFilters();
  renderActivities();
});
document.getElementById("mobile-category-filter").addEventListener("change", event => {
  selectedCategory = event.target.value;
  renderFilters();
  renderActivities();
});
document.getElementById("quick-filters").addEventListener("click", event => {
  const quickButton = event.target.closest("[data-quick-filter]");
  if (quickButton) {
    const key = quickButton.dataset.quickFilter;
    if (activeQuickFilters.has(key)) activeQuickFilters.delete(key);
    else activeQuickFilters.add(key);
    renderActivities();
    return;
  }
  if (event.target.closest("#clear-filters-button")) {
    selectedCategory = "all";
    activeQuickFilters.clear();
    searchInput.value = "";
    renderFilters();
    renderActivities();
  }
});
const debouncedRenderActivities = debounce(() => renderActivities(), 140);
searchInput.addEventListener("input", debouncedRenderActivities);
document.getElementById("load-more-button").addEventListener("click", () => {
  libraryRenderLimit += libraryPageSize;
  renderActivities({ resetLimit: false });
});
document.getElementById("activity-grid").addEventListener("click", event => {
  const card = event.target.closest("[data-activity]");
  if (card) showActivity(card.dataset.activity);
});
document.getElementById("activity-grid").addEventListener("keydown", event => {
  const card = event.target.closest("[data-activity]");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    showActivity(card.dataset.activity);
  }
});
document.getElementById("dialog-content").addEventListener("click", event => {
  const preset = event.target.closest("[data-timer-minutes]");
  if (preset) {
    clearInterval(timerInterval); timerInterval = null; timerRemaining = Number(preset.dataset.timerMinutes) * 60;
    document.querySelectorAll("[data-timer-minutes]").forEach(button => button.classList.toggle("active", button === preset));
    document.getElementById("timer-status").textContent = "Timer set."; renderTimer(); return;
  }
  if (event.target.closest("#timer-start")) {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    else if (timerRemaining > 0) {
      timerInterval = window.setInterval(() => {
        timerRemaining -= 1; renderTimer();
        if (timerRemaining <= 0) { clearInterval(timerInterval); timerInterval = null; timerRemaining = 0; renderTimer(); document.getElementById("timer-status").textContent = "Time. Come back to each other."; playTimerChime(); }
      }, 1000);
      document.getElementById("timer-status").textContent = "The timer is running.";
    }
    renderTimer(); return;
  }
  if (event.target.closest("#timer-reset")) {
    clearInterval(timerInterval); timerInterval = null; timerRemaining = Number(document.querySelector("[data-timer-minutes].active")?.dataset.timerMinutes || 5) * 60;
    document.getElementById("timer-status").textContent = "Ready when you are."; renderTimer(); return;
  }
  if (event.target.closest("#timer-chime-toggle")) {
    timerChimeEnabled = !timerChimeEnabled; localStorage.setItem("afterDarkTimerChime", String(timerChimeEnabled));
    const setting = document.getElementById("pref-timer-chime"); if (setting) setting.checked = timerChimeEnabled; renderTimer(); return;
  }
  const button = event.target.closest("[data-activity-state]");
  if (!button) return;
  toggleActivityState(button.dataset.activityId, button.dataset.activityState);
});
spinButton.addEventListener("click", spinWheel);
document.getElementById("another-button").addEventListener("click", spinWheel);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && wheelSoundEnabled && wheelAudioContext && wheelAudioContext.state !== "running") {
    getWheelAudioContext();
  }
});
document.getElementById("wheel-sound-toggle").addEventListener("click", () => {
  wheelSoundEnabled = !wheelSoundEnabled;
  saveWheelPrefs(false);
  if (wheelSoundEnabled) playWheelTick();
});
document.getElementById("pref-timer-chime").checked = timerChimeEnabled;
document.getElementById("pref-timer-chime").addEventListener("change", event => {
  timerChimeEnabled = event.target.checked; localStorage.setItem("afterDarkTimerChime", String(timerChimeEnabled)); renderTimer();
});
document.getElementById("pref-wheel-sound").addEventListener("change", event => {
  wheelSoundEnabled = event.target.checked;
  saveWheelPrefs();
  if (wheelSoundEnabled) playWheelTick();
});
document.getElementById("pref-wheel-celebration").addEventListener("change", event => {
  wheelCelebrationEnabled = event.target.checked;
  saveWheelPrefs();
});
document.getElementById("pref-wheel-skip-done").addEventListener("change", event => {
  wheelSkipDone = event.target.checked;
  saveWheelPrefs();
  drawWheel();
  updateSpinAvailability();
});
document.getElementById("pref-wheel-no-supplies").addEventListener("change", event => {
  wheelNoSuppliesOnly = event.target.checked;
  saveWheelPrefs();
  drawWheel();
  updateSpinAvailability();
});
document.getElementById("open-result-button").addEventListener("click", () => currentActivity && showActivity(currentActivity.id));
document.getElementById("dialog-close").addEventListener("click", () => document.getElementById("activity-dialog").close());
document.getElementById("activity-dialog").addEventListener("close", () => { clearInterval(timerInterval); timerInterval = null; });
document.getElementById("activity-dialog").addEventListener("click", event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
const settingsDialog = document.getElementById("settings-dialog");
document.getElementById("settings-button").addEventListener("click", () => settingsDialog.showModal());
document.getElementById("settings-close").addEventListener("click", () => settingsDialog.close());
settingsDialog.addEventListener("click", event => {
  if (event.target === settingsDialog) settingsDialog.close();
});
document.getElementById("blocked-categories").addEventListener("change", event => {
  const checkbox = event.target.closest("[data-block-category]");
  if (!checkbox) return;
  if (checkbox.checked) blockedCategories.add(checkbox.dataset.blockCategory);
  else blockedCategories.delete(checkbox.dataset.blockCategory);
  saveActivityBlocks();
});
const debouncedRenderBlockedOptions = debounce(renderBlockedActivityOptions, 120);
document.getElementById("block-activity-search").addEventListener("input", debouncedRenderBlockedOptions);
document.getElementById("block-activity-category").addEventListener("change", renderBlockedActivityOptions);
document.getElementById("blocked-activity-results").addEventListener("change", event => {
  const checkbox = event.target.closest("[data-block-activity]");
  if (!checkbox) return;
  if (checkbox.checked) blockedActivities.add(checkbox.dataset.blockActivity);
  else blockedActivities.delete(checkbox.dataset.blockActivity);
  saveActivityBlocks();
});
document.getElementById("emoji-filters").addEventListener("click", event => {
  const button = event.target.closest("[data-emoji-group]");
  if (!button) return;
  selectedEmojiGroup = button.dataset.emojiGroup;
  renderEmojiFilters();
  renderEmojiGrid();
});
document.getElementById("emoji-grid").addEventListener("click", event => {
  const option = event.target.closest("[data-emoji]");
  if (option) selectEmoji(option.dataset.emoji);
});
const debouncedRenderEmojiGrid = debounce(renderEmojiGrid, 100);
document.getElementById("emoji-search").addEventListener("input", event => {
  emojiSearchQuery = event.target.value;
  debouncedRenderEmojiGrid();
});
document.getElementById("use-avatar-button").addEventListener("click", () => saveAvatar(selectedEmoji));
document.getElementById("copy-emoji-button").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(selectedEmoji);
    document.getElementById("settings-status").textContent = `${selectedEmoji} copied to your clipboard.`;
  } catch (error) {
    document.getElementById("settings-status").textContent = "Copy isn't available in this browser. You can still use this emoji as your avatar.";
    console.error("Could not copy the selected emoji.", error);
  }
});
document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    if (settingsDialog.open || document.getElementById("activity-dialog").open) return;
    event.preventDefault();
    openLibrary("all");
    searchInput.focus();
  }
});
