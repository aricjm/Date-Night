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

let selectedAvatar = "🌟";
let selectedEmoji = "🌟";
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
    localStorage.setItem("littleDayMakersAvatar", emoji);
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
    `<button class="emoji-option ${selectedEmoji === emoji ? "selected" : ""}" type="button" data-emoji="${emoji}" aria-label="Choose ${emoji} as family avatar" aria-pressed="${selectedEmoji === emoji}" title="${group}">${emoji}</button>`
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
    const savedAvatar = localStorage.getItem("littleDayMakersAvatar");
    if (savedAvatar && getAvailableEmojis().includes(savedAvatar)) {
      selectedAvatar = savedAvatar;
    }
  } catch (error) {
    document.getElementById("settings-status").textContent = "Saved settings aren't available in this browser; you can still choose an avatar for this visit.";
    console.error("Could not load the saved avatar.", error);
  }
  try {
    const savedBlocks = localStorage.getItem("littleDayMakersActivityBlocks");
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
    const savedActivityState = localStorage.getItem("littleDayMakersActivityState");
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
    const savedWheelPrefs = localStorage.getItem("littleDayMakersWheelPrefs");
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
  return Number.parseInt(activity.time, 10) <= 10;
}

function isNoSuppliesActivity(activity) {
  return activity.materials.every(item => {
    const text = item.toLowerCase();
    return text.includes("(optional)") || /\b(just your hands|just your voices|just you and your little one|clear.*space|comfortable.*space|comfortable.*spot|open.*space|space to move|space to stretch|clear.*path|familiar.*room|window|weather-appropriate|safe path|safe outdoor|sturdy wall|everyday sounds)\b/.test(text);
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
    localStorage.setItem("littleDayMakersActivityState", JSON.stringify({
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
    return `<label class="blocked-activity"><input type="checkbox" data-block-activity="${activity.id}" ${blockedActivities.has(activity.id) ? "checked" : ""}><span><b>${activity.emoji} ${activity.title}</b><small>${category.name}${categoryBlocked ? " · category is blocked too" : ` · ${activity.materials.length} supplies`}</small></span></label>`;
  }).join("");
}

function updateSpinAvailability() {
  const hasAvailableActivity = getAvailableActivities().length > 0;
  const hasWheelActivity = getWheelActivities().length > 0;
  spinButton.disabled = spinning || !hasWheelActivity;
  if (!hasAvailableActivity && !spinning) {
    spinStatus.textContent = "All activities are blocked. Change your activity settings to spin again.";
  } else if (!hasWheelActivity && !spinning) {
    spinStatus.textContent = "No ideas match your wheel filters in Settings. Adjust them to spin again.";
  } else if (hasWheelActivity && (spinStatus.textContent.startsWith("All activities are blocked.") || spinStatus.textContent.startsWith("No ideas match your wheel filters"))) {
    spinStatus.textContent = "A fun surprise is just a spin away!";
  }
}

function saveActivityBlocks() {
  try {
    localStorage.setItem("littleDayMakersActivityBlocks", JSON.stringify({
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
    document.getElementById("idea-empty").querySelector("p").textContent = "That idea is now blocked. Spin again to find another adventure.";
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
      ? `Wheel with ${wheelCategories.length} available ${wheelCategories.length === 1 ? "activity category" : "activity categories"}: ${wheelCategories.map(category => category.name).join(", ")}.`
      : "The activity wheel has no available categories. Change activity settings to add adventures."
  );
  if (!wheelCategories.length) {
    context.beginPath();
    context.arc(center, center, radius, 0, Math.PI * 2);
    context.strokeStyle = "#e9e1d7";
    context.lineWidth = 5;
    context.stroke();
    context.fillStyle = "#8d7a70";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "600 19px 'DM Sans', 'Segoe UI', sans-serif";
    context.fillText("No adventures", center, center - 10);
    context.font = "14px 'DM Sans', 'Segoe UI', sans-serif";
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
    context.font = wheelCategories.length > 6 ? "700 10px 'DM Sans', 'Segoe UI', sans-serif" : "700 13px 'DM Sans', 'Segoe UI', sans-serif";
    const wheelLabels = {
      crafts: ["ARTS", "& CRAFTS"],
      move: ["PHYSICAL", "PLAY"],
      learn: ["LITTLE", "LEARNERS"],
      cook: ["LITTLE", "CHEFS"],
      games: ["GAMES", "TOGETHER"],
      music: ["MUSIC", "& DANCE"],
      imagination: ["IMAGI-", "NATION"],
      nature: ["NATURE", "& OUT-", "DOORS"],
      quiet: ["QUIET", "TIME"],
      christmas: ["MERRY", "MAKING"]
    };
    const labelLines = wheelLabels[category.id];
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
    ? `Showing ${shown.length} of ${filtered.length} little adventures`
    : `${filtered.length} ${filtered.length === 1 ? "little adventure" : "little adventures"}`;
  document.getElementById("no-results").classList.toggle("hidden", filtered.length > 0);
  document.querySelector("#no-results p").textContent = selectedCategory === favoritesFilter && !query && activeQuickFilters.size === 0
    ? "Tap the heart on an activity to save it here."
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
    return `<article class="activity-card" tabindex="0" role="button" data-activity="${activity.id}" aria-label="Open ${activity.title} activity${stateSummary ? `, ${stateSummary}` : ""}"><div class="card-art" style="background:${category.color}" aria-hidden="true">${activity.emoji}<span class="activity-state-indicators">${stateBadges}</span></div><div class="card-content"><span class="category-pill" style="background:${category.color}">${category.emoji} ${category.name}</span><h3>${activity.title}</h3><p>${activity.description}</p><div class="card-meta"><span>◷ ${activity.time}</span><span>${activity.age} · grown-up nearby</span></div></div></article>`;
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
  document.getElementById("result-age").textContent = `♡ ${activity.age}`;
  document.getElementById("result-grownup").textContent = "☀ Grown-up nearby";
  updateResultActivityState();
  spinStatus.textContent = `Your ${category.name.toLowerCase()} adventure is ready!`;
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
    localStorage.setItem("littleDayMakersWheelPrefs", JSON.stringify({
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
  crafts: { type: "sine", gain: 0.055, notes: [[523.25, 0, 0.28], [659.25, 0.08, 0.28], [783.99, 0.16, 0.3], [880, 0.24, 0.36]] },
  move: { type: "triangle", gain: 0.05, notes: [[392, 0, 0.14], [523.25, 0.09, 0.14], [659.25, 0.18, 0.16], [783.99, 0.27, 0.3]] },
  learn: { type: "sine", gain: 0.055, notes: [[587.33, 0, 0.22], [739.99, 0.09, 0.22], [880, 0.18, 0.38]] },
  cook: { type: "sine", gain: 0.055, notes: [[440, 0, 0.11, 560], [523.25, 0.11, 0.11, 660], [1046.5, 0.23, 0.38]] },
  games: { type: "triangle", gain: 0.05, notes: [[523.25, 0, 0.14], [659.25, 0.08, 0.14], [587.33, 0.16, 0.14], [783.99, 0.24, 0.36]] },
  music: { type: "sine", gain: 0.055, notes: [[523.25, 0, 0.15], [587.33, 0.075, 0.15], [659.25, 0.15, 0.15], [783.99, 0.225, 0.18], [1046.5, 0.31, 0.38]] },
  imagination: { type: "sine", gain: 0.05, notes: [[659.25, 0, 0.34], [783.99, 0.08, 0.36], [987.77, 0.16, 0.38], [1318.51, 0.24, 0.45]] },
  nature: { type: "sine", gain: 0.05, notes: [[987.77, 0, 0.13, 1318.51], [1174.66, 0.15, 0.18, 1567.98], [1046.5, 0.34, 0.3]] },
  quiet: { type: "sine", gain: 0.038, notes: [[440, 0, 0.42], [392, 0.22, 0.45], [329.63, 0.44, 0.55]] },
  christmas: { type: "sine", gain: 0.055, notes: [[659.25, 0, 0.16], [659.25, 0.13, 0.16], [659.25, 0.26, 0.26], [783.99, 0.48, 0.18], [1046.5, 0.62, 0.38]] }
};

function playCelebrationChime(categoryId) {
  if (!wheelSoundEnabled) return;
  const audioCtx = getWheelAudioContext();
  if (!audioCtx) return;
  try {
    const melody = categoryMelodies[categoryId] || categoryMelodies.crafts;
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
  const colors = ["#ff806d", "#ffd879", "#a7d8c2", "#a8c9ec", "#c8b3e8", "#f9b9be"];
  const shapes = ["dot", "ribbon", "spark"];
  const sparks = ["✦", "✿", "♡"];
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
  spinStatus.textContent = "Spinning up a little adventure…";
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
  clearInterval(timerInterval); timerInterval = null; timerRemaining = 300;
  const activity = activities.find(item => item.id === activityId);
  if (!activity) return;
  const category = categoryById[activity.category];
  const content = document.getElementById("dialog-content");
  content.innerHTML = `<div class="dialog-art" style="background:${category.color}" aria-hidden="true">${activity.emoji}</div><div class="dialog-category-row"><span class="category-pill" style="background:${category.color}">${category.emoji} ${category.name}</span><div class="activity-state-controls"><button type="button" class="activity-state-button state-icon-button favorite-icon-button" data-activity-state="favorite" data-activity-id="${activity.id}" aria-pressed="false"></button><button type="button" class="activity-state-button state-icon-button done-icon-button" data-activity-state="done" data-activity-id="${activity.id}" aria-pressed="false"></button></div></div><h2 id="dialog-title">${activity.title}</h2><p class="dialog-description">${activity.description}</p><div class="dialog-meta"><span>◷ ${activity.time}</span><span>♡ ${activity.age}</span><span>☀ Grown-up nearby</span></div><h3>What you'll need</h3><ul class="materials-list">${activity.materials.map(item => `<li>${item}</li>`).join("")}</ul><h3>Let's do it together</h3><ol class="steps-list">${activity.steps.map(step => `<li>${step}</li>`).join("")}</ol><div class="grownup-tip"><strong>Grown-up note:</strong> ${activity.tip}</div><section class="activity-timer" aria-label="Activity timer"><div class="timer-heading"><div><span class="mini-label">READY, SET, PLAY!</span><p>Set a little playtime timer</p></div><strong class="timer-display" id="timer-display" aria-live="polite">05:00</strong></div><div class="timer-presets" aria-label="Timer length"><button type="button" data-timer-minutes="5" class="active">5 min</button><button type="button" data-timer-minutes="10">10 min</button><button type="button" data-timer-minutes="15">15 min</button></div><div class="timer-actions"><button type="button" class="primary-button" id="timer-start">Start timer</button><button type="button" class="activity-state-button" id="timer-reset">Reset</button><button type="button" class="sound-toggle-button timer-chime-toggle" id="timer-chime-toggle" aria-pressed="true" aria-label="Mute activity timer chime" title="Activity timer chime on (click to mute)"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H3v6h3l5 4V5z" fill="currentColor" stroke="none"/><path class="speaker-waves" d="M15.5 8.8a4.5 4.5 0 0 1 0 6.4M18.3 6.2a8 8 0 0 1 0 11.6"/><g class="mute-mark" stroke="#dc4c4c" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><line x1="5" y1="5" x2="19" y2="19"/></g></svg></button></div><p class="timer-status" id="timer-status" aria-live="polite">A little countdown makes playtime extra fun!</p></section>`;
  updateActivityDialogState(activity.id);
  renderTimer();
  const dialogTitle = content.querySelector("#dialog-title");
  if (dialogTitle) dialogTitle.tabIndex = -1;
  document.getElementById("activity-dialog").showModal();
  dialogTitle?.focus({ preventScroll: true });
}

let timerRemaining = 300;
let timerInterval = null;
let timerChimeEnabled = localStorage.getItem("littleDayMakersTimerChime") !== "false";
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
    document.getElementById("timer-status").textContent = "Ready for a little adventure!"; renderTimer(); return;
  }
  if (event.target.closest("#timer-start")) {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    else if (timerRemaining > 0) {
      timerInterval = window.setInterval(() => {
        timerRemaining -= 1; renderTimer();
        if (timerRemaining <= 0) { clearInterval(timerInterval); timerInterval = null; timerRemaining = 0; renderTimer(); document.getElementById("timer-status").textContent = "Time's up! You made some lovely memories! ??"; playTimerChime(); }
      }, 1000);
      document.getElementById("timer-status").textContent = "Your playtime countdown is on!";
    }
    renderTimer(); return;
  }
  if (event.target.closest("#timer-reset")) {
    clearInterval(timerInterval); timerInterval = null; timerRemaining = Number(document.querySelector("[data-timer-minutes].active")?.dataset.timerMinutes || 5) * 60;
    document.getElementById("timer-status").textContent = "A little countdown makes playtime extra fun!"; renderTimer(); return;
  }
  if (event.target.closest("#timer-chime-toggle")) {
    timerChimeEnabled = !timerChimeEnabled; localStorage.setItem("littleDayMakersTimerChime", String(timerChimeEnabled));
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
  timerChimeEnabled = event.target.checked; localStorage.setItem("littleDayMakersTimerChime", String(timerChimeEnabled)); renderTimer();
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
