const categories = [
  { id: "home", name: "At Home", shortName: "At Home", emoji: "🕯️", color: "#3a222b", wheelColor: "#8a2e45", text: "#f8ebe4", description: "Dim the lights and stay in", wheelLines: ["AT", "HOME"] },
  { id: "out", name: "Out", shortName: "Out", emoji: "🌃", color: "#241e30", wheelColor: "#31456b", text: "#f4efe8", description: "Leave the house together", wheelLines: ["OUT", "TONIGHT"] },
  { id: "kitchen", name: "Kitchen", shortName: "Kitchen", emoji: "🍷", color: "#33241c", wheelColor: "#7a4324", text: "#f8efe4", description: "Cook, sip, and linger", wheelLines: ["COOK", "& SIP"] },
  { id: "heat", name: "Heat", shortName: "Heat", emoji: "🔥", color: "#3a1c22", wheelColor: "#a12d3c", text: "#fbe8e4", description: "Close, slow, and intentional", wheelLines: ["TURN", "IT UP"] },
  { id: "play", name: "Play", shortName: "Play", emoji: "♠️", color: "#2a2236", wheelColor: "#4a3268", text: "#f6eef8", description: "Games with a little bite", wheelLines: ["PLAY", "DIRTY"] },
  { id: "adventure", name: "Adventure", shortName: "Adventure", emoji: "🗺️", color: "#1e2a24", wheelColor: "#2f5644", text: "#eef6f0", description: "Somewhere you haven't been", wheelLines: ["GO", "SOMEWHERE"] },
  { id: "unwind", name: "Unwind", shortName: "Unwind", emoji: "🛁", color: "#2c2230", wheelColor: "#5c3a58", text: "#f8eef4", description: "Warm, quiet, skin-close", wheelLines: ["SLOW", "DOWN"] },
  { id: "escape", name: "Escape", shortName: "Escape", emoji: "✈️", color: "#262230", wheelColor: "#3d3a62", text: "#f3f0f8", description: "A bigger night, or a night away", wheelLines: ["GET", "AWAY"] },
  { id: "sex", name: "Sex", shortName: "Sex", emoji: "😈", color: "#351822", wheelColor: "#a12d55", text: "#fff0f4", description: "A naughty second spin for two", wheelLines: ["NAUGHTY", "WHEEL"] },
  { id: "movie", name: "Movie Night", shortName: "Movie", emoji: "🎬", color: "#25253c", wheelColor: "#5a4c85", text: "#f5f0ff", description: "Pick a movie, service, and chooser", wheelLines: ["MOVIE", "NIGHT"] }
];

const naughtyCategories = [
  { name: "Kissing & Touch", color: "#9b3150", ideas: ["Trade a slow-kiss sequence, taking turns choosing what comes next.", "Give each other a sensual hand or shoulder massage, checking in about pressure.", "Try a slow dance that gradually gets closer, if you both want.", "Explore a make-out session with a pause to share what feels good."] },
  { name: "Positions", color: "#713452", ideas: ["Try side-by-side spooning, adjusting pillows until both feel comfortable.", "Try a face-to-face seated position and take turns setting the pace.", "Try one partner on top, with the other giving clear feedback about pace and comfort.", "Try a side-lying face-to-face position for a slower, close option."] },
  { name: "Oral Play", color: "#8b3e66", ideas: ["Take turns giving oral pleasure, using words or gestures to guide each other.", "Focus on one partner's pleasure at a time, then switch if both want.", "Combine kissing and oral touch, checking in before changing what you're doing.", "Agree on boundaries and safer-sex preferences before exploring oral play."] },
  { name: "Hands & Teasing", color: "#a3445f", ideas: ["Take turns guiding each other's hands to the kinds of touch you enjoy.", "Try a playful stop-and-start teasing game, with an easy pause signal.", "Explore mutual touch while describing what feels good, if talking feels comfortable.", "Use a soft blindfold only after agreeing on boundaries and a clear stop signal."] },
  { name: "Sensual Extras", color: "#604064", ideas: ["Add a body-safe massage oil or lubricant you already have and enjoy a slow massage.", "Try a warm shower together, taking care around slippery surfaces.", "Choose a toy you already own and agree how you want to use it together.", "Set a playful scene with music, soft lighting, and an outfit you both enjoy."] },
  { name: "Roleplay & Fantasy", color: "#79405b", ideas: ["Invent a lighthearted adult roleplay scenario and agree on boundaries first.", "Each describe a fantasy you might enjoy; choose only one you both enthusiastically want.", "Take turns planning a playful seduction scene with a clear way to pause.", "Use a fictional character or setting as inspiration, keeping everything consensual."] },
  { name: "Slow & Intimate", color: "#713d4d", ideas: ["Try a slower pace with pauses to check in and stay connected.", "Spend time on cuddling and full-body touch before deciding what comes next.", "Explore a comfortable position with pillows and focus on closeness over effort.", "Take turns asking for one small change that would feel even better."] },
  { name: "Surprise Me", color: "#a65762", ideas: ["Each name one thing you both feel curious about, then choose a shared yes.", "Let one partner plan a gentle surprise after agreeing on boundaries.", "Pick a favorite shared activity and add one new, mutually wanted twist.", "Ask, 'Would you like to try…?' and follow only an enthusiastic yes."] }
];

const movieGenres = ["Comedy", "Action", "Romance", "Thriller", "Horror", "Adventure", "Sci-Fi", "Fantasy", "Mystery", "Animation", "Drama", "Documentary"];
const movieGenreEmojis = { Comedy: "😂", Action: "💥", Romance: "💖", Thriller: "😱", Horror: "👻", Adventure: "🧭", "Sci-Fi": "🚀", Fantasy: "🧙", Mystery: "🔎", Animation: "🎨", Drama: "🎭", Documentary: "🎥" };
const streamingServices = ["Netflix", "Prime Video", "Max", "Disney+", "Hulu", "Peacock", "Paramount+", "Apple TV+", "YouTube", "Crunchyroll"];
const streamingServiceMarks = {
  Netflix: { mark: "N", color: "#e50914", text: "#fff" },
  "Prime Video": { mark: "prime", color: "#0878c9", text: "#fff" },
  Max: { mark: "max", color: "#5429a8", text: "#fff" },
  "Disney+": { mark: "D+", color: "#092b70", text: "#8dd8ff" },
  Hulu: { mark: "hulu", color: "#102c25", text: "#3ce783" },
  Peacock: { mark: "P", color: "#202020", text: "#fff" },
  "Paramount+": { mark: "P+", color: "#07509c", text: "#fff" },
  "Apple TV+": { mark: "tv+", color: "#252525", text: "#fff" },
  YouTube: { mark: "▶", color: "#f00", text: "#fff" },
  Crunchyroll: { mark: "CR", color: "#e87900", text: "#fff" }
};
const dinnerCuisines = ["Italian", "Mexican", "Japanese", "Chinese", "Thai", "Indian", "Mediterranean", "American", "BBQ", "Seafood"];
const dinnerStyles = ["Fast food", "Sit-down"];
let selectedMovieGenres = [...movieGenres];
let selectedStreamingServices = [...streamingServices];
const movieWheelColors = ["#564879", "#3f5b78", "#9a4661", "#8b552f", "#496452", "#76505f", "#496b76", "#8a7040", "#47516f", "#704b82", "#76503b", "#3e665b"];

// Expand each naughty wheel slice with varied, consent-forward prompts. Ten
// distinct activities crossed with five different ways to play makes 46 new
// options, bringing each category to 50 including its original four prompts.
const naughtyActivitySeeds = {
  "Kissing & Touch": ["Trade a trail of kisses from forehead to shoulders", "Take turns giving a kiss-and-pause countdown", "Explore a slow, fully clothed massage", "Try a mutual hand massage that turns into gentle caresses", "Dance cheek-to-cheek to one favorite song", "Take turns choosing a place for the next kiss", "Share a long cuddle with affectionate touch", "Try a playful hand-holding and eye-contact challenge", "Give a back rub and ask what pressure feels best", "Recreate the way you kissed on an early date"],
  "Positions": ["Try a comfortable side-by-side position", "Experiment with a face-to-face seated position", "Use pillows to find a relaxed, supported position", "Try a side-lying position and adjust together", "Explore a seated cuddle that can become more intimate", "Choose a familiar position and change the angle gently", "Try a position that keeps you close enough to kiss", "Let the partner receiving touch choose a comfortable setup", "Find a position that keeps effort low and connection high", "Take turns suggesting one comfortable adjustment"],
  "Oral Play": ["Ask what kind of oral attention sounds appealing tonight", "Take turns focusing on one partner's pleasure", "Explore kissing around the body before deciding what comes next", "Use hands together with oral touch if both enjoy it", "Agree on a signal for more, slower, or pause", "Share preferences for pressure and rhythm before beginning", "Take a break for kisses and check in", "Try a short session focused on one partner, then switch only if wanted", "Talk through safer-sex preferences and boundaries together", "Let the receiving partner guide with words or gestures"],
  "Hands & Teasing": ["Take turns guiding a partner's hand", "Try a slow stop-and-start touch game", "Explore mutual touch over clothing", "Use fingertips to trace a path the other person chooses", "Take turns giving a gentle shoulder and neck massage", "Try a hands-only make-out session", "Let one partner give directions while the other explores", "Pause between touches to ask what feels good", "Explore a playful countdown before the next touch", "Try a blindfold only if both agree and set a stop signal"],
  "Sensual Extras": ["Set a scene with a favorite playlist and soft lighting", "Give a massage with body-safe lotion you already own", "Pick a shared toy and discuss how you would like to use it", "Take a warm shower together with care around slippery surfaces", "Choose an outfit for each other that you both feel good in", "Try a cool or warm (never hot) cloth on the skin", "Make a cozy nest of blankets and pillows", "Explore a fragrance you both enjoy", "Use a mirror to share a favorite thing about each other", "Choose a familiar song as the soundtrack for a slow cuddle"],
  "Roleplay & Fantasy": ["Invent a playful first-meeting scenario", "Pretend to be strangers meeting at a cozy café", "Take turns describing a fantasy without pressure to act it out", "Plan a fictional secret-agent rendezvous", "Try a playful admirer-and-crush scene", "Choose characters from a favorite fictional world", "Act out a flirtatious room-service scene at an imaginary hotel", "Create a shared story one sentence at a time", "Plan a pretend surprise date with a flirty reveal", "Pick a roleplay theme together and agree on boundaries first"],
  "Slow & Intimate": ["Spend five minutes cuddling before deciding what comes next", "Take turns sharing one thing you adore about each other", "Try a slow breathing exercise while holding each other", "Give a gentle full-body massage with frequent check-ins", "Look into each other's eyes during a quiet embrace", "Share a shower or bath only if it is comfortable and safe", "Take turns asking for one small affectionate gesture", "Kiss slowly and pause whenever either person wants", "Cuddle under a blanket and talk about a favorite memory", "Set a relaxed pace with no goal beyond feeling close"],
  "Surprise Me": ["Offer two ideas and let your partner choose", "Ask your partner to name a curious-but-comfortable yes", "Plan a gentle surprise after agreeing on boundaries", "Let each person add one mutually wanted twist", "Choose a favorite shared activity and make it more romantic", "Trade a playful compliment for a requested kiss", "Draw a surprise prompt from two options you approved together", "Take turns choosing the next affectionate gesture", "Revisit something you both enjoyed and add one small new detail", "Ask what would make tonight feel special, then do that"]
};
const naughtyPromptStyles = [
  "Keep checking in and follow each other's comfort.",
  "Take turns leading, with either person free to pause.",
  "Keep it playful and stop if either person is unsure.",
  "Go at an easy pace and only continue with an enthusiastic yes.",
  "Agree on boundaries first, then enjoy the moment together."
];
naughtyCategories.forEach(category => {
  const additions = naughtyActivitySeeds[category.name]
    .flatMap(seed => naughtyPromptStyles.map(style => `${seed}. ${style}`))
    .slice(0, 46);
  category.ideas.push(...additions);
});

function dateNight(category, idea) {
  const [id, title, emoji, time, minutes, vibe, description, materials, steps, tip] = idea;
  return { id, category, title, emoji, time, minutes, vibe, description, materials, steps, tip };
}

const additionalDateIdeas = {
  home: `Blanket Fort Floor Picnic
Build-Your-Own Sundae Bar
Two-Person Living Room Olympics
Draw Each Other in Five Minutes
Make a Tiny Museum of Your Home
Invent a Secret Handshake
Recreate a Childhood Snack
Indoor Treasure Hunt for Two
Make a Shared Dream Playlist
Living Room Silent Disco
Paper Airplane Distance Derby
Create a Couple's Time Capsule
Blindfolded Snack Taste Test
Home Café with Handwritten Menus
Sock Puppet Soap Opera
Make a Mini Stop-Motion Film
Design Your Ideal Tiny House
Two-Person Blanket Maze
Memory Lane Photo Quiz
Make Up a Board Game Together
DIY Couple's Awards Night
Build the Tallest Card Tower
Read Dramatic Reviews Aloud
Draw a Map of Your Relationship
Make a No-Buy Vision Board
Pillow-Pile Stargazing Indoors
Invent a New Holiday Together
One-Song Lip Sync Showdown
Make a Paper Crown for Each Other
Create a Secret Code Alphabet
Cozy Indoor Window-Watching Date
Write a Two-Person Mystery Story
Recreate a Movie Poster at Home
Build a Domino Chain Reaction
Make a Tiny Gallery of Doodles
Guess the Childhood Memory
Make Up New Names for Houseplants
Two-Person Blanket Burrito Contest
Home Trivia About Each Other
Design Your Dream Date on $5
Make a Miniature Paper City
Trade Three-Minute Massages
Shadow Puppet Theater — Story Swap
Shadow Puppet Theater — Photo Challenge
Shadow Puppet Theater — Mini Tournament
Shadow Puppet Theater — Creative Workshop
Shadow Puppet Theater — Mystery Round
Couples Memory Map — Story Swap
Couples Memory Map — Photo Challenge
Couples Memory Map — Mini Tournament
Couples Memory Map — Creative Workshop
Couples Memory Map — Mystery Round
Household Soundtrack — Story Swap
Household Soundtrack — Photo Challenge
Household Soundtrack — Mini Tournament
Household Soundtrack — Creative Workshop
Household Soundtrack — Mystery Round
Cardboard Marble Course — Story Swap
Cardboard Marble Course — Photo Challenge
Cardboard Marble Course — Mini Tournament
Cardboard Marble Course — Creative Workshop
Cardboard Marble Course — Mystery Round
Tiny Home Museum — Story Swap
Tiny Home Museum — Photo Challenge
Tiny Home Museum — Mini Tournament
Tiny Home Museum — Creative Workshop
Tiny Home Museum — Mystery Round
Secret Handshake Lab — Story Swap
Secret Handshake Lab — Photo Challenge
Secret Handshake Lab — Mini Tournament
Secret Handshake Lab — Creative Workshop
Secret Handshake Lab — Mystery Round
Paper Planetarium — Story Swap
Paper Planetarium — Photo Challenge
Paper Planetarium — Mini Tournament
Paper Planetarium — Creative Workshop
Paper Planetarium — Mystery Round
Snack Bar Makeover — Story Swap
Snack Bar Makeover — Photo Challenge
Snack Bar Makeover — Mini Tournament
Snack Bar Makeover — Creative Workshop
Snack Bar Makeover — Mystery Round
Room-to-Room Photo Quest — Story Swap
Room-to-Room Photo Quest — Photo Challenge
Room-to-Room Photo Quest — Mini Tournament
Room-to-Room Photo Quest — Creative Workshop
Room-to-Room Photo Quest — Mystery Round
Blanket Tunnel Adventure — Story Swap
Blanket Tunnel Adventure — Photo Challenge
Blanket Tunnel Adventure — Mini Tournament
Blanket Tunnel Adventure — Creative Workshop
Blanket Tunnel Adventure — Mystery Round`,
  out: `Neighborhood Photo Scavenger Hunt
Find the Oldest Thing on Your Block
Sunset Bench People-Watching
Window-Shop for Your Imaginary Mansion
Walk Until You Find a New Mural
Take Turns Choosing Every Street
Free Public Art Mini Tour
Find Three Beautiful Doorways
Library Date with Secret Book Picks
Park Bench Two-Person Picnic
Count Every Dog on a Walk
Choose a New Route Home
Cloud Shapes from a Hill
Visit a Free Community Event
Make a Five-Photo Color Hunt
Explore a Public Garden Path
Find the Quietest Place Nearby
Window-Shop for Silly Gifts
Draw the View from a Bus Stop
Walk to Find the Best Street Name
Bring-Your-Own-Mug Park Coffee
Free Museum Day Micro-Date
Find a Spot to Watch Trains
Neighborhood Sound Safari
Follow a Local History Plaque Trail
Pick a Bench with the Best View
Walk to a Little Free Library
Find Your City's Hidden Stairway
Take Turns Leading a Ten-Minute Walk
Find Five Heart Shapes Outside
Explore a Farmers Market on a Budget
Choose Each Other's Photo Challenge
Go Somewhere by Public Transit
Find a Free Outdoor Concert
Watch the Sky Change from a Park
Find the Most Unusual Yard Decor
Take a Walk by Streetlight
Visit a Free Gallery Opening
Find a New Favorite Corner Store Treat
Draw a Map of Your Favorite Block
Make a Tiny Park Picnic Menu
Take the Long Way to Dessert
Public Art Trail — Photo Challenge
Public Art Trail — Discovery Walk
Public Art Trail — Scavenger Hunt
Public Art Trail — Mini Tour
Public Art Trail — Sunset Edition
Blue-Hour Neighborhood Walk — Photo Challenge
Blue-Hour Neighborhood Walk — Discovery Walk
Blue-Hour Neighborhood Walk — Scavenger Hunt
Blue-Hour Neighborhood Walk — Mini Tour
Blue-Hour Neighborhood Walk — Sunset Edition
Free Gallery Hop — Photo Challenge
Free Gallery Hop — Discovery Walk
Free Gallery Hop — Scavenger Hunt
Free Gallery Hop — Mini Tour
Free Gallery Hop — Sunset Edition
Street-Name Scavenger Hunt — Photo Challenge
Street-Name Scavenger Hunt — Discovery Walk
Street-Name Scavenger Hunt — Scavenger Hunt
Street-Name Scavenger Hunt — Mini Tour
Street-Name Scavenger Hunt — Sunset Edition
Transit Stop Discovery — Photo Challenge
Transit Stop Discovery — Discovery Walk
Transit Stop Discovery — Scavenger Hunt
Transit Stop Discovery — Mini Tour
Transit Stop Discovery — Sunset Edition
Pocket Park Picnic — Photo Challenge
Pocket Park Picnic — Discovery Walk
Pocket Park Picnic — Scavenger Hunt
Pocket Park Picnic — Mini Tour
Pocket Park Picnic — Sunset Edition
Historic Marker Route — Photo Challenge
Historic Marker Route — Discovery Walk
Historic Marker Route — Scavenger Hunt
Historic Marker Route — Mini Tour
Historic Marker Route — Sunset Edition
Sidewalk Chalk Showcase — Photo Challenge
Sidewalk Chalk Showcase — Discovery Walk
Sidewalk Chalk Showcase — Scavenger Hunt
Sidewalk Chalk Showcase — Mini Tour
Sidewalk Chalk Showcase — Sunset Edition
Local Landmark Photo Quest — Photo Challenge
Local Landmark Photo Quest — Discovery Walk
Local Landmark Photo Quest — Scavenger Hunt
Local Landmark Photo Quest — Mini Tour
Local Landmark Photo Quest — Sunset Edition
Community Calendar Adventure — Photo Challenge
Community Calendar Adventure — Discovery Walk
Community Calendar Adventure — Scavenger Hunt
Community Calendar Adventure — Mini Tour
Community Calendar Adventure — Sunset Edition`,
  kitchen: `Pantry Pasta Remix Challenge
Build the Best Toast from Leftovers
Make a Two-Mug Soup Tasting
Create a Snack Board Under Five Dollars
Blind Spice Smell and Guess
Invent a Signature Mocktail
One Potato Three Ways Tasting
Make Pancakes for Dinner
Decorate Budget Cookies Together
Create a Three-Ingredient Dip-Off
Reinvent Instant Noodles as a Feast
Make a Tiny Tea Pairing Flight
Cook Each Other's Comfort Snack
Build a Better Grilled Cheese
Make a Fridge-Door Mystery Meal
Create a Shared Spice Blend
Try a New Fruit Two Ways
Make a No-Bake Dessert Together
Design a Two-Person Taco Bar
Compete to Plate the Prettiest Snack
Make Fancy Popcorn from Pantry Spices
Host a Kitchen Soup Swap
Create a Color-Themed Dinner
Do a Blind Jam and Cheese Pairing
Make a Two-Ingredient Flatbread
Turn Leftovers into Mini Pizzas
Invent a Dessert for Your Pet Rock
Build a Cozy Hot Chocolate Flight
Make a Tiny Brunch at Night
Create a Dip for Whatever's in the Fridge
Cook a Meal from One Pantry Shelf
Recreate a Café Drink at Home
Try a Recipe from a Library Cookbook
Make Edible Fruit Faces for Each Other
Create a $3 Grocery Store Challenge
Build a Better Baked Potato Bar
Make a Mini Picnic from Pantry Food
Try a New-to-You Lentil Recipe
Share a One-Pan Dinner Experiment
Make Homemade Croutons and Soup
Invent a New Way to Serve Apples
Make a Tiny Dessert Tasting Menu
Pantry Pasta Remix — Taste-Off
Pantry Pasta Remix — Recipe Remix
Pantry Pasta Remix — Budget Challenge
Pantry Pasta Remix — Tasting Flight
Pantry Pasta Remix — Kitchen Lab
Three-Color Snack Board — Taste-Off
Three-Color Snack Board — Recipe Remix
Three-Color Snack Board — Budget Challenge
Three-Color Snack Board — Tasting Flight
Three-Color Snack Board — Kitchen Lab
Homemade Mug Cake Lab — Taste-Off
Homemade Mug Cake Lab — Recipe Remix
Homemade Mug Cake Lab — Budget Challenge
Homemade Mug Cake Lab — Tasting Flight
Homemade Mug Cake Lab — Kitchen Lab
Budget Taco Bar — Taste-Off
Budget Taco Bar — Recipe Remix
Budget Taco Bar — Budget Challenge
Budget Taco Bar — Tasting Flight
Budget Taco Bar — Kitchen Lab
Blind Spice Tasting — Taste-Off
Blind Spice Tasting — Recipe Remix
Blind Spice Tasting — Budget Challenge
Blind Spice Tasting — Tasting Flight
Blind Spice Tasting — Kitchen Lab
Leftover Rice Bowl — Taste-Off
Leftover Rice Bowl — Recipe Remix
Leftover Rice Bowl — Budget Challenge
Leftover Rice Bowl — Tasting Flight
Leftover Rice Bowl — Kitchen Lab
Popcorn Seasoning Flight — Taste-Off
Popcorn Seasoning Flight — Recipe Remix
Popcorn Seasoning Flight — Budget Challenge
Popcorn Seasoning Flight — Tasting Flight
Popcorn Seasoning Flight — Kitchen Lab
Mini Soup Tasting — Taste-Off
Mini Soup Tasting — Recipe Remix
Mini Soup Tasting — Budget Challenge
Mini Soup Tasting — Tasting Flight
Mini Soup Tasting — Kitchen Lab
Fruit Dessert Studio — Taste-Off
Fruit Dessert Studio — Recipe Remix
Fruit Dessert Studio — Budget Challenge
Fruit Dessert Studio — Tasting Flight
Fruit Dessert Studio — Kitchen Lab
Five-Dollar Produce Challenge — Taste-Off
Five-Dollar Produce Challenge — Recipe Remix
Five-Dollar Produce Challenge — Budget Challenge
Five-Dollar Produce Challenge — Tasting Flight
Five-Dollar Produce Challenge — Kitchen Lab`,
  heat: `Write Each Other a Flirty Forecast
Trade Slow Kisses Between Song Changes
Create a Yes-Maybe-Not-Tonight List
Whisper a Compliment Scavenger Hunt
Take Turns Planning a Cozy Reveal
Make a Private Two-Song Dance Set
Share a Candlelit Question Round
Describe Your Favorite Shared Memory
Trade Gentle Shoulder Rubs
Pick a Secret Word for Tonight
Recreate Your First Flirty Conversation
Make a Playlist for Getting Closer
Trade Three Things You Adore
Take Turns Choosing the Next Kiss
Read a Romantic Scene Aloud
Create a Slow-Burn Dessert Date
Give Each Other a One-Minute Tease
Plan a Fantasy Date with No Spending
Write Notes for a Later Surprise
Make a Cozy Compliment Countdown
Choose Each Other's Favorite Scent
Share a Warm Blanket and One Secret
Give a Ten-Minute Hand Massage
Take Turns Saying What Feels Good
Make a Private Relationship Timeline
Do a Slow Dance with No Talking
Recreate a Favorite Almost-Kiss
Pick a Kiss for Each Song
Trade Gentle Hair-Brushing Turns
Write a Flirty Note for Tomorrow
Choose a Cozy Outfit for Each Other
Share a Two-Person Candlelit Picnic
Make a Menu of Little Affections
Tell the Story of Your Best Chemistry
Set a Timer for Unhurried Cuddling
Create a Secret Compliment Signal
Take Turns Choosing a Cozy Touch
Share a Warm Drink in Bed
Make a Private Date-Night Promise
Ask Three Curious, Kind Questions
End with a Long, Unhurried Hug
Create a Soft-Lighting Slow Dance
Flirty Question Jar — Question Round
Flirty Question Jar — Slow-Dance Edition
Flirty Question Jar — Compliment Challenge
Flirty Question Jar — Memory Swap
Flirty Question Jar — Private Surprise
Slow-Dance Playlist — Question Round
Slow-Dance Playlist — Slow-Dance Edition
Slow-Dance Playlist — Compliment Challenge
Slow-Dance Playlist — Memory Swap
Slow-Dance Playlist — Private Surprise
Compliment Coupon Exchange — Question Round
Compliment Coupon Exchange — Slow-Dance Edition
Compliment Coupon Exchange — Compliment Challenge
Compliment Coupon Exchange — Memory Swap
Compliment Coupon Exchange — Private Surprise
Candlelit Memory Swap — Question Round
Candlelit Memory Swap — Slow-Dance Edition
Candlelit Memory Swap — Compliment Challenge
Candlelit Memory Swap — Memory Swap
Candlelit Memory Swap — Private Surprise
Private Date Reveal — Question Round
Private Date Reveal — Slow-Dance Edition
Private Date Reveal — Compliment Challenge
Private Date Reveal — Memory Swap
Private Date Reveal — Private Surprise
Gentle Massage Menu — Question Round
Gentle Massage Menu — Slow-Dance Edition
Gentle Massage Menu — Compliment Challenge
Gentle Massage Menu — Memory Swap
Gentle Massage Menu — Private Surprise
First-Kiss Re-Creation — Question Round
First-Kiss Re-Creation — Slow-Dance Edition
First-Kiss Re-Creation — Compliment Challenge
First-Kiss Re-Creation — Memory Swap
First-Kiss Re-Creation — Private Surprise
Whispered Compliment Game — Question Round
Whispered Compliment Game — Slow-Dance Edition
Whispered Compliment Game — Compliment Challenge
Whispered Compliment Game — Memory Swap
Whispered Compliment Game — Private Surprise
Cozy Pillow Talk Hour — Question Round
Cozy Pillow Talk Hour — Slow-Dance Edition
Cozy Pillow Talk Hour — Compliment Challenge
Cozy Pillow Talk Hour — Memory Swap
Cozy Pillow Talk Hour — Private Surprise
Affection Signal Challenge — Question Round
Affection Signal Challenge — Slow-Dance Edition
Affection Signal Challenge — Compliment Challenge
Affection Signal Challenge — Memory Swap
Affection Signal Challenge — Private Surprise`,
  play: `Rock Paper Scissors Best-of-21
Invent a Ridiculous Two-Person Sport
Draw-and-Guess with Your Non-Dominant Hand
One-Minute Paper Sculpture Contest
Make a Two-Person Jeopardy Board
Play Cards with Compliment Penalties
Guess the Song from a Hummed Intro
Build a Blindfolded Block Tower
Create a Tiny Escape Room at Home
Do a Five-Dollar Thrift Challenge
Invent New Rules for Tic-Tac-Toe
Two-Person Charades with Movie Titles
Make a Paper Fortune Teller for Dates
Try a Mystery Object Story Game
Play the Alphabet Categories Challenge
Create a Couples' Mini Crossword
Do a No-Laugh Joke Duel
Make a Doodle Relay Race
Build a Deck-of-Cards Challenge Night
Create a Two-Person Trivia Tournament
Guess the Snack by Crunch Sound
Do a Household Item Fashion Show
Play Twenty Questions with Memories
Make a Paper Ring Toss Tournament
Invent a Tabletop Bowling Lane
Have a Two-Person Puzzle Sprint
Draw a Monster Together, One Line Each
Play a Compliment Word Association Game
Make a Mini Golf Course from Cups
Try a Blindfolded Drawing Relay
Create a Two-Person Scavenger Bingo
Play a Silly Debate Championship
Make a Secret Hand Signal Game
Do a Coin Flip Story Adventure
Create a Couple's Bingo Card
Try a Sock Basketball Shootout
Play a Mini Memory Match Challenge
Invent a New Card Game in 20 Minutes
Guess Each Other's Top Five Lists
Host a Tiny Awards Show
Make a Paper-Tower Engineering Contest
Try a Two-Person Puzzle Swap
Paper Cup Golf Course — Mini Tournament
Paper Cup Golf Course — Speed Challenge
Paper Cup Golf Course — Mystery Round
Paper Cup Golf Course — Two-Person Showdown
Paper Cup Golf Course — Silly Championship
Two-Person Quiz Bowl — Mini Tournament
Two-Person Quiz Bowl — Speed Challenge
Two-Person Quiz Bowl — Mystery Round
Two-Person Quiz Bowl — Two-Person Showdown
Two-Person Quiz Bowl — Silly Championship
Sock Toss Tournament — Mini Tournament
Sock Toss Tournament — Speed Challenge
Sock Toss Tournament — Mystery Round
Sock Toss Tournament — Two-Person Showdown
Sock Toss Tournament — Silly Championship
Blindfolded Drawing Relay — Mini Tournament
Blindfolded Drawing Relay — Speed Challenge
Blindfolded Drawing Relay — Mystery Round
Blindfolded Drawing Relay — Two-Person Showdown
Blindfolded Drawing Relay — Silly Championship
Household Item Runway — Mini Tournament
Household Item Runway — Speed Challenge
Household Item Runway — Mystery Round
Household Item Runway — Two-Person Showdown
Household Item Runway — Silly Championship
Memory Match Challenge — Mini Tournament
Memory Match Challenge — Speed Challenge
Memory Match Challenge — Mystery Round
Memory Match Challenge — Two-Person Showdown
Memory Match Challenge — Silly Championship
Mini Escape Room — Mini Tournament
Mini Escape Room — Speed Challenge
Mini Escape Room — Mystery Round
Mini Escape Room — Two-Person Showdown
Mini Escape Room — Silly Championship
Doodle Telephone Game — Mini Tournament
Doodle Telephone Game — Speed Challenge
Doodle Telephone Game — Mystery Round
Doodle Telephone Game — Two-Person Showdown
Doodle Telephone Game — Silly Championship
Silly Debate Championship — Mini Tournament
Silly Debate Championship — Speed Challenge
Silly Debate Championship — Mystery Round
Silly Debate Championship — Two-Person Showdown
Silly Debate Championship — Silly Championship
Recyclable Trophy Contest — Mini Tournament
Recyclable Trophy Contest — Speed Challenge
Recyclable Trophy Contest — Mystery Round
Recyclable Trophy Contest — Two-Person Showdown
Recyclable Trophy Contest — Silly Championship`,
  adventure: `Explore a Park You've Never Visited
Take a Pocket-Sized Nature Safari
Find a Trail by Flipping a Coin
Watch Birds with a Homemade Checklist
Follow a Creek or River Path
Make a Leaf Shape Collection (Photos Only)
Walk to the Highest Nearby View
Find Five Different Tree Barks
Take a Tiny Geocaching Adventure
Explore a New Library Branch
Visit a Neighborhood You Can Walk To
Make a Sidewalk Color Treasure Hunt
Find a Free Community Garden
Follow a Public Art Map
Watch Clouds from a New Hill
Find a Nearby Footbridge
Choose a New Bus Route Together
Look for Constellations from a Park
Take a Nature Texture Photo Walk
Find the Smallest Free Museum Nearby
Try a New-to-You Walking Trail
Explore a Historic Cemetery Respectfully
Find a Viewpoint at Golden Hour
Take a Seasonal Signs Scavenger Walk
Visit a Free Botanical Garden Day
Find a New Picnic Table with a View
Take a Mini Map-and-Compass Walk
Discover a Local Landmark on Foot
Collect Interesting Rock Photos
Explore a Public Sculpture Garden
Try a New Route Around Your Block
Find a Quiet Place to Hear Night Sounds
Take a Sunrise Walk with Thermos Coffee
Visit a Free Outdoor Market
Make a Two-Person Trail Bingo Card
Follow the Shade on a Summer Walk
Find Three Hidden Pocket Parks
Take a Photo Walk in One Color
Explore a New-to-You Neighborhood Park
Find a Bench Facing Somewhere Lovely
Walk to a Place You Usually Drive
Make a Tiny Adventure from a Wrong Turn
New Trail Bingo — Nature Bingo
New Trail Bingo — Photo Quest
New Trail Bingo — Discovery Walk
New Trail Bingo — Trail Challenge
New Trail Bingo — Tiny Expedition
Pocket Nature Safari — Nature Bingo
Pocket Nature Safari — Photo Quest
Pocket Nature Safari — Discovery Walk
Pocket Nature Safari — Trail Challenge
Pocket Nature Safari — Tiny Expedition
Creekside Discovery Walk — Nature Bingo
Creekside Discovery Walk — Photo Quest
Creekside Discovery Walk — Discovery Walk
Creekside Discovery Walk — Trail Challenge
Creekside Discovery Walk — Tiny Expedition
Park-to-Park Route — Nature Bingo
Park-to-Park Route — Photo Quest
Park-to-Park Route — Discovery Walk
Park-to-Park Route — Trail Challenge
Park-to-Park Route — Tiny Expedition
Bird-Spotting Scorecard — Nature Bingo
Bird-Spotting Scorecard — Photo Quest
Bird-Spotting Scorecard — Discovery Walk
Bird-Spotting Scorecard — Trail Challenge
Bird-Spotting Scorecard — Tiny Expedition
Tree Canopy Photo Quest — Nature Bingo
Tree Canopy Photo Quest — Photo Quest
Tree Canopy Photo Quest — Discovery Walk
Tree Canopy Photo Quest — Trail Challenge
Tree Canopy Photo Quest — Tiny Expedition
Free Garden Exploration — Nature Bingo
Free Garden Exploration — Photo Quest
Free Garden Exploration — Discovery Walk
Free Garden Exploration — Trail Challenge
Free Garden Exploration — Tiny Expedition
Neighborhood Mural Hunt — Nature Bingo
Neighborhood Mural Hunt — Photo Quest
Neighborhood Mural Hunt — Discovery Walk
Neighborhood Mural Hunt — Trail Challenge
Neighborhood Mural Hunt — Tiny Expedition
Sunset Lookout Picnic — Nature Bingo
Sunset Lookout Picnic — Photo Quest
Sunset Lookout Picnic — Discovery Walk
Sunset Lookout Picnic — Trail Challenge
Sunset Lookout Picnic — Tiny Expedition
Random Bus Stop Adventure — Nature Bingo
Random Bus Stop Adventure — Photo Quest
Random Bus Stop Adventure — Discovery Walk
Random Bus Stop Adventure — Trail Challenge
Random Bus Stop Adventure — Tiny Expedition`,
  unwind: `Read Side by Side with Tea
Trade a Five-Minute Scalp Massage
Make a Blanket Nest and Do Nothing
Try a Gentle Two-Person Stretch
Listen to a Full Album Together
Do a Warm Towel Hand Treatment
Take Turns Reading Childhood Books
Watch Rain from the Coziest Window
Make a Quiet Night Gratitude List
Share a Slow Cup of Evening Tea
Trade Gentle Foot Rubs
Do a Two-Person Breathing Reset
Make a Pillow Fort for a Nap
Listen to a Free Guided Relaxation
Brush Each Other's Hair Slowly
Choose a Comfort Movie Scene to Rewatch
Create a Calm Bedroom Playlist
Make a Warm Washcloth Face Ritual
Do a Quiet Five-Senses Check-In
Sit Together with Phones Away
Take Turns Choosing a Soothing Song
Make a Cozy Bedtime Snack Plate
Do a Gentle Neck and Shoulder Stretch
Share a Blanket and a Short Story
Write Down Tomorrow's Worries, Then Close Them
Give Each Other a Hand Massage
Do a Slow Walk Around the Block
Make a Low-Light Reading Hour
Try a Simple Partner Yoga Pose
Listen to Night Sounds with the Window Open
Create a Two-Person Wind-Down Routine
Make a Warm Foot Soak at Home
Share Three Things You Appreciate Today
Settle in for a No-Agenda Evening
Build a Soft Pillow Nest Together
Take Turns Choosing a Relaxing Podcast
Do a Gentle Guided Body Scan Together
Make a Quiet Breakfast Plan for Tomorrow
Share a Book of Poems Aloud
Have a Candle-Free Cozy Lights Evening
Watch the Sunset from Your Window
Turn In Early and Make It a Date
Tea and Poetry Pairing — Quiet Ritual
Tea and Poetry Pairing — Cozy Challenge
Tea and Poetry Pairing — Slow Evening Edition
Tea and Poetry Pairing — Tea Pairing
Tea and Poetry Pairing — Restful Reset
Blanket Nest Reading Hour — Quiet Ritual
Blanket Nest Reading Hour — Cozy Challenge
Blanket Nest Reading Hour — Slow Evening Edition
Blanket Nest Reading Hour — Tea Pairing
Blanket Nest Reading Hour — Restful Reset
Warm Foot Soak Ritual — Quiet Ritual
Warm Foot Soak Ritual — Cozy Challenge
Warm Foot Soak Ritual — Slow Evening Edition
Warm Foot Soak Ritual — Tea Pairing
Warm Foot Soak Ritual — Restful Reset
Gentle Stretch and Rest — Quiet Ritual
Gentle Stretch and Rest — Cozy Challenge
Gentle Stretch and Rest — Slow Evening Edition
Gentle Stretch and Rest — Tea Pairing
Gentle Stretch and Rest — Restful Reset
Rain Sounds Listening Date — Quiet Ritual
Rain Sounds Listening Date — Cozy Challenge
Rain Sounds Listening Date — Slow Evening Edition
Rain Sounds Listening Date — Tea Pairing
Rain Sounds Listening Date — Restful Reset
Side-by-Side Coloring — Quiet Ritual
Side-by-Side Coloring — Cozy Challenge
Side-by-Side Coloring — Slow Evening Edition
Side-by-Side Coloring — Tea Pairing
Side-by-Side Coloring — Restful Reset
Pillow Fort Audiobook — Quiet Ritual
Pillow Fort Audiobook — Cozy Challenge
Pillow Fort Audiobook — Slow Evening Edition
Pillow Fort Audiobook — Tea Pairing
Pillow Fort Audiobook — Restful Reset
Five-Minute Breathing Reset — Quiet Ritual
Five-Minute Breathing Reset — Cozy Challenge
Five-Minute Breathing Reset — Slow Evening Edition
Five-Minute Breathing Reset — Tea Pairing
Five-Minute Breathing Reset — Restful Reset
Quiet Gratitude Jar — Quiet Ritual
Quiet Gratitude Jar — Cozy Challenge
Quiet Gratitude Jar — Slow Evening Edition
Quiet Gratitude Jar — Tea Pairing
Quiet Gratitude Jar — Restful Reset
Soft-Lights Album Night — Quiet Ritual
Soft-Lights Album Night — Cozy Challenge
Soft-Lights Album Night — Slow Evening Edition
Soft-Lights Album Night — Tea Pairing
Soft-Lights Album Night — Restful Reset`,
  escape: `Plan a Dream Weekend on a Tiny Budget
Take a Virtual Museum Tour Together
Map a Future Day Trip for Under $20
Make a Postcard for Your Future Selves
Choose a Random Nearby Town to Explore
Have a Living-Room Train Journey
Plan a One-Bag Imaginary Getaway
Build a Blanket Fort Cabin Retreat
Take a Free Walking Tour in Your City
Create a Two-Person Travel Bucket List
Make a Mini Road Trip Playlist
Try a Virtual Aquarium Visit
Plan a Sunrise Breakfast Somewhere New
Choose a Scenic Bus Ride and Back
Design Your Ideal Cheap Weekend Away
Make a Travel Scrapbook from Old Photos
Create a Staycation Passport at Home
Pick a Local Landmark for a Micro-Trip
Make a Tiny Travel Guide for Each Other
Explore a Nearby Town by Public Transit
Have a Hotel Lobby Coffee Date
Visit a Free Historic Site Nearby
Create a Travel-Themed Dinner at Home
Plan a No-Spend Neighborhood Staycation
Make a Paper Map of Places You Love
Pick a Dream Destination and Research One Hour
Take a Virtual Hike Somewhere Far Away
Plan a Picnic at a New-to-You Park
Create a Two-Person Travel Quiz
Build a Cardboard Suitcase for a Staycation
Make a Vacation Day Itinerary for Home
Choose a Place by Closing Your Eyes on a Map
Plan a Scenic Walk with a Café Stop
Have a Living-Room Beach Day
Make a List of Nearby Free Attractions
Create a Photo Slideshow from a Past Trip
Take a Ferry or Train Ride if Nearby
Plan a Future Camping Night in the Backyard
Have a Passport-Free World Tour at Home
Choose a Local Place You've Always Passed
Build a Tiny Itinerary from Three Coin Flips
Create a Cozy Airport Lounge at Home
Budget Day-Trip Map — Micro-Trip Plan
Budget Day-Trip Map — Staycation Challenge
Budget Day-Trip Map — Scenic Adventure
Budget Day-Trip Map — Travel Quest
Budget Day-Trip Map — Budget Getaway
Backyard Campout — Micro-Trip Plan
Backyard Campout — Staycation Challenge
Backyard Campout — Scenic Adventure
Backyard Campout — Travel Quest
Backyard Campout — Budget Getaway
Local History Walking Tour — Micro-Trip Plan
Local History Walking Tour — Staycation Challenge
Local History Walking Tour — Scenic Adventure
Local History Walking Tour — Travel Quest
Local History Walking Tour — Budget Getaway
Staycation Passport — Micro-Trip Plan
Staycation Passport — Staycation Challenge
Staycation Passport — Scenic Adventure
Staycation Passport — Travel Quest
Staycation Passport — Budget Getaway
Scenic Transit Loop — Micro-Trip Plan
Scenic Transit Loop — Staycation Challenge
Scenic Transit Loop — Scenic Adventure
Scenic Transit Loop — Travel Quest
Scenic Transit Loop — Budget Getaway
Living-Room Train Journey — Micro-Trip Plan
Living-Room Train Journey — Staycation Challenge
Living-Room Train Journey — Scenic Adventure
Living-Room Train Journey — Travel Quest
Living-Room Train Journey — Budget Getaway
Future Cabin Weekend Plan — Micro-Trip Plan
Future Cabin Weekend Plan — Staycation Challenge
Future Cabin Weekend Plan — Scenic Adventure
Future Cabin Weekend Plan — Travel Quest
Future Cabin Weekend Plan — Budget Getaway
Free Museum Micro-Trip — Micro-Trip Plan
Free Museum Micro-Trip — Staycation Challenge
Free Museum Micro-Trip — Scenic Adventure
Free Museum Micro-Trip — Travel Quest
Free Museum Micro-Trip — Budget Getaway
Sunrise Park Picnic — Micro-Trip Plan
Sunrise Park Picnic — Staycation Challenge
Sunrise Park Picnic — Scenic Adventure
Sunrise Park Picnic — Travel Quest
Sunrise Park Picnic — Budget Getaway
Postcard to Future Selves — Micro-Trip Plan
Postcard to Future Selves — Staycation Challenge
Postcard to Future Selves — Scenic Adventure
Postcard to Future Selves — Travel Quest
Postcard to Future Selves — Budget Getaway`
};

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
  ].map(idea => dateNight("escape", idea)),
  ...Object.entries(additionalDateIdeas).flatMap(([categoryId, titles]) =>
    titles.split("\n").map((title, index) => {
      const emoji = categories.find(category => category.id === categoryId).emoji;
      const minutes = [30, 45, 60, 75, 90][index % 5];
      const vibes = ["Easy", "Playful", "Cozy", "Romantic", "Adventure"];
      const details = [
        `Make ${title.toLowerCase()} your whole plan for the evening, with a little room for spontaneous detours.`,
        `Try ${title.toLowerCase()} together at an unhurried pace and see what unexpected moments show up.`,
        `Turn ${title.toLowerCase()} into a small shared ritual you can make your own.`,
        `Keep ${title.toLowerCase()} simple, curious, and focused on enjoying each other's company.`
      ];
      const steps = [
        `Agree on what ${title.toLowerCase()} means to each of you before you begin.`,
        "Gather a few things you already have and set a comfortable time limit.",
        "Take turns choosing what happens next so you both shape the date.",
        "Pause halfway through for a snack, a stretch, or a favorite song.",
        "Finish by sharing the moment you want to remember and one idea for next time."
      ];
      const materialsByCategory = {
        home: ["Things you already have at home", "A little music (optional)"],
        out: ["Comfortable shoes", "Water", "Transit fare or a small treat (optional)"],
        kitchen: ["A few pantry ingredients", "Plates or cups", "A little music (optional)"],
        heat: ["A comfortable private space", "Water", "Anything you both already enjoy"],
        play: ["Paper, a pen, or a deck of cards", "A silly prize from home (optional)"],
        adventure: ["Comfortable shoes", "Water", "A phone for directions or photos (optional)"],
        unwind: ["A blanket or soft towels", "Water or tea", "Low lighting (optional)"],
        escape: ["A small bag or notebook", "A nearby place to explore", "A simple snack"]
      };
      return dateNight(categoryId, [
        `${categoryId}-extra-${String(index + 1).padStart(2, "0")}`,
        title,
        emoji,
        minutes < 60 ? `${minutes} min` : `${minutes / 60} hr`,
        minutes,
        vibes[index % vibes.length],
        details[index % details.length],
        materialsByCategory[categoryId],
        steps,
        "Keep it low pressure and within the budget you agreed on. The best part is doing it together."
      ]);
    })
  )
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
  try {
    const savedServices = localStorage.getItem("afterDarkStreamingServices");
    if (savedServices !== null) {
      const parsedServices = JSON.parse(savedServices);
      if (!Array.isArray(parsedServices)) throw new Error("Saved streaming services have an invalid format.");
      selectedStreamingServices = [...new Set(parsedServices.filter(service => streamingServices.includes(service)))];
    }
  } catch (error) {
    console.error("Could not load saved streaming services.", error);
  }
  try {
    const savedGenres = localStorage.getItem("afterDarkMovieGenres");
    if (savedGenres !== null) {
      const parsedGenres = JSON.parse(savedGenres);
      if (!Array.isArray(parsedGenres)) throw new Error("Saved movie genres have an invalid format.");
      selectedMovieGenres = [...new Set(parsedGenres.filter(genre => movieGenres.includes(genre)))];
    }
  } catch (error) {
    console.error("Could not load saved movie genres.", error);
  }
  selectedEmoji = selectedAvatar;
  syncWheelPrefControls();
  updateAvatarDisplay();
  renderEmojiFilters();
  renderEmojiGrid();
  selectEmoji(selectedEmoji);
  renderBlockedCategories();
  renderStreamingServices();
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
    const status = category.id === "sex"
      ? isBlocked ? "Naughty wheel blocked" : "Block the naughty wheel"
      : category.id === "movie"
        ? isBlocked ? "Movie Night wheel blocked" : "Block the Movie Night wheel"
      : isBlocked ? `All ${count} activities blocked` : `Block all ${count} activities`;
    return `<label class="blocked-category"><input type="checkbox" data-block-category="${category.id}" ${isBlocked ? "checked" : ""}><span><b>${category.emoji} ${category.name}</b><small>${status}</small></span></label>`;
  }).join("");
}

function renderBlockedActivityCategoryOptions() {
  const select = document.getElementById("block-activity-category");
  select.innerHTML = `<option value="all">All categories</option>` + categories.filter(category => category.id !== "sex" && category.id !== "movie").map(category =>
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
  const hasAvailableActivity = getAvailableActivities().length > 0 || !blockedCategories.has("sex") || !blockedCategories.has("movie");
  const hasWheelActivity = getWheelActivities().length > 0 || !blockedCategories.has("sex") || !blockedCategories.has("movie");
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
    category.id === "sex" || category.id === "movie"
      ? !blockedCategories.has(category.id)
      : wheelActivities.some(activity => activity.category === category.id)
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
    const status = category.id === "sex" ? "Spin for a naughty prompt" : category.id === "movie" ? "Spin three wheels to plan your movie night" : count ? `${count} available ideas` : "Blocked in settings";
    return `<button type="button" class="category-card" data-category="${category.id}" style="background:${category.color};border-color:${category.color}"><span class="category-emoji" aria-hidden="true">${category.emoji}</span><strong>${category.name}</strong><small>${status} · ${category.description}</small></button>`;
  }).join("");
}

function renderFilters() {
  const availableActivities = getAvailableActivities();
  const allCount = availableActivities.length;
  const favoriteCount = availableActivities.filter(activity => favoriteActivities.has(activity.id)).length;
  filterContainer.innerHTML = `<button type="button" class="filter-chip ${selectedCategory === "all" ? "active" : ""}" data-filter="all">All ideas <span>(${allCount})</span></button><button type="button" class="filter-chip ${selectedCategory === favoritesFilter ? "active" : ""}" data-filter="${favoritesFilter}">♥ Favorites <span>(${favoriteCount})</span></button>` +
    categories.filter(category => category.id !== "sex" && category.id !== "movie").map(category => {
      const count = availableActivities.filter(activity => activity.category === category.id).length;
      return `<button type="button" class="filter-chip ${selectedCategory === category.id ? "active" : ""}" data-filter="${category.id}">${category.emoji} ${category.shortName} <span>(${count})</span></button>`;
    }).join("");
  const mobileCategorySelect = document.getElementById("mobile-category-filter");
  if (mobileCategorySelect) {
    mobileCategorySelect.innerHTML = `<option value="all">All ideas (${allCount})</option><option value="${favoritesFilter}">♥ Favorites (${favoriteCount})</option>` +
      categories.filter(category => category.id !== "sex" && category.id !== "movie").map(category => {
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

const naughtyWheel = document.getElementById("naughty-wheel");
const naughtyWheelContext = naughtyWheel.getContext("2d");
const naughtySpinButton = document.getElementById("naughty-spin-button");
let naughtyWheelRotation = 0;
let naughtySpinning = false;

function drawNaughtyWheel() {
  const size = naughtyWheel.width;
  const center = size / 2;
  const radius = size / 2 - 10;
  const slice = (Math.PI * 2) / naughtyCategories.length;
  naughtyWheelContext.clearRect(0, 0, size, size);
  naughtyCategories.forEach((category, index) => {
    const start = -Math.PI / 2 + index * slice;
    naughtyWheelContext.beginPath();
    naughtyWheelContext.moveTo(center, center);
    naughtyWheelContext.arc(center, center, radius, start, start + slice);
    naughtyWheelContext.closePath();
    naughtyWheelContext.fillStyle = category.color;
    naughtyWheelContext.fill();
    naughtyWheelContext.strokeStyle = "#f8e8ee";
    naughtyWheelContext.lineWidth = 3;
    naughtyWheelContext.stroke();
    const mid = start + slice / 2;
    naughtyWheelContext.save();
    naughtyWheelContext.translate(center + Math.cos(mid) * radius * .69, center + Math.sin(mid) * radius * .69);
    naughtyWheelContext.rotate(mid + Math.PI / 2);
    naughtyWheelContext.fillStyle = "#fff4f7";
    naughtyWheelContext.textAlign = "center";
    naughtyWheelContext.textBaseline = "middle";
    naughtyWheelContext.font = "700 12px 'Outfit', 'Segoe UI', sans-serif";
    const words = category.name.split(" ");
    if (words.length > 1) {
      naughtyWheelContext.fillText(words.slice(0, -1).join(" "), 0, -7, 96);
      naughtyWheelContext.fillText(words.at(-1), 0, 9, 96);
    } else {
      naughtyWheelContext.fillText(category.name, 0, 0, 96);
    }
    naughtyWheelContext.restore();
  });
  naughtyWheelContext.beginPath();
  naughtyWheelContext.arc(center, center, radius, 0, Math.PI * 2);
  naughtyWheelContext.strokeStyle = "#fff4f7";
  naughtyWheelContext.lineWidth = 6;
  naughtyWheelContext.stroke();
}

function showNaughtyWheel() {
  const dialog = document.getElementById("naughty-dialog");
  const result = document.getElementById("naughty-result");
  result.textContent = "Every prompt is optional. Only an enthusiastic yes counts.";
  result.classList.remove("has-result");
  drawNaughtyWheel();
  if (!dialog.open) dialog.showModal();
}

function spinNaughtyWheel() {
  if (naughtySpinning) return;
  naughtySpinning = true;
  naughtySpinButton.disabled = true;
  const sliceDegrees = 360 / naughtyCategories.length;
  const categoryIndex = Math.floor(Math.random() * naughtyCategories.length);
  const targetDegrees = 360 - (categoryIndex + .5) * sliceDegrees;
  const currentDegrees = ((naughtyWheelRotation % 360) + 360) % 360;
  naughtyWheelRotation += 360 * 5 + ((targetDegrees - currentDegrees + 360) % 360);
  naughtyWheel.style.transform = `rotate(${naughtyWheelRotation}deg)`;
  const category = naughtyCategories[categoryIndex];
  const idea = category.ideas[Math.floor(Math.random() * category.ideas.length)];
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.setTimeout(() => {
    const result = document.getElementById("naughty-result");
    result.textContent = `${category.name}: ${idea}`;
    result.classList.add("has-result");
    naughtySpinning = false;
    naughtySpinButton.disabled = false;
  }, prefersReducedMotion ? 60 : 2900);
}

const movieWheelRotations = { genre: 0, service: 0, picker: 0 };
const movieWheelEntries = {
  genre: movieGenres,
  picker: ["He picks", "She picks"]
};
function drawMovieWheel(canvasId, entries) {
  const canvas = document.getElementById(canvasId);
  const ctx = canvas.getContext("2d");
  const size = canvas.width;
  const center = size / 2;
  const radius = center - 8;
  const slice = (Math.PI * 2) / entries.length;
  const isGenreWheel = canvasId === "movie-genre-wheel";
  const isServiceWheel = canvasId === "movie-service-wheel";
  ctx.clearRect(0, 0, size, size);
  entries.forEach((entry, index) => {
    const start = -Math.PI / 2 + index * slice;
    const middle = start + slice / 2;
    ctx.beginPath();
    ctx.moveTo(center, center);
    ctx.arc(center, center, radius, start, start + slice);
    ctx.closePath();
    const serviceMark = isServiceWheel ? streamingServiceMarks[entry] : null;
    ctx.fillStyle = serviceMark?.color || movieWheelColors[index % movieWheelColors.length];
    ctx.fill();
    ctx.strokeStyle = "#fffdf9";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.save();
    ctx.translate(center + Math.cos(middle) * radius * .67, center + Math.sin(middle) * radius * .67);
    ctx.rotate(middle + Math.PI / 2);
    ctx.fillStyle = serviceMark?.text || "#fffdf9";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    if (isGenreWheel) {
      if (movieGenreEmojis[entry]) {
        ctx.font = "34px 'Apple Color Emoji', 'Segoe UI Emoji', sans-serif";
        ctx.fillText(movieGenreEmojis[entry], 0, 0, size * .3);
      } else {
        ctx.font = "700 11px 'Segoe UI', sans-serif";
        ctx.fillText(entry, 0, 0, size * .3);
      }
    } else if (serviceMark) {
      ctx.font = `800 ${serviceMark.mark.length > 3 ? 12 : serviceMark.mark.length > 2 ? 15 : 20}px 'Segoe UI', sans-serif`;
      ctx.fillText(serviceMark.mark, 0, 0, size * .31);
    } else {
      ctx.font = `700 ${entries.length > 8 ? 10 : entries.length > 5 ? 11 : 13}px 'Outfit', 'Segoe UI', sans-serif`;
      ctx.fillText(entry, 0, 0, size * .31);
    }
    ctx.restore();
  });
  ctx.beginPath();
  ctx.arc(center, center, radius, 0, Math.PI * 2);
  ctx.strokeStyle = "#fffdf9";
  ctx.lineWidth = 4;
  ctx.stroke();
}
function drawMovieWheels() {
  drawMovieWheel("movie-genre-wheel", selectedMovieGenres.length ? selectedMovieGenres : ["No movie types selected"]);
  drawMovieWheel("movie-service-wheel", selectedStreamingServices.length ? selectedStreamingServices : ["Choose services in Settings"]);
  drawMovieWheel("movie-picker-wheel", movieWheelEntries.picker);
  renderMovieWheelKeys();
}
function renderMovieWheelKeys() {
  const genreKey = document.getElementById("movie-genre-key");
  const serviceKey = document.getElementById("movie-service-key");
  if (genreKey) {
    genreKey.innerHTML = movieGenres.map(genre =>
      `<button type="button" class="movie-key-item movie-key-toggle ${selectedMovieGenres.includes(genre) ? "selected" : ""}" data-movie-genre="${genre}" aria-pressed="${selectedMovieGenres.includes(genre)}" aria-label="${selectedMovieGenres.includes(genre) ? "Remove" : "Add"} ${genre} ${selectedMovieGenres.includes(genre) ? "from" : "to"} the movie type wheel"><span class="genre-key-emoji" aria-hidden="true">${movieGenreEmojis[genre]}</span><span>${genre}</span></button>`
    ).join("");
  }
  if (serviceKey) {
    serviceKey.innerHTML = streamingServices.map(service => {
      const { mark, color, text } = streamingServiceMarks[service];
      const isSelected = selectedStreamingServices.includes(service);
      return `<button type="button" class="movie-key-item movie-key-toggle ${isSelected ? "selected" : ""}" data-movie-service="${service}" aria-pressed="${isSelected}" aria-label="${isSelected ? "Remove" : "Add"} ${service} ${isSelected ? "from" : "to"} the streaming service wheel"><span class="service-key-mark" style="--service-color:${color};--service-text:${text}" aria-hidden="true">${mark}</span><span>${service}</span></button>`;
    }).join("");
  }
  updateMovieWheelButtons();
}
function saveMovieGenres() {
  try {
    localStorage.setItem("afterDarkMovieGenres", JSON.stringify(selectedMovieGenres));
  } catch (error) {
    console.error("Could not save selected movie genres.", error);
  }
  drawMovieWheels();
}
function toggleMovieGenre(genre) {
  if (!movieGenres.includes(genre)) return;
  selectedMovieGenres = selectedMovieGenres.includes(genre)
    ? selectedMovieGenres.filter(item => item !== genre)
    : [...selectedMovieGenres, genre];
  document.getElementById("movie-genre-result").textContent = selectedMovieGenres.length
    ? "Spin to pick a genre"
    : "Select at least one movie type below";
  saveMovieGenres();
}
function toggleMovieService(service) {
  if (!streamingServices.includes(service)) return;
  selectedStreamingServices = selectedStreamingServices.includes(service)
    ? selectedStreamingServices.filter(item => item !== service)
    : [...selectedStreamingServices, service];
  document.getElementById("movie-service-result").textContent = selectedStreamingServices.length
    ? "Spin to pick a service you have"
    : "Select at least one streaming service below";
  saveStreamingServices();
}
function renderStreamingServices() {
  const container = document.getElementById("streaming-services");
  if (!container) return;
  container.innerHTML = streamingServices.map(service =>
    `<label class="blocked-category"><input type="checkbox" data-streaming-service="${service}" ${selectedStreamingServices.includes(service) ? "checked" : ""}><span><b>${service}</b><small>${selectedStreamingServices.includes(service) ? "Included in the Movie Night wheel" : "Not selected"}</small></span></label>`
  ).join("");
  updateMovieWheelButtons();
}
function updateMovieWheelButtons() {
  document.querySelectorAll("[data-movie-wheel]").forEach(button => {
    button.disabled = movieSpinning
      || (button.dataset.movieWheel === "service" && selectedStreamingServices.length === 0)
      || (button.dataset.movieWheel === "genre" && selectedMovieGenres.length === 0);
  });
  document.querySelectorAll("[data-movie-genre]").forEach(button => {
    const selected = selectedMovieGenres.includes(button.dataset.movieGenre);
    button.disabled = movieSpinning;
    button.setAttribute("aria-pressed", String(selected));
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-label", `${selected ? "Remove" : "Add"} ${button.dataset.movieGenre} ${selected ? "from" : "to"} the movie type wheel`);
  });
  document.querySelectorAll("[data-movie-service]").forEach(button => {
    const selected = selectedStreamingServices.includes(button.dataset.movieService);
    button.disabled = movieSpinning;
    button.setAttribute("aria-pressed", String(selected));
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-label", `${selected ? "Remove" : "Add"} ${button.dataset.movieService} ${selected ? "from" : "to"} the streaming service wheel`);
  });
  const genreResult = document.getElementById("movie-genre-result");
  if (!selectedMovieGenres.length) genreResult.textContent = "Select at least one movie type below";
  if (!selectedStreamingServices.length) {
    document.getElementById("movie-service-result").textContent = "Select at least one streaming service below";
  }
}
function showMovieNight() {
  drawMovieWheels();
  document.getElementById("movie-genre-result").textContent = selectedMovieGenres.length ? "Spin to pick a genre" : "Select at least one movie type below";
  document.getElementById("movie-service-result").textContent = selectedStreamingServices.length ? "Spin to pick a service you have" : "Select at least one streaming service below";
  document.getElementById("movie-picker-result").textContent = "An even 50/50 chance";
  updateMovieWheelButtons();
  const dialog = document.getElementById("movie-dialog");
  if (!dialog.open) dialog.showModal();
}
const dinnerWheelRotations = { cuisine: 0, style: 0, restaurant: 0 };
const dinnerSelections = { cuisine: null, style: null };
let dinnerSpinning = false;

function getDinnerRestaurantIdeas() {
  if (!dinnerSelections.cuisine || !dinnerSelections.style) return [];
  const cuisine = dinnerSelections.cuisine;
  return dinnerSelections.style === "Fast food"
    ? [`${cuisine} food truck`, `Quick-service ${cuisine} spot`, `${cuisine} takeout counter`, `Casual ${cuisine} café`]
    : [`Cozy ${cuisine} bistro`, `Family-run ${cuisine} restaurant`, `Neighborhood ${cuisine} dining room`, `${cuisine} supper club`];
}

function updateDinnerWheelButtons() {
  document.querySelectorAll("[data-dinner-wheel]").forEach(button => {
    button.disabled = dinnerSpinning || (button.dataset.dinnerWheel === "restaurant" && !getDinnerRestaurantIdeas().length);
  });
}

function drawDinnerWheel(key) {
  const entries = key === "cuisine" ? dinnerCuisines : key === "style" ? dinnerStyles : getDinnerRestaurantIdeas();
  drawMovieWheel(`dinner-${key}-wheel`, entries.length ? entries : ["Pick cuisine & style"]);
}

function showDinnerSelector() {
  dinnerSelections.cuisine = null;
  dinnerSelections.style = null;
  drawDinnerWheel("cuisine");
  drawDinnerWheel("style");
  drawDinnerWheel("restaurant");
  document.getElementById("dinner-cuisine-result").textContent = "Spin to pick a cuisine";
  document.getElementById("dinner-style-result").textContent = "Spin for fast food or sit-down";
  document.getElementById("dinner-restaurant-result").textContent = "Spin cuisine and dining style first";
  updateDinnerWheelButtons();
  const dialog = document.getElementById("dinner-dialog");
  if (!dialog.open) dialog.showModal();
}

function spinDinnerWheel(key) {
  if (dinnerSpinning || (key === "restaurant" && !getDinnerRestaurantIdeas().length)) return;
  const entries = key === "cuisine" ? dinnerCuisines : key === "style" ? dinnerStyles : getDinnerRestaurantIdeas();
  if (!entries.length) return;
  dinnerSpinning = true;
  updateDinnerWheelButtons();
  const index = Math.floor(Math.random() * entries.length);
  const sliceDegrees = 360 / entries.length;
  const targetDegrees = 360 - (index + .5) * sliceDegrees;
  const currentDegrees = ((dinnerWheelRotations[key] % 360) + 360) % 360;
  dinnerWheelRotations[key] += 360 * 5 + ((targetDegrees - currentDegrees + 360) % 360);
  document.getElementById(`dinner-${key}-wheel`).style.transform = `rotate(${dinnerWheelRotations[key]}deg)`;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.setTimeout(() => {
    const result = document.getElementById(`dinner-${key}-result`);
    result.textContent = entries[index];
    if (key === "cuisine" || key === "style") {
      dinnerSelections[key] = entries[index];
      dinnerSelections.restaurant = null;
      dinnerWheelRotations.restaurant = 0;
      document.getElementById("dinner-restaurant-wheel").style.transform = "rotate(0deg)";
      drawDinnerWheel("restaurant");
      document.getElementById("dinner-restaurant-result").textContent = getDinnerRestaurantIdeas().length
        ? "Spin for a restaurant idea"
        : "Spin cuisine and dining style first";
    }
    dinnerSpinning = false;
    updateDinnerWheelButtons();
  }, reducedMotion ? 60 : 2900);
}

let movieSpinning = false;
function spinMovieWheel(key) {
  if (movieSpinning || (key === "service" && !selectedStreamingServices.length) || (key === "genre" && !selectedMovieGenres.length)) return;
  const entries = key === "service" ? selectedStreamingServices : key === "genre" ? selectedMovieGenres : movieWheelEntries[key];
  if (!entries) return;
  movieSpinning = true;
  updateMovieWheelButtons();
  const index = Math.floor(Math.random() * entries.length);
  const sliceDegrees = 360 / entries.length;
  const targetDegrees = 360 - (index + .5) * sliceDegrees;
  const currentDegrees = ((movieWheelRotations[key] % 360) + 360) % 360;
  movieWheelRotations[key] += 360 * 5 + ((targetDegrees - currentDegrees + 360) % 360);
  document.getElementById(`movie-${key}-wheel`).style.transform = `rotate(${movieWheelRotations[key]}deg)`;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.setTimeout(() => {
    document.getElementById(`movie-${key}-result`).textContent = entries[index];
    movieSpinning = false;
    updateMovieWheelButtons();
  }, reducedMotion ? 60 : 2900);
}
function saveStreamingServices() {
  try {
    localStorage.setItem("afterDarkStreamingServices", JSON.stringify(selectedStreamingServices));
    document.getElementById("settings-status").textContent = "Streaming services saved on this device.";
  } catch (error) {
    document.getElementById("settings-status").textContent = "Services updated for now, but couldn't be saved on this device.";
    console.error("Could not save streaming services.", error);
  }
  renderStreamingServices();
  drawMovieWheels();
}

document.getElementById("movie-genre-key").addEventListener("click", event => {
  const button = event.target.closest("[data-movie-genre]");
  if (button) toggleMovieGenre(button.dataset.movieGenre);
});
document.getElementById("movie-service-key").addEventListener("click", event => {
  const button = event.target.closest("[data-movie-service]");
  if (button) toggleMovieService(button.dataset.movieService);
});

function spinWheel() {
  if (spinning) return;
  const wheelActivities = getWheelActivities();
  const availableCategories = categories.filter(category =>
    category.id === "sex" || category.id === "movie"
      ? !blockedCategories.has(category.id)
      : wheelActivities.some(activity => activity.category === category.id)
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
  const sliceDegrees = 360 / availableCategories.length;
  const targetDegrees = availableCategories.length === 1 ? 0 : 360 - (categoryIndex + .5) * sliceDegrees;
  const currentDegrees = ((wheelRotation % 360) + 360) % 360;
  const startRotation = wheelRotation;
  const extraDegrees = 360 * (5 + Math.floor(Math.random() * 3));
  wheelRotation += extraDegrees + ((targetDegrees - currentDegrees + 360) % 360);
  wheel.style.transform = `rotate(${wheelRotation}deg)`;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReducedMotion) trackSpinTicks(sliceDegrees, startRotation);
  if (category.id === "sex" || category.id === "movie") {
    window.setTimeout(() => {
      if (spinTickFrame) {
        cancelAnimationFrame(spinTickFrame);
        spinTickFrame = null;
      }
      spinning = false;
      drawWheel();
      updateSpinAvailability();
      spinStatus.textContent = category.id === "sex" ? "Sex selected. Spin the naughty wheel for an idea." : "Movie Night selected. Pick your genre, service, and chooser.";
      if (category.id === "sex") showNaughtyWheel();
      else showMovieNight();
    }, prefersReducedMotion ? 60 : 4450);
    return;
  }
  const categoryOptions = wheelActivities.filter(activity => activity.category === category.id);
  const freshOptions = categoryOptions.filter(activity => !recentSpunIds.includes(activity.id));
  const options = freshOptions.length ? freshOptions : categoryOptions;
  const activity = options[Math.floor(Math.random() * options.length)];
  recentSpunIds.push(activity.id);
  if (recentSpunIds.length > 8) recentSpunIds.shift();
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
  if (!button) return;
  if (button.dataset.category === "sex") showNaughtyWheel();
  else if (button.dataset.category === "movie") showMovieNight();
  else openLibrary(button.dataset.category);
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
document.getElementById("naughty-spin-button").addEventListener("click", spinNaughtyWheel);
document.getElementById("naughty-close").addEventListener("click", () => document.getElementById("naughty-dialog").close());
document.getElementById("naughty-dialog").addEventListener("click", event => {
  if (event.target === event.currentTarget && !naughtySpinning) event.currentTarget.close();
});
document.querySelector(".helper-grid").addEventListener("click", event => {
  const button = event.target.closest("[data-helper-wheel]");
  if (!button) return;
  if (button.dataset.helperWheel === "movie") showMovieNight();
  else if (button.dataset.helperWheel === "dinner") showDinnerSelector();
  else if (button.dataset.helperWheel === "naughty") showNaughtyWheel();
});
document.querySelector(".movie-wheels").addEventListener("click", event => {
  const button = event.target.closest("[data-movie-wheel]");
  if (button) spinMovieWheel(button.dataset.movieWheel);
});
document.querySelector(".dinner-wheels").addEventListener("click", event => {
  const button = event.target.closest("[data-dinner-wheel]");
  if (button) spinDinnerWheel(button.dataset.dinnerWheel);
});
document.getElementById("movie-close").addEventListener("click", () => {
  if (!movieSpinning) document.getElementById("movie-dialog").close();
});
document.getElementById("movie-dialog").addEventListener("click", event => {
  if (event.target === event.currentTarget && !movieSpinning) event.currentTarget.close();
});
document.getElementById("dinner-close").addEventListener("click", () => {
  if (!dinnerSpinning) document.getElementById("dinner-dialog").close();
});
document.getElementById("dinner-dialog").addEventListener("click", event => {
  if (event.target === event.currentTarget && !dinnerSpinning) event.currentTarget.close();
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
document.getElementById("streaming-services").addEventListener("change", event => {
  const checkbox = event.target.closest("[data-streaming-service]");
  if (!checkbox) return;
  if (checkbox.checked) selectedStreamingServices.push(checkbox.dataset.streamingService);
  else selectedStreamingServices = selectedStreamingServices.filter(service => service !== checkbox.dataset.streamingService);
  saveStreamingServices();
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
