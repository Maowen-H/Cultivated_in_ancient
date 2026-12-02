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

  const positions = {
    child: "0% 0%",
    adult: "100% 0%",
    middle: "0% 100%",
    elder: "100% 100%",
  };

  function stageForAge(age) {
    if (age <= 2) return "infant";
    if (age <= 14) return "child";
    if (age <= 34) return "adult";
    if (age <= 59) return "middle";
    return "elder";
  }

  function poolForGender(gender) {
    return AVATAR_MANIFEST[gender] ?? [];
  }

  function findAvatar(gender, avatarId) {
    return poolForGender(gender).find((avatar) => avatar.id === avatarId) ?? poolForGender(gender)[0];
  }

  function randomAvatar(gender, currentId = null, random = Math.random) {
    const pool = poolForGender(gender);
    const choices = pool.filter((avatar) => avatar.id !== currentId);
    const available = choices.length ? choices : pool;
    return available[Math.floor(random() * available.length)];
  }

  function frameFor(gender, avatarId, age) {
    const stage = stageForAge(age);
    if (stage === "infant") return { ...AVATAR_MANIFEST.infant, stage, backgroundSize: "cover", backgroundPosition: "center" };
    const avatar = findAvatar(gender, avatarId);
    return { ...avatar, stage, backgroundSize: "200% 200%", backgroundPosition: positions[stage] };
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
    const probe = new Image();
    probe.addEventListener("load", () => { fallback.hidden = true; sprite.hidden = false; });
    probe.addEventListener("error", () => { fallback.hidden = false; sprite.hidden = true; });
    probe.src = frame.src;
    container.replaceChildren(sprite, fallback);
    return frame;
  }

  window.AVATAR_MANIFEST = AVATAR_MANIFEST;
  window.AvatarSystem = { stageForAge, poolForGender, findAvatar, randomAvatar, frameFor, render };
})();
