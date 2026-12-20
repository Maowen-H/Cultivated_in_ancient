(function () {
  const AVATAR_MANIFEST = {
    infant: { id: "infant", src: "assets/avatars/avatar_infant.png" },
    male: [1, 2, 3, 4, 5].map((number) => ({
      id: `male_${String(number).padStart(2, "0")}`,
      src: `assets/avatars/avatar_male_${String(number).padStart(2, "0")}.png`,
    })),
    female: [1, 2, 3, 4, 5].map((number) => ({
      id: `female_${String(number).padStart(2, "0")}`,
      src: `assets/avatars/avatar_female_${String(number).padStart(2, "0")}.png`,
    })),
  };
  const optimizedRoot = "assets/avatars/optimized";

  const positions = {
    child: "0% 0%",
    adult: "100% 0%",
    middle: "0% 100%",
    elder: "100% 100%",
  };
  const imageLoads = new Map();
  const scheduledNext = new Set();

  function preload(gender, avatarId, age) {
    const frame = frameFor(gender, avatarId, age);
    if (!imageLoads.has(frame.src)) {
      const image = new Image();
      const pending = new Promise((resolve) => {
        image.addEventListener("load", () => resolve(true), { once: true });
        image.addEventListener("error", () => resolve(false), { once: true });
      });
      imageLoads.set(frame.src, pending);
      image.src = frame.src;
    }
    return imageLoads.get(frame.src);
  }

  function stageForAge(age) {
    if (age <= 2) return "infant";
    if (age <= 14) return "child";
    if (age <= 34) return "adult";
    if (age <= 59) return "middle";
    return "elder";
  }

  function getAvatarPoolByGender(gender) {
    if (gender === "male") return AVATAR_MANIFEST.male;
    if (gender === "female") return AVATAR_MANIFEST.female;
    return [];
  }

  const poolForGender = getAvatarPoolByGender;

  function findAvatar(gender, avatarId) {
    return getAvatarPoolByGender(gender).find((avatar) => avatar.id === avatarId) ?? null;
  }

  function avatarBelongsToGender(gender, avatarId) {
    return Boolean(findAvatar(gender, avatarId));
  }

  function randomAvatar(gender, currentId = null, random = Math.random) {
    const pool = getAvatarPoolByGender(gender);
    if (!pool.length) return null;
    const choices = pool.filter((avatar) => avatar.id !== currentId);
    const available = choices.length ? choices : pool;
    const index = Math.min(available.length - 1, Math.max(0, Math.floor(random() * available.length)));
    return available[index];
  }

  function repairAvatarState(state, random = Math.random) {
    if (!state || typeof state !== "object") return null;
    const savedId = state.avatarId ?? state.avatar?.id ?? null;
    const avatar = findAvatar(state.gender, savedId) ?? randomAvatar(state.gender, null, random);
    if (!avatar) {
      state.avatarId = null;
      state.avatar = null;
      return null;
    }
    state.avatarId = avatar.id;
    state.avatar = { ...avatar, path: avatar.src };
    return state.avatar;
  }

  function frameFor(gender, avatarId, age) {
    const stage = stageForAge(age);
    if (stage === "infant") return { ...AVATAR_MANIFEST.infant, src: `${optimizedRoot}/avatar_infant.png`, stage, backgroundSize: "cover", backgroundPosition: "center" };
    const avatar = findAvatar(gender, avatarId) ?? getAvatarPoolByGender(gender)[0];
    if (!avatar) return { ...AVATAR_MANIFEST.infant, src: `${optimizedRoot}/avatar_infant.png`, stage, backgroundSize: "cover", backgroundPosition: "center" };
    return { ...avatar, src: `${optimizedRoot}/avatar_${avatar.id}_${stage}.png`, stage, backgroundSize: "cover", backgroundPosition: "center" };
  }

  function preloadNextStage(gender, avatarId, age) {
    const nextAge = age < 3 ? 3 : age < 15 ? 15 : age < 35 ? 35 : age < 60 ? 60 : null;
    if (nextAge === null || !findAvatar(gender, avatarId)) return;
    const key = `${gender}:${avatarId}:${nextAge}`;
    if (scheduledNext.has(key)) return;
    scheduledNext.add(key);
    const load = () => preload(gender, avatarId, nextAge);
    if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(load);
    else window.setTimeout(load, 0);
  }

  function render(container, { gender, avatarId, age, fallbackText = "头像" }) {
    const frame = frameFor(gender, avatarId, age);
    const sprite = document.createElement("span");
    sprite.className = `avatar-sprite avatar-sprite--${frame.stage}`;
    sprite.setAttribute("role", "img");
    sprite.setAttribute("aria-label", `${age}岁人物头像`);
    sprite.style.backgroundImage = `url("${frame.src}")`;
    sprite.style.backgroundSize = frame.backgroundSize;
    sprite.style.backgroundPosition = frame.backgroundPosition;
    const fallback = document.createElement("span");
    fallback.className = "avatar-placeholder";
    fallback.textContent = fallbackText;
    sprite.hidden = true;
    preload(gender, avatarId, age).then((loaded) => {
      if (!container.contains(sprite)) return;
      fallback.hidden = loaded;
      sprite.hidden = !loaded;
    });
    container.replaceChildren(sprite, fallback);
    return frame;
  }

  window.AVATAR_MANIFEST = AVATAR_MANIFEST;
  window.AvatarSystem = {
    stageForAge,
    getAvatarPoolByGender,
    poolForGender,
    findAvatar,
    avatarBelongsToGender,
    randomAvatar,
    repairAvatarState,
    frameFor,
    preload,
    preloadNextStage,
    render,
  };
})();
