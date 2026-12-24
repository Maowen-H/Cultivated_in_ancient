const startButton = document.querySelector("#start-button");
const resumeSaveButton = document.querySelector("#resume-save-button");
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
const statusIdentity = document.querySelector("#status-identity");
const statusAvatar = document.querySelector("#status-avatar");
const statusName = document.querySelector("#status-name");
const statusRole = document.querySelector("#status-role");
const statusReputation = document.querySelector("#status-reputation");
const statusAbilities = document.querySelector("#status-abilities");
const settingsButton = document.querySelector("#settings-button");
const sceneStage = document.querySelector("#scene-stage");
const sceneName = document.querySelector("#scene-name");
const sceneNotice = document.querySelector("#scene-notice");
const sceneFarmStatus = document.querySelector("#scene-farm-status");
const sceneCast = document.querySelector("#scene-cast");
const sceneSpecialArt = document.querySelector("#scene-special-art");
const eventImportantArt = document.querySelector("#event-important-art");
const lifeDashboard = document.querySelector(".life-dashboard");
const lifePage = document.querySelector("#life-page");
const lifePageTitle = document.querySelector("#life-page-title");
const lifePageIcon = document.querySelector("#life-page-icon");
const lifePageContent = document.querySelector("#life-page-content");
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
const endingEyebrow = document.querySelector("#ending-eyebrow");
const endingAvatar = document.querySelector("#ending-avatar");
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
const continueLifeButton = document.querySelector("#continue-life-button");
const endingComingSoon = document.querySelector("#ending-coming-soon");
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
const generalEventPool = [...window.GENERAL_EVENT_POOL, ...(window.ESTABLISHMENT_EVENT_POOL ?? []), ...(window.EXPANSION_EVENT_POOL ?? []), ...(window.WEALTH_EVENTS ?? [])];
const mainlineCatalog = window.MAINLINE_CATALOG;
const allMainlineEvents = [...storyData.eventChains, ...window.ADDITIONAL_MAINLINE_EVENTS];
const socialEngine = window.SocialEngine;
const itemActions = window.ItemActions;
const chapterHookEngine = window.ChapterHook;
const avatarSystem = window.AvatarSystem;
const moneyUtils = window.MoneyUtils;
const platformService = window.PlatformService ?? {
  async init() { return { platform: "web-fallback" }; },
  scheduleAutoSave() {},
  async saveGameState() { return { ok: false, reason: "platform_unavailable" }; },
  calculateFamilyScore() { return 0; },
  LeaderboardService: {
    async submitScore() { return { ok: false, reason: "platform_unavailable" }; },
    async getMyRank() { return { connected: false, rank: null }; },
    async getTopScores() { return { connected: false, scores: [] }; },
  },
  SaveService: { async saveLocal() { return { ok: false, reason: "platform_unavailable" }; } },
};
const progressionData = window.PROGRESSION_DATA;
const progressionEngine = window.ProgressionEngine;
const establishmentEngine = window.EstablishmentEngine;
const establishmentConfig = window.ESTABLISHMENT_CONFIG;
const GAME_NAME = "我在古代当家：从一亩地开始";
const STARTING_AGE = lifeConfig.startingAge;
const DEMO_YEARS = lifeConfig.demoYears;

function isEstablishmentStage() {
  return currentGameState && window.LifeStage.getLifeStage(currentGameState.age) === "establishment";
}

function isExpansionStage() {
  return Boolean(currentGameState?.expansionStarted && currentGameState.demoYear >= EXPANSION_START_YEAR && currentGameState.demoYear <= EXPANSION_END_YEAR);
}

function isAdultEventStage() {
  return isEstablishmentStage() || isExpansionStage();
}

const EXPANSION_START_YEAR = 21;
const EXPANSION_END_YEAR = 64;

function currentStageEndYear() {
  return isExpansionStage() ? EXPANSION_END_YEAR : isEstablishmentStage() ? establishmentConfig.endDemoYear : DEMO_YEARS;
}

function currentStageYearNumber() {
  return isExpansionStage() ? currentGameState.demoYear - EXPANSION_START_YEAR + 1 : isEstablishmentStage() ? currentGameState.demoYear - establishmentConfig.startDemoYear + 1 : currentGameState.demoYear;
}

function currentStageYearCount() {
  return isExpansionStage() ? EXPANSION_END_YEAR - EXPANSION_START_YEAR + 1 : isEstablishmentStage() ? establishmentConfig.endDemoYear - establishmentConfig.startDemoYear + 1 : DEMO_YEARS;
}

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
let activeLifeTab = "life";
const lifeTabScroll = { life: 0, character: 0, inventory: 0, assets: 0, relations: 0, ledger: 0 };
const sceneLabels = { courtyard: "家中庭院", village: "村路", market: "市集", study: "书斋", fields: "田畴" };
const availableSceneArt = Object.freeze({}); // 待确认的场景素材加入这里；缺失时使用代码绘制的简洁占位。
let shownMoneyState = null;
let shownMoneyWen = null;
let moneyFloatTimer = null;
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
  const gender = currentGameState?.gender ?? selectedGender;
  let avatarId = avatar?.id ?? currentGameState?.avatarId;
  if (currentGameState?.gender === gender && !avatarSystem.avatarBelongsToGender(gender, avatarId)) {
    const repaired = avatarSystem.repairAvatarState(currentGameState);
    if (repaired) {
      selectedAvatar = repaired;
      avatarId = repaired.id;
    }
  }
  avatarSystem.render(container, {
    gender,
    avatarId,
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
    identityKey: selectedIdentityKey,
    gender: selectedGender,
    familyId: null,
    surname: "",
    givenName: "",
    name: "",
    avatar: null,
    avatarId: null,
    personalitySeed: `new-${Math.random().toString(36).slice(2)}-${Date.now()}`,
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
    currentLifeStage: "childhood",
    secondStageGoal: null,
    spouseId: null,
    childIds: [],
    householdMemberIds: [],
    marriageMonth: null,
    familyEvents: [],
    expandedAssets: {},
    stage35Summary: null,
    eventChains: {},
    stateVersion: 4,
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
  const gender = currentGameState?.gender ?? selectedGender;
  const currentId = avatarSystem.avatarBelongsToGender(gender, selectedAvatar?.id)
    ? selectedAvatar.id
    : currentGameState?.avatarId;
  const avatar = avatarSystem.randomAvatar(gender, currentId);
  if (!avatar) return null;
  return { ...avatar, path: avatar.src };
}

function replaceCurrentAvatar() {
  const nextAvatar = generateRandomAvatar();
  if (!nextAvatar) return;
  selectedAvatar = nextAvatar;
  currentGameState.avatar = selectedAvatar;
  currentGameState.avatarId = selectedAvatar.id;
  window.PersonalityEngine.migrate(currentGameState);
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
  if (!avatarSystem.avatarBelongsToGender(currentGameState.gender, selectedAvatar?.id)) {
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
      currentGameState.money = moneyUtils.normalizeLiang(startingMoney);
      const [minimumMultiplier, maximumMultiplier] = lifeConfig.startingMoney.targetMultiplierRange;
      const multiplier = minimumMultiplier + Math.random() * (maximumMultiplier - minimumMultiplier);
      currentGameState.stageGoal.targets.money = moneyUtils.normalizeLiang(Math.max(startingMoney + 1, startingMoney * multiplier));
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

let lastRenderedState = null;
let lastRenderedAbilities = {};
let lastRenderedMoneyWen = null;
let lastRenderedReputation = null;
let statusFlashSequence = 0;
function flashStatusValue(field, delta) {
  if (!delta) return;
  const token = String(++statusFlashSequence);
  field.classList.remove("feedback-value--pulse");
  void field.offsetWidth;
  field.classList.add("feedback-value--pulse");
  field.dataset.delta = delta;
  field.dataset.flashToken = token;
  window.setTimeout(() => { if (field.dataset.flashToken === token) { field.classList.remove("feedback-value--pulse"); delete field.dataset.delta; delete field.dataset.flashToken; } }, 1500);
}
function renderStatusAbilities(changed = {}) {
  const stats = ["intellect", "farming", "commerce", "charm", "diligence"];
  for (const stat of stats) {
    const meta = progressionData.abilityMeta[stat];
    if (!meta) continue;
    let entry = statusAbilities.querySelector(`[data-ability="${stat}"]`);
    if (!entry) {
      entry = document.createElement("span");
      entry.className = "status-ability";
      entry.dataset.ability = stat;
      entry.innerHTML = `<span class="status-ability-name"></span><span class="status-ability-track"><i></i></span><strong></strong>`;
      statusAbilities.append(entry);
    }
    const value = Math.max(0, Math.min(100, Number(currentGameState[stat]) || 0));
    entry.querySelector(".status-ability-name").textContent = meta.label;
    entry.querySelector("i").style.width = `${value}%`;
    entry.querySelector("strong").textContent = String(value);
    entry.setAttribute("aria-label", `${meta.label} ${value}/100`);
    const delta = Array.isArray(changed) ? (changed.includes(stat) ? value - (lastRenderedAbilities[stat] ?? value) : null)
      : changed[stat] ?? (lastRenderedAbilities[stat] == null ? null : value - lastRenderedAbilities[stat]);
    if (delta !== null && delta !== undefined && (delta !== 0 || Array.isArray(changed))) {
      entry.classList.remove("status-ability--changed");
      void entry.offsetWidth;
      entry.classList.add("status-ability--changed");
      entry.querySelector(".status-ability-delta")?.remove();
      if (delta) {
        const float = document.createElement("span");
        float.className = `status-ability-delta ${delta > 0 ? "is-positive" : "is-negative"}`;
        float.textContent = `${delta > 0 ? "+" : ""}${delta}`;
        entry.append(float);
        window.setTimeout(() => float.remove(), 1450);
      }
      window.setTimeout(() => entry.classList.remove("status-ability--changed"), 1600);
    }
    lastRenderedAbilities[stat] = value;
  }
}

function sceneForEvent(event) {
  if (sceneLabels[event?.scene]) return event.scene;
  const text = [event?.category, event?.title, ...(event?.tags ?? [])].join(" ");
  if (/市集|交易|商|货|买卖|铺/.test(text)) return "market";
  if (/求学|先生|书|考试|账|研究|信/.test(text)) return "study";
  if (/务农|田|收成|农事|灌溉/.test(text)) return "fields";
  if (/出行|远行|偶遇|村|旅|路/.test(text)) return "village";
  return "courtyard";
}

function renderScene(event) {
  const scene = sceneForEvent(event);
  sceneStage.dataset.scene = scene;
  sceneName.textContent = sceneLabels[scene];
  const illustration = availableSceneArt[event?.illustrationId] ?? null;
  const isImportant = eventDisplayMode(event) === "important";
  sceneSpecialArt.hidden = !illustration || isImportant;
  eventImportantArt.hidden = !illustration || !isImportant;
  if (illustration) {
    if (isImportant) eventImportantArt.src = illustration;
    else sceneSpecialArt.src = illustration;
    eventImportantArt.alt = `${event.title}插画`;
  }
  sceneCast.replaceChildren();
  const actorId = event?.selectedActorId ?? event?.personProfileId ?? event?.schedulerMeta?.participantId;
  const actor = actorId && actorId !== "protagonist"
    ? currentGameState.householdMembers?.[actorId] ?? currentGameState.socialPeople?.[actorId] : null;
  for (const person of [{ ...currentGameState, label: currentGameState.name }, ...(actor ? [{ ...actor, label: actor.name }] : [])]) {
    const card = document.createElement("span"); card.className = "scene-person";
    const portrait = document.createElement("span"); portrait.className = "scene-person-avatar";
    avatarSystem.render(portrait, { gender: person.gender, avatarId: person.avatarId, age: person.age, fallbackText: person.label?.slice(0, 1) ?? "人" });
    const label = document.createElement("small"); label.textContent = person.label;
    card.append(portrait, label); sceneCast.append(card);
  }
  updateSceneNotice();
}

sceneSpecialArt.addEventListener("error", () => { sceneSpecialArt.hidden = true; });
eventImportantArt.addEventListener("error", () => { eventImportantArt.hidden = true; });

function updateSceneNotice() {
  if (!currentGameState?.economy || eventScreen.hidden) return;
  window.NotificationEngine.sync(currentGameState);
  const marketCount = economyEngine.availableMarketOffers(currentGameState, economyConfig).length + (currentGameState.economy.market.active ? window.FarmEngine.marketActivity(currentGameState) : 0);
  const completed = Object.values(currentGameState.constructionProjects ?? {}).find(project => project.status === "complete" && Date.now() - (project.completedAt ?? 0) < 10 * 60 * 1000);
  sceneNotice.hidden = !marketCount && !completed;
  sceneNotice.textContent = marketCount ? `市集开放 · ${marketCount}项` : completed ? "住宅施工完成" : "";
  if (marketCount && window.NotificationEngine.active(currentGameState, "market").length) sceneNotice.append(notificationBadge(1));
  sceneNotice.onclick = marketCount ? () => showMarketDrawer() : completed ? () => showResidenceDetail() : null;
}
function updateFarmSceneStatus() {
  if (!currentGameState?.economy || eventScreen.hidden) return;
  const status = window.FarmEngine.statusSummary(currentGameState);
  sceneFarmStatus.hidden = !status;
  if (!status) { sceneFarmStatus.onclick = null; return; }
  sceneFarmStatus.dataset.kind = status.kind;
  sceneFarmStatus.textContent = status.label;
  sceneFarmStatus.setAttribute("aria-label", `田产：${status.label}，点击查看`);
  sceneFarmStatus.onclick = () => showFarmlandDrawer(status.targetId);
}

function notificationBadge(count) {
  const badge = document.createElement('span');
  badge.className = 'game-notification-dot';
  badge.setAttribute('aria-label', `${count}条待处理提醒`);
  if (count > 1) badge.textContent = String(Math.min(count, 9));
  return badge;
}
function updateNotificationUI() {
  if (!currentGameState?.economy) return;
  window.NotificationEngine.sync(currentGameState);
  const counts = {
    life: window.NotificationEngine.active(currentGameState, 'life').length,
    assets: window.NotificationEngine.active(currentGameState).filter(n => ['asset', 'project'].includes(n.type)).length,
    relations: window.NotificationEngine.active(currentGameState).filter(n => ['child', 'relation'].includes(n.type)).length,
  };
  for (const button of toolPanelButtons) {
    button.querySelector('.game-notification-dot')?.remove();
    const count = counts[button.dataset.toolPanel] ?? 0;
    if (count) button.append(notificationBadge(count));
  }
}
function clearNotifications(type, id) {
  window.NotificationEngine.clear(currentGameState, n => n.type === type && n.objectId === id);
  updateNotificationUI();
  platformService.scheduleAutoSave(currentGameState, 'notification_viewed');
}
function showYearTransition() {
  const overlay = document.querySelector('#year-transition');
  const state = currentGameState;
  const children = Object.values(state.householdMembers ?? {}).filter(m => m.role === 'child' && m.age < 18).length;
  const market = economyEngine.availableMarketOffers(state, economyConfig).length;
  const pending = (state.eventSchedule?.stageQueue?.length ?? 0) + (state.socialState?.pendingMatchmakerInquiry?.filter(x => !x.delivered).length ?? 0);
  overlay.replaceChildren();
  const heading = document.createElement('strong'); heading.textContent = `第${state.demoYear}年 · ${state.age}岁`;
  const body = document.createElement('span');
  body.textContent = `${window.LifeStage.getStageDefinition(state.age).label}${market ? ' · 🏮 今年的市集已经开张' : ''}${children ? ` · ♡ ${children}名孩子可互动` : ''}${pending ? ' · ✉ 有重要事情待处理' : ''}`;
  overlay.append(heading, body); overlay.hidden = false;
  const close = () => { overlay.hidden = true; overlay.onclick = null; };
  overlay.onclick = close;
  window.setTimeout(close, 1300);
}
function renderEventStats() {
  if (lastRenderedState !== currentGameState) {
    lastRenderedState = currentGameState;
    lastRenderedAbilities = {};
    lastRenderedMoneyWen = null;
    lastRenderedReputation = null;
  }
  updateNotificationUI();
  updateFarmSceneStatus();
  Object.entries(eventStatFields).forEach(([stat, field]) => {
    if (field) field.textContent = stat === "money"
      ? `${formatLiang(currentGameState[stat])} 两`
      : currentGameState[stat] ?? 0;
  });
  statusAge.textContent = `${currentGameState.age}岁`;
  statusName.textContent = currentGameState.name;
  statusRole.textContent = [currentGameState.careerId ? currentGameState.careerIdentity : null, currentGameState.examProgress?.rank].filter(Boolean).join(" · ") || currentGameState.identity;
  statusReputation.textContent = `名望 ${currentGameState.reputation ?? 0}`;
  if (lastRenderedMoneyWen !== null) {
    const moneyChange = currentGameState.moneyWen - lastRenderedMoneyWen;
    if (moneyChange) flashStatusValue(statusMoney, `${moneyChange > 0 ? "+" : "-"}${formatWen(Math.abs(moneyChange))}`);
  }
  if (lastRenderedReputation !== null) {
    const reputationChange = (currentGameState.reputation ?? 0) - lastRenderedReputation;
    if (reputationChange) flashStatusValue(statusReputation, `${reputationChange > 0 ? "+" : ""}${reputationChange}`);
  }
  lastRenderedMoneyWen = currentGameState.moneyWen;
  lastRenderedReputation = currentGameState.reputation ?? 0;
  avatarSystem.render(statusAvatar, { gender: currentGameState.gender, avatarId: currentGameState.avatarId, age: currentGameState.age, fallbackText: currentGameState.name?.slice(0, 1) ?? "人" });
  avatarSystem.preloadNextStage(currentGameState.gender, currentGameState.avatarId, currentGameState.age);
  renderStatusAbilities();
  statusFocus.textContent = focusLabels[currentGameState.annualFocus] ?? "尚未选择";
  statusIdentity.hidden = !currentGameState.careerId && !currentGameState.examProgress?.rank;
  statusIdentity.textContent = [currentGameState.careerId ? `职业：${currentGameState.careerIdentity}` : null,currentGameState.examProgress?.rank ? `功名：${currentGameState.examProgress.rank}` : null].filter(Boolean).join(" · ");
  renderStageGoal();
  renderLedger();
  renderEconomy();
}

function getGameContext() {
  return { identityKey: selectedIdentityKey ?? currentGameState?.identityKey ?? null };
}

function formatWen(value, showSign = false) {
  return moneyUtils.formatWen(value, { signed: showSign });
}

function formatLiang(value) {
  return moneyUtils.formatLiang(value);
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
    const healthLabel = economyEngine.memberHealthLabel(member);
    const diseaseText = member.disease
      ? `${healthLabel}：${member.disease.name}，预计还需 ${member.disease.remainingMonths} 个月`
      : healthLabel;
    const childStageLabels={infant:"婴幼儿",earlyChildhood:"幼童",childhood:"童年",youth:"少年",adult:"已成年"};
    const stageText = member.role === "child" ? ` · ${member.age}岁 · ${childStageLabels[member.stage]??"成长中"}` : member.age !== undefined ? ` · ${member.age}岁` : "";
    const occupationText = member.occupation ? ` · ${member.occupation}` : "";
    const details = document.createElement("div");
    details.innerHTML = `<strong>${escapeHtml(member.name)} · ${escapeHtml(member.relation)}${escapeHtml(stageText)}</strong><p>${escapeHtml(diseaseText)}${escapeHtml(occupationText)}</p><small>基础收入 ${formatWen(member.baseMonthlyIncome)} · 生活支出 ${formatWen(member.baseMonthlyExpense)}</small>`;
    if (member.avatarId && member.gender) {
      const portrait = document.createElement("div");
      portrait.className = "household-avatar";
      avatarSystem.render(portrait, { gender: member.gender, avatarId: member.avatarId, age: member.age, fallbackText: member.name.slice(-1) });
      card.append(portrait);
    }
    card.append(details);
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
    const income = asset.type==='house'?'自住，不产生租金':window.AssetEngine.preview(asset);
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
  const offers = economyEngine.availableMarketOffers(currentGameState, economyConfig);
  marketPanelContainer.hidden = offers.length === 0;
  if (!offers.length) return;
  offers.forEach((offer) => {
    const entry = document.createElement("article");
    entry.className = "market-offer";
    const monthsLeft = Math.max(1, offer.expiresAt - currentGameState.economy.calendar.monthsElapsed);
    const typeLabels = { consumable: "消耗品", durable: "耐用品", upgrade: "家业升级", unique: "独有物品", investment: "投资机会", asset: "家庭资产" };
    entry.innerHTML = `<div><strong>${offer.name}</strong><small>${typeLabels[offer.purchaseType]} · 约保留 ${monthsLeft} 个月</small></div>`;
    entry.append(makeEconomyButton(`查看并购买 · ${formatWen(economyEngine.offerQuote(currentGameState,offer,economyConfig))}`, () => showMarketDrawer(), false));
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
  if (shownMoneyState === currentGameState && shownMoneyWen !== null && currentGameState.moneyWen > shownMoneyWen) {
    statusMoney.dataset.delta = `+${formatWen(currentGameState.moneyWen - shownMoneyWen)}`;
    statusMoney.classList.remove("status-money--gain");
    void statusMoney.offsetWidth;
    statusMoney.classList.add("status-money--gain");
    window.clearTimeout(moneyFloatTimer);
    moneyFloatTimer = window.setTimeout(() => statusMoney.classList.remove("status-money--gain"), 1300);
  }
  shownMoneyState = currentGameState;
  shownMoneyWen = currentGameState.moneyWen;
  statusNet.textContent = `预计结余 ${formatWen(forecast.net, true)}`;
  statusNet.classList.toggle("negative", forecast.net < 0);
  const activeRumors = economyEngine.visibleRumors(currentGameState).filter((rumor) => !rumor.revealed);
  const yearNet = currentGameState.economy.ledger
    .filter((entry) => entry.year === currentGameState.demoYear)
    .reduce((sum, entry) => sum + (entry.net ?? 0), 0);
  householdSummary.textContent = `${Object.keys(currentGameState.householdMembers).length} 人`;
  assetSummary.textContent = Object.values(currentGameState.assets).map((asset) => `${asset.name}·${asset.status}`).join("、");
  rumorSummary.textContent = activeRumors.length ? `${activeRumors.length} 条待观察` : "暂无未决传闻";
  const availableOffers = economyEngine.availableMarketOffers(currentGameState, economyConfig);
  const marketNow=currentGameState.economy.calendar.monthsElapsed;
  const unexpired=currentGameState.economy.market.offers.filter(offer=>offer.expiresAt>marketNow);
  marketSummary.textContent = availableOffers.length ? `${availableOffers.length} 项机会`
    : currentGameState.economy.market.active&&unexpired.length&&unexpired.every(offer=>(offer.stock??1)<=0) ? '本次市集已售罄' : '暂无可购机会';
  updateSceneNotice();
  yearNetSummary.textContent = formatWen(yearNet, true);
  yearNetSummary.className = yearNet < 0 ? "negative" : "positive";
  renderHousehold();
  renderEconomyLedger();
}

function advanceEconomyMonths(months) {
  const previousAge = currentGameState.age;
  const summary = economyEngine.advanceMonths(currentGameState, months, economyConfig);
  socialEngine.advanceTime(currentGameState);
  const delayedNotices = eventScheduler.resolveDueConsequences(currentGameState, engine, characterData);
  const careerNotices = window.CareerEngine.resolveDue(currentGameState);
  // 无需玩家决策的旧事回响随月度反馈呈现，避免重复确认卡。
  const notices = [...currentGameState.economy.notices.splice(0), ...delayedNotices, ...careerNotices, ...window.MilestoneEngine.check(currentGameState)];
  const noticeText = notices.length ? ` ${notices.join(" ")}` : "";
  showEconomyMessage(`过去 ${months} 个月，家庭结余共${summary.net >= 0 ? "增加" : "减少"} ${formatWen(Math.abs(summary.net))}。${noticeText}`);
  if (summary.net > 0) playSoundEffect(coinAudio);
  if (summary.net < -5000) playSoundEffect(expenseAudio);
  if (currentGameState.householdMembers.protagonist.disease) playSoundEffect(warningAudio);
  if (currentGameState.age !== previousAge) platformService.scheduleAutoSave(currentGameState, "age_changed");
  return summary;
}

function getGoalConfig() {
  return storyData.goals.find((goal) => goal.id === currentGameState.stageGoal?.id);
}

function renderStageGoal() {
  if (isExpansionStage()) {
    const achievements = currentGameState.careerAchievements?.length ?? 0;
    stageGoalTitle.textContent = '兴业与守成 · 人生积累';
    stageGoalBar.style.width = `${Math.round(currentStageYearNumber() / currentStageYearCount() * 100)}%`;
    stageGoalProgress.textContent = `${currentGameState.age}岁 · 代表成果${achievements}项 · 当前${currentGameState.careerIdentity ?? '自由经营'}`;
    annualGoalCard.hidden = true;
    return;
  }
  if (isEstablishmentStage() && currentGameState.secondStageGoal) {
    const goal = currentGameState.secondStageGoal;
    const wasCompleted = goal.completed;
    const percent = establishmentEngine.goalPercent(currentGameState);
    stageGoalTitle.textContent = `${goal.icon} ${goal.title}`;
    stageGoalBar.style.width = `${percent}%`;
    stageGoalProgress.textContent = goal.completed
      ? "已达成 · 仍可继续发展其他方向"
      : `进度 ${percent}% · 剩余 ${Math.max(0, establishmentConfig.endDemoYear - currentGameState.demoYear + 1)} 年`;
    if (!wasCompleted && goal.completed) platformService.scheduleAutoSave(currentGameState, "long_goal_completed");
    const annual = currentGameState.annualGoal;
    annualGoalCard.hidden = !annual;
    if (annual) {
      progressionEngine.updateAnnualGoal(currentGameState);
      annualGoalTitle.textContent = `${annual.icon} ${annual.title}`;
      annualGoalProgress.textContent = annual.completed ? "已完成 · 岁末将出现奖励" : `${statLabels[annual.stat]} ${currentGameState[annual.stat]}/${annual.target} · 相关事件 ${annual.relevantEvents}/${annual.requiredEvents}`;
    }
    return;
  }
  const goal = getGoalConfig();
  if (!goal) return;
  const wasCompleted = Boolean(currentGameState.stageGoal.completed);
  engine.evaluateGoal(goal, currentGameState, getGameContext());
  if (!wasCompleted && currentGameState.stageGoal.completed) {
    platformService.scheduleAutoSave(currentGameState, "long_goal_completed");
  }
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
  if (isExpansionStage()) {
    openToolDrawer('36—79岁人生积累', currentGameState.careerIdentity ?? '自由经营', stageGoalCard);
    itemDialogContent.append(drawerSection('任职与成果', [
      `当前职业：${currentGameState.careerIdentity ?? '尚未任职'}`,
      ...((currentGameState.careerAchievements ?? []).map(entry => `${entry.age}岁 · ${entry.title}`)),
    ], '仍可继续积累经历'));
    return;
  }
  if (isEstablishmentStage() && currentGameState.secondStageGoal) {
    const goal = currentGameState.secondStageGoal;
    openToolDrawer("22—35岁阶段目标", goal.title, stageGoalCard);
    itemDialogContent.append(
      drawerSection("当前进度", [`${goal.progress}/${goal.target}`, `综合进度：${establishmentEngine.goalPercent(currentGameState)}%`, `状态：${goal.completed ? "已有阶段成果" : "仍可继续推进"}`], "暂无进度"),
      drawerSection("目标来由", [goal.text, `来源：21岁剧情钩子与本局实际经历（${goal.sourceHookId ?? "综合判断"}）`], "目标不限制其他道路。"),
    );
    return;
  }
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

function buildSecondStageGoalRewardEvent() {
  const goal = currentGameState.secondStageGoal;
  if (!goal || !goal.completed || currentGameState.flags[`second-stage-reward:${goal.id}`]) return null;
  const rewards = {
    "study-career": { text: "先生认可了你这些年的积累，写下一封可在往后使用的荐书。", effects: { stats: { intellect: 2 }, addItems: [{ id: "stage-two-recommendation", label: "立业荐书", important: true }] } },
    "trade-business": { text: "熟识的货商愿意优先把一处铺面机会留给你。", effects: { stats: { commerce: 2 } }, action: { type: "annual-reward-market", catalogId: "shop-offer" } },
    "land-estate": { text: "邻村田主听说你经营稳妥，愿意优先与你谈一亩田。", effects: { stats: { farming: 2 } }, action: { type: "annual-reward-market", catalogId: "field-offer" } },
    "family-home": { text: "这些年共同承担的家事，让家人和亲友更愿意在难处时彼此照应。", effects: { stats: { charm: 2, reputation: 1 } } },
    "family-secret": { text: "整理旧物时，你找到一封能继续追查家族旧事的残缺家书。", effects: { addItems: [{ id: "stage-two-family-letter", label: "残缺家书", important: true }] } },
    "reputation-network": { text: "乡里愿意把更重要的消息和机会先来问你。", effects: { stats: { reputation: 2, connections: 1 } } },
  };
  const reward = rewards[goal.id];
  if (!reward) return null;
  currentGameState.flags[`second-stage-reward:${goal.id}`] = true;
  return {
    id: `second-stage-reward-${goal.id}`, category: "阶段目标奖励", title: `${goal.icon} ${goal.title}有了回响`,
    description: reward.text, displayMode: "important",
    options: [{ id: "accept-second-stage-reward", label: "接下这份成果", result: "这份成果已经写入家业与经历。", effects: reward.effects, specialAction: reward.action }],
    schedulerMeta: { type: "system", primaryTag: "奖励", variantId: goal.id, participant: null },
  };
}

function buildLongGoalOpportunityEvent() {
  const goal = getGoalConfig();
  if (goal?.id !== "redeem-ancestral-home" || !currentGameState.stageGoal.completed || currentGameState.flags["ancestral-home-redeemed"]) return null;
  if (currentGameState.stageGoal.opportunityPresentedYear === currentGameState.demoYear) return null;
  currentGameState.stageGoal.opportunityPresentedYear = currentGameState.demoYear;
  const targetWen = currentGameState.stageGoal.assetPriceWen ?? moneyUtils.liangToWen(currentGameState.stageGoal.targets.money);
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
  seed: "种子", tool: "农具", craft: "手工作品", special: "剧情物品",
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
  const milestoneNotices = window.MilestoneEngine.check(currentGameState);
  itemDialogContent.replaceChildren();
  const note = document.createElement("p");
  note.className = "item-action-note";
  note.textContent = [message, ...milestoneNotices].join(" ");
  itemDialogContent.append(note, makeItemDialogButton(returnToItem ? "返回物品" : "返回行囊", () => {
    if (returnToItem) showItemDetail(returnToItem);
    else showInventoryDialog();
  }));
  renderEventStats();
}

function showGiftView(item) {
  const known = socialEngine.knownPeople(currentGameState);
  const children = (currentGameState.childIds ?? []).map((id) => currentGameState.householdMembers[id]).filter(Boolean);
  itemDialogCategory.textContent = "赠送物品";
  itemDialogTitle.textContent = item.name;
  itemDialogContent.replaceChildren();
  const wrap = document.createElement("div");
  wrap.className = "item-subview";
  const text = document.createElement("p");
  text.textContent = known.length || children.length ? "选择一位熟人或家人。礼物的反应会记在共同经历里。" : "目前还没有可以接受礼物的人。";
  wrap.append(text);
  if (known.length || children.length) {
    const select = document.createElement("select");
    select.setAttribute("aria-label", "赠送对象");
    known.forEach(({ person, relation }) => {
      const option = document.createElement("option");
      option.value = person.id;
      option.textContent = `${person.name} · ${relation.relationStage} · ${person.occupation}`;
      select.append(option);
    });
    children.forEach((child) => {
      const option = document.createElement("option");
      option.value = child.id;
      option.textContent = `${child.name} · 子女 · ${child.age}岁`;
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
  const average = item.averagePurchaseWen;
  quantityLabel.textContent = `当前数量 ${item.quantity} · 历史平均购买价 ${average != null ? formatWen(average) : "剧情获得或无购买成本"} · 当前出售价 ${formatWen(unitPrice)} · 每件预计${average == null ? "盈亏未知" : `盈亏 ${formatWen(unitPrice - average, true)}`}`;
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
    if (result.ok) { clearNotifications("market", "market"); playSoundEffect(coinAudio); }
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
  if (current.usable) actions.append(makeItemDialogButton(current.category === "special"
    ? currentGameState.researchProgress?.[current.id]?.resolved ? "已完成" : currentGameState.researchProgress?.[current.id]?.researchStage ? "继续追查" : "研究"
    : "使用", () => {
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
  itemDialog.dataset.dirty = "false";
  const inventory = itemActions.inventory(currentGameState);
  const farm = window.FarmEngine.migrate(currentGameState);
  itemDialogCategory.textContent = "随身与家用物品";
  itemDialogTitle.textContent = "行囊";
  itemDialogContent.replaceChildren();
  if (!inventory.length && !Object.values(farm.seeds).some(n => n > 0) && !Object.values(farm.harvestInventory).some(stock => stock.quantity > 0)) {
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
      description.textContent = `${item.description} · ${item.averagePurchaseWen != null ? `平均购买价 ${formatWen(item.averagePurchaseWen)}` : "剧情获得或无购买成本"}`;
      text.append(title, description);
      entry.append(icon, text, makeItemDialogButton("查看", () => showItemDetail(item), "small-button"));
      itemDialogContent.append(entry);
    });
  }
  for (const [id, quantity] of Object.entries(farm.seeds)) if (quantity > 0) {
    const crop = window.FarmEngine.crops[id];
    const card = drawerSection(`${crop.icon} ${crop.name}种子 ×${quantity}`, [`来源：${farm.seedSources?.[id] ?? '市集或剧情'} · 平均种子成本 ${formatWen(farm.seedCostWen?.[id] ?? 0)} · ${crop.months}个月成熟`], '');
    card.append(makeItemDialogButton('去播种', () => showSeedSowView(id), 'primary-button'));
    itemDialogContent.append(card);
  }
  for (const [id, stock] of Object.entries(farm.harvestInventory)) if (stock.quantity > 0) {
    const crop = window.FarmEngine.crops[id];
    itemDialogContent.append(drawerSection(`${crop.icon} ${crop.name} ×${stock.quantity}`, [`来源：自家田地收获 · 累计种植成本 ${formatWen(stock.totalCostWen)} · 仅在市集开放时出售`], ''));
  }
  if (!itemDialog.open) itemDialog.showModal();
}

function showSeedSowView(cropId) {
  const crop = window.FarmEngine.crops[cropId];
  const state = currentGameState;
  if (!crop) return showInventoryDialog();
  openToolDrawer('行囊种子', `播种${crop.name}`);
  const free = window.FarmEngine.available(state);
  const totalLand = window.FarmEngine.owned(state) + window.FarmEngine.leased(state);
  const stock = window.FarmEngine.migrate(state).seeds[cropId] ?? 0;
  itemDialogContent.append(drawerSection('播种准备', [`种子 ${stock}份 · 空闲田地 ${free}亩`, `每亩使用1份种子 · 约${crop.months}个月成熟`, `最晚需在租约到期前成熟`], ''));
  if (!free) {
    itemDialogContent.append(drawerSection(totalLand ? '田地暂已占用' : '尚无田地', [totalLand ? '请先在田产查看生长或收获，也可以添置田地。' : '可前往田产购买或租赁，取得耕种地块。'], ''));
    itemDialogContent.append(makeItemDialogButton(totalLand ? '去田产查看' : '去田产获取田地', showFarmlandDrawer, 'primary-button'));
  } else {
    const count = document.createElement('input'); count.type = 'number'; count.min = '1'; count.max = String(Math.min(free, stock)); count.step = '1'; count.value = '1'; count.inputMode = 'numeric'; count.setAttribute('aria-label', `${crop.name}播种亩数`);
    const note = document.createElement('small'); const update = () => { const acres = Number(count.value) || 0; note.textContent = `播种 ${acres}亩 · 使用 ${acres}份种子`; }; count.addEventListener('input', update); update();
    const button = makeItemDialogButton('确认播种', () => {
      if (button.disabled) return; button.disabled = true;
      const result = window.FarmEngine.sow(state, cropId, Number(count.value));
      if (result.ok) { platformService.scheduleAutoSave(state, 'farm_sow'); renderEventStats(); showFarmlandDrawer(); showDrawerFeedback(result.message, itemDialogContent, 'success'); }
      else { button.disabled = false; showDrawerFeedback(result.message, itemDialogContent, 'error'); }
    }, 'primary-button');
    itemDialogContent.append(count, note, button);
  }
  itemDialogContent.append(makeItemDialogButton('取消并返回行囊', showInventoryDialog, 'secondary-button'));
}

function openToolDrawer(category, title, trigger = null) {
  window.GameDiagnostics?.record('drawer-open', currentGameState, { page: title });
  itemDialog.dataset.dirty = "false";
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
  identity.textContent = `${currentGameState.age}岁 · ${currentGameState.identity}${isAdultEventStage() ? " · 随经历发展" : ` · 年度重心：${focusLabels[currentGameState.annualFocus] ?? "尚未选择"}`}`;
  const members = Object.values(currentGameState.householdMembers).map((member) => `${member.name} · ${member.relation} · ${economyEngine.memberHealthLabel(member)}`);
  const experiences = currentGameState.experiences.slice(-5).map((entry) => entry.label);
  const standing=[`出身：${currentGameState.identity}`,`功名：${currentGameState.examProgress?.rank ?? "未取得"}`,`职业：${currentGameState.careerId ? currentGameState.careerIdentity : "尚未任职"}`,...(currentGameState.careerHistory??[]).slice(-2).map(entry=>`${entry.age}岁正式担任${entry.name} · ${entry.source}`),...(currentGameState.examHistory??[]).slice(-2).map(entry=>`${entry.age}岁通过${entry.source}，取得${entry.rank}`),...(currentGameState.unlockedTitles??[]).map(title=>`称号：${title}`)];
  itemDialogContent.append(portrait, identity, drawerSection("身份与职业",standing,"尚未记录"), drawerSection("人物性格", [`已知性格 ${currentGameState.revealedPersonalityTraits?.length ?? 0}/6`, ...(currentGameState.revealedPersonalityTraits ?? [])], "仍在认识自己"), abilityDrawerSection(), drawerSection("家庭成员", members, "暂无家庭成员"), drawerSection("近期经历", experiences, "暂无重要经历"));
  if (isAdultEventStage()) {
    const tendency = window.FamilyLife.leadingTendency(currentGameState);
    if (tendency) itemDialogContent.append(drawerSection("近年倾向", [`近几年，家中渐以${tendency}为重。`], ""));
  }
  if (currentGameState.unlockedTitles?.length) itemDialogContent.append(drawerSection("身份与称号", currentGameState.unlockedTitles, ""));
  if (currentGameState.careerId && currentGameState.age >= 15) {
    itemDialogContent.append(makeItemDialogButton("辞去当前职业", () => {
      if (!window.confirm(`辞去${currentGameState.careerIdentity}？之后仍可经营现有产业。`)) return;
      const notices = window.CareerEngine.applyAction(currentGameState, { type: "career-resign" });
      renderEventStats();
      showCharacterDrawer(trigger);
      if (notices.length) itemDialogContent.prepend(drawerSection("任职变动", notices, ""));
      platformService.scheduleAutoSave(currentGameState, "career_resign");
    }));
    if (currentGameState.age >= 60) itemDialogContent.append(makeItemDialogButton("正式退休", () => {
      if (!window.confirm(`从${currentGameState.careerIdentity}退休？普通工作保底将停止。`)) return;
      const notices = window.CareerEngine.applyAction(currentGameState, { type: "career-retire" });
      renderEventStats();
      showCharacterDrawer(trigger);
      itemDialogContent.prepend(drawerSection("任职变动", notices, ""));
      platformService.scheduleAutoSave(currentGameState, "career_retire");
    }));
  }
}

function appendAssetOverview(target, { includeProjects = true } = {}) {
  const state = currentGameState;
  const assets = Object.values(state.assets ?? {});
  const house = window.AssetEngine.houseInfo(state);
  const construction = window.AssetEngine.activeProject(state);
  target.append(primaryPageCard(state.assets.home?.name ?? house.name,
    [`自住住宅 · Lv.${house.level} · 入住 ${house.occupants}/${house.capacity} 人`,
      `维护 ${formatWen(house.maintenance)}/月${construction ? " · 正在施工" : ""}`],
    "管理住宅", () => showResidenceDetail()));
  const fields = assets.filter((asset) => asset.type === "field");
  const farmIncome = fields.reduce((sum, asset) => sum + window.AssetEngine.incomeBase(asset), 0);
  const farmMaintenance = fields.reduce((sum, asset) => sum + (asset.maintenance ?? 0), 0);
  const farm = window.FarmEngine.migrate(state);
  const lease = window.FarmEngine.activeLeases(state);
  const occupied = farm.batches.filter(batch => !batch.harvested).reduce((sum, batch) => sum + batch.acres, 0);
  const landCard = primaryPageCard("田产", [
    `自有 ${window.FarmEngine.owned(state)}亩 · 租赁 ${window.FarmEngine.leased(state)}亩 · 耕种 ${occupied}亩 · 空闲 ${window.FarmEngine.available(state)}亩`,
    lease.length ? lease.map(entry => `租田${entry.acres}亩 · 剩余${Math.floor((entry.endMonth - state.economy.calendar.monthsElapsed) / 12)}年${(entry.endMonth - state.economy.calendar.monthsElapsed) % 12}个月`).join('；') : `托管田地预计季度收益 ${formatWen(farmIncome)} · 维护 ${formatWen(farmMaintenance)}/月`,
  ], "进入田产与耕种", () => showFarmlandDrawer());
  if (window.NotificationEngine.active(state, 'asset', 'farmland').length || window.FarmEngine.activeLeases(state).some(entry => window.NotificationEngine.active(state, 'asset', entry.id).length)) landCard.append(notificationBadge(1));
  target.append(landCard);
  const enterpriseTypes = ["shop", "workshop", "rental", "warehouse"];
  const enterpriseNames = { shop: "店铺", workshop: "作坊", rental: "出租小院", warehouse: "仓库" };
  const industryLines = [];
  for (const type of enterpriseTypes) {
    const group = assets.filter((asset) => asset.type === type);
    if (!group.length) continue;
    const income = group.reduce((sum, asset) => sum + (asset.incomeCycle === "quarterly" ? Math.round(window.AssetEngine.incomeBase(asset) / 3) : window.AssetEngine.incomeBase(asset)), 0);
    const maintenance = group.reduce((sum, asset) => sum + (asset.maintenance ?? 0), 0);
    const abnormal = group.filter((asset) => !["良好", "尚可", "active"].includes(asset.status)).length;
    industryLines.push(`${enterpriseNames[type]} ${group.length}处 · 预计月净收益 ${formatWen(income - maintenance)} · 异常 ${abnormal}处`);
  }
  target.append(primaryPageCard("产业", industryLines.length ? industryLines : ["暂无店铺、作坊或出租产业"],
    industryLines.length ? "查看全部" : null, industryLines.length ? showIndustryOverview : null));
  const longProjects = window.LongProjectEngine?.list(state) ?? [];
  const investments = state.economy?.pendingInvestments ?? [];
  if (includeProjects) target.append(primaryPageCard("经营项目", [
    `长期合作 ${longProjects.filter((project) => project.status !== "completed").length}项 · 短期投资 ${investments.filter((entry) => !entry.resolved).length}项`,
  ], "查看项目记录", () => showAssetsDrawer()));
}

function showHarvestDrawer(batchId) {
  const state = currentGameState;
  const batch = window.FarmEngine.migrate(state).batches.find(entry => entry.id === batchId);
  const situation = window.FarmEngine.harvestEncounter(state, batchId);
  if (!situation || !batch) { showFarmlandDrawer(); return; }
  const settle = (method, button) => {
    if (button?.disabled) return;
    if (button) button.disabled = true;
    const result = window.FarmEngine.settleHarvest(state, batchId, method);
    window.GameDiagnostics?.record('harvest', state, { batchId, choice: method, success: result.ok });
    if (result.ok) { platformService.scheduleAutoSave(state, 'farm_harvest'); renderEventStats(); }
    showFarmlandDrawer();
    showDrawerFeedback(result.message, itemDialogContent, result.ok ? 'success' : 'error');
  };
  if (situation === 'ordinary') { settle('normal'); return; }
  platformService.scheduleAutoSave(state, 'farm_harvest_scene');
  const descriptions = { bumper: '这一批作物长得格外饱满，收割时节到了。', storm: '乌云压到田边，眼看一场暴雨就要落下。', birds: '鸟兽正盯着熟透的作物，得尽快动手。', neighbors: '邻里经过田头，愿意搭把手。', quality: '这一批作物品相出众，值得仔细收下。' };
  openToolDrawer('田产', `${window.FarmEngine.crops[batch.cropId].name}收获`);
  itemDialogContent.append(drawerSection('收获情境', [descriptions[situation]], '田里已成熟'));
  for (const [method, label] of [['self', '亲自组织收割'], ['hire', `雇人抢收 · ${formatWen(300)}`], ['neighbors', '请邻里搭把手'], ['normal', '照常收割']]) {
    const button = makeItemDialogButton(label, () => settle(method, button), method === 'normal' ? 'secondary-button' : 'primary-button');
    itemDialogContent.append(button);
  }
  itemDialogContent.append(makeItemDialogButton('暂不收割', showFarmlandDrawer, 'secondary-button'));
}

function showFarmlandDrawer(targetId = null) {
  if (typeof targetId !== "string") targetId = null;
  const state = currentGameState, farm = window.FarmEngine.migrate(state), now = state.economy.calendar.monthsElapsed;
  openToolDrawer('家业详情', '田产与耕种');
  const fields = Object.values(state.assets ?? {}).filter(asset => asset.type === 'field');
  const owned = window.FarmEngine.owned(state), leased = window.FarmEngine.leased(state);
  const occupied = farm.batches.filter(batch => !batch.harvested).reduce((sum, batch) => sum + batch.acres, 0);
  itemDialogContent.append(drawerSection('田产总览', [
    `自有${owned}亩 · 租赁${leased}亩 · 耕种${occupied}亩 · 空闲${window.FarmEngine.available(state)}亩`,
    `历史购置成本 ${formatWen(fields.reduce((sum, asset) => sum + (asset.acquisitionCost ?? 0), 0))}`,
    ...window.FarmEngine.activeLeases(state).map(entry => `租田${entry.acres}亩 · 剩余${Math.floor((entry.endMonth - now) / 12)}年${(entry.endMonth - now) % 12}个月`),
  ], '目前没有田地'));
  const plots = document.createElement('section'); plots.className = 'farm-plots';
  const title = document.createElement('h3'); title.textContent = '种植批次'; plots.append(title);
  const active = farm.batches.filter(batch => !batch.harvested);
  if (window.FarmEngine.available(state) > 0) { const idle = document.createElement("article"); idle.className = "farm-plot farm-plot--idle"; idle.textContent = `🌱 空闲田地 ${window.FarmEngine.available(state)}亩 · 可以播种`; plots.append(idle); }
  if (!active.length && !window.FarmEngine.available(state)) { const empty = document.createElement("p"); empty.textContent = "目前没有可耕田地。"; plots.append(empty); }
  for (const batch of active) {
    batch.stage = window.FarmEngine.stage(batch, now);
    const crop = window.FarmEngine.crops[batch.cropId];
    const plot = document.createElement('article'); plot.className = `farm-plot farm-plot--${batch.stage}`;
    plot.dataset.batchId = batch.id;
    const stageText = { sown: '已播种', seedling: '幼苗', growing: '生长中', mature: '已成熟 · 可以收获' }[batch.stage];
    const care = batch.careBonus ? ` · 精心照料 · 预计收成+${Math.round(batch.careBonus * 100)}%` : '';
    const focusGain = Number.isInteger(batch.focusYear) && batch.focusYear === batch.plantedYear ? ' · 当年务农照料+8%' : '';
    plot.innerHTML = `<strong>${crop.icon} ${crop.name} · ${batch.acres}亩</strong><small>${stageText} · 第${batch.plantedMonth}个月播种 · 第${batch.matureMonth}个月成熟 · 种子成本${formatWen(batch.seedCostWen)} · 基础预计${batch.expectedYield}份${care}${focusGain}</small>`;
    if (batch.stage === 'mature') plot.append(makeItemDialogButton('收获这批作物', () => showHarvestDrawer(batch.id), 'primary-button'));
    plots.append(plot);
  }
  itemDialogContent.append(plots);
  if (targetId && targetId.startsWith('crop:')) requestAnimationFrame(() => itemDialogContent.querySelector(`[data-batch-id="${targetId}"]`)?.scrollIntoView({ block: 'nearest' }));
  itemDialogContent.append(makeItemDialogButton('前往行囊选择种子', showInventoryDialog, 'primary-button'));
  itemDialogContent.append(drawerSection('田契与旧账', fields.flatMap(asset => (asset.history ?? []).slice(-2).map(entry => `${asset.name} · 第${entry.month}个月 · ${entry.label} · ${formatWen(entry.costWen ?? asset.acquisitionCost ?? 0)}`)).slice(-8), '暂无田契记录'));
  const directLandUnit = window.FarmEngine.landUnitPrice(state);
  const buyLandButton = makeItemDialogButton(`购买1亩田地 · ${formatWen(directLandUnit)}`, () => {
    if (buyLandButton.disabled) return; buyLandButton.disabled = true;
    const unit = window.FarmEngine.landUnitPrice(state);
    const result = window.FarmEngine.buyLand(state, 1, unit);
    if (result.ok) { platformService.scheduleAutoSave(state, 'farm_buy_land'); renderEventStats(); }
    showFarmlandDrawer(); showDrawerFeedback(result.message, itemDialogContent, result.ok ? 'success' : 'error');
  });
  itemDialogContent.append(buyLandButton);
  const rentBox = document.createElement('section'); rentBox.className = 'drawer-section';
  const rentTitle = document.createElement('h3'); rentTitle.textContent = '租赁田地'; rentBox.append(rentTitle);
  const rentAcres = document.createElement('input'); rentAcres.type = 'number'; rentAcres.min = '1'; rentAcres.max = '8'; rentAcres.value = '1'; rentAcres.setAttribute('aria-label', '租赁亩数');
  const rentYears = document.createElement('select'); rentYears.setAttribute('aria-label', '租赁年数');
  for (const years of [1, 3]) { const option = document.createElement('option'); option.value = String(years); option.textContent = `${years}年`; rentYears.append(option); }
  const rentPrice = document.createElement('small'); const updateRent = () => { rentPrice.textContent = `预付租金 ${formatWen(window.FarmEngine.rentQuote(Number(rentAcres.value) || 0, Number(rentYears.value)))}`; };
  rentAcres.addEventListener('input', updateRent); rentYears.addEventListener('change', updateRent); updateRent();
  const rentButton = makeItemDialogButton('确认租赁', () => {
    if (rentButton.disabled) return; rentButton.disabled = true;
    const result = window.FarmEngine.rent(state, Number(rentAcres.value), Number(rentYears.value));
    if (result.ok) { platformService.scheduleAutoSave(state, 'farm_rent'); renderEventStats(); }
    showFarmlandDrawer(); showDrawerFeedback(result.message, itemDialogContent, result.ok ? 'success' : 'error');
  });
  rentBox.append(rentAcres, rentYears, rentPrice, rentButton); itemDialogContent.append(rentBox);
  clearNotifications('asset', 'farmland');
  for (const lease of farm.leases) clearNotifications('asset', lease.id);
}

function showIndustryOverview() {
  openToolDrawer("家业详情", "产业");
  const names = { shop: "店铺", workshop: "作坊", rental: "出租小院", warehouse: "仓库" };
  for (const [type, name] of Object.entries(names)) {
    const group = Object.values(currentGameState.assets).filter((asset) => asset.type === type);
    if (!group.length) continue;
    itemDialogContent.append(primaryPageCard(`${name} · ${group.length}处`, group.map((asset) => `${asset.name} · ${asset.status}`),
      "查看具体资产", () => showAssetGroupDetail(type)));
  }
  itemDialogContent.append(makeItemDialogButton("返回家业", () => showAssetsDrawer()));
}

function showAssetGroupDetail(type) {
  if (type === "field") return showFarmlandDrawer();
  const labels = { field: "田产", shop: "店铺", workshop: "作坊", rental: "出租小院", warehouse: "仓库" };
  openToolDrawer("家业详情", labels[type] ?? "产业");
  const entries = Object.entries(currentGameState.assets).filter(([, asset]) => asset.type === type);
  for (const [id, asset] of entries) {
    const lines = [`状态：${asset.status}`, window.AssetEngine.preview(asset), `购置成本：${formatWen(asset.acquisitionCost ?? 0)}`];
    itemDialogContent.append(primaryPageCard(asset.name, lines, "管理这份资产", () => showAssetDetail(id)));
  }
  if (!entries.length) itemDialogContent.append(drawerSection("当前没有此类资产", [], "可留意市集与人物介绍的机会"));
  itemDialogContent.append(makeItemDialogButton("返回家业", () => showAssetsDrawer()));
}

function showAssetsDrawer(trigger) {
  openToolDrawer("家庭经营", "家业", trigger);
  window.AssetEngine.migrate(currentGameState);
  checkRealConstruction();
  if(economyEngine.availableMarketOffers(currentGameState,economyConfig).length || (currentGameState.economy.market.active && window.FarmEngine.marketActivity(currentGameState)))itemDialogContent.append(makeItemDialogButton("进入当前市集",()=>showMarketDrawer()));
  if (currentGameState.economy.repairIncident) itemDialogContent.append(drawerSection("待处理", [`${currentGameState.economy.repairIncident.title} · 将在阶段事件中处理`], "暂无"));
  const assetSection = document.createElement("section");
  assetSection.className = "asset-overview";
  appendAssetOverview(assetSection, { includeProjects: false });
  const offers = economyEngine.availableMarketOffers(currentGameState,economyConfig)
    .map((offer) => `${offer.name} · ${formatWen(economyEngine.offerQuote(currentGameState,offer,economyConfig))} · 尚余 ${Math.max(1, offer.expiresAt - currentGameState.economy.calendar.monthsElapsed)} 个月`);
  itemDialogContent.append(assetSection, drawerSection("待处理的购置机会", offers, "目前没有可购置的家业机会"));
  const projects=window.LongProjectEngine?.list(currentGameState)??[];
  itemDialogContent.append(drawerSection("经营项目", [
    `长期合作 ${projects.filter((project) => project.status !== "completed").length}项 · 短期投资 ${(currentGameState.economy.pendingInvestments ?? []).filter((entry) => !entry.resolved).length}项`,
  ], "暂无在途项目"));
  if(projects.length){
    const section=document.createElement('section');section.className='drawer-section';
    const heading=document.createElement('h3');heading.textContent='经营项目 · 长期合作';section.append(heading);
    for(const project of projects.sort((a,b)=>(a.status==='completed')-(b.status==='completed'))){
      const row=document.createElement('div');row.className='inventory-entry';
      const body=document.createElement('div');
      const name=document.createElement('strong');name.textContent=`${project.name} · ${project.status==='completed'?'已结清':project.status==='awaitingDecision'?'待你决定':'进行中'}`;
      const detail=document.createElement('small');detail.textContent=`合作人：${window.LongProjectEngine.personName(currentGameState,project.partnerId)??'旧合约未记名'} · ${project.stage} · 已投入${formatWen(project.investedWen)} · 已收${formatWen(project.receivedWen)} · 已付${formatWen(project.paidCostsWen)}`;
      body.append(name,detail);row.append(body,makeItemDialogButton('查看记录',()=>showLongProjectDetail(project.id),'small-button'));section.append(row);
    }
    itemDialogContent.append(section);
  }
  const investments=currentGameState.economy.pendingInvestments??[];
  if(investments.length){
    const section=document.createElement('section');section.className='drawer-section';
    const title=document.createElement('h3');title.textContent='经营项目 · 短期投资';section.append(title);
    const visibleInvestments=[...investments.filter(entry=>!entry.resolved),...investments.filter(entry=>entry.resolved).slice(-8)].reverse();
    for(const investment of visibleInvestments){
      const row=document.createElement('div');row.className='inventory-entry';
      const detail=document.createElement('div');const name=document.createElement('strong');name.textContent=`${investment.label} · ${investment.resolved?'已结算':'在途'}`;
      const elapsed=currentGameState.economy.calendar.monthsElapsed;
      const progress=Number.isSafeInteger(investment.startedMonth)?`已行${Math.min(investment.dueMonth-investment.startedMonth,Math.max(0,elapsed-investment.startedMonth))}/${investment.dueMonth-investment.startedMonth}个月`:'旧记录未留起始月份';
      const note=document.createElement('small');note.textContent=`开始：第${investment.startedMonth ?? "?"}个月 · 投入：${Number.isSafeInteger(investment.investedWen)?formatWen(investment.investedWen):'旧记录未留金额'} · ${investment.resolved?`已回款 ${formatWen(investment.returnWen)}`:`${progress} · 预计第${investment.dueMonth}个游戏月回款，尚余${Math.max(0,investment.dueMonth-elapsed)}个月`}`;
      detail.append(name,note);row.append(detail,makeItemDialogButton('查看记录',()=>showInvestmentDetail(investment.id),'small-button'));section.append(row);
    }
    itemDialogContent.append(section);
  }
}

function showInvestmentDetail(id){
  clearNotifications("project", id);
  const investment=currentGameState.economy.pendingInvestments.find(entry=>entry.id===id);if(!investment)return showAssetsDrawer();
  itemDialogCategory.textContent='短期投资';itemDialogTitle.textContent=investment.label;itemDialogContent.replaceChildren();
  const lines=[`投入：${Number.isSafeInteger(investment.investedWen)?formatWen(investment.investedWen):'旧存档未记录，无法核实'}`,`开始：第${investment.startedMonth ?? "?"}个月 · 当前：${investment.resolved?'已结算':'等待回款'}`,`预计回款：第${investment.dueMonth}个游戏月`,...(investment.resolved?[`实际回款：${formatWen(investment.returnWen)}（本金${formatWen(investment.investedWen)}，盈亏${formatWen(investment.profitWen ?? investment.returnWen - investment.investedWen)}） · ${Number.isSafeInteger(investment.settledMonth)?`第${investment.settledMonth}个月入账`:'旧记录未留实际入账月份'}`]:[]),...(investment.history??[]).map(entry=>entry.text)];
  itemDialogContent.append(drawerSection('投资记录',lines,''),makeItemDialogButton('返回家业',()=>showAssetsDrawer(),'secondary-button'));
}

function showLongProjectDetail(projectId){
  clearNotifications("project", projectId);
  const project=currentGameState.longProjects?.[projectId];if(!project)return showAssetsDrawer();
  itemDialogCategory.textContent='家业项目';itemDialogTitle.textContent=project.name;itemDialogContent.replaceChildren();
  const partner=window.LongProjectEngine.personName(currentGameState,project.partnerId)??'旧合约未记名';
  const stage=project.type==='supply'?`第${project.cycle}期 · 已交${project.deliveries??0}/4次`:project.type==='tradeRoute'?project.routeStage:project.status==='completed'?'已结束':`第${project.cycle}期 · 已经营${Math.max(0,currentGameState.economy.calendar.monthsElapsed-(project.cycleStartMonth??project.startedMonth))}/${economyConfig.longProjects.partnership.durationMonths}个月`;
  itemDialogContent.append(drawerSection('项目账目',[`合作人：${partner}`,`阶段：${stage} · ${project.status==='awaitingDecision'?'等待选择':project.status==='completed'?'已结清':'进行中'}`,`最初投入：${formatWen(project.investedWen)}`,`累计收款：${formatWen(project.receivedWen)}`,`累计成本：${formatWen(project.paidCostsWen)}`,`净盈亏：${formatWen(project.receivedWen-project.paidCostsWen)}`],''),drawerSection('最近消息',(project.history??[]).slice(-6).map(entry=>entry.text),'暂无消息'));
  if(project.status==='completed')itemDialogContent.append(drawerSection('结算', [window.LongProjectEngine.summary(currentGameState,project)],''));
  itemDialogContent.append(makeItemDialogButton('返回家业',()=>showAssetsDrawer(),'secondary-button'));
}

function showAssetDetail(assetId) {
  clearNotifications("asset", assetId);
  const asset = currentGameState.assets[assetId];
  if (!asset) { showAssetsDrawer(); return; }
  if(asset.type==='house')return showResidenceDetail();
  if(asset.type==='field')return showFarmlandDrawer();
  itemDialogCategory.textContent = "家业管理";
  itemDialogTitle.textContent = asset.name;
  itemDialogContent.replaceChildren();
  const history = (asset.history ?? []).slice(-4).map((entry) => `${entry.label} · ${entry.month}月`);
  itemDialogContent.append(drawerSection("经营状态", [
    asset.type === "field" ? `状态：${asset.status}` : `状态：${asset.status} · 等级${asset.level}`,
    window.AssetEngine.preview(asset), `实际投入：${formatWen(asset.totalInvestedWen??asset.acquisitionCost??0)}`, `已记录经营净收益：${formatWen((asset.operatingIncomeWen??0)-(asset.operatingCostWen??0))}`,
    ...history,
  ], "暂无经营记录"));
  const actions = document.createElement("div");
  actions.className = "item-actions";
  if (asset.sellable !== false && asset.type !== "house") actions.append(makeItemDialogButton("准备出售", () => {
    itemDialogContent.replaceChildren(drawerSection("不可逆操作", [`预计收回 ${formatWen(window.AssetEngine.saleQuote(asset,currentGameState))}。出售后，该资产的持续收益、经营事件与相关机会会结束。`], ""));
    itemDialogContent.append(makeItemDialogButton("确认出售", () => {
      const result = establishmentEngine.sellAsset(currentGameState, assetId);
      showEconomyMessage(result.message);
      if (result.ok) clearNotifications("market", "market");
      renderEventStats();
      platformService.scheduleAutoSave(currentGameState,"asset_sold");
      showAssetsDrawer();
    }, "secondary-button"), makeItemDialogButton("取消", () => showAssetDetail(assetId)));
  }, "secondary-button"));
  if (asset.flags?.includes("leased")) actions.append(makeItemDialogButton("结束租赁经营", () => {
    const result = establishmentEngine.closeAsset(currentGameState, assetId);
    showEconomyMessage(result.message);
    renderEventStats();
    showAssetsDrawer();
  }));
  actions.append(makeItemDialogButton("返回家业", () => showAssetsDrawer()));
  itemDialogContent.append(actions);
}

function showKnownPersonDetail(personId) {
  const person = currentGameState.socialPeople?.[personId];
  const relation = currentGameState.relationships?.[personId];
  if (!person || !relation) return showRelationsDrawer();
  clearNotifications('relation', personId);
  openToolDrawer('人物资料', person.name);
  const portrait = document.createElement('span'); portrait.className = 'drawer-avatar';
  avatarSystem.render(portrait, { gender: person.gender, avatarId: person.avatarId, age: person.age, fallbackText: person.name.slice(0, 1) });
  const gender = person.gender === 'male' ? '男' : person.gender === 'female' ? '女' : '未详';
  const age = Number.isFinite(person.birthMonth) ? Math.max(0, Math.floor((currentGameState.economy.calendar.monthsElapsed - person.birthMonth) / 12)) : person.age;
  itemDialogContent.append(portrait, drawerSection('基本资料', [
    `${gender} · ${age}岁 · ${person.occupation ?? '身份未详'}`,
    `健康：${person.healthState ?? person.status ?? '未记录'}`,
    `已知性格：${person.revealedTraits?.join('、') || '尚待了解'}`,
    `关系：${relation.relationStage} · ${window.FamilyLife.renderHeartMeter(relation.value)}`,
  ], ''), makeItemDialogButton('返回人物关系', () => showRelationsDrawer()));
}

function showRelationsDrawer(trigger) {
  openToolDrawer("人物往来", "关系", trigger);
  const known = socialEngine.knownPeople(currentGameState);
  const treeButton = makeItemDialogButton("查看家族树", () => showFamilyTree(trigger), "secondary-button");
  if (window.NotificationEngine.active(currentGameState, "child").length) treeButton.append(notificationBadge(1));
  itemDialogContent.append(treeButton);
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

    const gender = person.gender === "male" || person.gender === "男" ? "男" : person.gender === "female" || person.gender === "女" ? "女" : "未详";
    const age = Number.isFinite(person.birthMonth) ? Math.floor((currentGameState.economy.calendar.monthsElapsed - person.birthMonth) / 12) : person.age;
    const knownTraits = person.revealedTraits?.length ? person.revealedTraits.join("、") : "尚待了解";
    const abilities = Object.entries(person.abilities ?? {}).slice(0, 4).map(([key, value]) => `${statLabels[key] ?? key} ${value}`);
    const card = drawerSection(`${person.name} · ${relation.relationStage}`, [`${gender} · ${age}岁 · ${person.occupation}`, window.FamilyLife.renderHeartMeter(relation.value), `已知性格 ${person.revealedTraits?.length ?? 0}/6：${knownTraits}`, `健康：${person.healthState ?? person.status ?? "未记录"}`], "尚无共同经历");
    const details = makeItemDialogButton("查看人物", () => showKnownPersonDetail(person.id), "small-button");
    card.append(details);
    if (window.NotificationEngine.active(currentGameState, "relation", person.id).length) card.append(notificationBadge(1));
    itemDialogContent.append(card);
  });
  if (!known.length) itemDialogContent.append(drawerSection("人物关系", [], "尚未结识值得记下的人"));
}

function showFamilyTree(trigger) {
  openToolDrawer("核心家庭", "家族树", trigger);
  const protagonist = currentGameState.householdMembers.protagonist;
  const spouseId = currentGameState.familyGraph?.[protagonist.id]?.spouseIds?.find(id=>id===currentGameState.spouseId);
  const spouse = spouseId ? currentGameState.householdMembers[spouseId] : null;
  const members = [protagonist, spouse].filter(Boolean);
  const tree = document.createElement("div");
  tree.className = `family-tree${spouse ? " family-tree--couple" : " family-tree--single"}`;
  const row = document.createElement("div");
  row.className = "family-tree-row";
  members.forEach((member) => row.append(makeFamilyTreeNode(member)));
  tree.append(row);
  const sharedChildren = document.createElement("div");
  sharedChildren.className = "family-tree-children family-tree-children--shared";
  const soloChildren = document.createElement("div");
  soloChildren.className = "family-tree-children family-tree-children--solo";
  currentGameState.childIds.forEach((id) => {
    const child = currentGameState.householdMembers[id];
    const parents = currentGameState.familyGraph?.[id]?.parentIds ?? child?.parentIds ?? [];
    if (child && parents.includes(protagonist.id)) {
      (spouse && parents.includes(spouse.id) ? sharedChildren : soloChildren).append(makeFamilyTreeNode(child));
    }
  });
  if (sharedChildren.childElementCount || soloChildren.childElementCount) {
    tree.classList.add("family-tree--has-children");
    const branches=document.createElement("div");
    branches.className="family-tree-branches";
    if(sharedChildren.childElementCount){tree.classList.add("family-tree--has-shared");branches.append(sharedChildren);}
    if(soloChildren.childElementCount){tree.classList.add("family-tree--has-solo");branches.append(soloChildren);}
    tree.append(branches);
  }
  itemDialogContent.append(tree);
}

function makeFamilyTreeNode(member) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "family-tree-node";
  const portrait = document.createElement("span");
  portrait.className = "family-tree-avatar";
  avatarSystem.render(portrait, {
    gender: member.gender ?? currentGameState.gender,
    avatarId: member.avatarId ?? currentGameState.avatarId,
    age: member.age,
    fallbackText: member.name.slice(0, 1),
  });
  const caption = document.createElement("span");
  caption.textContent = `${member.name} · ${member.age}岁 · ${member.relation}${member.role === "child" && member.age < 18 ? ` · 本年互动 ${childInteractionsThisYear(member)}/2` : ""}`;
  button.append(portrait, caption);
  if (window.NotificationEngine.active(currentGameState, "child", member.id).length) button.append(notificationBadge(1));
  button.addEventListener("click", () => showFamilyMemberCard(member.id));
  return button;
}

function childInteractionsThisYear(child) {
  const year = Math.floor(currentGameState.economy.calendar.monthsElapsed / 12);
  return (child.interactions ?? []).filter(entry => entry.year === year).length;
}

function showFamilyMemberCard(id) {
  if (currentGameState.householdMembers[id]?.role !== "child") clearNotifications("relation", id);
  const member = currentGameState.householdMembers[id];
  if (!member) return;
  openToolDrawer("人物资料", member.name);
  const portrait = document.createElement("div");
  portrait.className = "drawer-avatar";
  avatarSystem.render(portrait, { gender: member.gender ?? currentGameState.gender, avatarId: member.avatarId ?? currentGameState.avatarId, age: member.age, fallbackText: member.name.slice(0, 1) });
  itemDialogContent.append(portrait);
  const relation = currentGameState.relationships[id];
  const closeness = member.role === "child" ? member.relationshipWithProtagonist : relation?.value ?? 0;
  const abilities = member.role === "child"
    ? Object.entries(member.childAbilities ?? {}).map(([key, value]) => `${({ intelligence: "聪慧", charm: "魅力", diligence: "勤勉", vitality: "体魄" })[key] ?? key} ${value}`)
    : Object.entries(member.abilities ?? {}).slice(0, 4).map(([key, value]) => `${statLabels[key] ?? key} ${value}`);
  const currentStatus = member.disease ? `${economyEngine.memberHealthLabel(member)}：${member.disease.name}` : economyEngine.memberHealthLabel(member);
  const protagonist = id === currentGameState.activeProtagonistId || id === "protagonist";
  const knownPersonality = protagonist ? currentGameState.revealedPersonalityTraits
    : member.role === "child" ? member.revealedPersonalityTraits
      : (currentGameState.socialPeople?.[id]?.revealedTraits ?? member.revealedTraits);
  itemDialogContent.append(drawerSection("近况", [`${member.age}岁 · ${member.relation} · ${currentStatus}`, ...(member.role === "child" ? [`来历：${member.adoptionSource ?? "家庭添丁"}`, `近来：${member.currentActivity ?? "在家中成长"}`,...(member.childInterests?.length?[`兴趣：${member.childInterests.join("、")}`]:[]),...(member.childWish?.interest?[`曾想学习：${member.childWish.interest}`]:[]),...(member.adultOutcome?[`成年去向：${member.adultOutcome}`]:[])] : []), ...(!protagonist ? [window.FamilyLife.renderHeartMeter(closeness)] : []), `已知性格 ${knownPersonality?.length ?? 0}/6：${knownPersonality?.join("、") || "尚待了解"}`, ...(member.role === "child" && member.age < 18 ? [`本年互动 ${childInteractionsThisYear(member)}/2`] : [])], "暂无记录"));
  if (member.role === "child" && member.age < 18) {
    const actions = document.createElement("div");
    actions.className = "item-actions";
    [["陪伴", "talk"], ["一起玩耍", "play"], ["请先生指点（1两）", "tutor"]].forEach(([label, action]) => {
      const actionButton = makeItemDialogButton(label, () => {
        if (actions.dataset.settling === "true") return;
        actions.dataset.settling = "true";
        actions.querySelectorAll("button").forEach(button => button.disabled = true);
        const result = window.FamilyLife.interactChild(currentGameState, id, action);
        showFamilyMemberCard(id);
        const note = document.createElement("p");
        note.className = "drawer-lead";
        note.textContent = result.message;
        itemDialogContent.prepend(note);
        if (result.ok) { platformService.scheduleAutoSave(currentGameState, "family_interaction"); renderEventStats(); }
      });
      actionButton.classList.add("child-interaction-button");
      actions.append(actionButton);
    });
    itemDialogContent.append(actions);
  }
  itemDialogContent.append(makeItemDialogButton("返回家族树", () => showFamilyTree()));
}

function showChildNaming(childId) {
  const child = currentGameState.householdMembers[childId];
  if (!child) return;
  openToolDrawer("家庭新成员", "给孩子取名");
  const surname = document.createElement("input");
  const givenName = document.createElement("input");
  surname.value = child.surname;
  givenName.value = child.givenName;
  surname.setAttribute("aria-label", "姓");
  givenName.setAttribute("aria-label", "名");
  surname.maxLength = 2;
  givenName.maxLength = 3;
  const message = document.createElement("p");
  const names = ["禾", "宁", "清", "知", "棠", "川", "遥"];
  const save = makeItemDialogButton("确认姓名", () => {
    const familyName = surname.value.trim();
    const personalName = givenName.value.trim();
    if (!/^[\p{L}]{1,2}$/u.test(familyName) || !/^[\p{L}]{1,3}$/u.test(personalName)) {
      message.textContent = "姓需1—2字，名需1—3字。";
      return;
    }
    child.surname = familyName;
    child.givenName = personalName;
    child.name = familyName + personalName;
    child.currentName = child.name;
    child.renamed = child.name !== child.birthName;
    child.namingMemory = `加入家庭时取名${child.name}`;
    child.memories.push({ month: currentGameState.economy.calendar.monthsElapsed, text: child.namingMemory });
    platformService.scheduleAutoSave(currentGameState, "child_named");
    itemDialog.close();
    renderEventStats();
  }, "primary-button");
  itemDialogContent.append(surname, givenName,
    makeItemDialogButton("随机换一个名", () => { givenName.value = names[Math.floor(Math.random() * names.length)]; }),
    makeItemDialogButton("保留原名", () => {
      const originalSurname = child.birthSurname ?? child.birthName.slice(0, 1);
      surname.value = originalSurname;
      givenName.value = child.birthName.slice(originalSurname.length);
    }), save, message);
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
  itemDialogContent.append(drawerSection("收支摘要", summary, "暂无预估"), drawerSection("最近账目", recent.slice(0, 5), "账本尚无记录"),
    makeItemDialogButton("查看完整明细", showFullLedgerDrawer));
}

function showFullLedgerDrawer() {
  openToolDrawer("家庭收支", "完整账本");
  const all = currentGameState.economy.ledger.slice().reverse();
  itemDialogContent.append(drawerSection("全部记录", all.map((entry) => `${entry.year ?? currentGameState.demoYear}年${entry.month ?? ""}月 · ${entry.label ?? "家庭月结"} · 收入${formatWen(entry.income ?? 0)} / 支出${formatWen(entry.expense ?? 0)} / 结余${formatWen(entry.net ?? 0, true)}`), "账本尚无记录"), makeItemDialogButton("返回账本", () => showLedgerDrawer()));
}

async function showLeaderboardDrawer(trigger) {
  openToolDrawer("平台能力", "家业排行榜", trigger);
  const score = platformService.calculateFamilyScore(currentGameState);
  const scoreSection = drawerSection("家业总评", [`${score} 分`], "暂无评分");
  const rankSection = drawerSection("我的排名", ["正在查询……"], "尚未连接");
  const topSection = drawerSection("前 10 名", ["正在查询……"], "尚未连接");
  const connectionSection = drawerSection("平台状态", ["当前为 Web 试玩模式；排行榜尚未连接。"], "排行榜尚未连接");
  itemDialogContent.append(scoreSection, rankSection, topSection, connectionSection);
  const [rank, top] = await Promise.all([
    platformService.LeaderboardService.getMyRank("family_score"),
    platformService.LeaderboardService.getTopScores("family_score", 10),
  ]);
  if (!itemDialog.open || itemDialogTitle.textContent !== "家业排行榜") return;
  rankSection.replaceWith(drawerSection("我的排名", [rank?.rank ? `第 ${rank.rank} 名 · ${rank.score ?? score} 分` : rank?.message ?? "排行榜尚未连接"], "排行榜尚未连接"));
  const scores = (top?.scores ?? []).slice(0, 10).map((entry, index) => `${index + 1}. ${entry.name ?? "玩家"} · ${Math.round(Number(entry.score) || 0)} 分`);
  topSection.replaceWith(drawerSection("前 10 名", scores, top?.message ?? "排行榜尚未连接"));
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

let recentFeedbackSequence = 0;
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
      const formattedChange = stat === "money"
        ? moneyUtils.formatSignedLiang(change)
        : `${change > 0 ? "+" : ""}${change}`;
      item.textContent = `${statLabels[stat] ?? stat} ${formattedChange}`;
      recent.push(`${statLabels[stat] ?? stat} ${formattedChange}`);
    }
    effectList.append(item);
  });
  const actionNotice = feedback.notices.find(text => /^(关系|人物关系|收获|已购|购入|投资|名望|银钱|领得)/.test(text));
  if (actionNotice && recent.length < 3) recent.push(actionNotice.slice(0, 36));
  recentChanges.hidden = recent.length === 0;
  recentChanges.textContent = recent.slice(0, 3).join("　");
  recentChanges.classList.remove("recent-changes--pulse");
  void recentChanges.offsetWidth;
  if (recent.length) recentChanges.classList.add("recent-changes--pulse");
  const feedbackSequence = ++recentFeedbackSequence;
  window.setTimeout(() => { if (feedbackSequence === recentFeedbackSequence) recentChanges.hidden = true; }, 2200);
  renderStatusAbilities(feedback.statChanges);
  if ((feedback.statChanges.money ?? 0) > 0) playSoundEffect(coinAudio);
  if ((feedback.statChanges.reputation ?? 0) >= 2) playSoundEffect(reputationAudio);
  if (feedback.important) playSoundEffect(importantAudio);
  if (feedback.danger) playSoundEffect(warningAudio);
}

const phaseLabels = {
  long_goal_intro: "十五岁 · 六年之志",
  second_stage_intro: "二十二岁 · 立业之志",
  third_stage_intro: "三十六岁 · 兴业与守成",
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
  phaseLabel.textContent = `第${currentStageYearNumber()}年 · ${phaseLabels[stageState]}`;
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
      id: "illness-folk-remedy", label: `花 ${formatWen(disease.folkRemedyCost)}试偏方`,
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
  if (currentGameState.annualFocus === "farming" && window.FarmEngine.owned(currentGameState) + window.FarmEngine.leased(currentGameState) > 0) {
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
  if (!economyEngine.availableMarketOffers(currentGameState,economyConfig).length || market.presentedVisit >= market.triggeredCount) return null;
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
    description: "市集只停留数月。你可以挑选多份商品，也可以保留现银，让机会按原有效期过去。",
    options: [
      {id:'browse-market',label:'挑选商品，可连续购买',result:'你逛过市集，未买的商品仍按期限保留。',effects:{},openMarket:true},
      {id:'leave-market',label:'离开市集',result:'你把现银留在手中，商品按原期限过期。',effects:{},specialAction:{type:'market-leave'}}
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
  const longGoal = isAdultEventStage() ? null : getGoalConfig();
  let goalNote = "";
  if (longGoal?.id === "redeem-ancestral-home") {
    goalNote = currentGameState.flags["ancestral-home-redeemed"]
      ? "祖宅房契已经回到家中。"
      : `牙人仍在留意祖宅：家财峰值 ${formatLiang(currentGameState.stageGoal.peaks.money ?? currentGameState.money)} / ${formatLiang(currentGameState.stageGoal.targets.money)} 两。`;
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
  if(action.type==='wealth-award'){
    const kind=option.skillSucceeded===false?(action.failureKind??null):action.kind;
    if(!kind)return [];
    const claim=`${currentEvent.id}:${currentGameState.economy.calendar.monthsElapsed}:${option.id}`;
    currentGameState.economy.wealthClaims??=[];
    if(currentGameState.economy.wealthClaims.includes(claim))return [];
    const amount=economyConfig.development.wealthRewards[kind]??0;
    if(!amount)return [];
    currentGameState.economy.wealthClaims.push(claim);
    currentGameState.moneyWen=moneyUtils.clampWen(currentGameState.moneyWen+amount);
    economyEngine.syncMoney(currentGameState);
    window.AssetEngine.ledger(currentGameState,`${currentEvent.title}报酬`,amount,'earned');
    return [`实际入账 ${formatWen(amount)}。`];
  }
  if(action.type==='wealth-contract'){
    const asset=Object.values(currentGameState.assets).find(a=>['shop','workshop'].includes(a.type)&&window.AssetEngine.operating(a));
    if(!asset)return ['当前没有可以接单的铺面或作坊，本次没有形成固定订单。'];
    const result=window.LongProjectEngine.startSupply(currentGameState,{assetId:asset.id,sourceEventId:currentEvent.id,sourceChoiceId:option.id});
    option.dynamicResult=result.message;
    return [result.message];
  }
  if(action.type==='long-project-start-route'){
    const result=window.LongProjectEngine.startRoute(currentGameState,{partnerId:action.partnerId,sourceEventId:currentEvent.id,sourceChoiceId:option.id,alreadyPaidWen:action.alreadyPaidWen});
    option.dynamicResult=result.message;return [result.message];
  }
  if(action.type==='long-project-choice'){
    const result=window.LongProjectEngine.choose(currentGameState,action);
    option.dynamicResult=result.message;return [result.message];
  }
  if(action.type==='home-expand'){
    const result=window.AssetEngine.startHome(currentGameState);
    if(!result.ok)option.dynamicResult=result.message;
    return [result.message];
  }
  if(action.type==='home-organize'){
    currentGameState.economy.nextMonthExpenseRelief=(currentGameState.economy.nextMonthExpenseRelief??0)+100;
    return ['下月家庭起居支出预计减少100文。'];
  }
  if (action.type.startsWith("establishment-")) {
    if(action.type==='establishment-buy-asset'&&action.expectedCost!==undefined){
      const q=window.AssetEngine.quote(currentGameState,action.templateId,action.baseCostWen??action.costWen,action.partnership,action.lease);
      if(!q||q.cost!==action.expectedCost){option.dynamicResult='持有数量已改变，这次报价需要重新确认。';return ['本次没有扣款。'];}
    }
    const outcome = establishmentEngine.applyAction(currentGameState, action, currentEvent);
    if (action.type === "establishment-add-child" && currentGameState.childIds.length) {
      const childId = currentGameState.childIds.at(-1);
      window.setTimeout(() => showChildNaming(childId), 0);
    }
    return outcome.notices ?? [];
  }
  if (action.type.startsWith("exam-")) return window.ExamEngine.applyAction(currentGameState, action, option);
  if (action.type.startsWith('farm-')) {
    let result;
    if (action.type === 'farm-buy') result = window.FarmEngine.buyLand(currentGameState, action.acres, window.FarmEngine.landUnitPrice(currentGameState));
    else if (action.type === 'farm-rent') result = window.FarmEngine.rent(currentGameState, action.acres, action.years);
    else if (action.type === 'farm-renew') result = window.FarmEngine.renew(currentGameState, action.leaseId, action.years);
    else if (action.type === 'farm-no-renew') { const lease = currentGameState.farm.leases.find(entry => entry.id === action.leaseId); if (lease) lease.renewalNotified = true; result = { ok: true, message: '租约到期后田地会按期交还，不再扣租金。' }; }
    else result = { ok: false, message: '农事操作已处理。' };
    if (result.ok && currentEvent?.id?.startsWith('farm-renewal:') && action.type === 'farm-buy') {
      const lease = currentGameState.farm.leases.find(entry => entry.id === currentEvent.id.slice('farm-renewal:'.length));
      if (lease) lease.renewalNotified = true;
    }
    if (result.ok && action.leaseId) clearNotifications('asset', action.leaseId);
    return [result.message];
  }
  if (action.type.startsWith('focus-')) {
    const notices = window.FocusEngine.applyAction(currentGameState, { ...action, failed: option.skillSucceeded === false });
    if (action.type === 'focus-open-market') {
      economyEngine.refreshMarket(currentGameState, economyConfig, Math.random, true);
      window.setTimeout(() => showMarketDrawer(), 0);
    }
    if (action.type === 'focus-open-inventory') window.setTimeout(() => showInventoryDialog(), 0);
    if (action.type === 'focus-open-family') window.setTimeout(() => showFamilyTree(), 0);
    if (action.type === 'focus-open-home') window.setTimeout(() => showResidenceDetail(), 0);
    if (action.type === 'focus-reselect') currentGameState.focusReselectPending = true;
    return notices;
  }
  if (action.type.startsWith("career-")) return window.CareerEngine.applyAction(currentGameState, { ...action, failed: option.skillSucceeded === false });
  if (action.type === "research-resolve") return window.ResearchEngine.resolve(currentGameState, action);
  if (action.type === "general-investigate-partnership") {
    const goods=currentEvent.variantFacts?.goods??"货物";
    const routeRisk=currentGameState.flags?.["trade-route-disrupted"]||currentGameState.flags?.["route-interrupted"];
    const finding=routeRisk ? `渡口商旅说${goods}的运送近来受阻，短期回款难保。` : `铺户与渡口的${goods}报价大致相符，眼下没有查到额外路障。`;
    currentGameState.eventSchedule.stageQueue.push({id:`partnership-answer-${currentGameState.economy.calendar.monthsElapsed}`,category:"买卖回话",title:`${goods}的行情`,description:finding,options:[
      {id:"small",label:"出4两，小额试做",result:`你按查得的行情参与${goods}买卖，留下继续周转的现银。`,conditions:{minStats:{money:4}},effects:{stats:{money:-4}},specialAction:{type:"general-partnership-invest",goods}},
      {id:"pass",label:"收下消息，暂不入伙",result:`你把${goods}的报价记下，没有投入这笔本钱。`,effects:{}}
    ],schedulerMeta:{type:"system",primaryTag:"经商",variantId:"investigated",participant:null}});
    return [finding];
  }
  if (action.type === "general-partnership-invest") {
    const now=currentGameState.economy.calendar.monthsElapsed;
    currentGameState.eventSchedule.pendingConsequences.push({id:`partnership:${action.goods}:${now}`,sourceEventId:currentEvent.id,sourceChoiceId:"small",createdMonth:now,dueMonth:now+6,facts:{goods:action.goods,investmentWen:4000},status:"pending",resolved:false,text:`${action.goods}买卖结清，收回本钱与小额利润。`,effects:{stats:{money:5}}});
    return [`六个月后会核对${action.goods}的回款。`];
  }
  if (action.type === "reroll-long-goal") {
    const previousId = currentGameState.stageGoal.id;
    const alternatives = storyData.goals.filter((goal) => goal.id !== previousId);
    currentGameState.stageGoal = progressionEngine.selectLongGoal(alternatives, currentGameState, getGameContext(), Math.random, true);
    const goal = getGoalConfig();
    if (lifeConfig.startingMoney.moneyGoalIds.includes(goal.id) && currentGameState.money < lifeConfig.startingMoney.moneyGoalRange[0]) {
      currentGameState.money = randomInteger(lifeConfig.startingMoney.moneyGoalRange);
      currentGameState.moneyWen = moneyUtils.clampWen(moneyUtils.liangToWen(currentGameState.money));
      const [minimumMultiplier, maximumMultiplier] = lifeConfig.startingMoney.targetMultiplierRange;
      const multiplier = minimumMultiplier + Math.random() * (maximumMultiplier - minimumMultiplier);
      currentGameState.stageGoal.targets.money = moneyUtils.normalizeLiang(currentGameState.money * multiplier);
      currentGameState.stageGoal.peaks.money = currentGameState.money;
    }
    currentGameState.flags["long-goal-followed-heart"] = true;
    option.dynamicResult = `你决定把“${goal.shortLabel}”作为这六年的志向。这个选择不会限制其他道路。`;
    return [`新的六年之志：${goal.shortLabel}`];
  }
  if (action.type === "annual-reward-market") {
    injectRewardMarketOffer(action.catalogId);
    if (currentGameState.annualGoal) currentGameState.annualGoal.rewarded = true;
    return ["新的机会已加入市集与来客，可在家业或后续阶段查看。"];
  }
  if (action.type === "redeem-ancestral-home") {
    if (currentGameState.moneyWen < action.costWen) return ["现银不足，房契暂时没有成交。"];
    currentGameState.moneyWen = moneyUtils.clampWen(currentGameState.moneyWen - action.costWen);
    economyEngine.syncMoney(currentGameState);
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
    currentGameState.economy.market.active = false;
    currentGameState.economy.market.offers = [];
    clearNotifications("market", "market");
    return ["你离开了本次市集，剩余机会已经结束。"];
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
  if (option.hint) return option.hint;
  if (option.skillCheck) {
    const current = currentGameState[option.skillCheck.stat] ?? 0;
    const baseChance = isAdultEventStage()
      ? window.FamilyLife.successChance(currentGameState, currentEvent, option)
      : Math.max(0.15, Math.min(0.95, option.skillCheck.baseChance + (current - option.skillCheck.suggested) * 0.025));
    const chance = Math.min(.95, baseChance + (currentGameState.annualFocus === 'learning' && currentEvent.id?.startsWith('exam-') ? .06 : 0));
    return `把握：${chance >= 0.65 ? "高" : chance >= 0.45 ? "中" : "低"}`;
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
  if (missingAbility) return "当前尚难办成";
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
  window.GameDiagnostics?.record('event-choice', currentGameState, { eventId: currentEvent?.id, choice: option.id });
  stageModal.classList.add("event-card--processing");
  eventOptions.querySelectorAll("button").forEach((button) => { button.disabled = true; });
  if (currentGameState.eventSchedule.stageState === "year_start_focus") {
    Object.keys(currentGameState.flags).filter((flag) => flag.startsWith("focus:")).forEach((flag) => delete currentGameState.flags[flag]);
    currentGameState.annualFocus = option.focus;
    currentGameState.annualGoal = progressionEngine.createAnnualGoal(currentGameState, option.focus);
    if (isEstablishmentStage() && currentGameState.secondStageGoal) {
      currentGameState.annualGoal.stageGoalId = currentGameState.secondStageGoal.id;
      currentGameState.annualGoal.title = `${currentGameState.annualGoal.title} · 推进${currentGameState.secondStageGoal.title}`;
    }
  }
  const longGoalWasCompleted = Boolean(currentGameState.stageGoal?.completed);
  const secondStageGoalWasCompleted = Boolean(currentGameState.secondStageGoal?.completed);
  let resolvedEffects = option.effects;
  if (option.skillCheck) {
    const current = currentGameState[option.skillCheck.stat] ?? 0;
    const baseChance = isAdultEventStage()
      ? window.FamilyLife.successChance(currentGameState, currentEvent, option)
      : Math.max(0.15, Math.min(0.95, option.skillCheck.baseChance + (current - option.skillCheck.suggested) * 0.025));
    const chance = Math.min(.95, baseChance + (currentGameState.annualFocus === 'learning' && currentEvent.id?.startsWith('exam-') ? .06 : 0));
    option.skillSucceeded = Math.random() <= chance;
    if (!option.skillSucceeded) {
      resolvedEffects = option.failureEffects ?? (isAdultEventStage()
        ? { stats: { [option.skillCheck.stat]: 1 } }
        : option.effects);
      option.dynamicResult = option.failureResult ?? (isAdultEventStage()
        ? "你没能把事情完全办成，但这次尝试留下了经验。"
        : option.result);
    }
  }
  const feedback = engine.applyEffects(currentGameState, resolvedEffects, characterData);
  if (feedback.statChanges.reputation) {
    const history = currentGameState.reputationHistory?.at(-1);
    const reason = (option.dynamicResult ?? option.result ?? currentEvent.title).split('。')[0];
    if (history && history.sourceEventId === currentEvent.id) {
      history.reason = reason;
      feedback.notices = feedback.notices.filter(text => !text.startsWith('名望 '));
      feedback.notices.push(`名望 ${history.delta > 0 ? '+' : ''}${history.delta}，${reason}`);
    }
  }
  if (currentGameState.eventSchedule.stageState === "year_start_focus") {
    const annual = currentGameState.annualGoal;
    feedback.notices.push(window.FocusEngine.activate(currentGameState, option.focus, option.focusBranch));
    feedback.notices.push(`本年目标：${annual.title}`, `完成条件：${statLabels[annual.stat]}达到 ${annual.target}，并经历 ${annual.requiredEvents} 次相关事件`, `奖励预览：${annual.reward}`);
  }
  if (!isAdultEventStage() && currentGameState.eventSchedule.stageState !== "year_start_focus"
      && progressionEngine.eventMatchesFocus(currentEvent, currentGameState.annualFocus)) {
    const focusStat = progressionData.annualGoals[currentGameState.annualFocus]?.stat;
    if (focusStat) {
      const growth = engine.applyEffects(currentGameState, { stats: { [focusStat]: 1 } }, characterData);
      Object.entries(growth.statChanges).forEach(([stat, change]) => {
        const combined = (feedback.statChanges[stat] ?? 0) + change;
        feedback.statChanges[stat] = stat === "money" ? moneyUtils.normalizeLiang(combined) : combined;
      });
    }
  }
  const specialNotices = applySpecialAction(option);
  if (currentEvent.id?.startsWith('focus-scene:') || currentEvent.id?.startsWith('farm-no-land:') || currentEvent.focusGuaranteedYear === currentGameState.demoYear) {
    if (currentGameState.focusPlan?.year === currentGameState.demoYear) currentGameState.focusPlan.completed = true;
  }
  const personalityNotice = window.PersonalityEngine.discoverFromChoice(currentGameState, currentEvent, option);
  if (personalityNotice) feedback.notices.push(personalityNotice);
  if (isAdultEventStage()) feedback.notices.push(...window.FamilyLife.record(currentGameState, currentEvent, option));
  feedback.notices.push(...specialNotices);
  if (currentEvent.id.startsWith("annual-reward-") && currentGameState.annualGoal) currentGameState.annualGoal.rewarded = true;
  progressionEngine.updateAnnualGoal(currentGameState, currentEvent);
  if (isEstablishmentStage()) establishmentEngine.updateStageGoal(currentGameState, currentEvent);
  const activeGoal = getGoalConfig();
  if (activeGoal) engine.evaluateGoal(activeGoal, currentGameState, getGameContext());
  feedback.notices.push(...window.MilestoneEngine.check(currentGameState));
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
  if (!isAdultEventStage() && currentGameState.eventSchedule.stageState === "year_start_focus" && !currentGameState.eventSchedule.mainlineChosen) {
    const selected = eventScheduler.chooseMainline(mainlineCatalog, currentGameState, getGameContext());
    debugStage("本局主线已选择", { mainline: selected.id });
    prepareYearStartQueue();
  }
  const farmingChoice = (option.focus === 'farming' && currentGameState.eventSchedule.stageState === 'year_start_focus') || option.tendency === 'farming' || option.id === 'farming';
  if (farmingChoice) {
    const farm = window.FarmEngine.migrate(currentGameState);
    farm.everFarming = true;
    const noLand = currentGameState.age <= 23 ? window.FarmEngine.noLandEvent(currentGameState) : null;
    if (noLand) currentGameState.eventSchedule.stageQueue.unshift(noLand);
    if (currentGameState.economy.market.active && window.FarmEngine.owned(currentGameState) === 0) injectRewardMarketOffer('field-offer');
  }
  if (currentGameState.eventSchedule.stageState === 'year_start_focus' && !currentGameState.focusReselectPending
      && !currentGameState.eventSchedule.stageQueue.some(event => event.id?.startsWith('farm-no-land:'))
      && (window.CareerEngine.guaranteeDue(currentGameState) || Math.random() < 0.18)) {
    const offer = window.CareerEngine.nextEvent(currentGameState);
    if (offer) currentGameState.eventSchedule.stageQueue.push(offer);
  }
  eventOptions.hidden = true;
  eventResult.hidden = false;
  window.NotificationEngine.clear(currentGameState, n => n.type === "life" && n.objectId === currentEvent.id);
  setEventPresentation(eventDisplayMode(currentEvent), true);
  eventResultText.textContent = option.dynamicResult ?? option.result;
  currentGameState.activeEventResolved=true;
  renderFeedback(feedback);
  renderEventStats();
  updateStageButton();
  platformService.scheduleAutoSave(currentGameState, "event_choice");
  if (!longGoalWasCompleted && currentGameState.stageGoal?.completed) {
    platformService.scheduleAutoSave(currentGameState, "long_goal_completed");
  }
  if (!secondStageGoalWasCompleted && currentGameState.secondStageGoal?.completed) {
    const stageReward = buildSecondStageGoalRewardEvent();
    if (stageReward) currentGameState.eventSchedule.stageQueue.unshift(stageReward);
    platformService.scheduleAutoSave(currentGameState, "long_goal_completed");
  }
  eventResult.querySelector("h3").focus({ preventScroll: true });
}

function renderEvent({ focus = true } = {}) {
  window.GameDiagnostics?.record('event-render', currentGameState, { eventId: currentEvent?.id });
  if(currentGameState.activeEvent?.id!==currentEvent.id)currentGameState.activeEventResolved=false;
  if (currentEvent && currentGameState?.economy && !currentGameState.activeEventResolved) window.NotificationEngine.add(currentGameState, "life", currentEvent.id, `choice:${currentGameState.economy.calendar.monthsElapsed}`);
  currentGameState.activeEvent=currentEvent;
  const displayMode = eventDisplayMode(currentEvent);
  stageModal.classList.toggle("event-card--goal-intro", currentEvent.id === "long-goal-intro");
  if (focus) stageModal.scrollTop = 0;
  if (displayMode === "chapter" && activeLifeTab !== "life") switchLifeTab("life");
  statusFocus.parentElement.hidden = isAdultEventStage();
  stageModal.classList.toggle("event-card--reward", currentEvent.id?.startsWith("annual-reward-"));
  const month = currentGameState.economy?.calendar.month ?? 1;
  eventProgress.textContent = `${month}月 · ${isExpansionStage() ? "兴业期" : isEstablishmentStage() ? "立业期" : "六年"}进度 ${currentStageYearNumber()}/${currentStageYearCount()}`;
  eventCategory.textContent = currentEvent.category;
  eventTitle.textContent = currentEvent.title;
  eventDescription.textContent = currentEvent.description;
  renderScene(currentEvent);
  stageModal.querySelector(".event-person-profile")?.remove();
  if (currentEvent.personProfileId) {
    const person = currentGameState.socialPeople?.[currentEvent.personProfileId]
      ?? currentGameState.householdMembers?.[currentEvent.personProfileId];
    if (person) {
      const profile = document.createElement("div");
      profile.className = "event-person-profile";
      const portrait = document.createElement("span");
      portrait.className = "event-person-avatar";
      avatarSystem.render(portrait, { gender: person.gender, avatarId: person.avatarId, age: person.age, fallbackText: person.name.slice(0, 1) });
      const details = document.createElement("span");
      const relation = currentGameState.relationships?.[person.id];
      const shownAge = Number.isFinite(person.birthMonth) ? Math.max(0,Math.floor((currentGameState.economy.calendar.monthsElapsed-person.birthMonth)/12)) : person.age;
      const knownTraits = person.revealedTraits?.length ? person.revealedTraits.join("、") : "尚待了解";
      const abilities = Object.entries(person.abilities ?? {}).slice(0, 2).map(([key, value]) => `${statLabels[key] ?? key}${value}`).join(" · ");
      details.textContent = `${person.name} · ${shownAge}岁 · ${person.gender === "male" ? "男" : person.gender === "female" ? "女" : "未详"} · ${person.occupation ?? "身份未详"}\n性格：${knownTraits} · ${abilities || "能力尚未了解"}\n关系：${relation?.relationStage ?? "未相识"} ${relation ? window.FamilyLife.renderHeartMeter(relation.value) : ""}`;
      profile.append(portrait, details);
      eventDescription.after(profile);
    }
  }
  eventOptions.replaceChildren();
  if (currentEvent.actorIds?.length > 1 && !currentEvent.selectedActorId) {
    currentEvent.actorIds.forEach((id) => {
      const member = currentGameState.householdMembers[id] ?? currentGameState.socialPeople?.[id];
      if (!member) return;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "event-option";
      button.textContent = `请${member.name}参与`;
      button.addEventListener("click", () => {
        currentEvent.selectedActorId = id;
        if (currentEvent.schedulerMeta) {
          currentEvent.schedulerMeta.participant = member.name;
          currentEvent.schedulerMeta.participantId = id;
        }
        renderEvent();
      }, { once: true });
      eventOptions.append(button);
    });
    eventOptions.hidden = false;
    eventResult.hidden = true;
    stageModal.hidden = false;
    setEventPresentation(displayMode);
    renderEventStats();
    return;
  }
  const actor = currentGameState.householdMembers?.[currentEvent.selectedActorId] ?? currentGameState.socialPeople?.[currentEvent.selectedActorId];
  if (actor) eventCategory.textContent += ` · ${actor.name}`;
  currentEvent.options.forEach((option) => {
    if(option.specialAction?.type==='establishment-buy-asset'){
      const action=option.specialAction;action.baseCostWen??=action.costWen;
      const quote=window.AssetEngine.quote(currentGameState,action.templateId,action.baseCostWen,action.partnership,action.lease);
      if(quote){action.expectedCost=quote.cost;option.originalLabel??=option.label;option.label=`${option.originalLabel.replace(/（.*?）/,'')}（${formatWen(quote.cost)}）`;option.conditions={...option.conditions,minStats:{...option.conditions?.minStats,money:quote.cost/1000}};}
      else option.schedulerAllowed=false;
    }
    if(option.specialAction?.type==='home-expand'){
      const quote=window.AssetEngine.homeQuote(currentGameState);
      if(quote){
        option.label=`支付${formatWen(quote.cost)}，${quote.kind==='upgrade'?'升级':'扩建'}${quote.name} Lv.${quote.targetLevel}`;
        option.conditions={...option.conditions,minStats:{...option.conditions?.minStats,money:quote.cost/1000,reputation:quote.requiredReputation}};
      }else option.schedulerAllowed=false;
    }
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
    if (option.shortNote) { const note = document.createElement('small'); note.className = 'event-option-note'; note.textContent = option.shortNote; button.append(note); }
    const hint = optionHint(option);
    if (hint) {
      const detail = document.createElement("small");
      detail.textContent = hint;
      const risk = hint.match(/把握：(高|中|低)/)?.[1];
      if (risk) detail.classList.add(`risk-${({ 高: "high", 中: "medium", 低: "low" })[risk]}`);
      button.append(detail);
    }
    if (optionIsDangerous(option)) {
      const warning = document.createElement("span");
      warning.className = "event-option-warning";
      warning.textContent = "谨慎选择";
      button.append(warning);
    }
    button.addEventListener("click", () => {
      if (option.openMarket) {
        // Browsing resolves this visit, but leaves its offers available for purchases.
        currentGameState.economy.market.presentedVisit = currentGameState.economy.market.triggeredCount;
        resolveEventOption(option);
        showMarketDrawer();
      } else resolveEventOption(option);
    }, { once: true });
    eventOptions.append(button);
  });
  if (currentEvent.id?.startsWith('farm-no-land:') && !currentGameState.farm.adLandClaimed
      && platformService.getStatus().activePlatform !== 'web' && typeof platformService.showRewardedAd === 'function') {
    const event = currentEvent, game = currentGameState;
    platformService.AdService?.isRewardedAdAvailable().then(available => {
      if (!available || currentEvent !== event || !eventResult.hidden || game.farm.adLandClaimed) return;
      const button = document.createElement('button'); button.type = 'button'; button.className = 'event-option';
      button.textContent = '📺 完整观看广告，获得第一亩基础田';
      button.addEventListener('click', async () => {
        if (button.disabled) return;
        button.disabled = true;
        try {
          const result = await platformService.showRewardedAd('starter_field', async ({ rewardId }) => {
            const granted = window.FarmEngine.grantAdLand(game, rewardId);
            if (!granted.ok) throw new Error(granted.message);
            await platformService.scheduleAutoSave(game, 'starter_field_ad');
          });
          if (result?.rewarded && currentGameState === game && currentEvent === event)
            resolveEventOption({ id: 'farm-ad-land', label: '领取第一亩基础田', result: '基础田契已记入家业，可以开始播种。', effects: {} });
          else button.disabled = false;
        } catch { button.disabled = false; }
      }, { once: false });
      eventOptions.append(button);
    }).catch(() => {});
  }
  if (currentEvent.rewardedAid === "emergency_money" && typeof platformService.showRewardedAd === "function") {
    const event = currentEvent;
    const year = Math.floor(currentGameState.economy.calendar.monthsElapsed / 12);
    const claims = (currentGameState.rewardedAdClaims ?? []).filter((claim) => claim.year === year);
    if (claims.length < window.FamilyLife.livelihoodConfig.maxAidClaimsPerYear && !claims.some((claim) => claim.eventId === event.id)) {
      platformService.AdService.isRewardedAdAvailable().then((available) => {
        if (!available || currentEvent !== event || !eventResult.hidden) return;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "event-option";
        button.textContent = "📺 观看广告，获得少量应急资助";
        button.addEventListener("click", async () => {
          if (stageTransitioning) return;
          stageTransitioning = true;
          eventOptions.querySelectorAll("button").forEach((entry) => { entry.disabled = true; });
          let result;
          try { result = await platformService.showRewardedAd("emergency_money", async ({ rewardId }) => {
            currentGameState.rewardedAdClaims ??= [];
            if (currentGameState.rewardedAdClaims.some((claim) => claim.eventId === event.id || claim.rewardId === rewardId)) throw new Error("duplicate reward claim");
            currentGameState.rewardedAdClaims.push({ rewardId, eventId: event.id, year, month: currentGameState.economy.calendar.monthsElapsed });
            const aidWen = window.FamilyLife.livelihoodConfig.emergencyAidWen;
            currentGameState.moneyWen = moneyUtils.clampWen(currentGameState.moneyWen + aidWen);
            economyEngine.syncMoney(currentGameState);
            economyEngine.recordLedger(currentGameState, { type: "aid", year: currentGameState.demoYear, month: currentGameState.economy.calendar.month, absoluteMonth: currentGameState.economy.calendar.monthsElapsed, label: "应急资助", lines: [{ label: "应急资助", amount: aidWen }], income: aidWen, expense: 0, net: aidWen });
          }); } catch (error) { console.warn("应急广告不可用", error); result = { rewarded: false }; }
          stageTransitioning = false;
          if (!result?.rewarded) {
            eventDescription.textContent = `${event.description} 广告未完整观看或暂不可用，本次没有发放奖励。`;
            eventOptions.querySelectorAll("button").forEach((entry) => { entry.disabled = false; });
            button.remove();
            return;
          }
          resolveEventOption({ id: "emergency-aid", label: "接受应急资助", result: "一笔应急资助暂时缓解了家中周转困难。", effects: {} });
        }, { once: true });
        eventOptions.insertBefore(button, eventOptions.lastElementChild);
      }).catch(() => {});
    }
  }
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
  const farmRenewal=window.FarmEngine?.renewalEvent(currentGameState);
  if (farmRenewal && queue.length < 2) queue.push(farmRenewal);
  const projectDecision=window.LongProjectEngine?.nextDecisionEvent(currentGameState);
  if(projectDecision)queue.push(projectDecision);
  const disease = buildPendingDiseaseEvent();
  const dueSocial = socialEngine.nextDueStageEvent(currentGameState);
  const repair = buildRepairStageEvent();
  const rumor = buildRumorStageEvent();
  const urgentChild = isAdultEventStage() ? window.FamilyLife.urgentChildEvent(currentGameState) : null;
  if (disease && queue.length<1) queue.push(disease);
  else if (dueSocial) queue.push(dueSocial);
  else if (repair) queue.push(repair);
  else if (urgentChild) queue.push(urgentChild);
  else if (rumor) queue.push(rumor);
  else if (!isAdultEventStage() && Math.random() < 0.12) {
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
  const careerFollowUp = window.CareerEngine?.trialEvent(currentGameState) ?? window.CareerEngine?.referralEvent(currentGameState);
  if (careerFollowUp) queue.push(careerFollowUp);
  const projectDecision=window.LongProjectEngine?.nextDecisionEvent(currentGameState);
  if(projectDecision)queue.push(projectDecision);
  const disease = buildPendingDiseaseEvent();
  const repair = buildRepairStageEvent();
  const dueSocial = socialEngine.nextDueStageEvent(currentGameState);
  if (disease && queue.length<2) queue.push(disease);
  else if (repair) queue.push(repair);
  else if (dueSocial) queue.push(dueSocial);
  const careerPool = isExpansionStage() ? window.CareerEngine.scenePool(currentGameState) : [];
  const pool = [...generalEventPool, ...careerPool];
  const careerScene = careerPool.length && Math.random() < 0.55
    ? eventScheduler.selectGeneral(careerPool, currentGameState, getGameContext(), engine, eventSchedulerConfig) : null;
  const focusEvent = careerScene ?? eventScheduler.selectGeneral(pool, currentGameState, getGameContext(), engine, eventSchedulerConfig, { guaranteedFocus: !isAdultEventStage() });
  if (queue.length < 2) queue.push(focusEvent ?? makeFallbackEvent("midyear_events"));
  const consequence = queue.length < 2 ? buildDueConsequenceEvent() : null;
  if (consequence) queue.push(consequence);
  const market = buildMarketStageEvent();
  if (queue.length < 2 && market) queue.push(market);
  else if (queue.length < 2 && Math.random() < socialEngine.phaseTriggerChance(currentGameState, "midyear_events")) {
    const socialEvent = socialEngine.selectEvent(currentGameState, "midyear_events");
    if (socialEvent) queue.push(socialEvent);
  }
  const guaranteed = window.FocusEngine.guaranteedEvent(currentGameState);
  if (guaranteed) {
    guaranteed.focusGuaranteedYear = currentGameState.demoYear;
    queue.splice(Math.min(1, queue.length), 0, guaranteed);
  }
  currentGameState.eventSchedule.stageQueue = queue.slice(0, 2);
  debugStage("年中事件队列已建立", { candidates: queue.map((event) => event.id) });
}

function prepareYearEndQueue() {
  const queue = [];
  const farmRenewal=window.FarmEngine?.renewalEvent(currentGameState);
  if (farmRenewal) queue.push(farmRenewal);
  const careerFollowUp = window.CareerEngine?.trialEvent(currentGameState) ?? window.CareerEngine?.referralEvent(currentGameState);
  if (careerFollowUp) queue.push(careerFollowUp);
  const projectDecision=window.LongProjectEngine?.nextDecisionEvent(currentGameState);
  if(projectDecision)queue.push(projectDecision);
  const disease = buildPendingDiseaseEvent();
  const repair = buildRepairStageEvent();
  const dueSocial = socialEngine.nextDueStageEvent(currentGameState);
  const urgentChild = isAdultEventStage() ? window.FamilyLife.urgentChildEvent(currentGameState) : null;
  const familyEvent = urgentChild ?? (isAdultEventStage() ? window.FamilyLife.household(currentGameState) : null);
  if (disease) queue.push(disease);
  if (repair && queue.length < 2) queue.push(repair);
  if (dueSocial && queue.length < 2) queue.push(dueSocial);
  if (familyEvent && queue.length < 2) queue.push(familyEvent);
  const familyDevelopmentDue = isAdultEventStage()
    && currentGameState.economy.calendar.monthsElapsed - (currentGameState.familyState?.lastFamilyDevelopmentMonth ?? 0) >= establishmentConfig.familyDevelopmentGuaranteeMonths;
  if (familyDevelopmentDue && queue.length < 2) {
    const developmentPool = generalEventPool.filter((event) => event.id?.startsWith("est-") && event.tags?.some((tag) => ["家庭", "人物", "资产", "经商", "务农"].includes(tag)));
    const development = eventScheduler.selectGeneral(developmentPool, currentGameState, getGameContext(), engine, eventSchedulerConfig);
    if (development) {
      queue.push(development);
      currentGameState.familyState.lastFamilyDevelopmentMonth = currentGameState.economy.calendar.monthsElapsed;
    }
  }
  const activeLine = currentGameState.eventSchedule.activeMainline;
  const currentProgress = activeLine ? (currentGameState.chainProgress[activeLine.id] ?? 0) : 0;
  const shouldAdvanceMainline = !isAdultEventStage() && activeLine && currentProgress < 4 && (currentGameState.demoYear <= 4 || 7 - currentGameState.demoYear <= 4 - currentProgress);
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
  const queue = currentGameState.eventSchedule.stageQueue;
  currentEvent = queue[0];
  if (!currentEvent) currentEvent = makeFallbackEvent(currentGameState.eventSchedule.stageState);
  currentGameState.activeEventResolved=false;
  renderEvent();
  if (queue.length) queue.shift();
}

function beginYear() {
  currentGameState.age = STARTING_AGE + currentGameState.demoYear - 1 + (currentGameState.expansionStarted ? 1 : 0);
  const policy = window.LifeStage.developmentPolicy(currentGameState.age);
  currentGameState.currentLifeStage = policy.stageId;
  if (!policy.contentAvailable) { if (currentGameState.expansionStarted) showAge79Summary(); else showAge35Ending(); return; }
  establishmentEngine.syncHouseholdAges(currentGameState);
  showYearTransition();
  if (policy.directionMode === "event-inferred") {
    window.FamilyLife.migrate(currentGameState);
    currentGameState.annualFocus = window.FocusEngine.infer(currentGameState);
    window.FocusEngine.activate(currentGameState, currentGameState.annualFocus, window.FocusEngine.inspect(currentGameState, currentGameState.annualFocus).branch, false);
    currentGameState.annualGoal = null;
    currentGameState.eventSchedule.stageQueue = [];
    setStageState("year_start_events");
    currentEvent = window.FamilyLife.personal(currentGameState);
    renderEvent();
    return;
  }
  currentGameState.annualFocus = null;
  currentGameState.annualGoal = null;
  currentGameState.eventSchedule.stageQueue = [];
  currentGameState.eventSchedule.yearEndNarrative = null;
  setStageState("year_start_focus");
  currentEvent = window.FocusEngine.choiceEvent(currentGameState);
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
  const outcome = window.FocusEngine.yearEnd(currentGameState);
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
  const annualMoneyChange = moneyUtils.liangToWen(feedback.statChanges.money ?? 0);
  if (annualMoneyChange) {
    economyEngine.recordLedger(currentGameState, {
      type: "annual-result", year: currentGameState.demoYear,
      month: currentGameState.economy.calendar.month, absoluteMonth: currentGameState.economy.calendar.monthsElapsed,
      label: "年度经营结果", lines: [{ label: "年度经营结果", amount: annualMoneyChange }],
      income: Math.max(0, annualMoneyChange), expense: Math.max(0, -annualMoneyChange), net: annualMoneyChange,
    });
  }
  if (outcome?.result) currentGameState.economy.notices.push(outcome.result);
  feedback.notices.push(...window.MilestoneEngine.check(currentGameState));
  const rewardEvent = isAdultEventStage() ? null : buildAnnualRewardEvent();
  const longGoalOpportunity = isAdultEventStage() ? null : buildLongGoalOpportunityEvent();
  currentGameState.eventSchedule.stageQueue = [longGoalOpportunity, rewardEvent, buildLedgerStageEvent()].filter(Boolean);
  platformService.scheduleAutoSave(currentGameState, "year_ledger");
  renderNextStageEvent();
  renderFeedback(feedback);
}

function updateStageButton() {
  const stage = currentGameState.eventSchedule.stageState;
  const hasMore = currentGameState.eventSchedule.stageQueue.length > 0;
  if (stage === "long_goal_intro") nextEventButton.textContent = "开始第一年";
  else if (stage === "second_stage_intro") nextEventButton.textContent = "开始二十二岁";
  else if (stage === "year_start_focus") nextEventButton.textContent = hasMore ? "处理年初事务" : "进入年中";
  else if (stage === "year_start_events") nextEventButton.textContent = hasMore ? "处理下一件年初事务" : "进入年中";
  else if (stage === "midyear_events") nextEventButton.textContent = hasMore ? "处理下一件年中事务" : "进入岁末";
  else if (stage === "year_end_events") nextEventButton.textContent = hasMore ? "处理下一件岁末事务" : "查看年度账本";
  else if (stage === "year_end_ledger") nextEventButton.textContent = hasMore
    ? "查看下一项岁末结果"
    : currentGameState.demoYear === currentStageEndYear() ? "查看阶段小结" : "开始下一年";
}

function advanceStageAfterResult() {
  window.GameDiagnostics?.record('stage-advance', currentGameState, { eventId: currentEvent?.id });
  currentGameState.activeEvent=null;
  currentGameState.activeEventResolved=false;
  if (currentGameState.focusReselectPending) {
    currentGameState.focusReselectPending = false;
    currentGameState.farm.noLandPrompted = false;
    currentGameState.annualFocus = null;
    currentGameState.annualGoal = null;
    currentGameState.focusPlan = null;
    Object.keys(currentGameState.flags).filter(flag => flag.startsWith('focus:')).forEach(flag => delete currentGameState.flags[flag]);
    currentGameState.eventSchedule.stageQueue = [];
    setStageState('year_start_focus');
    currentEvent = window.FocusEngine.choiceEvent(currentGameState);
    renderEvent();
    return;
  }
  const stage = currentGameState.eventSchedule.stageState;
  if (["year_start_events", "midyear_events", "year_end_events", "year_end_ledger"].includes(stage) && currentGameState.eventSchedule.stageQueue.length) {
    renderNextStageEvent();
    return;
  }
  if (["long_goal_intro", "second_stage_intro", "third_stage_intro"].includes(stage)) beginYear();
  else if (stage === "year_start_focus") {
    if (currentGameState.eventSchedule.stageQueue.length) {
      setStageState("year_start_events");
      renderNextStageEvent();
    } else enterMidyear();
  } else if (stage === "year_start_events") enterMidyear();
  else if (stage === "midyear_events") enterYearEnd();
  else if (stage === "year_end_events") enterYearLedger();
  else if (stage === "year_end_ledger") {
    if (currentGameState.demoYear === currentStageEndYear()) showEnding();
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

function showAge35Ending() {
  currentGameState.age = 35;
  currentGameState.currentLifeStage = "establishment";
  establishmentEngine.syncHouseholdAges(currentGameState);
  const summary = establishmentEngine.buildSummary(currentGameState);
  const goal = currentGameState.secondStageGoal;
  const spouse = currentGameState.spouseId ? currentGameState.householdMembers[currentGameState.spouseId] : null;
  const children = currentGameState.childIds.map((id) => currentGameState.householdMembers[id]).filter(Boolean);
  const firstGoal = getGoalConfig();
  eventScreen.hidden = true;
  stageModalBackdrop.hidden = true;
  stageModal.hidden = true;
  endingScreen.hidden = false;
  endingEyebrow.textContent = "第二阶段人生小结";
  avatarSystem.render(endingAvatar, currentGameState);
  endingTitle.textContent = summary.title;
  endingAge.textContent = `35岁 · ${currentGameState.name} · ${currentGameState.identity}`;
  endingGoalStatus.textContent = goal?.completed ? "已达成" : "仍在推进";
  endingGoalText.textContent = goal ? `${goal.icon} ${goal.title} · ${goal.progress}/${goal.target}` : "立业期的道路仍可继续";
  endingSummary.textContent = summary.biography;
  endingMoney.textContent = `${formatLiang(currentGameState.money)} 两（${formatWen(currentGameState.moneyWen)}）`;
  endingLand.textContent = `${currentGameState.land} 亩`;
  endingReputation.textContent = currentGameState.reputation;
  endingAbility.textContent = `${statLabels[summary.strongest]} ${currentGameState[summary.strongest]} · ${progressionEngine.abilityStage(currentGameState[summary.strongest]).label}`;
  const stageMemories = [...currentGameState.experiences]
    .filter((item) => item.age >= 22)
    .sort((a, b) => (b.importance ?? 0) - (a.importance ?? 0))
    .slice(0, 6)
    .map((item) => `${item.age}岁 · ${item.label}`);
  fillList(endingExperiences, stageMemories, "这段岁月平稳而踏实");
  const familyLines = [
    spouse ? `伴侣：${spouse.name} · ${spouse.occupation ?? "共同持家"}` : "伴侣：未婚，人生并未因此被判为失败",
    ...children.map((child) => `子女：${child.name} · ${child.age}岁 · ${child.stage}`),
    ...socialEngine.knownPeople(currentGameState).filter(({ person }) => person.id !== currentGameState.spouseId).slice(0, 4).map(({ person, relation }) => `${person.name}：${relation.relationStage}`),
    ...currentGameState.socialState.promises.filter((promise) => promise.status === "pending").slice(0, 3).map((promise) => `未完成承诺：${promise.description}`),
  ];
  fillList(endingRelationships, familyLines, "暂无关键人物关系");
  fillList(endingItems, [
    `家业总评：${platformService.calculateFamilyScore(currentGameState)}`,
    `十五岁之志：${firstGoal?.shortLabel ?? "未记录"} · ${currentGameState.stageGoal?.completed ? "已完成" : "仍可继续"}`,
    `立业期目标：${goal?.title ?? "未记录"} · ${goal?.completed ? "已完成" : "仍可继续"}`,
    `过去一年家庭收入：${formatWen(summary.annualIncome)}；支出：${formatWen(summary.annualExpense)}`,
    ...(currentGameState.careerId ? [`当前职业：${currentGameState.careerIdentity}`] : []),
    ...(currentGameState.examProgress?.rank ? [`应试身份：${currentGameState.examProgress.rank}`] : []),
    ...(currentGameState.unlockedTitles ?? []).map((title) => `称号：${title}`),
    ...Object.entries(currentGameState.researchProgress ?? {}).filter(([, progress]) => progress.resolved).slice(0, 3).map(([id]) => `旧物线索已处理：${itemActions.definitionFor(id).name}`),
    ...(window.LongProjectEngine?.list(currentGameState)??[]).slice(-4).map((project)=>`${project.status==='completed'?'已结清':'仍在进行'}：${project.name} · 合作人${window.LongProjectEngine.personName(currentGameState,project.partnerId)??'旧合约未记名'} · 已收${formatWen(project.receivedWen)}，已付${formatWen(project.paidCostsWen)}`),
    ...Object.values(currentGameState.assets).map((asset) => `${asset.name} · ${asset.status} · 等级${asset.level}`),
    ...Object.values(currentGameState.items).slice(0, 5).map((item) => item.name ?? item.label),
  ], "家业仍在起步");
  chapterHookTitle.textContent = "第三阶段：家业与传承";
  chapterHookText.textContent = `下一阶段倾向：${summary.nextInclination}。伴侣、子女、家业、关系与未完承诺都已经保存在当前人生中。`;
  chapterHookOptions.replaceChildren();
  chapterHookStatus.textContent = "三十六岁起，职业、家业和旧日关系会继续带来新机会。";
  continueLifeButton.hidden = false;
  endingComingSoon.textContent = "下一阶段：36—79岁 · 兴业与守成";
  platformService.scheduleAutoSave(currentGameState, "age_35_summary");
  platformService.LeaderboardService.submitScore("family_score", platformService.calculateFamilyScore(currentGameState), { age: 35, goalId: goal?.id ?? null });
  document.title = `三十五岁人生小结｜${GAME_NAME}`;
  endingTitle.focus({ preventScroll: true });
}

function showAge79Summary() {
  currentGameState.age = 79;
  currentGameState.currentLifeStage = 'expansion';
  const achievements = currentGameState.careerAchievements ?? [];
  currentGameState.stage79Summary ??= {
    age: 79, careerId: currentGameState.careerId, moneyWen: currentGameState.moneyWen,
    achievementIds: achievements.map(entry => entry.sourceEventId), month: currentGameState.economy.calendar.monthsElapsed,
  };
  eventScreen.hidden = true;
  stageModalBackdrop.hidden = true;
  stageModal.hidden = true;
  endingScreen.hidden = false;
  endingEyebrow.textContent = '第三阶段人生小结';
  avatarSystem.render(endingAvatar, currentGameState);
  endingTitle.textContent = '七十九岁 · 兴业与守成';
  endingAge.textContent = `79岁 · ${currentGameState.name} · ${currentGameState.identity}`;
  endingGoalStatus.textContent = achievements.length ? `代表成果 ${achievements.length} 项` : '仍在积累';
  endingGoalText.textContent = currentGameState.careerIdentity ?? '自由经营家业';
  endingSummary.textContent = `${currentGameState.name}走过兴业与守成的岁月。${currentGameState.careerId ? `如今仍担任${currentGameState.careerIdentity}。` : '未以正式职业定义自己。'}${achievements.length ? `留下了${achievements.map(entry => entry.title).join('、')}。` : '旧日经历与家业仍有回响。'}这一生尚未到结局。`;
  endingMoney.textContent = `${formatLiang(currentGameState.money)} 两（${formatWen(currentGameState.moneyWen)}）`;
  endingLand.textContent = `${currentGameState.land} 亩`;
  endingReputation.textContent = currentGameState.reputation;
  const strongest = ['intellect', 'farming', 'commerce', 'charm', 'diligence'].sort((a, b) => currentGameState[b] - currentGameState[a])[0];
  endingAbility.textContent = `${statLabels[strongest]} ${currentGameState[strongest]}`;
  fillList(endingExperiences, currentGameState.experiences.filter(entry => entry.age >= 36).slice(-6).map(entry => `${entry.age}岁 · ${entry.label}`), '这些年平稳度过');
  fillList(endingRelationships, [
    currentGameState.spouseId ? `伴侣：${currentGameState.householdMembers[currentGameState.spouseId]?.name ?? '仍在身边'}` : '未婚',
    ...currentGameState.childIds.map(id => currentGameState.householdMembers[id]).filter(Boolean).map(child => `子女：${child.name} · ${child.age}岁`),
  ], '暂无家庭记录');
  fillList(endingItems, [
    `家业资产 ${Object.keys(currentGameState.assets ?? {}).length} 项`,
    ...achievements.map(entry => `${entry.age}岁 · ${entry.title}`),
  ], '家业仍在继续');
  chapterHookTitle.textContent = '下一阶段：暮年与人生结局';
  chapterHookText.textContent = '80岁以后的正式内容尚未开放；当前人生与未完约定已保存在存档中。';
  chapterHookOptions.replaceChildren();
  chapterHookStatus.textContent = '七十九岁小结不是寿终。';
  continueLifeButton.hidden = true;
  endingComingSoon.textContent = '80—100岁 · 待开发';
  platformService.scheduleAutoSave(currentGameState, 'age_79_summary');
  document.title = `七十九岁人生小结｜${GAME_NAME}`;
  endingTitle.focus({ preventScroll: true });
}

function showEnding() {
  if (isExpansionStage() || currentGameState.stage79Summary) { showAge79Summary(); return; }
  if (isEstablishmentStage() || currentGameState.age >= 35 || currentGameState.demoYear >= establishmentConfig.endDemoYear) {
    showAge35Ending();
    return;
  }
  currentGameState.age = STARTING_AGE + DEMO_YEARS;
  const ending = buildPhaseEnding();
  eventScreen.hidden = true;
  stageModalBackdrop.hidden = true;
  stageModal.hidden = true;
  endingScreen.hidden = false;
  endingEyebrow.textContent = "第一阶段人生小结";
  avatarSystem.render(endingAvatar, currentGameState);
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
  chapterHookStatus.textContent = `暂定下一阶段目标：${chapterHook.primary.goals[0]}。可继续进入立业与成家阶段。`;
  continueLifeButton.hidden = false;
  endingComingSoon.textContent = "下一阶段：22—35岁 · 立业与成家";
  platformService.scheduleAutoSave(currentGameState, "age_21_summary");
  platformService.LeaderboardService.submitScore("family_score", platformService.calculateFamilyScore(currentGameState), {
    age: currentGameState.age,
    goalId: currentGameState.stageGoal?.id ?? null,
  });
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

resumeSaveButton.addEventListener("click",async()=>{
  resumeSaveButton.disabled=true;
  try{
    const saved=await platformService.loadGameState();
    if(!saved?.gameState)throw new Error('没有可读取的本地存档');
    currentGameState=engine.migrateState(saved.gameState);
    selectedGender=currentGameState.gender;selectedIdentityKey=currentGameState.identityKey;
    selectedFamilyId=currentGameState.familyId;selectedAvatar=currentGameState.avatar;
    [welcomeScreen,genderScreen,identityScreen,familyScreen,profileScreen,childhoodScreen,openingScreen,endingScreen].forEach(screen=>{screen.hidden=true;});
    startBackgroundMusic();
    checkRealConstruction();
    if(currentGameState.stage79Summary){showAge79Summary();}
    else if(currentGameState.stage35Summary&&currentGameState.age>=35&&!currentGameState.expansionStarted){showAge35Ending();}
    else if(currentGameState.age===21&&currentGameState.eventSchedule?.stageState==='year_end_ledger'&&!currentGameState.activeEvent){showEnding();}
    else{
      eventScreen.hidden=false;
      switchLifeTab("life");
      currentEvent=currentGameState.activeEvent??null;
      if(currentEvent&&currentGameState.activeEventResolved)advanceStageAfterResult();
      else if(currentEvent)renderEvent();
      else if(currentGameState.eventSchedule?.stageQueue?.length)renderNextStageEvent();
      else if(currentGameState.eventSchedule?.stageState==='year_start_focus'){
        if (window.LifeStage.developmentPolicy(currentGameState.age).directionMode === "annual-choice") {
          currentEvent=window.FocusEngine.choiceEvent(currentGameState);renderEvent();
        } else beginYear();
      }else{
        currentEvent=makeFallbackEvent(currentGameState.eventSchedule?.stageState??'year_start_events');renderEvent();
      }
    }
    platformService.scheduleAutoSave(currentGameState,'resumed_save');
  }catch(error){console.warn('读取本地存档失败',error);resumeSaveButton.textContent='存档暂时无法读取';}
  finally{resumeSaveButton.disabled=false;}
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
  currentGameState = engine.migrateState(currentGameState);
  selectedGender = currentGameState.gender;
  selectedAvatar = currentGameState.avatar;
  currentGameState.demoYear = 1;
  economyEngine.initializeEconomy(currentGameState, economyConfig);
  eventScheduler.initialize(currentGameState);
  socialEngine.initialize(currentGameState);
  itemActions.normalizeInventory(currentGameState);
  window.MilestoneEngine.migrate(currentGameState);
  if (!currentGameState.stageGoal) currentGameState.stageGoal = progressionEngine.selectLongGoal(storyData.goals, currentGameState, getGameContext());
  openingScreen.hidden = true;
  eventScreen.hidden = false;
  switchLifeTab("life");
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
  } catch (error) {
    window.GameDiagnostics?.record('stage-error', currentGameState, { error: error.stack ?? String(error) });
    nextEventButton.disabled = false;
    throw error;
  } finally {
    stageTransitioning = false;
  }
});

function primaryPageCard(title, lines, actionLabel, action) {
  const card = document.createElement("article"); card.className = "life-page-card";
  const heading = document.createElement("h3"); heading.textContent = title; card.append(heading);
  for (const line of lines) { const text = document.createElement("p"); text.textContent = line; card.append(text); }
  if (action) card.append(makeItemDialogButton(actionLabel, action, "secondary-button"));
  return card;
}

function renderPrimaryToolPage(panel) {
  if (panel === "life" || !currentGameState?.economy) return;
  const titles = { character: ["人物", "◉"], inventory: ["行囊", "♧"], assets: ["家业", "⌂"], relations: ["关系", "♡"], ledger: ["账本", "▦"] };
  lifePageTitle.textContent = titles[panel][0];lifePageIcon.textContent = titles[panel][1];lifePageContent.replaceChildren();
  if (panel === "character") {
    const portrait = document.createElement("span");portrait.className = "life-page-avatar";
    avatarSystem.render(portrait,{gender:currentGameState.gender,avatarId:currentGameState.avatarId,age:currentGameState.age,fallbackText:currentGameState.name.slice(0,1)});
    lifePageContent.append(portrait,primaryPageCard(currentGameState.name,[`${currentGameState.age}岁 · ${currentGameState.identity}`,`职业：${currentGameState.careerId?currentGameState.careerIdentity:'尚未任职'} · 功名：${currentGameState.examProgress?.rank??'未取得'}`,`近期：${currentGameState.experiences.at(-1)?.label??'仍在经历新的人生'}`],"查看人物详情",()=>showCharacterDrawer()));
    const abilities=["intellect","farming","commerce","charm","diligence"].map(stat=>`${progressionData.abilityMeta[stat]?.icon??''} ${progressionData.abilityMeta[stat]?.label??stat} ${currentGameState[stat]??0}/100`);
    lifePageContent.append(primaryPageCard("人物能力",abilities,"查看能力用途",()=>showCharacterDrawer()));
  } else if (panel === "inventory") {
    const items=itemActions.inventory(currentGameState);
    lifePageContent.append(primaryPageCard(`行囊 · ${items.length}类`,items.length?items.slice(0,8).map(item=>`${item.name} ×${item.quantity} · ${item.description}`):["目前没有可操作的物品"],"打开行囊，使用或赠送",()=>showInventoryDialog()));
  } else if (panel === "assets") {
    appendAssetOverview(lifePageContent);
    const offers=economyEngine.availableMarketOffers(currentGameState,economyConfig);
    if(offers.length || (currentGameState.economy.market.active && window.FarmEngine.marketActivity(currentGameState))) { const card = primaryPageCard(`市集开放 · ${offers.length + window.FarmEngine.marketActivity(currentGameState)}项`,offers.slice(0,3).map(offer=>`${offer.name} · ${formatWen(economyEngine.offerQuote(currentGameState,offer,economyConfig))}`),"去市集",()=>showMarketDrawer()); if (window.NotificationEngine.active(currentGameState, "market").length) card.append(notificationBadge(1)); lifePageContent.append(card); }
  } else if (panel === "relations") {
    const people=socialEngine.knownPeople(currentGameState);
    lifePageContent.append(primaryPageCard(`已认识 ${people.length} 人`,people.slice(0,6).map(({person,relation})=>`${person.name} · ${person.occupation??'旧识'} · ${relation.relationStage}`),"查看人物关系与家族树",()=>showRelationsDrawer()));
  } else if (panel === "ledger") {
    const forecast=economyEngine.calculateMonthlySettlement(currentGameState);
    lifePageContent.append(primaryPageCard("收支摘要",[`预计收入 ${formatWen(forecast.income)} · 支出 ${formatWen(forecast.expense)}`,`预计净结余 ${formatWen(forecast.net,true)}`],"查看账本",()=>showLedgerDrawer()));
    const recent=(currentGameState.economy.ledger??[]).slice(-5).reverse().map(entry=>`${entry.label??'月度收支'} · ${formatWen(entry.net??0,true)}`);
    lifePageContent.append(primaryPageCard("最近账目",recent.length?recent:["账本尚无记录"],"查看完整账本",showFullLedgerDrawer));
  }
}

function switchLifeTab(panel) {
  if (!currentGameState || !lifeTabScroll.hasOwnProperty(panel)) return;
  lifeTabScroll[activeLifeTab] = eventScreen.scrollTop;
  activeLifeTab = panel;
  lifeDashboard.hidden = panel !== "life";
  lifePage.hidden = panel === "life";
  toolPanelButtons.forEach(button => {
    if (button.dataset.toolPanel === panel) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  if (panel !== "life") renderPrimaryToolPage(panel);
  updateNotificationUI();
  requestAnimationFrame(() => { eventScreen.scrollTop = lifeTabScroll[panel] ?? 0; });
}

toolPanelButtons.forEach(button => button.addEventListener("click", () => switchLifeTab(button.dataset.toolPanel)));

function showSettings(trigger) {
  openToolDrawer("游戏设置", "设置", trigger);
  itemDialogContent.append(primaryPageCard("声音", [audioToggle.textContent], "切换播放状态", () => {
    audioToggle.click(); itemDialogContent.querySelector(".life-page-card p").textContent = audioToggle.textContent;
  }));
  const saveCard = primaryPageCard("版本与存档", ["Alpha 0.1.0 · 本地存档"], currentGameState ? "保存当前进度" : null,
    currentGameState ? async () => {
      const button = itemDialogContent.querySelector(".life-page-card:nth-child(2) button");
      if (button) button.disabled = true;
      try { await platformService.saveGameState(currentGameState, "manual_save"); showDrawerFeedback("进度已保存。", itemDialogContent, "success"); }
      finally { if (button) button.disabled = false; }
    } : null);
  itemDialogContent.append(saveCard);
  if (currentGameState) itemDialogContent.append(makeItemDialogButton("查看家业排行榜", () => showLeaderboardDrawer()));
}
settingsButton.addEventListener("click", () => showSettings(settingsButton));
document.querySelector("#welcome-settings").addEventListener("click", (event) => showSettings(event.currentTarget));

statusMoney.addEventListener("click", () => { if (currentGameState) showLedgerDrawer(statusMoney); });
statusNet.addEventListener("click", () => { if (currentGameState) showLedgerDrawer(statusNet); });
stageGoalCard.addEventListener("click", () => { if (currentGameState) showGoalDetails(); });
document.addEventListener("keydown", trapImportantFocus, true);

itemDialog.addEventListener("close", () => {
  window.GameDiagnostics?.record('drawer-close', currentGameState);
  itemDialog.dataset.dirty = "false";
  if (currentGameState && !eventScreen.hidden) {
    renderEventStats();
    if (activeLifeTab !== "life") renderPrimaryToolPage(activeLifeTab);
    const importantUnresolved = eventResult.hidden && currentEvent && eventDisplayMode(currentEvent) === "important";
    if (eventResult.hidden && currentEvent) renderEvent({ focus: false });
    window.setTimeout(() => {
      if (importantUnresolved) eventTitle.focus({ preventScroll: true });
      else lastDrawerTrigger?.focus({ preventScroll: true });
    }, 0);
  }
  lastDrawerTrigger = null;
});

function mayCloseToolDialog() {
  return itemDialog.dataset.dirty !== "true" || window.confirm("输入尚未保存，确定关闭吗？");
}
itemDialog.addEventListener("input", event => {
  if (event.target.matches("input, textarea, select")) itemDialog.dataset.dirty = "true";
});
itemDialog.addEventListener("click", event => {
  if (event.target === itemDialog && mayCloseToolDialog()) itemDialog.close();
});
itemDialog.querySelector("form").addEventListener("submit", event => {
  if (!mayCloseToolDialog()) event.preventDefault();
});
itemDialog.addEventListener("cancel", event => {
  if (!mayCloseToolDialog()) event.preventDefault();
});
const drawerHandle = document.querySelector("#drawer-handle");
let drawerStart = null;
drawerHandle.addEventListener("pointerdown", event => { drawerStart = { x: event.clientX, y: event.clientY }; drawerHandle.setPointerCapture(event.pointerId); });
drawerHandle.addEventListener("pointerup", event => {
  if (!drawerStart) return;
  const down = event.clientY - drawerStart.y;
  const sideways = Math.abs(event.clientX - drawerStart.x);
  drawerStart = null;
  if (down > 72 && down > sideways * 1.3 && mayCloseToolDialog()) itemDialog.close();
});

continueLifeButton.addEventListener("click", () => {
  if (!currentGameState || currentGameState.age < 21) return;
  currentGameState = engine.migrateState(currentGameState);
  if (currentGameState.stage35Summary && !currentGameState.expansionStarted) {
    currentGameState.expansionStarted = true;
    currentGameState.demoYear = EXPANSION_START_YEAR;
    currentGameState.age = 36;
    currentGameState.currentLifeStage = 'expansion';
    currentGameState.annualGoal = null;
    currentGameState.eventSchedule.stageQueue = [];
    establishmentEngine.syncHouseholdAges(currentGameState);
    endingScreen.hidden = true;
    eventScreen.hidden = false;
    switchLifeTab('life');
    setStageState('third_stage_intro');
    currentEvent = { id: 'third-stage-intro', category: '新的人生阶段', displayMode: 'chapter',
      title: '三十六岁 · 兴业与守成',
      description: `这些年积下的职业、田产、亲友与旧约仍在。${currentGameState.careerId ? `你继续担任${currentGameState.careerIdentity}，也可转行或辞职。` : '你可以继续自由营生，也可能收到新的任职邀请。'}`,
      options: [{ id: 'enter-expansion', label: '继续这一生', result: '你把旧日经历带进新的年岁，照常料理家业与人情。', effects: {} }],
      schedulerMeta: { type: 'system', primaryTag: '阶段', variantId: 'expansion', participant: null } };
    renderEvent();
    platformService.scheduleAutoSave(currentGameState, 'entered_age_36');
    return;
  }
  const goal = establishmentEngine.initializeStage(currentGameState);
  endingScreen.hidden = true;
  eventScreen.hidden = false;
  switchLifeTab("life");
  setStageState("second_stage_intro");
  currentEvent = {
    id: "second-stage-goal-intro", category: "新的人生阶段", displayMode: "chapter",
    title: `二十二岁 · ${goal.title}`,
    description: `${goal.text} 这不是唯一道路，也不会强迫你成婚、开店或生育；它只为未来十四年提供一条可追踪的方向。`,
    options: [{ id: "accept-second-stage-goal", label: "继续这一生", result: `你把“${goal.title}”记入家中长远打算，仍可每年重新选择发展重心。`, effects: {} }],
    schedulerMeta: { type: "system", primaryTag: "阶段", variantId: goal.id, participant: null },
  };
  renderEvent();
  platformService.scheduleAutoSave(currentGameState, "entered_age_22");
  document.title = `二十二岁｜${GAME_NAME}`;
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

window.addEventListener("pagehide", () => {
  if (currentGameState) platformService.scheduleAutoSave(currentGameState, "pagehide");
});

platformService.init().then(async()=>{
  try{resumeSaveButton.hidden=!(await platformService.loadGameState())?.gameState;}
  catch(error){console.warn('检查本地存档失败',error);}
}).catch((error) => {
  console.warn("平台服务初始化失败，游戏将继续使用本地访客模式。", error);
});

reselectButton.addEventListener("click", () => {
  openingScreen.hidden = true;
  identityScreen.hidden = false;
  document.title = `选择出身｜${GAME_NAME}`;
  identityScreen.querySelector(`[data-identity="${selectedIdentityKey}"]`).focus({
    preventScroll: true,
  });
});


let marketExitCallback=null;
let purchaseSequence=0;
function showDrawerFeedback(message, container, kind='error'){
  itemDialogContent.querySelectorAll('.drawer-feedback').forEach(node=>node.remove());
  const notice=document.createElement('p');
  notice.className=`drawer-feedback drawer-feedback--${kind}`;
  notice.setAttribute('role',kind==='error'?'alert':'status');
  notice.tabIndex=-1;
  notice.textContent=message;
  container.append(notice);
  notice.focus({preventScroll:true});
  notice.scrollIntoView({block:'nearest',behavior:'auto'});
}
function showMarketDrawer(onExit=null){
  marketExitCallback=onExit??marketExitCallback;
  openToolDrawer('市集与来客','挑选商品');
  const market=currentGameState.economy.market;
  const elapsed=currentGameState.economy.calendar.monthsElapsed;
  market.offers.forEach(offer=>{
    const row=document.createElement('section');row.className='drawer-section';
    const unit=economyEngine.offerQuote(currentGameState,offer,economyConfig);
    const stock=offer.catalogId==='field-offer' ? Math.min(offer.stock??1, Math.max(0,20-window.FarmEngine.owned(currentGameState))) : offer.stock??1;
    const info=document.createElement('p');
    info.textContent=`${offer.name} · 单价 ${formatWen(unit)} · ${stock>0?`库存 ${stock}`:'已售罄'}${offer.item?` · 持有 ${currentGameState.items[offer.item.id]?.quantity??0}`:''}`;
    row.append(info);
    if(offer.purchaseType==='asset'){
      const t=economyConfig.assets[offer.assetTemplate];
      const note=document.createElement('small');note.textContent=`同类持有量影响报价；预计${t.incomeCycle==='quarterly'?'季度':'月'}收入 ${formatWen(t.baseIncome)}，月维护 ${formatWen(t.maintenance)}。`;row.append(note);
    }
    const quantity=document.createElement('input');quantity.type='number';quantity.min='1';quantity.max=String(stock);quantity.step='1';quantity.value='1';quantity.setAttribute('aria-label',`${offer.name}购买数量`);quantity.style.width='5rem';
    const button=makeItemDialogButton('购买',()=>{
      if(button.disabled)return;button.disabled=true;
      const receipt=`purchase-${Date.now()}-${++purchaseSequence}`;
      const count=Number(quantity.value);
      const result=economyEngine.purchaseOffer(currentGameState,offer.offerId,economyConfig,count,receipt);
      if(!result.ok){
        const cost=offer.catalogId==='field-offer' ? (window.FarmEngine.landPurchaseQuote(currentGameState,count)?.totalWen ?? 0) : economyEngine.offerQuote(currentGameState,offer,economyConfig)*count;
        const missing=Number.isSafeInteger(count)&&count>0&&Number.isFinite(cost)?Math.max(0,cost-currentGameState.moneyWen):0;
        showDrawerFeedback(/现银不足/.test(result.message)&&missing>0?`现银不足：需 ${formatWen(cost)}，当前 ${formatWen(currentGameState.moneyWen)}，还差 ${formatWen(missing)}。`:result.message,row);
        button.disabled=false;
        return;
      }
      clearNotifications('market', 'market');
      platformService.scheduleAutoSave(currentGameState,'market_purchase');
      const notices=window.MilestoneEngine.check(currentGameState);
      renderEventStats();renderMarket();showMarketDrawer();
      showDrawerFeedback([result.message,...notices].join(' '),itemDialogContent,'success');
    });
    button.disabled=!market.active||stock<=0||offer.expiresAt<=elapsed;
    if (offer.catalogId === 'field-offer') {
      const estimate = document.createElement('small');
      const update = () => { const acres = Number(quantity.value) || 0; const quote = window.FarmEngine.landPurchaseQuote(currentGameState, acres); estimate.textContent = quote ? `首亩${formatWen(quote.firstUnitWen)}${acres > 1 ? ` · 其余每亩${formatWen(quote.regularUnitWen)}` : ''} · 购买${acres}亩 · 总价${formatWen(quote.totalWen)} · 购后自有${window.FarmEngine.owned(currentGameState) + acres}亩` : '请输入有效亩数'; };
      quantity.addEventListener('input', update); update(); row.append(estimate);
    }
    row.append(quantity,button);itemDialogContent.append(row);
  });
  const prices = window.FarmEngine.ensureMarketPrices(currentGameState);
  if (prices) {
    const seedSection = document.createElement('section'); seedSection.className = 'drawer-section';
    const heading = document.createElement('h3'); heading.textContent = '购买种子'; seedSection.append(heading);
    for (const [id, crop] of Object.entries(window.FarmEngine.crops)) {
      if (currentGameState.age < crop.minAge || !(prices.seedStock?.[id] > 0)) continue;
      const row = document.createElement('div'); row.className = 'market-offer';
      const label = document.createElement('p'); label.textContent = `${crop.icon} ${crop.name}种子 · ${formatWen(prices.seeds[id])}/份 · 剩余${prices.seedStock[id]}份 · ${crop.months}个月成熟 · 适播${crop.seasons.join('、')}月 · 预计每亩${Math.round(crop.yield * .85)}—${Math.round(crop.yield * 1.3)}份`;
      const amount = document.createElement('input'); amount.type = 'number'; amount.min = '1'; amount.max = String(prices.seedStock[id]); amount.value = '1'; amount.setAttribute('aria-label', `${crop.name}种子购买数量`);
      const total = document.createElement('small'); const update = () => { total.textContent = `预计总价 ${formatWen(prices.seeds[id] * (Number(amount.value) || 0))}`; }; amount.addEventListener('input', update); update();
      const buy = makeItemDialogButton('购买种子', () => {
        if (buy.disabled) return; buy.disabled = true;
        const result = window.FarmEngine.buySeeds(currentGameState, id, Number(amount.value));
        if (result.ok) { clearNotifications('market', 'market'); platformService.scheduleAutoSave(currentGameState, 'farm_buy_seeds'); renderEventStats(); showMarketDrawer(); }
        else buy.disabled = false;
        showDrawerFeedback(result.message, result.ok ? itemDialogContent : row, result.ok ? 'success' : 'error');
      });
      row.append(label, amount, total, buy); seedSection.append(row);
    }
    itemDialogContent.append(seedSection);
    const harvest = window.FarmEngine.migrate(currentGameState).harvestInventory;
    const sellSection = document.createElement('section'); sellSection.className = 'drawer-section';
    const sellTitle = document.createElement('h3'); sellTitle.textContent = '出售收成'; sellSection.append(sellTitle);
    for (const [id, stock] of Object.entries(harvest)) {
      if (!stock.quantity) continue;
      const crop = window.FarmEngine.crops[id], unit = prices.produce[id];
      const row = document.createElement('div'); row.className = 'market-offer';
      const label = document.createElement('p'); label.textContent = `${crop.icon} ${crop.name} · 可售${stock.quantity}份 · 单价${formatWen(unit)}`;
      const amount = document.createElement('input'); amount.type = 'number'; amount.min = '1'; amount.max = String(stock.quantity); amount.value = '1'; amount.setAttribute('aria-label', `${crop.name}出售数量`);
      const total = document.createElement('small'); const update = () => { total.textContent = `预计收入 ${formatWen(unit * (Number(amount.value) || 0))}`; }; amount.addEventListener('input', update); update();
      const sell = makeItemDialogButton('出售', () => {
        if (sell.disabled) return; sell.disabled = true;
        const result = window.FarmEngine.sellCrop(currentGameState, id, Number(amount.value));
        if (result.ok) { clearNotifications('market', 'market'); platformService.scheduleAutoSave(currentGameState, 'farm_sell_crop'); renderEventStats(); showMarketDrawer(); }
        else sell.disabled = false;
        showDrawerFeedback(result.message, result.ok ? itemDialogContent : row, result.ok ? 'success' : 'error');
      });
      row.append(label, amount, total, sell); sellSection.append(row);
    }
    if (sellSection.childElementCount > 1) itemDialogContent.append(sellSection);
  }
  itemDialogContent.append(makeItemDialogButton('逛完离开',()=>{ clearNotifications('market', 'market'); market.active=false; market.offers=[]; renderEventStats(); platformService.scheduleAutoSave(currentGameState, "market_leave"); itemDialog.close(); },'secondary-button'));
}
itemDialog.addEventListener('close',()=>{const exit=marketExitCallback;marketExitCallback=null;if(exit)exit();});

function showResidenceDetail(){
  clearNotifications("asset", "home");
  window.AssetEngine.migrate(currentGameState);checkRealConstruction();
  const info=window.AssetEngine.houseInfo(currentGameState);
  openToolDrawer('住宅管理',currentGameState.assets.home.name);
  const lines=[`自住住宅 · ${info.name} Lv.${info.level} · 入住 ${info.occupants}/${info.capacity} 人`,`已添置 ${info.facilities.length} 项设施，最近：${info.facilities.slice(-4).join('、')}`,`每月维护 ${formatWen(info.maintenance)}；${info.crowded?'超出舒适容量，生活便利暂时停用，不影响入住':`生活便利节省 ${formatWen(info.lifeRelief)}/月`}`];
  const panel=drawerSection('居住状况',lines,'');itemDialogContent.append(panel);
  if (currentGameState.economy.repairIncident) {
    const incident = currentGameState.economy.repairIncident;
    const repair = drawerSection(incident.title, [incident.text], '');
    for (const choice of incident.options) {
      const button = makeItemDialogButton(choice.label, () => {
        if (button.disabled) return; button.disabled = true;
        const result = economyEngine.resolveRepair(currentGameState, choice.id, economyConfig);
        if (result.ok) { platformService.scheduleAutoSave(currentGameState, 'home_repair'); renderEventStats(); showResidenceDetail(); showDrawerFeedback(result.message, itemDialogContent, 'success'); }
        else { button.disabled = false; showDrawerFeedback(result.message, repair, 'error'); }
      });
      button.disabled = currentGameState.moneyWen < choice.cost;
      repair.append(button);
    }
    itemDialogContent.append(repair);
  }
  const project=window.AssetEngine.activeProject(currentGameState);
  if(project){
    const target=economyConfig.development.housing.types[project.targetTypeId];
    panel.append(drawerSection('正在施工',[`${project.kind==='upgrade'?'升级':'扩建'}至${target?.name??'原定房型'} Lv.${project.targetLevel} · 已付${formatWen(project.costWen)}`,`完工改善：${target?.facilities[project.targetLevel-1]??'原定住宅设施'}`],''));
    const countdown=document.createElement('p');countdown.dataset.constructionId=project.id;panel.append(countdown);updateConstructionCountdowns();
    platformService.AdService?.isRewardedAdAvailable().then(available=>{
      if(!available||platformService.getStatus().activePlatform==='web'||!panel.isConnected||project.settled)return;
      const game=currentGameState,id=project.id;
      const button=makeItemDialogButton('📺 观看广告，立即完工',async()=>{
        button.disabled=true;
        try{
          const result=await platformService.showRewardedAd('complete_construction',async({rewardId})=>{
            game.rewardedAdClaims??=[];
            if(game.rewardedAdClaims.some(c=>c.projectId===id))return;
            if(!window.AssetEngine.complete(game,id,true))throw new Error('工程已完成或目标不符');
            game.rewardedAdClaims.push({projectId:id,rewardId,type:'complete_construction'});
            await platformService.scheduleAutoSave(game,'construction_ad_complete');
          });
          if(currentGameState===game){showEconomyMessage(result.rewarded?'工程已处理。':'广告未完成，原施工倒计时继续。');renderEventStats();showResidenceDetail();}
        }catch{showEconomyMessage('广告暂不可用，原施工倒计时继续。');button.disabled=false;}
      });panel.append(button);
    }).catch(()=>{});
  }else{
    const next=window.AssetEngine.homeQuote(currentGameState);
    if(next){
      const targetName=`${next.name} Lv.${next.targetLevel}`;
      panel.append(drawerSection(next.kind==='upgrade'?'下一级升级':'下一房型扩建',[
        `目标：${targetName} · ${next.kind==='upgrade'?'本房型逐级升级':'满级后扩建新房型'}`,
        `费用 ${formatWen(next.cost)} · 现实工期 ${next.durationMs/60000} 分钟`,
        `添置：${next.effect} · 舒适容量 ${next.capacity} 人 · 生活便利最多节省 ${formatWen(next.nextRelief)}/月`,
        ...(next.requiredReputation?[`名望要求 ${next.requiredReputation}，当前 ${currentGameState.reputation??0}`]:[])
      ],''));
      const startButton=makeItemDialogButton(`支付并开始${next.kind==='upgrade'?'升级':'扩建'}`,()=>{
        if(startButton.disabled)return;startButton.disabled=true;
        const result=window.AssetEngine.startHome(currentGameState);
        if(!result.ok){
          const missing=Math.max(0,next.cost-currentGameState.moneyWen);
          showDrawerFeedback(/现银不足/.test(result.message)&&missing>0?`现银不足：需 ${formatWen(next.cost)}，当前 ${formatWen(currentGameState.moneyWen)}，还差 ${formatWen(missing)}。`:result.message,panel);
          startButton.disabled=false;return;
        }
        platformService.scheduleAutoSave(currentGameState,'construction_started');renderEventStats();showResidenceDetail();showDrawerFeedback(result.message,itemDialogContent,'success');
      });panel.append(startButton);
      if(next.requiredReputation>(currentGameState.reputation??0)&&currentGameState.moneyWen>=next.cost){
        platformService.AdService?.isRewardedAdAvailable().then(available=>{
          if(!available||platformService.getStatus().activePlatform==='web'||!panel.isConnected)return;
          const game=currentGameState,signature=next.quoteKey;
          const button=makeItemDialogButton('📺 观看广告，代替本次名望资格',async()=>{
            button.disabled=true;
            const result=await platformService.showRewardedAd('waive_home_reputation',async({rewardId})=>{
              if(!window.AssetEngine.grantHomeReputationWaiver(game,signature,rewardId))throw new Error('住宅目标已变更');
              const begun=window.AssetEngine.startHome(game,{waiverRewardId:rewardId});
              if(!begun.ok){game.homeReputationWaivers=game.homeReputationWaivers.filter(claim=>claim.rewardId!==rewardId);throw new Error(begun.message);}
              await platformService.scheduleAutoSave(game,'construction_started');
            }).catch(()=>({rewarded:false}));
            if(currentGameState===game){showEconomyMessage(result.rewarded?'已支付扩建费用并开工，名望数值不变。':'广告未完成或条件变化，本次没有开工。');renderEventStats();showResidenceDetail();}
          });panel.append(button);
        }).catch(()=>{});
      }
    }else panel.append(document.createTextNode('住宅已达最终房型与等级。'));
  }
  itemDialogContent.append(makeItemDialogButton('返回家业',()=>showAssetsDrawer(),'secondary-button'));
}
function updateConstructionCountdowns(){
  document.querySelectorAll('[data-construction-id]').forEach(element=>{
    const p=currentGameState?.constructionProjects?.[element.dataset.constructionId];if(!p)return;
    const seconds=Math.max(0,Math.ceil((p.endsAt-Date.now())/1000));
    element.textContent=p.settled?'施工已完成':`正在${p.kind==='upgrade'?'升级':'扩建'} · 现实时间剩余 ${Math.floor(seconds/60)}分${seconds%60}秒`;
  });
}
function checkRealConstruction(){
  if(!currentGameState?.economy)return;
  if(window.AssetEngine.checkConstruction(currentGameState)){
    const notices=window.MilestoneEngine.check(currentGameState);showEconomyMessage(['住宅扩建已经完工。',...notices].join(' '));
    platformService.scheduleAutoSave(currentGameState,'construction_completed');
    updateNotificationUI();
  }
  updateConstructionCountdowns();
}
window.setInterval(checkRealConstruction,1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkRealConstruction();});
window.addEventListener('pageshow',checkRealConstruction);
