const startButton = document.querySelector("#start-button");
const welcomeScreen = document.querySelector("#welcome-screen");
const genderScreen = document.querySelector("#gender-screen");
const genderButtons = [...document.querySelectorAll("[data-gender]")];
const confirmGenderButton = document.querySelector("#confirm-gender-button");
const genderStatus = document.querySelector("#gender-status");
const identityScreen = document.querySelector("#identity-screen");
const openingScreen = document.querySelector("#opening-screen");
const identityCards = [...document.querySelectorAll(".identity-card")];
const confirmIdentityButton = document.querySelector("#confirm-identity-button");
const selectionStatus = document.querySelector("#selection-status");
const backToGenderButton = document.querySelector("#back-to-gender-button");
const familyScreen = document.querySelector("#family-screen");
const familyName = document.querySelector("#family-name");
const familyDescription = document.querySelector("#family-description");
const familySurname = document.querySelector("#family-surname");
const randomFamilyButton = document.querySelector("#random-family-button");
const familyStatus = document.querySelector("#family-status");
const confirmFamilyButton = document.querySelector("#confirm-family-button");
const backToIdentityButton = document.querySelector("#back-to-identity-button");
const profileScreen = document.querySelector("#profile-screen");
const profileContext = document.querySelector("#profile-context");
const characterSurnameInput = document.querySelector("#character-surname");
const characterGivenNameInput = document.querySelector("#character-given-name");
const randomSurnameButton = document.querySelector("#random-surname-button");
const randomGivenNameButton = document.querySelector("#random-given-name-button");
const profileAvatar = document.querySelector("#profile-avatar");
const randomAvatarButton = document.querySelector("#random-avatar-button");
const profileStatus = document.querySelector("#profile-status");
const confirmProfileButton = document.querySelector("#confirm-profile-button");
const backFromProfileButton = document.querySelector("#back-from-profile-button");
const childhoodScreen = document.querySelector("#childhood-screen");
const childhoodAvatar = document.querySelector("#childhood-avatar");
const childhoodAge = document.querySelector("#childhood-age");
const childhoodFragmentTitle = document.querySelector("#childhood-fragment-title");
const childhoodText = document.querySelector("#childhood-text");
const childhoodDots = document.querySelector("#childhood-dots");
const childhoodGrowth = document.querySelector("#childhood-growth");
const childhoodProgress = document.querySelector("#childhood-progress");
const childhoodPrevButton = document.querySelector("#childhood-prev");
const childhoodNextButton = document.querySelector("#childhood-next");
const childhoodPlayToggle = document.querySelector("#childhood-play-toggle");
const childhoodContinueButton = document.querySelector("#childhood-continue-button");
const childhoodSummary = document.querySelector("#childhood-summary");
const reselectButton = document.querySelector("#reselect-button");
const rerollButton = document.querySelector("#reroll-button");
const rerollStatus = document.querySelector("#reroll-status");
const enterGameButton = document.querySelector("#enter-game-button");
const eventScreen = document.querySelector("#event-screen");
const eventProgress = document.querySelector("#event-progress");
const phaseLabel = document.querySelector("#phase-label");
const statusAge = document.querySelector("#status-age");
const statusMoney = document.querySelector("#status-money");
const statusNet = document.querySelector("#status-net");
const statusFocus = document.querySelector("#status-focus");
const stageGoalTitle = document.querySelector("#stage-goal-title");
const stageGoalProgress = document.querySelector("#stage-goal-progress");
const stageGoalCard = document.querySelector("#stage-goal-card");
const stageGoalBar = document.querySelector("#stage-goal-bar");
const annualGoalCard = document.querySelector("#annual-goal-card");
const annualGoalTitle = document.querySelector("#annual-goal-title");
const annualGoalProgress = document.querySelector("#annual-goal-progress");
const recentChanges = document.querySelector("#recent-changes");
const economyMoney = document.querySelector("#economy-money");
const economyIncome = document.querySelector("#economy-income");
const economyExpense = document.querySelector("#economy-expense");
const economyNet = document.querySelector("#economy-net");
const settlementToast = document.querySelector("#settlement-toast");
const householdList = document.querySelector("#household-list");
const ledgerList = document.querySelector("#ledger-list");
const assetList = document.querySelector("#asset-list");
const marketList = document.querySelector("#market-list");
const marketPanelContainer = document.querySelector("#market-panel-container");
const rumorPanel = document.querySelector("#rumor-panel");
const householdSummary = document.querySelector("#household-summary");
const assetSummary = document.querySelector("#asset-summary");
const rumorSummary = document.querySelector("#rumor-summary");
const marketSummary = document.querySelector("#market-summary");
const yearNetSummary = document.querySelector("#year-net-summary");
const stageModal = document.querySelector("#stage-modal");
const stageModalBackdrop = document.querySelector("#stage-modal-backdrop");
const eventCategory = document.querySelector("#event-category");
const eventTitle = document.querySelector("#event-title");
const eventDescription = document.querySelector("#event-description");
const eventOptions = document.querySelector("#event-options");
const eventResult = document.querySelector("#event-result");
const eventResultText = document.querySelector("#event-result-text");
const resultNotices = document.querySelector("#result-notices");
const effectList = document.querySelector("#effect-list");
const experienceList = document.querySelector("#experience-list");
const itemList = document.querySelector("#item-list");
const relationshipList = document.querySelector("#relationship-list");
const toolPanelButtons = [...document.querySelectorAll("[data-tool-panel]")];
const itemDialog = document.querySelector("#item-dialog");
const itemDialogCategory = document.querySelector("#item-dialog-category");
const itemDialogTitle = document.querySelector("#item-dialog-title");
const itemDialogContent = document.querySelector("#item-dialog-content");
const nextEventButton = document.querySelector("#next-event-button");
const endingScreen = document.querySelector("#ending-screen");
const endingTitle = document.querySelector("#ending-title");
const endingAge = document.querySelector("#ending-age");
const endingSummary = document.querySelector("#ending-summary");
const endingMoney = document.querySelector("#ending-money");
const endingLand = document.querySelector("#ending-land");
const endingReputation = document.querySelector("#ending-reputation");
const endingAbility = document.querySelector("#ending-ability");
const endingGoalStatus = document.querySelector("#ending-goal-status");
const endingGoalText = document.querySelector("#ending-goal-text");
const endingExperiences = document.querySelector("#ending-experiences");
const endingRelationships = document.querySelector("#ending-relationships");
const endingItems = document.querySelector("#ending-items");
const chapterHookTitle = document.querySelector("#chapter-hook-title");
const chapterHookText = document.querySelector("#chapter-hook-text");
const chapterHookOptions = document.querySelector("#chapter-hook-options");
const chapterHookStatus = document.querySelector("#chapter-hook-status");
const restartButton = document.querySelector("#restart-button");
const audioToggle = document.querySelector("#audio-toggle");
const bgmAudio = document.querySelector("#bgm-audio");
const coinAudio = document.querySelector("#coin-audio");
const reputationAudio = document.querySelector("#reputation-audio");
const importantAudio = document.querySelector("#important-audio");
const warningAudio = document.querySelector("#warning-audio");
const expenseAudio = document.querySelector("#expense-audio");

const normalEvents = window.DEMO_NORMAL_EVENTS;
const characterSetup = window.CHARACTER_SETUP;
const characterData = window.CHARACTER_DATA;
const storyData = window.DEMO_STORY_DATA;
const engine = window.GameEngine;
const lifeConfig = window.LIFE_CONFIG;
const economyConfig = window.ECONOMY_CONFIG;
const economyEngine = window.EconomyEngine;
const eventScheduler = window.EventScheduler;
const eventSchedulerConfig = window.EVENT_SCHEDULER_CONFIG;
const generalEventPool = window.GENERAL_EVENT_POOL;
const mainlineCatalog = window.MAINLINE_CATALOG;
const allMainlineEvents = [...storyData.eventChains, ...window.ADDITIONAL_MAINLINE_EVENTS];
const socialEngine = window.SocialEngine;
const itemActions = window.ItemActions;
const chapterHookEngine = window.ChapterHook;
const avatarSystem = window.AvatarSystem;
const progressionData = window.PROGRESSION_DATA;
const progressionEngine = window.ProgressionEngine;
const GAME_NAME = "我在古代当家：从一亩地开始";
const STARTING_AGE = lifeConfig.startingAge;
const DEMO_YEARS = lifeConfig.demoYears;

const statLabels = {
  money: "银钱",
  land: "田产",
  intellect: "才学",
  farming: "务农",
  commerce: "经商",
  charm: "魅力",
  diligence: "勤勉",
  reputation: "名望",
  grain: "储粮",
  connections: "人脉",
};

const focusLabels = {
  farming: "务农", learning: "求学", trade: "经商",
  community: "经营人脉", rest: "休养家事",
};

const eventStatFields = Object.fromEntries(
  Object.keys(statLabels).map((stat) => [stat, document.querySelector(`#event-stat-${stat}`)]),
);

const rerollState = {
  freeLimit: 5,
  freeRemaining: 5,
  rewardedRemaining: 0,
};

const identities = window.IDENTITY_DATA;

const panelFields = {
  name: document.querySelector("#panel-name"),
  gender: document.querySelector("#panel-gender"),
  identity: document.querySelector("#panel-identity"),
  family: document.querySelector("#panel-family"),
  avatar: document.querySelector("#panel-avatar"),
  money: document.querySelector("#panel-money"),
  land: document.querySelector("#panel-land"),
  intellect: document.querySelector("#panel-intellect"),
    farming: document.querySelector("#panel-farming"),
  commerce: document.querySelector("#panel-commerce"),
  charm: document.querySelector("#panel-charm"),
  diligence: document.querySelector("#panel-diligence"),
};

let selectedGender = null;
let selectedIdentityKey = null;
let selectedFamilyId = null;
let selectedAvatar = null;
let currentGameState = null;
let currentEvent = null;
let childhoodTimer = null;
let childhoodFragments = [];
let childhoodFragmentIndex = 0;
let childhoodPlaying = true;
let childhoodTouchStartX = null;
let audioEnabled = true;
let lastDrawerTrigger = null;

function randomInteger([minimum, maximum]) {
  return Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
}

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function getSelectedFamily() {
  return characterSetup.families.find((family) => family.id === selectedFamilyId) ?? null;
}

function randomDifferentItem(items, currentValue) {
  const alternatives = items.filter((item) => item !== currentValue);
  return randomItem(alternatives.length > 0 ? alternatives : items);
}

function getSurnamePool() {
  if (selectedIdentityKey === "fallen-gentry") {
    return characterSetup.families.map((family) => family.surname);
  }

  return characterSetup.surnamesByIdentity[selectedIdentityKey] ?? ["沈"];
}

function generateSurname(useFamilySurname = false) {
  const family = getSelectedFamily();
  if (useFamilySurname && family) return family.surname;

  return randomDifferentItem(getSurnamePool(), characterSurnameInput.value.trim());
}

function generateGivenName() {
  return randomDifferentItem(
    characterSetup.genders[selectedGender].givenNames,
    characterGivenNameInput.value.trim(),
  );
}

function combineCharacterName() {
  return `${characterSurnameInput.value.trim()}${characterGivenNameInput.value.trim()}`;
}

function renderAvatarPreview(container, avatar, fallbackText, age = STARTING_AGE) {
  avatarSystem.render(container, {
    gender: selectedGender ?? currentGameState?.gender,
    avatarId: avatar?.id ?? currentGameState?.avatarId,
    age,
    fallbackText,
  });
}

function generateAbilities(identity) {
  return {
    intellect: randomInteger(identity.abilities.intellect),
    farming: randomInteger(identity.abilities.farming),
    commerce: randomInteger(identity.abilities.commerce),
    charm: randomInteger(identity.abilities.charm),
    diligence: randomInteger(identity.abilities.diligence),
  };
}

function generateOpening(identity) {
  return {
    identity: identity.name,
    seal: identity.seal,
    money: randomInteger(identity.money),
    land: randomInteger(identity.land),
    ...generateAbilities(identity),
    eventBias: identity.eventBias,
  };
}

function renderOpening(opening) {
  const family = getSelectedFamily();
  const gender = characterSetup.genders[selectedGender];

  panelFields.name.textContent = currentGameState.name;
  panelFields.gender.textContent = gender.label;
  panelFields.identity.textContent = opening.identity;
  panelFields.family.textContent = family?.name ?? currentGameState.backgroundLabel;
  panelFields.money.textContent = formatLiang(opening.money);
  panelFields.land.textContent = opening.land;
  panelFields.intellect.textContent = opening.intellect;
  panelFields.farming.textContent = opening.farming;
  panelFields.commerce.textContent = opening.commerce;
  panelFields.charm.textContent = opening.charm;
  panelFields.diligence.textContent = opening.diligence;
  renderAvatarPreview(panelFields.avatar, currentGameState.avatar, `${gender.marker}性头像`, STARTING_AGE);
}

function renderAbilities(abilities) {
  Object.entries(abilities).forEach(([field, value]) => {
    panelFields[field].textContent = value;
  });
}

function updateRerollControls() {
  const availableRerolls = rerollState.freeRemaining + rerollState.rewardedRemaining;
  rerollStatus.textContent = `免费重掷：${rerollState.freeRemaining}/${rerollState.freeLimit}`;
  rerollButton.disabled = availableRerolls === 0;
  rerollButton.textContent = availableRerolls === 0 ? "重掷次数已用完" : "重掷能力";
}

function resetRerollState() {
  rerollState.freeRemaining = rerollState.freeLimit;
  rerollState.rewardedRemaining = 0;
  updateRerollControls();
}

function updateAudioControl(message = null) {
  if (message) {
    audioToggle.textContent = message;
    return;
  }

  audioToggle.textContent = audioEnabled ? "声音：静音" : "声音：播放";
  audioToggle.setAttribute("aria-pressed", String(audioEnabled));
}

async function startBackgroundMusic() {
  audioEnabled = true;
  try {
    await bgmAudio.play();
    updateAudioControl();
  } catch {
    updateAudioControl("音乐素材待补");
  }
}

function playSoundEffect(audio) {
  if (!audioEnabled || !audio?.getAttribute("src")) return;
  audio.currentTime = 0;
  audio.play().catch(() => {});
}

function prepareCharacterState() {
  const identity = identities[selectedIdentityKey];
  const opening = generateOpening(identity);
  const baseAbilities = {
    intellect: opening.intellect,
    farming: opening.farming,
    commerce: opening.commerce,
    charm: opening.charm,
    diligence: opening.diligence,
  };

  currentGameState = {
    ...opening,
    gender: selectedGender,
    familyId: null,
    surname: "",
    givenName: "",
    name: "",
    avatar: null,
    avatarId: null,
    backgroundLabel: identity.name,
    backgroundText: "",
    baseAbilities,
    childhoodBonus: { intellect: 0, farming: 0, commerce: 0, charm: 0, diligence: 0 },
    childhoodPotential: null,
    childhoodKeyExperiences: [],
    childhoodGenerated: false,
    age: 0,
    grain: lifeConfig.initialState.grainByIdentity[selectedIdentityKey],
    connections: lifeConfig.initialState.connections,
    reputation: 0,
    experiences: [],
    items: {},
    flags: {},
    relationships: engine.createRelationships(characterData),
    eventHistory: [],
    occurredEvents: {},
    chainProgress: {},
    stageGoal: null,
    demoYear: 1,
    yearPhase: "setup",
    annualFocus: null,
    annualGoal: null,
    annualGoalHistory: [],
    stateVersion: 2,
  };
  selectedFamilyId = null;
  selectedAvatar = null;
  resetRerollState();
}

function drawRandomFamily() {
  const availableFamilies = characterSetup.families.filter(
    (family) => family.id !== selectedFamilyId,
  );
  const family = randomItem(availableFamilies);

  selectedFamilyId = family.id;
  currentGameState.familyId = family.id;
  currentGameState.surname = family.surname;
  currentGameState.name = `${family.surname}${currentGameState.givenName}`;
  currentGameState.backgroundLabel = family.name;
  currentGameState.backgroundText = family.background;
  familyName.textContent = family.name;
  familyDescription.textContent = family.description;
  familySurname.textContent = family.surname;
  familyStatus.textContent = `已抽取：${family.name}`;
  confirmFamilyButton.disabled = false;
}

function generateRandomAvatar() {
  const avatar = avatarSystem.randomAvatar(selectedGender, selectedAvatar?.id);
  return { ...avatar, path: avatar.src };
}

function replaceCurrentAvatar() {
  selectedAvatar = generateRandomAvatar();
  currentGameState.avatar = selectedAvatar;
  currentGameState.avatarId = selectedAvatar.id;
  renderAvatarPreview(
    profileAvatar,
    selectedAvatar,
    `${characterSetup.genders[selectedGender].marker}性头像`,
    STARTING_AGE,
  );
  updateProfileValidity();
}

function updateProfileValidity() {
  const surname = characterSurnameInput.value.trim();
  const givenName = characterGivenNameInput.value.trim();
  const name = `${surname}${givenName}`;
  const hasCompleteName = Boolean(surname && givenName);
  const isReady = Boolean(hasCompleteName && selectedAvatar);

  currentGameState.surname = surname;
  currentGameState.givenName = givenName;
  currentGameState.name = name;
  confirmProfileButton.disabled = !isReady;
  profileStatus.textContent = isReady
    ? `将以“${name}”之名成长`
    : !hasCompleteName
      ? "请完整填写姓与名"
      : "请选择头像";
}

function showProfileScreen() {
  const family = getSelectedFamily();
  const identity = identities[selectedIdentityKey];
  const locksFamilySurname = selectedIdentityKey === "fallen-gentry" && Boolean(family);

  currentGameState.familyId = family?.id ?? null;
  currentGameState.backgroundLabel = family?.name ?? identity.name;
  currentGameState.backgroundText =
    family?.background ?? characterSetup.childhoodByIdentity[selectedIdentityKey].familyText;
  if (locksFamilySurname) currentGameState.surname = family.surname;
  if (!currentGameState.surname) currentGameState.surname = generateSurname();
  if (!currentGameState.givenName) currentGameState.givenName = generateGivenName();
  characterSurnameInput.value = currentGameState.surname;
  characterSurnameInput.readOnly = locksFamilySurname;
  characterSurnameInput.setAttribute("aria-readonly", String(locksFamilySurname));
  randomSurnameButton.hidden = locksFamilySurname;
  characterGivenNameInput.value = currentGameState.givenName;
  currentGameState.name = `${currentGameState.surname}${currentGameState.givenName}`;
  profileContext.textContent = `${characterSetup.genders[selectedGender].label} · ${currentGameState.backgroundLabel}`;
  if (!selectedAvatar || !avatarSystem.poolForGender(selectedGender).some((avatar) => avatar.id === selectedAvatar.id)) {
    replaceCurrentAvatar();
  } else {
    renderAvatarPreview(
      profileAvatar,
      selectedAvatar,
      `${characterSetup.genders[selectedGender].marker}性头像`,
      STARTING_AGE,
    );
  }
  updateProfileValidity();
  profileScreen.hidden = false;
  profileScreen.querySelector("h2").focus({ preventScroll: true });
}

function applyChildhoodGrowth(bonuses) {
  currentGameState.childhoodBonus = bonuses;

  Object.keys(bonuses).forEach((ability) => {
    currentGameState[ability] = Math.min(100, currentGameState.baseAbilities[ability] + bonuses[ability]);
  });
}

function buildChildhoodFragments() {
  const family = getSelectedFamily();
  const result = progressionEngine.generateChildhood(currentGameState, selectedIdentityKey, family);
  applyChildhoodGrowth(result.bonuses);
  currentGameState.childhoodPotential = result.potential;
  currentGameState.childhoodGifted = result.gifted;
  currentGameState.childhoodKeyExperiences = result.keyExperiences;
  currentGameState.childhoodGenerated = true;
  result.keyExperiences.forEach((experience) => {
    const id = `childhood-${experience.age}-${experience.ability}`;
    if (!currentGameState.experiences.some((entry) => entry.id === id)) {
      currentGameState.experiences.push({ id, label: experience.title, age: experience.age, importance: 2 });
    }
  });
  return result.fragments;
}

function childhoodDelay(fragment) {
  const characters = `${fragment.title}${fragment.text}`.replace(/\s/g, "").length;
  return Math.max(4000, Math.min(7000, Math.round((2 + characters / 7) * 1000)));
}

function setChildhoodPlaying(playing) {
  childhoodPlaying = playing;
  childhoodPlayToggle.textContent = playing ? "暂停" : "继续播放";
  childhoodPlayToggle.setAttribute("aria-pressed", String(!playing));
  clearTimeout(childhoodTimer);
  if (playing && childhoodFragmentIndex < childhoodFragments.length - 1) {
    childhoodTimer = setTimeout(() => {
      childhoodFragmentIndex += 1;
      renderChildhoodFragment();
    }, childhoodDelay(childhoodFragments[childhoodFragmentIndex]));
  }
}

function renderChildhoodFragment() {
  const fragment = childhoodFragments[childhoodFragmentIndex];
  const isLast = childhoodFragmentIndex === childhoodFragments.length - 1;

  currentGameState.age = fragment.age;
  renderAvatarPreview(childhoodAvatar, currentGameState.avatar, "童年头像", fragment.age);
  childhoodAge.textContent = `${fragment.age}岁`;
  childhoodFragmentTitle.textContent = fragment.title;
  childhoodText.textContent = fragment.text;
  childhoodProgress.textContent = `${childhoodFragmentIndex + 1}/${childhoodFragments.length}`;
  childhoodDots.replaceChildren();
  childhoodFragments.forEach((_, index) => {
    const dot = document.createElement("span");
    if (index === childhoodFragmentIndex) dot.className = "is-active";
    childhoodDots.append(dot);
  });
  childhoodGrowth.replaceChildren();
  Object.entries(fragment.effects ?? {}).forEach(([ability, change]) => {
    const badge = document.createElement("span");
    const meta = progressionData.abilityMeta[ability];
    badge.textContent = `${meta?.icon ?? "✦"} ${meta?.label ?? statLabels[ability]} +${change}`;
    childhoodGrowth.append(badge);
  });
  childhoodPrevButton.disabled = childhoodFragmentIndex === 0;
  childhoodNextButton.disabled = isLast;
  childhoodPlayToggle.disabled = isLast;
  childhoodContinueButton.textContent = isLast ? "查看十五岁" : "跳过回顾";
  if (isLast) setChildhoodPlaying(false);
  else if (childhoodPlaying) setChildhoodPlaying(true);
}

function moveChildhood(step) {
  const next = Math.max(0, Math.min(childhoodFragments.length - 1, childhoodFragmentIndex + step));
  if (next === childhoodFragmentIndex) return;
  childhoodFragmentIndex = next;
  setChildhoodPlaying(false);
  renderChildhoodFragment();
}

function startChildhood() {
  childhoodFragments = buildChildhoodFragments();
  childhoodFragmentIndex = 0;
  childhoodPlaying = true;
  profileScreen.hidden = true;
  childhoodScreen.hidden = false;
  childhoodScreen.querySelector("h2").focus({ preventScroll: true });
  renderChildhoodFragment();
}

function finishChildhood() {
  clearTimeout(childhoodTimer);
  currentGameState.age = STARTING_AGE;
  if (!currentGameState.stageGoal) {
    currentGameState.stageGoal = progressionEngine.selectLongGoal(storyData.goals, currentGameState, getGameContext());
    const goalConfig = storyData.goals.find((goal) => goal.id === currentGameState.stageGoal.id);
    if (lifeConfig.startingMoney.moneyGoalIds.includes(goalConfig.id)) {
      const startingMoney = randomInteger(lifeConfig.startingMoney.moneyGoalRange);
      currentGameState.money = startingMoney;
      const [minimumMultiplier, maximumMultiplier] = lifeConfig.startingMoney.targetMultiplierRange;
      const multiplier = minimumMultiplier + Math.random() * (maximumMultiplier - minimumMultiplier);
      currentGameState.stageGoal.targets.money = Number(Math.max(startingMoney + 1, startingMoney * multiplier).toFixed(2));
      currentGameState.stageGoal.peaks.money = startingMoney;
      currentGameState.stageGoal.startingMoney = startingMoney;
      currentGameState.stageGoal.targetMultiplier = Number(multiplier.toFixed(2));
    }
  }
  childhoodScreen.hidden = true;
  openingScreen.hidden = false;
  renderOpening(currentGameState);
  renderChildhoodSummary();
  document.title = `十五岁开局｜${GAME_NAME}`;
  openingScreen.querySelector("h2").focus({ preventScroll: true });
}

function renderChildhoodSummary() {
  const strongest = progressionData.coreAbilities.reduce((best, ability) => currentGameState[ability] > currentGameState[best] ? ability : best, progressionData.coreAbilities[0]);
  const meta = progressionData.abilityMeta[strongest];
  const stage = progressionEngine.abilityStage(currentGameState[strongest]);
  const keys = currentGameState.childhoodKeyExperiences.map((entry) => entry.title).join("、");
  const comments = {
    intellect: "你愿意把零散见闻追问到底，学问已开始有自己的根基。",
    farming: "你对土地、时节与作物的变化格外敏锐。",
    commerce: "你常能从价格、账目和人情里看出买卖的门道。",
    charm: "你善于留心旁人的感受，也懂得怎样把话说到恰处。",
    diligence: "你靠一次次做完眼前小事，慢慢养成了可靠的习惯。",
  };
  childhoodSummary.innerHTML = `<strong>${meta.icon} 最突出：${meta.label} ${currentGameState[strongest]} · ${stage.label}</strong><small>${keys ? `关键经历：${keys}。` : ""}${comments[strongest]}</small>`;
}

function renderEventStats() {
  Object.entries(eventStatFields).forEach(([stat, field]) => {
    if (field) field.textContent = stat === "money"
      ? `${formatLiang(currentGameState[stat])} 两`
      : currentGameState[stat] ?? 0;
  });
  statusAge.textContent = `${currentGameState.age}岁`;
  statusFocus.textContent = focusLabels[currentGameState.annualFocus] ?? "尚未选择";
  renderStageGoal();
  renderLedger();
  renderEconomy();
}

function getGameContext() {
  return { identityKey: selectedIdentityKey };
}

function formatWen(value, showSign = false) {
  const rounded = Math.round(value);
  const sign = showSign && rounded > 0 ? "+" : "";
  return `${sign}${rounded.toLocaleString("zh-CN")} 文`;
}

function formatLiang(value) {
  return Number(value ?? 0).toFixed(economyConfig.currency.liangPrecision);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;",
  })[character]);
}

function makeEconomyButton(label, handler, disabled = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "economy-action";
  button.textContent = label;
  button.disabled = disabled;
  if (!disabled) button.addEventListener("click", handler);
  return button;
}

function renderHousehold() {
  householdList.replaceChildren();
  Object.values(currentGameState.householdMembers).forEach((member) => {
    const card = document.createElement("article");
    card.className = "economy-entry";
    const diseaseText = member.disease
      ? `${member.status}：${member.disease.name}，预计还需 ${member.disease.remainingMonths} 个月`
      : member.status;
    card.innerHTML = `<strong>${escapeHtml(member.name)} · ${escapeHtml(member.relation)}</strong><p>${escapeHtml(diseaseText)}</p><small>基础收入 ${formatWen(member.baseMonthlyIncome)} · 生活支出 ${formatWen(member.baseMonthlyExpense)}</small>`;
    householdList.append(card);
  });
}

function renderEconomyLedger() {
  ledgerList.replaceChildren();
  const entries = [...currentGameState.economy.ledger].reverse();
  if (!entries.length) {
    ledgerList.textContent = "尚未产生月度账目。";
    return;
  }
  entries.forEach((entry) => {
    const block = document.createElement("article");
    block.className = "ledger-entry";
    const title = entry.type === "monthly" ? `第 ${entry.month} 月结算` : entry.label;
    const lines = entry.lines.map((line) => `<li><span>${line.label}</span><b class="${line.amount < 0 ? "negative" : "positive"}">${formatWen(line.amount, true)}</b></li>`).join("");
    block.innerHTML = `<strong>${title}</strong><ul>${lines}</ul><p>净结余：${formatWen(entry.net, true)}</p>`;
    ledgerList.append(block);
  });
}

function renderAssets() {
  assetList.replaceChildren();
  Object.values(currentGameState.assets).forEach((asset) => {
    const entry = document.createElement("article");
    entry.className = "economy-entry";
    const income = asset.baseIncome ? `${asset.incomeCycle === "quarterly" ? "季度" : "每月"}收益 ${formatWen(asset.baseIncome)}` : "不直接产生收入";
    entry.innerHTML = `<strong>${asset.name} · ${asset.status}</strong><p>${income}</p><small>维护 ${formatWen(asset.maintenance)}/月 · 等级 ${asset.level}</small>`;
    assetList.append(entry);
  });
  const incident = currentGameState.economy.repairIncident;
  if (incident) {
    const card = document.createElement("article");
    card.className = "economy-incident";
    card.innerHTML = `<strong>${incident.title}</strong><p>${incident.text}</p>`;
    const actions = document.createElement("div");
    actions.className = "economy-actions";
    incident.options.forEach((option) => actions.append(makeEconomyButton(option.label, () => {
      const result = economyEngine.resolveRepair(currentGameState, option.id, economyConfig);
      showEconomyMessage(result.message);
      renderEventStats();
    }, currentGameState.moneyWen < option.cost)));
    card.append(actions);
    assetList.prepend(card);
  }
}

function renderMarket() {
  marketList.replaceChildren();
  const market = currentGameState.economy.market;
  marketPanelContainer.hidden = !market.active;
  if (!market.active) return;
  const offers = currentGameState.economy.market.offers;
  if (!offers.length) marketList.textContent = "本月暂时没有值得留意的机会。";
  offers.forEach((offer) => {
    const entry = document.createElement("article");
    entry.className = "market-offer";
    const monthsLeft = Math.max(1, offer.expiresAt - currentGameState.economy.calendar.monthsElapsed);
    const typeLabels = { consumable: "消耗品", durable: "耐用品", upgrade: "家业升级", unique: "独有物品", investment: "投资机会", asset: "家庭资产" };
    entry.innerHTML = `<div><strong>${offer.name}</strong><small>${typeLabels[offer.purchaseType]} · 约保留 ${monthsLeft} 个月</small></div>`;
    entry.append(makeEconomyButton(`购买 · ${formatWen(offer.price)}`, () => {
      const result = economyEngine.purchaseOffer(currentGameState, offer.offerId, economyConfig);
      showEconomyMessage(result.message);
      renderEventStats();
    }, currentGameState.moneyWen < offer.price));
    marketList.append(entry);
  });
}

function renderRumor() {
  rumorPanel.replaceChildren();
  const rumors = economyEngine.visibleRumors(currentGameState);
  if (!rumors.length) {
    rumorPanel.textContent = "目前没有值得留意的传闻。";
    return;
  }
  rumors.forEach((rumor) => {
    const definition = economyConfig.rumorPool.find((entry) => entry.id === rumor.id);
    const card = document.createElement("article");
    card.className = "economy-entry";
    const heading = document.createElement("strong");
    heading.textContent = definition.title;
    const text = document.createElement("p");
    text.textContent = economyEngine.rumorText(currentGameState, rumor, economyConfig);
    card.append(heading, text);
    if (!rumor.revealed && !rumor.preparation) {
      const actions = document.createElement("div");
      actions.className = "economy-actions economy-actions--stacked";
      definition.preparations.forEach((option) => actions.append(makeEconomyButton(option.label, () => {
        const result = economyEngine.prepareForRumor(currentGameState, rumor.id, option.id, economyConfig);
        showEconomyMessage(result.message);
        renderEventStats();
      }, currentGameState.moneyWen < option.cost)));
      card.append(actions);
    } else if (!rumor.revealed) {
      const choice = definition.preparations.find((item) => item.id === rumor.preparation);
      const status = document.createElement("small");
      status.textContent = `你的准备：${choice.label}。传闻尚未揭晓。`;
      card.append(status);
    }
    rumorPanel.append(card);
  });
}

function showEconomyMessage(message) {
  settlementToast.hidden = false;
  settlementToast.textContent = message;
}

function renderEconomy() {
  if (!currentGameState.economy) return;
  economyEngine.syncLandAsset(currentGameState, economyConfig);
  const forecast = economyEngine.calculateMonthlySettlement(currentGameState);
  economyMoney.textContent = formatWen(currentGameState.moneyWen);
  economyIncome.textContent = formatWen(forecast.income);
  economyExpense.textContent = formatWen(forecast.expense);
  economyNet.textContent = formatWen(forecast.net, true);
  economyNet.className = forecast.net < 0 ? "negative" : "positive";
  statusMoney.textContent = `银钱 ${formatWen(currentGameState.moneyWen)}`;
  statusNet.textContent = `预计结余 ${formatWen(forecast.net, true)}`;
  statusNet.classList.toggle("negative", forecast.net < 0);
  const activeRumors = economyEngine.visibleRumors(currentGameState).filter((rumor) => !rumor.revealed);
  const yearNet = currentGameState.economy.ledger
    .filter((entry) => entry.year === currentGameState.demoYear)
    .reduce((sum, entry) => sum + (entry.net ?? 0), 0);
  householdSummary.textContent = `${Object.keys(currentGameState.householdMembers).length} 人`;
  assetSummary.textContent = Object.values(currentGameState.assets).map((asset) => `${asset.name}·${asset.status}`).join("、");
  rumorSummary.textContent = activeRumors.length ? `${activeRumors.length} 条待观察` : "暂无未决传闻";
  marketSummary.textContent = currentGameState.economy.market.active ? `${currentGameState.economy.market.offers.length} 项机会` : "暂无";
  yearNetSummary.textContent = formatWen(yearNet, true);
  yearNetSummary.className = yearNet < 0 ? "negative" : "positive";
  renderHousehold();
  renderEconomyLedger();
}

function advanceEconomyMonths(months) {
  const summary = economyEngine.advanceMonths(currentGameState, months, economyConfig);
  socialEngine.advanceTime(currentGameState);
  const delayedNotices = eventScheduler.resolveDueConsequences(currentGameState, engine, characterData);
  currentGameState.eventSchedule.dueStageNotices.push(...delayedNotices);
  const notices = [...currentGameState.economy.notices.splice(0), ...delayedNotices];
  const noticeText = notices.length ? ` ${notices.join(" ")}` : "";
  showEconomyMessage(`过去 ${months} 个月，家庭结余共${summary.net >= 0 ? "增加" : "减少"} ${formatWen(Math.abs(summary.net))}。${noticeText}`);
  if (summary.net > 0) playSoundEffect(coinAudio);
  if (summary.net < -5000) playSoundEffect(expenseAudio);
  if (currentGameState.householdMembers.protagonist.disease) playSoundEffect(warningAudio);
  return summary;
}

function getGoalConfig() {
  return storyData.goals.find((goal) => goal.id === currentGameState.stageGoal?.id);
}

function renderStageGoal() {
  const goal = getGoalConfig();
  if (!goal) return;
  engine.evaluateGoal(goal, currentGameState, getGameContext());
  const percent = currentGameState.stageGoal.completed ? 100 : progressionEngine.goalPercent(goal, currentGameState);
  stageGoalTitle.textContent = `${goal.icon ?? "志"} ${goal.shortLabel}`;
  stageGoalBar.style.width = `${percent}%`;
  stageGoalProgress.textContent = currentGameState.stageGoal.completed
    ? "已达成 · 此后使用资源不会取消"
    : `进度 ${percent}% · 剩余 ${Math.max(0, DEMO_YEARS - currentGameState.demoYear + 1)} 年`;
  const annual = currentGameState.annualGoal;
  annualGoalCard.hidden = !annual;
  if (annual) {
    progressionEngine.updateAnnualGoal(currentGameState);
    annualGoalTitle.textContent = `${annual.icon} ${annual.title}`;
    annualGoalProgress.textContent = annual.completed
      ? "已完成 · 岁末将出现奖励"
      : `${statLabels[annual.stat]} ${currentGameState[annual.stat]}/${annual.target} · 相关事件 ${annual.relevantEvents}/${annual.requiredEvents}`;
  }
}

function showGoalDetails() {
  const goal = getGoalConfig();
  if (!goal) return;
  openToolDrawer("六年之志", goal.shortLabel, stageGoalCard);
  const percent = progressionEngine.goalPercent(goal, currentGameState);
  itemDialogContent.append(
    drawerSection("当前进度", [engine.formatGoalProgress(goal, currentGameState, statLabels), `综合进度：${percent}%`, `状态：${currentGameState.stageGoal.completed ? "已经达成" : "仍在进行"}`], "暂无进度"),
    drawerSection("目标来由", [goal.announcement], "这是你十五岁时立下的志向。"),
  );
}

function buildLongGoalIntro() {
  const goal = getGoalConfig();
  return {
    id: "long-goal-intro",
    displayMode: "important",
    category: "十五岁 · 六年之志",
    title: `${goal.icon} ${goal.shortLabel}`,
    description: goal.announcement,
    options: [
      { id: "accept-long-goal", label: "接下此志", result: `你把“${goal.shortLabel}”记在心里。它会留在主界面，但不会锁住你选择其他道路。`, effects: {} },
      { id: "follow-heart", label: "顺从本心（仅一次）", result: "你没有照单全收，而是回想童年真正牵动自己的那些时刻。", effects: {}, specialAction: { type: "reroll-long-goal" } },
    ],
    schedulerMeta: { type: "system", primaryTag: "目标", variantId: goal.id, participant: null },
  };
}

function injectRewardMarketOffer(catalogId) {
  const item = economyConfig.marketCatalog.find((entry) => entry.id === catalogId);
  if (!item || currentGameState.economy.market.offers.some((offer) => offer.catalogId === catalogId)) return;
  const elapsed = currentGameState.economy.calendar.monthsElapsed;
  currentGameState.economy.market.offers.push({
    offerId: `${item.id}-reward-${elapsed}`, catalogId: item.id, name: item.name,
    purchaseType: item.purchaseType, price: item.price, assetTemplate: item.assetTemplate,
    item: item.item, resource: item.resource, upgradeId: item.upgradeId,
    maxLevel: item.maxLevel, levelNames: item.levelNames,
    returnAfterMonths: item.returnAfterMonths, returnMoney: item.returnMoney,
    expiresAt: elapsed + (item.purchaseType === "asset" ? 5 : 3),
  });
  currentGameState.economy.market.active = true;
  currentGameState.economy.market.activeUntil = Math.max(...currentGameState.economy.market.offers.map((offer) => offer.expiresAt));
  currentGameState.economy.market.triggeredCount += 1;
}

function buildAnnualRewardEvent() {
  const annual = currentGameState.annualGoal;
  if (!annual?.completed || annual.rewarded) return null;
  const rewards = {
    farming: { text: "邻村田主听说你把现有田地经营得不错，愿意优先把一亩薄田卖给你。", label: "请牙人保留购田机会", effects: { stats: { farming: 1 } }, action: { type: "annual-reward-market", catalogId: "field-offer" } },
    learning: { text: "先生看过你这一年的笔记，愿意替你留意下一次讲席与旧书。", label: "收下先生的指点", effects: { stats: { intellect: 1 }, addFlags: ["annual-learning-reward"] } },
    trade: { text: "熟识的货商愿意把一笔短途运货的份额留给你，由你决定是否投入。", label: "记下这笔买卖机会", effects: { stats: { commerce: 1 } }, action: { type: "annual-reward-market", catalogId: "cargo-investment" } },
    community: { text: "一位熟人主动来为你引荐新的往来。你这一年经营的人情有了具体回音。", label: "接受这次引荐", effects: { stats: { reputation: 1 }, addFlags: ["annual-community-introduction"] } },
    rest: { text: "家中旧物与账册都已整理妥当，来年遇到突发家事时会从容一些。", label: "把整理结果记入家账", effects: { stats: { diligence: 1 }, addFlags: ["annual-household-ready"] } },
  };
  const reward = rewards[annual.focus];
  return {
    id: `annual-reward-${currentGameState.demoYear}`,
    displayMode: "inline", category: "年度目标 · 奖励", title: "这一年的投入有了回音",
    description: reward.text,
    options: [{ id: "take-annual-reward", label: reward.label, result: `你获得了：${annual.reward}。`, effects: reward.effects, specialAction: reward.action }],
    schedulerMeta: { type: "system", primaryTag: "奖励", variantId: annual.focus, participant: null },
  };
}

function buildLongGoalOpportunityEvent() {
  const goal = getGoalConfig();
  if (goal?.id !== "redeem-ancestral-home" || !currentGameState.stageGoal.completed || currentGameState.flags["ancestral-home-redeemed"]) return null;
  if (currentGameState.stageGoal.opportunityPresentedYear === currentGameState.demoYear) return null;
  currentGameState.stageGoal.opportunityPresentedYear = currentGameState.demoYear;
  const targetWen = currentGameState.stageGoal.assetPriceWen ?? Math.round(currentGameState.stageGoal.targets.money * 1000);
  currentGameState.stageGoal.assetPriceWen = targetWen;
  const bargainWen = Math.round(targetWen * 0.9);
  return {
    id: `ancestral-home-opportunity-${currentGameState.demoYear}`,
    displayMode: "important", category: "长期目标 · 购置机会", title: "祖宅有了回音",
    description: `牙人传话，旧宅目前作价 ${formatWen(targetWen)}。你已经证明自己有能力备足这笔家财，现在可以决定是否真正赎回。`,
    options: [
      { id: "redeem-home-now", label: `立即赎回（${formatWen(targetWen)}）`, result: "房契重新回到你手中，旧宅也真正成为家业的一部分。", conditions: { minStats: { money: targetWen / 1000 } }, effects: {}, specialAction: { type: "redeem-ancestral-home", costWen: targetWen } },
      { id: "bargain-home", label: `凭经商能力议价（约 ${formatWen(bargainWen)}）`, result: "你拿出旧契与附近房价逐项说明，试着把价钱压到更合理的位置。", conditions: { minStats: { money: bargainWen / 1000, commerce: 20 } }, effects: {}, specialAction: { type: "redeem-ancestral-home", costWen: bargainWen } },
      { id: "wait-home", label: "再等一年", result: "你请牙人继续留意。价格可能小幅变动，但不会毫无预兆地关闭这条路。", effects: {}, specialAction: { type: "wait-ancestral-home" } },
    ],
    schedulerMeta: { type: "system", primaryTag: "家业", variantId: "ancestral-home", participant: null },
  };
}

function fillList(container, entries, emptyText) {
  container.replaceChildren();
  const values = entries.length ? entries : [emptyText];
  values.forEach((text) => {
    const item = document.createElement("li");
    item.textContent = text;
    container.append(item);
  });
}

const inventoryCategoryLabels = {
  medicine: "药材", food: "粮食", book: "书籍", gift: "礼物",
  seed: "种子", tool: "农具", special: "剧情物品",
};

function makeItemDialogButton(label, handler, className = "secondary-button") {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = label;
  button.addEventListener("click", handler);
  return button;
}

function showItemActionResult(message, returnToItem = null) {
  itemDialogContent.replaceChildren();
  const note = document.createElement("p");
  note.className = "item-action-note";
  note.textContent = message;
  itemDialogContent.append(note, makeItemDialogButton(returnToItem ? "返回物品" : "返回行囊", () => {
    if (returnToItem) showItemDetail(returnToItem);
    else showInventoryDialog();
  }));
  renderEventStats();
}

function showGiftView(item) {
  const known = socialEngine.knownPeople(currentGameState);
  itemDialogCategory.textContent = "赠送物品";
  itemDialogTitle.textContent = item.name;
  itemDialogContent.replaceChildren();
  const wrap = document.createElement("div");
  wrap.className = "item-subview";
  const text = document.createElement("p");
  text.textContent = known.length ? "选择一位已经认识的人。人物偏好不会直接列出，但可以从描述和以往反应判断。" : "目前还没有可以接受礼物的熟人。";
  wrap.append(text);
  if (known.length) {
    const select = document.createElement("select");
    select.setAttribute("aria-label", "赠送对象");
    known.forEach(({ person, relation }) => {
      const option = document.createElement("option");
      option.value = person.id;
      option.textContent = `${person.name} · ${relation.relationStage} · ${person.occupation}`;
      select.append(option);
    });
    wrap.append(select, makeItemDialogButton("确认赠送", () => {
      const result = itemActions.giftItem(currentGameState, item.id, select.value);
      showItemActionResult(result.message);
    }, "primary-button"));
  }
  wrap.append(makeItemDialogButton("返回", () => showItemDetail(item)));
  itemDialogContent.append(wrap);
}

function showSellView(item) {
  const unitPrice = itemActions.calculateSellPrice(currentGameState, item);
  itemDialogCategory.textContent = "出售物品";
  itemDialogTitle.textContent = item.name;
  itemDialogContent.replaceChildren();
  const wrap = document.createElement("div");
  wrap.className = "item-subview";
  const quantityLabel = document.createElement("label");
  quantityLabel.textContent = `当前数量 ${item.quantity} · 单件售价 ${formatWen(unitPrice)}`;
  const input = document.createElement("input");
  input.type = "number";
  input.min = "1";
  input.max = String(item.quantity);
  input.value = "1";
  input.inputMode = "numeric";
  const estimate = document.createElement("p");
  const refreshEstimate = () => {
    const amount = Math.max(1, Math.min(item.quantity, Number(input.value) || 1));
    estimate.textContent = `预计所得：${formatWen(unitPrice * amount)}`;
  };
  input.addEventListener("input", refreshEstimate);
  refreshEstimate();
  wrap.append(quantityLabel, input, estimate);
  if (item.closesEventsOnSale?.length) {
    const warning = document.createElement("p");
    warning.className = "item-warning";
    warning.textContent = "出售后可能永久关闭相关事件线。";
    wrap.append(warning);
  }
  wrap.append(makeItemDialogButton(item.closesEventsOnSale?.length ? "确认出售并关闭线索" : "确认出售", () => {
    const amount = Math.max(1, Math.min(item.quantity, Number(input.value) || 1));
    const result = itemActions.sellItem(currentGameState, item.id, amount);
    showItemActionResult(result.message);
    if (result.ok) playSoundEffect(coinAudio);
  }, "primary-button"));
  wrap.append(makeItemDialogButton("返回", () => showItemDetail(item)));
  itemDialogContent.append(wrap);
}

function showItemDetail(item) {
  const current = itemActions.inventory(currentGameState).find((entry) => entry.id === item.id);
  if (!current) { showInventoryDialog(); return; }
  itemDialogCategory.textContent = inventoryCategoryLabels[current.category] ?? "物品";
  itemDialogTitle.textContent = `${current.name} ×${current.quantity}`;
  itemDialogContent.replaceChildren();
  const description = document.createElement("p");
  description.textContent = current.description;
  const actions = document.createElement("div");
  actions.className = "item-actions";
  if (current.usable) actions.append(makeItemDialogButton("使用", () => {
    const result = itemActions.useItem(currentGameState, current.id);
    showItemActionResult(result.message, result.ok ? null : current);
    if (result.important) playSoundEffect(importantAudio);
  }, "primary-button"));
  if (current.giftable) actions.append(makeItemDialogButton("赠送", () => showGiftView(current)));
  if (current.sellable) actions.append(makeItemDialogButton("出售", () => showSellView(current)));
  actions.append(makeItemDialogButton("保留并返回", showInventoryDialog));
  itemDialogContent.append(description, actions);
}

function showInventoryDialog() {
  const inventory = itemActions.inventory(currentGameState);
  itemDialogCategory.textContent = "随身与家用物品";
  itemDialogTitle.textContent = "行囊";
  itemDialogContent.replaceChildren();
  if (!inventory.length) {
    const empty = document.createElement("p");
    empty.textContent = "行囊里暂时没有可操作的物品。";
    itemDialogContent.append(empty);
  } else {
    inventory.forEach((item) => {
      const entry = document.createElement("div");
      entry.className = "inventory-entry";
      const icon = document.createElement("span");
      icon.className = "inventory-icon";
      icon.textContent = item.name.slice(0, 1);
      const text = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = `${item.name} ×${item.quantity}`;
      const description = document.createElement("small");
      description.textContent = item.description;
      text.append(title, description);
      entry.append(icon, text, makeItemDialogButton("查看", () => showItemDetail(item), "small-button"));
      itemDialogContent.append(entry);
    });
  }
  if (!itemDialog.open) itemDialog.showModal();
}

function openToolDrawer(category, title, trigger = null) {
  lastDrawerTrigger = trigger ?? document.activeElement;
  itemDialogCategory.textContent = category;
  itemDialogTitle.textContent = title;
  itemDialogContent.replaceChildren();
  if (!itemDialog.open) itemDialog.showModal();
}

function drawerSection(title, lines, emptyText) {
  const section = document.createElement("section");
  section.className = "drawer-section";
  const heading = document.createElement("h3");
  heading.textContent = title;
  section.append(heading);
  const values = lines.length ? lines : [emptyText];
  values.forEach((line) => {
    const entry = document.createElement("p");
    entry.textContent = line;
    section.append(entry);
  });
  return section;
}

function abilityDrawerSection() {
  const section = document.createElement("section");
  section.className = "drawer-section ability-drawer";
  const heading = document.createElement("h3");
  heading.textContent = "人物成长";
  section.append(heading);
  [...progressionData.coreAbilities, "reputation"].forEach((stat) => {
    const meta = progressionData.abilityMeta[stat];
    const value = currentGameState[stat] ?? 0;
    const stage = progressionEngine.abilityStage(value);
    const details = document.createElement("details");
    details.className = "ability-progress-entry";
    details.innerHTML = `<summary><span>${meta.icon} ${meta.label}</span><strong>${value}/100 · ${stage.label}</strong></summary><span class="ability-progress-track"><i style="width:${value}%"></i></span><p>${meta.uses.join("；")}。</p>`;
    section.append(details);
  });
  return section;
}

function showCharacterDrawer(trigger) {
  openToolDrawer("人物近况", currentGameState.name, trigger);
  const portrait = document.createElement("div");
  portrait.className = "drawer-avatar";
  renderAvatarPreview(portrait, currentGameState.avatar, "人物头像", currentGameState.age);
  const identity = document.createElement("p");
  identity.className = "drawer-lead";
  identity.textContent = `${currentGameState.age}岁 · ${currentGameState.identity} · 年度重心：${focusLabels[currentGameState.annualFocus] ?? "尚未选择"}`;
  const members = Object.values(currentGameState.householdMembers).map((member) => `${member.name} · ${member.relation} · ${member.status}`);
  const experiences = currentGameState.experiences.slice(-5).map((entry) => entry.label);
  itemDialogContent.append(portrait, identity, abilityDrawerSection(), drawerSection("家庭成员", members, "暂无家庭成员"), drawerSection("近期经历", experiences, "暂无重要经历"));
}

function showAssetsDrawer(trigger) {
  openToolDrawer("家庭经营", "家业", trigger);
  const assets = Object.values(currentGameState.assets).map((asset) => {
    const income = asset.baseIncome ? `${asset.incomeCycle === "quarterly" ? "季度" : "每月"}收益 ${formatWen(asset.baseIncome)}` : "不直接产生收入";
    return `${asset.name} · ${asset.status} · ${income}${asset.isRepairing ? " · 修缮中" : ""}`;
  });
  if (currentGameState.economy.repairIncident) assets.unshift(`待处理：${currentGameState.economy.repairIncident.title}`);
  const offers = currentGameState.economy.market.active
    ? currentGameState.economy.market.offers.map((offer) => `${offer.name} · ${formatWen(offer.price)} · 尚余 ${Math.max(1, offer.expiresAt - currentGameState.economy.calendar.monthsElapsed)} 个月`)
    : [];
  itemDialogContent.append(drawerSection("现有资产", assets, "尚无家庭资产"), drawerSection("待处理的购置机会", offers, "目前没有可购置的家业机会"));
}

function showRelationsDrawer(trigger) {
  openToolDrawer("人物往来", "关系", trigger);
  const known = socialEngine.knownPeople(currentGameState);
  if (currentGameState.socialState.tags.length) {
    const tags = document.createElement("p");
    tags.className = "drawer-lead";
    tags.textContent = `乡里评价：${currentGameState.socialState.tags.join("、")}`;
    itemDialogContent.append(tags);
  }
  known.forEach(({ person, relation }) => {
    const promises = currentGameState.socialState.promises
      .filter((promise) => promise.personId === person.id && promise.status === "pending")
      .map((promise) => `承诺：${promise.description}`);
    const debts = relation.debts?.filter((debt) => debt.status === "pending").map(() => "尚有一笔借款未归还") ?? [];
    const memories = relation.memories.slice(0, 3).map((memory) => memory.text);
    itemDialogContent.append(drawerSection(`${person.name} · ${relation.relationStage}`, [`${person.occupation} · ${relation.currentSituation}`, ...memories, ...promises, ...debts], "尚无共同经历"));
  });
  if (!known.length) itemDialogContent.append(drawerSection("人物关系", [], "尚未结识值得记下的人"));
}

function showLedgerDrawer(trigger) {
  openToolDrawer("家庭收支", "账本", trigger);
  const forecast = economyEngine.calculateMonthlySettlement(currentGameState);
  const summary = [
    `本期预计收入：${formatWen(forecast.income)}`,
    `本期预计支出：${formatWen(forecast.expense)}`,
    `预计净结余：${formatWen(forecast.net, true)}`,
    `当前银钱：${formatWen(currentGameState.moneyWen)}`,
  ];
  const recent = currentGameState.economy.ledger.slice(-8).reverse().map((entry) => `${entry.year ?? currentGameState.demoYear}年${entry.month ?? ""}月 · ${entry.label ?? "家庭月结"} · ${formatWen(entry.net ?? 0, true)}`);
  itemDialogContent.append(drawerSection("本期预估", summary, "暂无预估"), drawerSection("最近记录", recent, "账本尚无记录"));
}

function renderInventoryList() {
  itemList.replaceChildren();
  const inventory = itemActions.inventory(currentGameState);
  if (!inventory.length) {
    const empty = document.createElement("li");
    empty.textContent = "尚无重要物品";
    itemList.append(empty);
    return;
  }
  inventory.forEach((item) => {
    const entry = document.createElement("li");
    const button = makeItemDialogButton(`${item.name} ×${item.quantity}`, () => showItemDetail(item), "text-button");
    entry.append(button);
    itemList.append(entry);
  });
}

function renderLedger() {
  const yearNotes = currentGameState.eventSchedule?.stageHistory
    ?.filter((entry) => entry.year === currentGameState.demoYear && entry.type !== "focus")
    .slice(-5)
    .map((entry) => `本年纪事：${entry.title} · ${entry.choiceLabel}`) ?? [];
  fillList(experienceList, [...currentGameState.experiences.map((item) => item.label), ...yearNotes], "尚无重要经历");
  renderInventoryList();
  const relations = Object.values(currentGameState.relationships)
    .filter((relation) => relation.relationStage !== "陌生" || relation.sharedEvents.length || relation.value !== 0 || relation.owedFavor)
    .map((relation) => {
      const person = socialEngine.getPerson(currentGameState, relation.characterId);
      const favor = relation.owedFavor ? " · 尚欠人情" : "";
      const memories = (relation.memories ?? []).slice(0, 3).map((memory) => memory.text).join("；");
      return `${person?.name ?? relation.characterId}（${person?.occupation ?? person?.role ?? "旧识"}）：${relation.relationStage ?? relation.status}${favor}${memories ? ` · ${memories}` : ""}`;
    });
  if (currentGameState.socialState.tags.length) relations.unshift(`乡里评价：${currentGameState.socialState.tags.join("、")}`);
  fillList(relationshipList, relations, "尚未结下深刻关系");
}

function renderFeedback(feedback) {
  resultNotices.replaceChildren();
  feedback.notices.forEach((notice) => {
    const item = document.createElement("li");
    item.textContent = notice;
    resultNotices.append(item);
  });
  resultNotices.hidden = feedback.notices.length === 0;
  effectList.replaceChildren();
  const recent = [];
  Object.entries(feedback.statChanges).filter(([, change]) => change !== 0).forEach(([stat, change]) => {
    const item = document.createElement("li");
    item.className = change < 0 ? "effect--negative" : "effect--positive";
    const meta = progressionData.abilityMeta[stat];
    const current = currentGameState[stat] ?? 0;
    if (meta) {
      const previous = current - change;
      item.classList.add("effect-progress");
      item.innerHTML = `<span>${meta.icon} ${meta.label}</span><span class="effect-progress-track"><i style="width:${Math.max(0, Math.min(100, current))}%"></i></span><strong>${previous} → ${current} <em>${change > 0 ? "+" : ""}${change}</em></strong>`;
      const threshold = progressionEngine.crossedStage(previous, current);
      if (threshold) {
        const breakthrough = progressionEngine.abilityStage(current);
        const notice = document.createElement("li");
        notice.className = "breakthrough-notice";
        notice.textContent = `达到${breakthrough.label} · ${meta.uses[0]}`;
        resultNotices.append(notice);
        resultNotices.hidden = false;
      }
      recent.push(`${meta.icon} ${meta.label} ${change > 0 ? "+" : ""}${change}`);
    } else {
      item.textContent = `${statLabels[stat] ?? stat} ${change > 0 ? "+" : ""}${change}`;
      recent.push(`${statLabels[stat] ?? stat} ${change > 0 ? "+" : ""}${change}`);
    }
    effectList.append(item);
  });
  recentChanges.hidden = recent.length === 0;
  recentChanges.textContent = recent.slice(0, 3).join("　");
  if ((feedback.statChanges.money ?? 0) > 0) playSoundEffect(coinAudio);
  if ((feedback.statChanges.reputation ?? 0) >= 2) playSoundEffect(reputationAudio);
  if (feedback.important) playSoundEffect(importantAudio);
  if (feedback.danger) playSoundEffect(warningAudio);
}

const phaseLabels = {
  long_goal_intro: "十五岁 · 六年之志",
  year_start_focus: "年初 · 年度重心",
  year_start_events: "年初 · 家庭与机会",
  midyear_events: "年中 · 人生抉择",
  year_end_events: "岁末 · 回响与结果",
  year_end_ledger: "岁末 · 年度账本",
  transition_to_next_year: "辞旧迎新",
};
let stageTransitioning = false;

function debugStage(message, details = {}) {
  if (["localhost", "127.0.0.1"].includes(window.location.hostname) || window.location.search.includes("debug=1")) {
    console.debug(`[年度阶段] ${message}`, { year: currentGameState?.demoYear, state: currentGameState?.eventSchedule?.stageState, ...details });
  }
}

function setStageState(stageState) {
  currentGameState.eventSchedule.stageState = stageState;
  currentGameState.yearPhase = stageState;
  phaseLabel.textContent = `第${currentGameState.demoYear}年 · ${phaseLabels[stageState]}`;
}

function makeFallbackEvent(stageState) {
  console.warn("事件调度器未返回候选事件，使用通用后备事件。", { year: currentGameState.demoYear, stageState });
  const isEnd = stageState === "year_end_events";
  return {
    id: `fallback-${stageState}-${currentGameState.demoYear}`,
    displayMode: "inline",
    category: isEnd ? "岁末安排" : "生活取舍",
    title: isEnd ? "年关前的安排" : "临时的家中事务",
    description: isEnd ? "年关将近，家中还有一笔余粮和几项杂事需要你决定如何安排。" : "原定的事务临时有变，你需要在整理家中账目和维持乡邻往来之间作出选择。",
    options: isEnd ? [
      { id: "fallback-store", label: "整理余粮，稳妥过冬", result: "你把仓中余粮重新清点，来年开局更安稳。", effects: { stats: { grain: 2, diligence: 1 } } },
      { id: "fallback-sell", label: "卖出少量余粮补贴家用", result: "你换回一点现银，也为年关支出留出余地。", effects: { stats: { grain: -1, money: 2 } } },
    ] : [
      { id: "fallback-ledger", label: "留下整理账目", result: "你发现几处可以节省的小支出。", effects: { stats: { intellect: 1, money: 1 } } },
      { id: "fallback-neighbor", label: "按约去帮乡邻", result: "你没有失约，乡邻也更愿意在以后帮忙。", effects: { stats: { reputation: 1, connections: 1 } } },
    ],
    schedulerMeta: { type: "system", primaryTag: "生活", variantId: "fallback", participant: null },
  };
}

function buildRepairStageEvent() {
  const incident = currentGameState.economy.repairIncident;
  const elapsed = currentGameState.economy.calendar.monthsElapsed;
  if (!incident || elapsed < (incident.nextEligibleMonth ?? 0)) return null;
  return {
    id: `stage-repair-${incident.id}`,
    displayMode: "important",
    category: "必须处理的家业问题", title: incident.title, description: incident.text,
    options: [
      ...incident.options.map((option) => ({ id: option.id, label: option.label, result: option.id === "ask-help" ? "屋顶暂时修好，你也欠下乡邻一份人情。" : "修缮已经完成，房屋状态得到改善。", effects: {}, specialAction: { type: "repair", optionId: option.id }, conditions: { minStats: { money: option.cost / 1000 } } })),
      { id: "defer-repair", label: "暂时不处理", result: "你保留了现银，但漏雨继续损耗房屋，下次修缮也会更贵。", effects: { addFlags: ["ignored-house-repair"] }, specialAction: { type: "defer-repair" } },
    ],
    schedulerMeta: { type: "system", primaryTag: "资产", variantId: "repair", participant: null },
  };
}

function diseaseTreatmentOptions(disease) {
  return [
    {
      id: "illness-doctor", label: `花 ${disease.doctorCost / 1000} 两请大夫`,
      result: "你请来大夫诊治。", effects: {},
      conditions: { minStats: { money: disease.doctorCost / 1000 } },
      specialAction: { type: "disease-treatment", treatment: "doctor" },
    },
    {
      id: "illness-folk-remedy", label: `花 ${disease.folkRemedyCost} 文试偏方`,
      result: "你决定试一试流传的偏方。", effects: {},
      conditions: { minStats: { money: disease.folkRemedyCost / 1000 } },
      specialAction: { type: "disease-treatment", treatment: "folk-remedy" },
    },
    {
      id: "illness-self-recovery", label: "不花钱，任其自愈",
      result: "你决定先靠身体慢慢熬过去。", effects: {},
      specialAction: { type: "disease-treatment", treatment: "self-recovery" },
    },
  ];
}

function buildPendingDiseaseEvent() {
  const member = currentGameState.householdMembers?.protagonist;
  if (!member?.disease?.awaitingTreatment) return null;
  return {
    id: `stage-disease-${member.disease.id}-${currentGameState.economy.calendar.monthsElapsed}`,
    displayMode: "important",
    category: "身体不适",
    title: `${member.name}染上了${member.disease.name}`,
    description: `${member.disease.description} 你需要决定如何处理这次病症。`,
    options: diseaseTreatmentOptions(member.disease),
    schedulerMeta: { type: "system", primaryTag: "疾病", variantId: member.disease.id, participant: member.name },
  };
}

function queueDiseaseSetback() {
  const dueMonth = currentGameState.economy.calendar.monthsElapsed + 1;
  let consequence;
  if (currentGameState.annualFocus === "farming" && currentGameState.assets.fields) {
    consequence = {
      text: "养病时没能及时照看田间，部分收成因此受损。",
      effects: { stats: { grain: -3 }, addFlags: ["illness-farm-setback"] },
    };
  } else if (currentGameState.annualFocus === "trade") {
    consequence = {
      text: "养病期间错过了商队交割，家中承担了一笔额外损失。",
      effects: { stats: { money: -2 }, addFlags: ["illness-trade-setback"] },
    };
  } else {
    consequence = {
      text: "病中耽误了原本答应的事务，额外花费了一笔善后钱。",
      effects: { stats: { money: -1 }, addFlags: ["illness-life-setback"] },
    };
  }
  currentGameState.eventSchedule.pendingConsequences.push({
    id: `illness-setback-${currentGameState.economy.calendar.monthsElapsed}`,
    dueMonth,
    sourceEventId: currentEvent.id,
    text: consequence.text,
    effects: consequence.effects,
    resolved: false,
  });
}

function buildMarketStageEvent() {
  const market = currentGameState.economy.market;
  if (!market.active || !market.offers.length || market.presentedVisit >= market.triggeredCount) return null;
  const elapsed = currentGameState.economy.calendar.monthsElapsed;
  market.offers.forEach((offer) => {
    const visibleMonths = offer.purchaseType === "asset" ? economyConfig.market.assetOfferMonths : economyConfig.market.normalOfferMonths;
    offer.expiresAt = Math.max(offer.expiresAt, elapsed + visibleMonths);
  });
  market.activeUntil = Math.max(...market.offers.map((offer) => offer.expiresAt));
  const typeLabels = { consumable: "消耗品", durable: "耐用品", upgrade: "家业升级", unique: "独有物品", investment: "投资机会", asset: "家庭资产" };
  return {
    id: `stage-market-${market.triggeredCount}`,
    displayMode: "inline",
    category: "市集与来客", title: "一场值得留意的市集",
    description: "市集只停留数月。你可以抓住其中一个机会，也可以保留现银，让机会按原有效期过去。",
    options: [
      ...market.offers.map((offer) => ({
        id: `buy-${offer.offerId}`, label: `${offer.name} · ${typeLabels[offer.purchaseType]}（${formatWen(offer.price)}）`,
        result: `你决定购入${offer.name}。`, effects: {}, conditions: { minStats: { money: offer.price / 1000 } },
        specialAction: { type: "market-purchase", offerId: offer.offerId },
      })),
      { id: "leave-market", label: "暂不购买，离开市集", result: "你看过这些机会，却决定把银钱留在手中。商品仍会按各自期限过期。", effects: { addFlags: ["left-market-without-buying"] }, specialAction: { type: "market-leave" } },
    ],
    schedulerMeta: { type: "system", primaryTag: "市集", variantId: `visit-${market.triggeredCount}`, participant: null },
  };
}

function buildRumorStageEvent() {
  const rumor = economyEngine.visibleRumors(currentGameState).find((entry) => !entry.revealed && !entry.preparation && !entry.presented);
  if (!rumor) return null;
  const definition = economyConfig.rumorPool.find((entry) => entry.id === rumor.id);
  return {
    id: `stage-rumor-${rumor.id}`, category: "新传闻", title: definition.title,
    displayMode: "inline",
    description: economyEngine.rumorText(currentGameState, rumor, economyConfig),
    options: definition.preparations.map((option) => ({
      id: option.id, label: option.label, result: option.id === "ignore-rumor" ? "你决定照常经营，并记下自己没有为这条传闻额外准备。" : `你决定提前应对：${option.label}。`,
      effects: option.id === "ignore-rumor" ? { addFlags: [`ignored_${rumor.id}_rumor`] } : {},
      conditions: { minStats: { money: option.cost / 1000 } }, specialAction: { type: "rumor", rumorId: rumor.id, preparationId: option.id },
    })),
    schedulerMeta: { type: "system", primaryTag: "传闻", variantId: rumor.reliability, participant: null },
  };
}

function buildLedgerStageEvent() {
  const entries = currentGameState.economy.ledger.filter((entry) => entry.year === currentGameState.demoYear);
  const income = entries.reduce((sum, entry) => sum + (entry.income ?? 0), 0);
  const expense = entries.reduce((sum, entry) => sum + (entry.expense ?? 0), 0);
  const assetIncome = entries.flatMap((entry) => entry.lines ?? []).filter((line) => line.key?.startsWith("asset-income:")).reduce((sum, line) => sum + line.amount, 0);
  const recurringMedicalRepair = -entries.flatMap((entry) => entry.lines ?? [])
    .filter((line) => line.key?.startsWith("medical:") || line.key === "repair-delay")
    .reduce((sum, line) => sum + line.amount, 0);
  const medicalRepair = recurringMedicalRepair + entries
    .filter((entry) => ["medical", "repair"].includes(entry.type))
    .reduce((sum, entry) => sum + entry.expense, 0);
  const net = income - expense;
  const longGoal = getGoalConfig();
  let goalNote = "";
  if (longGoal?.id === "redeem-ancestral-home") {
    goalNote = currentGameState.flags["ancestral-home-redeemed"]
      ? "祖宅房契已经回到家中。"
      : `牙人仍在留意祖宅：家财峰值 ${formatLiang(currentGameState.stageGoal.peaks.money ?? currentGameState.money)} / ${currentGameState.stageGoal.targets.money} 两。`;
  } else if (longGoal?.id === "expand-fields") {
    goalNote = `扩地进度：${currentGameState.land} / ${currentGameState.stageGoal.targets.land} 亩；田地只会通过明确购置机会增加。`;
  }
  return {
    id: `year-ledger-${currentGameState.demoYear}`, category: "年度账本",
    displayMode: "inline",
    title: `第${currentGameState.demoYear}年 · 家庭账本`,
    description: `${currentGameState.eventSchedule.yearEndNarrative ?? "这一年的家业已经结清。"} 本年收入 ${formatWen(income)}，支出 ${formatWen(expense)}；资产收益 ${formatWen(assetIncome)}，医疗与修缮 ${formatWen(medicalRepair)}。净结余${net >= 0 ? "增加" : "减少"} ${formatWen(Math.abs(net))}。${goalNote}`,
    options: [{ id: "confirm-ledger", label: "确认年度账本", result: "这一年的收支与经历已经记入家中账册。", effects: {} }],
    schedulerMeta: { type: "system", primaryTag: "账本", variantId: "annual", participant: null },
  };
}

function buildDueConsequenceEvent() {
  const notices = currentGameState.eventSchedule.dueStageNotices.splice(0);
  if (!notices.length) return null;
  return {
    id: `due-consequence-${currentGameState.economy.calendar.monthsElapsed}`,
    displayMode: "inline",
    category: "旧事回响", title: "先前选择有了结果",
    description: notices.join(" "),
    options: [{ id: "acknowledge-consequence", label: "记下这次回响", result: "这段结果已经写入本年经历。", effects: {} }],
    schedulerMeta: { type: "system", primaryTag: "回响", variantId: "delayed", participant: null },
  };
}

function applySpecialAction(option) {
  const action = option.specialAction;
  if (!action) return [];
  if (action.type === "reroll-long-goal") {
    const previousId = currentGameState.stageGoal.id;
    const alternatives = storyData.goals.filter((goal) => goal.id !== previousId);
    currentGameState.stageGoal = progressionEngine.selectLongGoal(alternatives, currentGameState, getGameContext(), Math.random, true);
    const goal = getGoalConfig();
    if (lifeConfig.startingMoney.moneyGoalIds.includes(goal.id) && currentGameState.money < lifeConfig.startingMoney.moneyGoalRange[0]) {
      currentGameState.money = randomInteger(lifeConfig.startingMoney.moneyGoalRange);
      currentGameState.moneyWen = Math.round(currentGameState.money * 1000);
      const [minimumMultiplier, maximumMultiplier] = lifeConfig.startingMoney.targetMultiplierRange;
      const multiplier = minimumMultiplier + Math.random() * (maximumMultiplier - minimumMultiplier);
      currentGameState.stageGoal.targets.money = Number((currentGameState.money * multiplier).toFixed(2));
      currentGameState.stageGoal.peaks.money = currentGameState.money;
    }
    currentGameState.flags["long-goal-followed-heart"] = true;
    option.dynamicResult = `你决定把“${goal.shortLabel}”作为这六年的志向。这个选择不会限制其他道路。`;
    return [`新的六年之志：${goal.shortLabel}`];
  }
  if (action.type === "annual-reward-market") {
    injectRewardMarketOffer(action.catalogId);
    currentGameState.annualGoal.rewarded = true;
    return ["新的机会已加入市集与来客，可在家业或后续阶段查看。"];
  }
  if (action.type === "redeem-ancestral-home") {
    if (currentGameState.moneyWen < action.costWen) return ["现银不足，房契暂时没有成交。"];
    currentGameState.moneyWen -= action.costWen;
    currentGameState.money = Number((currentGameState.moneyWen / 1000).toFixed(economyConfig.currency.liangPrecision));
    currentGameState.flags["ancestral-home-redeemed"] = true;
    if (currentGameState.assets.home) {
      currentGameState.assets.home.name = "赎回的祖宅";
      currentGameState.assets.home.status = "待整修";
    }
    economyEngine.recordLedger(currentGameState, {
      type: "purchase", year: currentGameState.demoYear, month: currentGameState.economy.calendar.month,
      label: "赎回祖宅", lines: [{ label: "祖宅房契", amount: -action.costWen }], income: 0, expense: action.costWen, net: -action.costWen,
    });
    return ["🏠 祖宅已加入家业；房屋仍需在往后逐步整修。"];
  }
  if (action.type === "wait-ancestral-home") {
    const change = 0.95 + Math.random() * 0.11;
    currentGameState.stageGoal.assetPriceWen = Math.max(1000, Math.round(currentGameState.stageGoal.assetPriceWen * change / 100) * 100);
    currentGameState.flags["ancestral-home-waited"] = true;
    return [`牙人会继续留意；下次报价约在 ${formatWen(currentGameState.stageGoal.assetPriceWen)} 附近。`];
  }
  if (action.type.startsWith("social-")) {
    const result = socialEngine.applyAction(currentGameState, action, currentEvent);
    if (result.followUp) currentGameState.eventSchedule.stageQueue.unshift(result.followUp);
    return result.notices ?? [];
  }
  if (action.type === "disease-treatment") {
    let disease = currentGameState.householdMembers.protagonist.disease;
    if (!disease && currentEvent.id === "general-illness") {
      const variant = currentEvent.variants.find((entry) => entry.id === currentEvent.schedulerMeta.variantId);
      economyEngine.startDisease(currentGameState, "protagonist", variant.disease, economyConfig);
      disease = currentGameState.householdMembers.protagonist.disease;
    }
    const result = economyEngine.treatDisease(currentGameState, "protagonist", action.treatment, economyConfig);
    option.dynamicResult = result.message;
    if (result.adverse) queueDiseaseSetback();
    return [result.cured ? "疾病状态：已经痊愈" : "疾病状态：仍需继续恢复"];
  }
  if (action.type === "repair") return [economyEngine.resolveRepair(currentGameState, action.optionId, economyConfig).message];
  if (action.type === "defer-repair") {
    const incident = currentGameState.economy.repairIncident;
    incident.nextEligibleMonth = currentGameState.economy.calendar.monthsElapsed + 6;
    incident.delayMonthlyCost += 40;
    incident.options.forEach((entry) => { entry.cost += 1000; entry.label = entry.label.replace(/（.*?）/, `（${entry.cost / 1000} 两）`); });
    currentGameState.assets.home.status = "破损";
    return ["房屋问题继续发展，后续维护和修缮费用已经提高。"];
  }
  if (action.type === "market-purchase") {
    const result = economyEngine.purchaseOffer(currentGameState, action.offerId, economyConfig);
    currentGameState.economy.market.presentedVisit = currentGameState.economy.market.triggeredCount;
    return [result.message];
  }
  if (action.type === "market-leave") {
    currentGameState.economy.market.presentedVisit = currentGameState.economy.market.triggeredCount;
    return ["你已经看过本次市集机会，未购买的内容会继续按有效期保留或过期。"];
  }
  if (action.type === "rumor") {
    const result = economyEngine.prepareForRumor(currentGameState, action.rumorId, action.preparationId, economyConfig);
    const rumor = currentGameState.economy.rumors.find((entry) => entry.id === action.rumorId);
    rumor.presented = true;
    return [result.message];
  }
  return [];
}

function eventDisplayMode(event) {
  return ["inline", "important", "chapter"].includes(event?.displayMode) ? event.displayMode : "inline";
}

function optionIsQuiet(option) {
  return /暂|观察|不去|不买|离开|拒绝|婉拒|放弃|搁置|照常|保留/.test(option.label);
}

function optionIsDangerous(option) {
  return /硬撑|据为己有|违背|大部分本钱|彻底翻修/.test(option.label)
    || ["defer-repair", "scam-buy", "break-promise", "keep-property"].includes(option.id);
}

function optionHint(option) {
  const liang = option.label.match(/(?:花|支出|投入|借出|（)?\s*(\d+)\s*两/);
  const wen = option.label.match(/（([\d,]+)\s*文）/);
  if (liang) return `明确成本：${liang[1]}两`;
  if (wen) return `明确成本：${wen[1]}文`;
  if (option.skillCheck) {
    const current = currentGameState[option.skillCheck.stat] ?? 0;
    const chance = Math.max(0.15, Math.min(0.95, option.skillCheck.baseChance + (current - option.skillCheck.suggested) * 0.025));
    return `建议${statLabels[option.skillCheck.stat]}：${option.skillCheck.suggested}｜当前：${current}｜成功率：${Math.round(chance * 100)}%`;
  }
  if (optionIsDangerous(option)) return "这项选择带有明确风险";
  if (/亲自|调查|查看|询问|研究/.test(option.label)) return "可能获得相关信息或经历";
  if (optionIsQuiet(option)) return "暂不投入额外资源";
  if (option.conditions?.hasItems?.length) return "需要使用特定物品";
  return "";
}

function conditionFailureReason(option) {
  if (option.schedulerAllowed === false) return "不符合当前年度重心";
  const conditions = option.conditions ?? {};
  if (conditions.hasItems?.length) {
    const item = itemActions.definitionFor(conditions.hasItems[0]);
    return `${item.name}：尚未拥有`;
  }
  if (conditions.minStats?.money !== undefined && currentGameState.money < conditions.minStats.money) return "银钱不足";
  const missingAbility = Object.entries(conditions.minStats ?? {}).find(([stat, minimum]) => stat !== "money" && (currentGameState[stat] ?? 0) < minimum);
  if (missingAbility) return `${statLabels[missingAbility[0]] ?? missingAbility[0]}需要达到 ${missingAbility[1]}`;
  if (conditions.relations) return "人物关系尚未达到要求";
  if (conditions.lacksDiseases?.length) return "当前身体状态不适合";
  return "条件尚未满足";
}

function setEventPresentation(mode, showingResult = false) {
  stageModal.classList.remove("event-card--inline", "event-card--important", "event-card--chapter", "event-card--processing");
  eventScreen.classList.remove("event-screen--chapter");
  const effectiveMode = showingResult && mode === "important" ? "inline" : mode;
  stageModal.classList.add(`event-card--${effectiveMode}`);
  stageModalBackdrop.hidden = effectiveMode !== "important";
  if (effectiveMode === "important") {
    stageModal.setAttribute("role", "dialog");
    stageModal.setAttribute("aria-modal", "true");
  } else {
    stageModal.setAttribute("role", effectiveMode === "chapter" ? "document" : "region");
    stageModal.removeAttribute("aria-modal");
  }
  if (effectiveMode === "chapter") eventScreen.classList.add("event-screen--chapter");
}

function trapImportantFocus(event) {
  if (stageModalBackdrop.hidden || !stageModal.classList.contains("event-card--important")) return;
  if (event.key === "Escape") {
    event.preventDefault();
    return;
  }
  if (event.key !== "Tab") return;
  const focusable = [...stageModal.querySelectorAll("button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex='-1'])")]
    .filter((element) => !element.hidden);
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable.at(-1);
  if (event.shiftKey && [first, eventTitle, stageModal].includes(document.activeElement)) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
}

function resolveEventOption(option) {
  if (!eventResult.hidden || stageTransitioning) return;
  stageModal.classList.add("event-card--processing");
  eventOptions.querySelectorAll("button").forEach((button) => { button.disabled = true; });
  if (currentGameState.eventSchedule.stageState === "year_start_focus") {
    Object.keys(currentGameState.flags).filter((flag) => flag.startsWith("focus:")).forEach((flag) => delete currentGameState.flags[flag]);
    currentGameState.annualFocus = option.focus;
    currentGameState.annualGoal = progressionEngine.createAnnualGoal(currentGameState, option.focus);
  }
  let resolvedEffects = option.effects;
  if (option.skillCheck) {
    const current = currentGameState[option.skillCheck.stat] ?? 0;
    const chance = Math.max(0.15, Math.min(0.95, option.skillCheck.baseChance + (current - option.skillCheck.suggested) * 0.025));
    if (Math.random() > chance) {
      resolvedEffects = option.failureEffects ?? option.effects;
      option.dynamicResult = option.failureResult ?? option.result;
    }
  }
  const feedback = engine.applyEffects(currentGameState, resolvedEffects, characterData);
  if (currentGameState.eventSchedule.stageState === "year_start_focus") {
    const annual = currentGameState.annualGoal;
    feedback.notices.push(`本年目标：${annual.title}`, `完成条件：${statLabels[annual.stat]}达到 ${annual.target}，并经历 ${annual.requiredEvents} 次相关事件`, `奖励预览：${annual.reward}`);
  }
  if (currentGameState.eventSchedule.stageState !== "year_start_focus"
      && progressionEngine.eventMatchesFocus(currentEvent, currentGameState.annualFocus)) {
    const focusStat = progressionData.annualGoals[currentGameState.annualFocus]?.stat;
    if (focusStat) {
      const growth = engine.applyEffects(currentGameState, { stats: { [focusStat]: 1 } }, characterData);
      Object.entries(growth.statChanges).forEach(([stat, change]) => { feedback.statChanges[stat] = (feedback.statChanges[stat] ?? 0) + change; });
    }
  }
  const specialNotices = applySpecialAction(option);
  feedback.notices.push(...specialNotices);
  if (currentEvent.id.startsWith("annual-reward-")) currentGameState.annualGoal.rewarded = true;
  progressionEngine.updateAnnualGoal(currentGameState, currentEvent);
  const activeGoal = getGoalConfig();
  if (activeGoal) engine.evaluateGoal(activeGoal, currentGameState, getGameContext());
  engine.markEventResolved(currentGameState, currentEvent, option);
  eventScheduler.recordSelection(currentGameState, currentEvent, option, eventSchedulerConfig, economyConfig);
  socialEngine.recordEvent(currentGameState, currentEvent, option);
  currentGameState.eventSchedule.stageHistory.push({
    year: currentGameState.demoYear,
    month: currentGameState.economy.calendar.monthsElapsed,
    stage: currentGameState.eventSchedule.stageState,
    type: currentGameState.eventSchedule.stageState === "year_start_focus" ? "focus" : "event",
    eventId: currentEvent.id,
    title: currentEvent.title,
    choiceId: option.id,
    choiceLabel: option.label,
  });
  if (currentGameState.eventSchedule.stageState === "year_start_focus" && !currentGameState.eventSchedule.mainlineChosen) {
    const selected = eventScheduler.chooseMainline(mainlineCatalog, currentGameState, getGameContext());
    debugStage("本局主线已选择", { mainline: selected.id });
    prepareYearStartQueue();
  }
  eventOptions.hidden = true;
  eventResult.hidden = false;
  setEventPresentation(eventDisplayMode(currentEvent), true);
  eventResultText.textContent = option.dynamicResult ?? option.result;
  renderFeedback(feedback);
  renderEventStats();
  updateStageButton();
  eventResult.querySelector("h3").focus({ preventScroll: true });
}

function renderEvent({ focus = true } = {}) {
  const displayMode = eventDisplayMode(currentEvent);
  stageModal.classList.toggle("event-card--reward", currentEvent.id?.startsWith("annual-reward-"));
  const month = currentGameState.economy?.calendar.month ?? 1;
  eventProgress.textContent = `${month}月 · 六年进度 ${currentGameState.demoYear}/${DEMO_YEARS}`;
  eventCategory.textContent = currentEvent.category;
  eventTitle.textContent = currentEvent.title;
  eventDescription.textContent = currentEvent.description;
  eventOptions.replaceChildren();
  currentEvent.options.forEach((option) => {
    const eligible = option.schedulerAllowed !== false && engine.meetsConditions(option.conditions, currentGameState, getGameContext());
    if (!eligible) {
      const unavailable = document.createElement("div");
      unavailable.className = "event-option-unavailable";
      unavailable.textContent = `${option.label}：${conditionFailureReason(option)}`;
      eventOptions.append(unavailable);
      return;
    }
    const button = document.createElement("button");
    button.className = "event-option";
    if (optionIsQuiet(option)) button.classList.add("event-option--quiet");
    if (optionIsDangerous(option)) button.classList.add("event-option--danger");
    button.type = "button";
    const label = document.createElement("span");
    label.className = "event-option-label";
    label.textContent = option.label;
    button.append(label);
    const hint = optionHint(option);
    if (hint) {
      const detail = document.createElement("small");
      detail.textContent = hint;
      button.append(detail);
    }
    if (optionIsDangerous(option)) {
      const warning = document.createElement("span");
      warning.className = "event-option-warning";
      warning.textContent = "谨慎选择";
      button.append(warning);
    }
    button.addEventListener("click", () => resolveEventOption(option), { once: true });
    eventOptions.append(button);
  });
  eventOptions.hidden = false;
  eventResult.hidden = true;
  stageModal.hidden = false;
  setEventPresentation(displayMode);
  nextEventButton.disabled = false;
  renderEventStats();
  debugStage("渲染阶段事件", { eventId: currentEvent.id, displayMode, queueRemaining: currentGameState.eventSchedule.stageQueue.length });
  if (focus) eventTitle.focus({ preventScroll: true });
}

function prepareYearStartQueue() {
  const queue = [];
  const disease = buildPendingDiseaseEvent();
  const dueSocial = socialEngine.nextDueStageEvent(currentGameState);
  const repair = buildRepairStageEvent();
  const rumor = buildRumorStageEvent();
  if (disease) queue.push(disease);
  else if (dueSocial) queue.push(dueSocial);
  else if (repair) queue.push(repair);
  else if (rumor) queue.push(rumor);
  else if (Math.random() < 0.12) {
    const otherLines = mainlineCatalog.filter((line) => line.id !== currentGameState.eventSchedule.activeMainline?.id);
    const otherLine = randomItem(otherLines);
    const firstNode = allMainlineEvents.find((event) => event.id === otherLine?.eventIds[0]);
    const optionalNode = firstNode ? eventScheduler.selectChain([firstNode], currentGameState, getGameContext(), engine) : null;
    if (optionalNode) queue.push(optionalNode);
  }
  else if (Math.random() < socialEngine.phaseTriggerChance(currentGameState, "year_start_events")) {
    const socialEvent = socialEngine.selectEvent(currentGameState, "year_start_events");
    if (socialEvent) queue.push(socialEvent);
  }
  else if (Math.random() < 0.4) {
    const familyPool = generalEventPool.filter((event) => event.tags.some((tag) => ["家庭", "资产", "人物", "人情"].includes(tag)));
    const selected = eventScheduler.selectGeneral(familyPool, currentGameState, getGameContext(), engine, eventSchedulerConfig);
    if (selected) queue.push(selected);
  }
  currentGameState.eventSchedule.stageQueue = queue.slice(0, 1);
  debugStage("年初事件队列已建立", { candidates: queue.map((event) => event.id) });
}

function prepareMidyearQueue() {
  const queue = [];
  const disease = buildPendingDiseaseEvent();
  const repair = buildRepairStageEvent();
  const dueSocial = socialEngine.nextDueStageEvent(currentGameState);
  if (disease) queue.push(disease);
  else if (repair) queue.push(repair);
  else if (dueSocial) queue.push(dueSocial);
  const focusEvent = eventScheduler.selectGeneral(generalEventPool, currentGameState, getGameContext(), engine, eventSchedulerConfig, { guaranteedFocus: true });
  if (queue.length < 2) queue.push(focusEvent ?? makeFallbackEvent("midyear_events"));
  const consequence = queue.length < 2 ? buildDueConsequenceEvent() : null;
  if (consequence) queue.push(consequence);
  const market = buildMarketStageEvent();
  if (queue.length < 2 && market) queue.push(market);
  else if (queue.length < 2 && Math.random() < socialEngine.phaseTriggerChance(currentGameState, "midyear_events")) {
    const socialEvent = socialEngine.selectEvent(currentGameState, "midyear_events");
    if (socialEvent) queue.push(socialEvent);
  }
  currentGameState.eventSchedule.stageQueue = queue.slice(0, 2);
  debugStage("年中事件队列已建立", { candidates: queue.map((event) => event.id) });
}

function prepareYearEndQueue() {
  const queue = [];
  const disease = buildPendingDiseaseEvent();
  const repair = buildRepairStageEvent();
  const dueSocial = socialEngine.nextDueStageEvent(currentGameState);
  if (disease) queue.push(disease);
  if (repair && queue.length < 2) queue.push(repair);
  if (dueSocial && queue.length < 2) queue.push(dueSocial);
  const activeLine = currentGameState.eventSchedule.activeMainline;
  const currentProgress = activeLine ? (currentGameState.chainProgress[activeLine.id] ?? 0) : 0;
  const shouldAdvanceMainline = activeLine && currentProgress < 4 && (currentGameState.demoYear <= 4 || 7 - currentGameState.demoYear <= 4 - currentProgress);
  if (shouldAdvanceMainline && queue.length < 2) {
    const mainlineEvent = eventScheduler.selectMainlineEvent(mainlineCatalog, allMainlineEvents, currentGameState, getGameContext(), engine);
    if (mainlineEvent) queue.push(mainlineEvent);
  }
  const consequence = queue.length < 2 ? buildDueConsequenceEvent() : null;
  if (consequence) queue.push(consequence);
  if (!queue.length) {
    const resultPool = generalEventPool.filter((event) => event.tags.some((tag) => ["人物", "人情", "资产", "风险", "家庭"].includes(tag)));
    queue.push(eventScheduler.selectGeneral(resultPool, currentGameState, getGameContext(), engine, eventSchedulerConfig) ?? makeFallbackEvent("year_end_events"));
  }
  if (queue.length < 2 && Math.random() < socialEngine.phaseTriggerChance(currentGameState, "year_end_events")) {
    const socialEvent = socialEngine.selectEvent(currentGameState, "year_end_events");
    if (socialEvent) queue.push(socialEvent);
  }
  const rumor = buildRumorStageEvent();
  const market = buildMarketStageEvent();
  if (rumor) queue.push(rumor);
  else if (market) queue.push(market);
  currentGameState.eventSchedule.stageQueue = queue.slice(0, 2);
  debugStage("岁末事件队列已建立", { candidates: queue.map((event) => event.id) });
}

function renderNextStageEvent() {
  currentEvent = currentGameState.eventSchedule.stageQueue.shift();
  if (!currentEvent) currentEvent = makeFallbackEvent(currentGameState.eventSchedule.stageState);
  renderEvent();
}

function beginYear() {
  currentGameState.age = STARTING_AGE + currentGameState.demoYear - 1;
  currentGameState.annualFocus = null;
  currentGameState.annualGoal = null;
  currentGameState.eventSchedule.stageQueue = [];
  currentGameState.eventSchedule.yearEndNarrative = null;
  setStageState("year_start_focus");
  currentEvent = { ...storyData.annualFocusEvent, id: `annual-focus-${currentGameState.demoYear}`, once: false };
  renderEvent();
}

function enterMidyear() {
  setStageState("midyear_events");
  advanceEconomyMonths(6);
  prepareMidyearQueue();
  renderNextStageEvent();
}

function enterYearEnd() {
  setStageState("year_end_events");
  advanceEconomyMonths(6);
  prepareYearEndQueue();
  renderNextStageEvent();
}

function enterYearLedger() {
  setStageState("year_end_ledger");
  const outcomes = storyData.focusSettlements[currentGameState.annualFocus] ?? [];
  const outcome = outcomes.find((entry) => engine.meetsConditions(entry.conditions, currentGameState, getGameContext())) ?? outcomes.at(-1);
  const feedback = engine.applyEffects(currentGameState, outcome?.effects, characterData);
  progressionEngine.updateAnnualGoal(currentGameState);
  if (currentGameState.annualGoal && !currentGameState.annualGoal.settled) {
    currentGameState.annualGoal.settled = true;
    currentGameState.annualGoalHistory.push({ ...currentGameState.annualGoal, year: currentGameState.demoYear });
    if (currentGameState.annualGoal.completed) {
      currentGameState.experiences.push({
        id: `annual-goal-${currentGameState.demoYear}`,
        label: `完成本年目标：${currentGameState.annualGoal.title}`,
        year: currentGameState.demoYear, age: currentGameState.age, importance: 3,
      });
    }
  }
  currentGameState.eventSchedule.yearEndNarrative = outcome?.result;
  const annualMoneyChange = Math.round((feedback.statChanges.money ?? 0) * 1000);
  if (annualMoneyChange) {
    economyEngine.recordLedger(currentGameState, {
      type: "annual-result", year: currentGameState.demoYear,
      month: currentGameState.economy.calendar.month, absoluteMonth: currentGameState.economy.calendar.monthsElapsed,
      label: "年度经营结果", lines: [{ label: "年度经营结果", amount: annualMoneyChange }],
      income: Math.max(0, annualMoneyChange), expense: Math.max(0, -annualMoneyChange), net: annualMoneyChange,
    });
  }
  if (outcome?.result) currentGameState.economy.notices.push(outcome.result);
  const rewardEvent = buildAnnualRewardEvent();
  const longGoalOpportunity = buildLongGoalOpportunityEvent();
  currentGameState.eventSchedule.stageQueue = [longGoalOpportunity, rewardEvent, buildLedgerStageEvent()].filter(Boolean);
  renderNextStageEvent();
  renderFeedback(feedback);
}

function updateStageButton() {
  const stage = currentGameState.eventSchedule.stageState;
  const hasMore = currentGameState.eventSchedule.stageQueue.length > 0;
  if (stage === "long_goal_intro") nextEventButton.textContent = "开始第一年";
  else if (stage === "year_start_focus") nextEventButton.textContent = hasMore ? "处理年初事务" : "进入年中";
  else if (stage === "year_start_events") nextEventButton.textContent = hasMore ? "处理下一件年初事务" : "进入年中";
  else if (stage === "midyear_events") nextEventButton.textContent = hasMore ? "处理下一件年中事务" : "进入岁末";
  else if (stage === "year_end_events") nextEventButton.textContent = hasMore ? "处理下一件岁末事务" : "查看年度账本";
  else if (stage === "year_end_ledger") nextEventButton.textContent = hasMore
    ? "查看下一项岁末结果"
    : currentGameState.demoYear === DEMO_YEARS ? "查看阶段小结" : "开始下一年";
}

function advanceStageAfterResult() {
  const stage = currentGameState.eventSchedule.stageState;
  if (["year_start_events", "midyear_events", "year_end_events", "year_end_ledger"].includes(stage) && currentGameState.eventSchedule.stageQueue.length) {
    renderNextStageEvent();
    return;
  }
  if (stage === "long_goal_intro") beginYear();
  else if (stage === "year_start_focus") {
    if (currentGameState.eventSchedule.stageQueue.length) {
      setStageState("year_start_events");
      renderNextStageEvent();
    } else enterMidyear();
  } else if (stage === "year_start_events") enterMidyear();
  else if (stage === "midyear_events") enterYearEnd();
  else if (stage === "year_end_events") enterYearLedger();
  else if (stage === "year_end_ledger") {
    if (currentGameState.demoYear === DEMO_YEARS) showEnding();
    else {
      setStageState("transition_to_next_year");
      currentGameState.demoYear += 1;
      beginYear();
    }
  }
}

function buildPhaseEnding() {
  const goal = getGoalConfig();
  const completed = engine.evaluateGoal(goal, currentGameState, getGameContext());
  const direction = [...storyData.endingDirections]
    .sort((left, right) => right.priority - left.priority)
    .find((entry) => engine.meetsConditions(entry.condition, currentGameState, getGameContext()));
  const strongest = ["intellect", "farming", "commerce", "charm", "diligence"].sort((a, b) => currentGameState[b] - currentGameState[a])[0];
  const memories = [...currentGameState.experiences].sort((a, b) => (b.importance ?? 0) - (a.importance ?? 0)).slice(0, 5);
  const shen = currentGameState.relationships["shen-yan"];
  const closestPerson = socialEngine.knownPeople(currentGameState)
    .sort((left, right) => right.relation.internalRelationValue - left.relation.internalRelationValue)[0];
  const promises = currentGameState.socialState.promises;
  const latestGeneralEvent = [...currentGameState.eventSchedule.history].reverse().find((entry) => entry.type === "general");
  const mainline = currentGameState.eventSchedule.activeMainline;
  const mainlineProgress = mainline ? (currentGameState.chainProgress[mainline.id] ?? 0) : 0;
  const goalLine = completed ? `你完成了“${goal.shortLabel}”的阶段心愿。` : `你尚未完成“${goal.shortLabel}”，但这不是人生的终点。`;
  const relationLine = closestPerson ? `你与${closestPerson.person.name}最终成为${closestPerson.relation.relationStage}，这段关系仍会影响往后的路。` : "你尚未与谁结下足以改变前路的关系。";
  const eventLine = latestGeneralEvent ? `你最近还在“${latestGeneralEvent.title}”中选择了“${latestGeneralEvent.choiceLabel}”。` : "";
  const mainlineLine = mainline ? `这六年贯穿始终的是“${mainline.title}”，${mainlineProgress >= 4 ? "这段往事已有阶段性的落点" : "它留下的线索仍待日后续写"}。` : "";
  const promiseLine = promises.length ? `你立下的${promises.length}项承诺中，${promises.filter((promise) => promise.status === "fulfilled").length}项已经履行。` : "";
  const tagLine = currentGameState.socialState.tags.length ? `乡里渐渐用“${currentGameState.socialState.tags.join("、")}”形容你。` : "";
  return { goal, completed, direction, strongest, memories, shen, biography: `${currentGameState.age}岁时，${currentGameState.name}走完了独立当家的第一个六年。${goalLine}${mainlineLine}${memories.length ? `其间最难忘的是${memories.slice(0, 3).map((item) => `“${item.label}”`).join("、")}。` : "这些年虽无惊人事迹，却一步步守住了自己的生活。"}${eventLine}${promiseLine}${tagLine}${relationLine}家中现有${formatLiang(currentGameState.money)}两银钱、${currentGameState.land}亩田产与${currentGameState.grain}份储粮，完整的人生仍在继续。` };
}

function showEnding() {
  currentGameState.age = STARTING_AGE + DEMO_YEARS;
  const ending = buildPhaseEnding();
  eventScreen.hidden = true;
  stageModalBackdrop.hidden = true;
  stageModal.hidden = true;
  endingScreen.hidden = false;
  endingTitle.textContent = ending.direction.title;
  endingAge.textContent = `${currentGameState.age}岁 · ${currentGameState.name} · ${currentGameState.identity}`;
  endingGoalStatus.textContent = ending.completed ? "已达成" : "尚未达成";
  endingGoalText.textContent = engine.formatGoalTitle(ending.goal, currentGameState);
  endingSummary.textContent = ending.biography;
  endingMoney.textContent = `${formatLiang(currentGameState.money)} 两（${formatWen(currentGameState.moneyWen)}）`;
  endingLand.textContent = `${currentGameState.land} 亩`;
  endingReputation.textContent = currentGameState.reputation;
  endingAbility.textContent = `${statLabels[ending.strongest]} ${currentGameState[ending.strongest]}`;
  fillList(endingExperiences, ending.memories.map((item) => `${item.age}岁 · ${item.label}`), "平稳度过六年");
  const endingKnownPeople = socialEngine.knownPeople(currentGameState)
    .sort((left, right) => right.relation.internalRelationValue - left.relation.internalRelationValue)
    .slice(0, 5)
    .map(({ person, relation }) => `${person.name}：${relation.relationStage}${relation.memories[0] ? ` · ${relation.memories[0].text}` : ""}`);
  fillList(endingRelationships, endingKnownPeople, "暂无关键人物关系");
  itemActions.normalizeInventory(currentGameState);
  fillList(endingItems, [
    `家业：${formatLiang(currentGameState.money)}两银钱、${currentGameState.land}亩田、${currentGameState.grain}份储粮`,
    `资产：${Object.values(currentGameState.assets).map((asset) => asset.name).join("、")}`,
    ...Object.values(currentGameState.items).map((item) => item.name ?? item.label),
  ], "暂无重要物品");
  const chapterHook = chapterHookEngine.generate(currentGameState, getGameContext());
  currentGameState.nextChapterGoal = { hookId: chapterHook.primary.id, goal: chapterHook.primary.goals[0] };
  chapterHookTitle.textContent = chapterHook.primary.title;
  chapterHookText.textContent = chapterHook.primary.text;
  chapterHookOptions.replaceChildren();
  const secondary = document.createElement("p");
  secondary.textContent = `其他可能方向：${chapterHook.secondary.map((hook) => hook.title).join("、")}`;
  chapterHookOptions.append(secondary);
  if (chapterHook.choices.length > 1) {
    const choices = document.createElement("div");
    choices.className = "chapter-hook-options";
    chapterHook.choices.forEach((hook) => {
      choices.append(makeItemDialogButton(`希望继续：${hook.title}`, () => {
        currentGameState.nextChapterGoal = { hookId: hook.id, goal: hook.goals[0] };
        chapterHookTitle.textContent = hook.title;
        chapterHookText.textContent = hook.text;
        chapterHookStatus.textContent = `已记录下一阶段目标：${hook.goals[0]}`;
      }));
    });
    chapterHookOptions.append(choices);
  }
  chapterHookStatus.textContent = `暂定下一阶段目标：${chapterHook.primary.goals[0]}。第二章：立业与成家，尚未开放。`;
  document.title = `${ending.direction.title}｜${GAME_NAME}`;
  endingTitle.focus({ preventScroll: true });
}

startButton.addEventListener("click", () => {
  welcomeScreen.hidden = true;
  genderScreen.hidden = false;
  document.title = `选择性别｜${GAME_NAME}`;
  startBackgroundMusic();

  genderScreen.querySelector("h2").focus({ preventScroll: true });
});

genderButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedGender = button.dataset.gender;
    selectedAvatar = null;
    genderButtons.forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
    });
    confirmGenderButton.disabled = false;
    genderStatus.textContent = `已选择：${characterSetup.genders[selectedGender].label}`;
  });
});

confirmGenderButton.addEventListener("click", () => {
  if (!selectedGender) return;

  genderScreen.hidden = true;
  identityScreen.hidden = false;
  document.title = `选择出身｜${GAME_NAME}`;

  identityScreen.querySelector("h2").focus({ preventScroll: true });
});

backToGenderButton.addEventListener("click", () => {
  identityScreen.hidden = true;
  genderScreen.hidden = false;
  document.title = `选择性别｜${GAME_NAME}`;
  genderScreen.querySelector(`[data-gender="${selectedGender}"]`)?.focus({ preventScroll: true });
});

identityCards.forEach((card) => {
  card.addEventListener("click", () => {
    selectedIdentityKey = card.dataset.identity;

    identityCards.forEach((item) => {
      item.setAttribute("aria-pressed", String(item === card));
    });

    confirmIdentityButton.disabled = false;
    selectionStatus.textContent = `已选择：${identities[selectedIdentityKey].name}`;
  });
});

confirmIdentityButton.addEventListener("click", () => {
  if (!selectedIdentityKey) return;

  prepareCharacterState();
  identityScreen.hidden = true;

  if (selectedIdentityKey === "fallen-gentry") {
    familyStatus.textContent = "正在抽取家族";
    confirmFamilyButton.disabled = true;
    drawRandomFamily();
    familyScreen.hidden = false;
    document.title = `选择家族｜${GAME_NAME}`;
    familyScreen.querySelector("h2").focus({ preventScroll: true });
  } else {
    document.title = `姓名与头像｜${GAME_NAME}`;
    showProfileScreen();
  }
});

randomFamilyButton.addEventListener("click", drawRandomFamily);

confirmFamilyButton.addEventListener("click", () => {
  if (!selectedFamilyId) return;

  familyScreen.hidden = true;
  document.title = `姓名与头像｜${GAME_NAME}`;
  showProfileScreen();
});

backToIdentityButton.addEventListener("click", () => {
  familyScreen.hidden = true;
  identityScreen.hidden = false;
  document.title = `选择出身｜${GAME_NAME}`;
  identityScreen.querySelector(`[data-identity="${selectedIdentityKey}"]`).focus({
    preventScroll: true,
  });
});

randomSurnameButton.addEventListener("click", () => {
  characterSurnameInput.value = generateSurname();
  updateProfileValidity();
});

randomGivenNameButton.addEventListener("click", () => {
  characterGivenNameInput.value = generateGivenName();
  updateProfileValidity();
});

randomAvatarButton.addEventListener("click", replaceCurrentAvatar);

characterSurnameInput.addEventListener("input", updateProfileValidity);
characterGivenNameInput.addEventListener("input", updateProfileValidity);

confirmProfileButton.addEventListener("click", () => {
  const surname = characterSurnameInput.value.trim();
  const givenName = characterGivenNameInput.value.trim();
  if (!surname || !givenName || !selectedAvatar) return;

  currentGameState.surname = surname;
  currentGameState.givenName = givenName;
  currentGameState.name = `${surname}${givenName}`;
  currentGameState.avatar = selectedAvatar;
  currentGameState.avatarId = selectedAvatar.id;
  document.title = `童年序章｜${GAME_NAME}`;
  startChildhood();
});

backFromProfileButton.addEventListener("click", () => {
  profileScreen.hidden = true;
  if (selectedIdentityKey === "fallen-gentry") {
    familyScreen.hidden = false;
    document.title = `选择家族｜${GAME_NAME}`;
    familyScreen.querySelector("h2").focus({ preventScroll: true });
  } else {
    identityScreen.hidden = false;
    document.title = `选择出身｜${GAME_NAME}`;
    identityScreen.querySelector(`[data-identity="${selectedIdentityKey}"]`).focus({
      preventScroll: true,
    });
  }
});

childhoodContinueButton.addEventListener("click", finishChildhood);
childhoodPrevButton.addEventListener("click", () => moveChildhood(-1));
childhoodNextButton.addEventListener("click", () => moveChildhood(1));
childhoodPlayToggle.addEventListener("click", () => setChildhoodPlaying(!childhoodPlaying));
childhoodScreen.querySelector(".childhood-card").addEventListener("touchstart", (event) => {
  childhoodTouchStartX = event.changedTouches[0]?.clientX ?? null;
}, { passive: true });
childhoodScreen.querySelector(".childhood-card").addEventListener("touchend", (event) => {
  if (childhoodTouchStartX === null) return;
  const distance = (event.changedTouches[0]?.clientX ?? childhoodTouchStartX) - childhoodTouchStartX;
  childhoodTouchStartX = null;
  if (Math.abs(distance) < 44) return;
  moveChildhood(distance > 0 ? -1 : 1);
}, { passive: true });

audioToggle.addEventListener("click", () => {
  if (audioEnabled) {
    audioEnabled = false;
    bgmAudio.pause();
    updateAudioControl();
  } else {
    startBackgroundMusic();
  }
});

bgmAudio.addEventListener("error", () => updateAudioControl("音乐素材待补"));

rerollButton.addEventListener("click", () => {
  const availableRerolls = rerollState.freeRemaining + rerollState.rewardedRemaining;
  if (!selectedIdentityKey || availableRerolls === 0) return;

  const baseAbilities = generateAbilities(identities[selectedIdentityKey]);
  const abilities = Object.fromEntries(
    Object.entries(baseAbilities).map(([ability, value]) => [
      ability,
      Math.min(100, value + currentGameState.childhoodBonus[ability]),
    ]),
  );
  currentGameState.baseAbilities = baseAbilities;
  Object.assign(currentGameState, abilities);
  renderAbilities(abilities);
  renderChildhoodSummary();

  if (rerollState.freeRemaining > 0) {
    rerollState.freeRemaining -= 1;
  } else {
    rerollState.rewardedRemaining -= 1;
  }

  updateRerollControls();
});

enterGameButton.addEventListener("click", () => {
  if (!currentGameState) return;
  currentGameState.demoYear = 1;
  economyEngine.initializeEconomy(currentGameState, economyConfig);
  eventScheduler.initialize(currentGameState);
  socialEngine.initialize(currentGameState);
  itemActions.normalizeInventory(currentGameState);
  if (!currentGameState.stageGoal) currentGameState.stageGoal = progressionEngine.selectLongGoal(storyData.goals, currentGameState, getGameContext());
  openingScreen.hidden = true;
  eventScreen.hidden = false;
  document.title = `正式人生｜${GAME_NAME}`;
  setStageState("long_goal_intro");
  currentEvent = buildLongGoalIntro();
  renderEvent();
});

nextEventButton.addEventListener("click", () => {
  if (stageTransitioning || eventResult.hidden) return;
  stageTransitioning = true;
  nextEventButton.disabled = true;
  try {
    advanceStageAfterResult();
  } finally {
    stageTransitioning = false;
  }
});

toolPanelButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (!currentGameState) return;
    lastDrawerTrigger = button;
    const panel = button.dataset.toolPanel;
    if (panel === "character") showCharacterDrawer(button);
    else if (panel === "inventory") showInventoryDialog();
    else if (panel === "assets") showAssetsDrawer(button);
    else if (panel === "relations") showRelationsDrawer(button);
    else showLedgerDrawer(button);
  });
});

statusMoney.addEventListener("click", () => { if (currentGameState) showLedgerDrawer(statusMoney); });
statusNet.addEventListener("click", () => { if (currentGameState) showLedgerDrawer(statusNet); });
stageGoalCard.addEventListener("click", () => { if (currentGameState) showGoalDetails(); });
document.addEventListener("keydown", trapImportantFocus, true);

itemDialog.addEventListener("close", () => {
  if (currentGameState && !eventScreen.hidden) {
    renderEventStats();
    const importantUnresolved = eventResult.hidden && currentEvent && eventDisplayMode(currentEvent) === "important";
    if (eventResult.hidden && currentEvent) renderEvent({ focus: false });
    window.setTimeout(() => {
      if (importantUnresolved) eventTitle.focus({ preventScroll: true });
      else lastDrawerTrigger?.focus({ preventScroll: true });
    }, 0);
  }
  lastDrawerTrigger = null;
});

restartButton.addEventListener("click", () => {
  clearTimeout(childhoodTimer);
  if (itemDialog.open) itemDialog.close();
  currentGameState = null;
  currentEvent = null;
  selectedGender = null;
  selectedIdentityKey = null;
  selectedFamilyId = null;
  selectedAvatar = null;
  genderButtons.forEach((button) => button.setAttribute("aria-pressed", "false"));
  identityCards.forEach((card) => card.setAttribute("aria-pressed", "false"));
  confirmGenderButton.disabled = true;
  confirmIdentityButton.disabled = true;
  genderStatus.textContent = "请选择性别";
  selectionStatus.textContent = "请选择一种身份";
  endingScreen.hidden = true;
  genderScreen.hidden = false;
  document.title = `选择性别｜${GAME_NAME}`;
  genderScreen.querySelector("h2").focus({ preventScroll: true });
});

reselectButton.addEventListener("click", () => {
  openingScreen.hidden = true;
  identityScreen.hidden = false;
  document.title = `选择出身｜${GAME_NAME}`;
  identityScreen.querySelector(`[data-identity="${selectedIdentityKey}"]`).focus({
    preventScroll: true,
  });
});

