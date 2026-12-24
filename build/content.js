(() => {
  // src/locale/en.js
  var en_default = {
    "error.no_energy": "No energy",
    "button.use_all": "Use all",
    "button.use_available": "Use",
    "button.details.none": "Need at least {{energyRequiredOne}} energy to start.",
    "button.details.partial": "Available attempts: {{fires}}. Energy: {{canSpend}} / {{energyRequiredAll}}.",
    "button.details.all": "Run all {{fires}} attempts, using {{energyRequiredAll}} energy.",
    "popup.eyebrow": "QUEST COMPANION",
    "popup.title": "Quest Button Checker",
    "popup.settings": "Settings",
    "popup.enabled": "Enable quest button",
    "popup.enabledHint": "Add a one-click quest action",
    "popup.delay": "Delay between clicks",
    "popup.delayHint": "Pause between each action",
    "popup.delayValue": "{{value}} ms",
    "popup.language": "Language",
    "popup.saved": "Settings saved.",
    "popup.saveFailed": "Could not save settings.",
    "popup.loadFailed": "Could not load settings.",
    "popup.version": "Installed version:",
    "popup.updates": "Updates",
    "popup.checkUpdate": "Check for updates",
    "popup.checking": "Checking for updates...",
    "popup.upToDate": "You are up to date (v{{version}}).",
    "popup.updateAvailable": "Version {{version}} is available.",
    "popup.checkFailed": "Could not check for updates. Check your connection and try again.",
    "popup.releases": "View releases"
  };

  // src/locale/pl.js
  var pl_default = {
    "error.no_energy": "Brak energii",
    "button.use_all": "Zu\u017Cyj ca\u0142o\u015B\u0107",
    "button.use_available": "Wykonaj",
    "button.details.none": "Potrzebujesz co najmniej {{energyRequiredOne}} energii.",
    "button.details.partial": "Dost\u0119pne pr\xF3by: {{fires}}. Energia: {{canSpend}} / {{energyRequiredAll}}.",
    "button.details.all": "Wykonaj wszystkie pr\xF3by, zu\u017Cywaj\u0105c {{energyRequiredAll}} energii.",
    "popup.eyebrow": "POMOCNIK WYPRAW",
    "popup.title": "Quest Button Checker",
    "popup.settings": "Ustawienia",
    "popup.enabled": "W\u0142\u0105cz przycisk wyprawy",
    "popup.enabledHint": "Dodaj przycisk szybkiego wykonywania wypraw",
    "popup.delay": "Op\xF3\u017Anienie mi\u0119dzy klikni\u0119ciami",
    "popup.delayHint": "Odst\u0119p mi\u0119dzy kolejnymi akcjami",
    "popup.delayValue": "{{value}} ms",
    "popup.language": "J\u0119zyk",
    "popup.saved": "Ustawienia zapisane.",
    "popup.saveFailed": "Nie uda\u0142o si\u0119 zapisa\u0107 ustawie\u0144.",
    "popup.loadFailed": "Nie uda\u0142o si\u0119 wczyta\u0107 ustawie\u0144.",
    "popup.version": "Zainstalowana wersja:",
    "popup.updates": "Aktualizacje",
    "popup.checkUpdate": "Sprawd\u017A aktualizacje",
    "popup.checking": "Sprawdzanie aktualizacji...",
    "popup.upToDate": "Masz aktualn\u0105 wersj\u0119 (v{{version}}).",
    "popup.updateAvailable": "Dost\u0119pna jest wersja {{version}}.",
    "popup.checkFailed": "Nie uda\u0142o si\u0119 sprawdzi\u0107 aktualizacji. Sprawd\u017A po\u0142\u0105czenie i spr\xF3buj ponownie.",
    "popup.releases": "Zobacz wydania"
  };

  // src/locale/index.js
  var translations = { en: en_default, pl: pl_default };
  function t(language, key, variables = {}) {
    const selected = translations[language] || translations.en;
    let text = selected[key] ?? translations.en[key] ?? key;
    for (const [name, value] of Object.entries(variables)) {
      text = text.split(`{{${name}}}`).join(String(value));
    }
    return text;
  }

  // src/render.js
  var BUTTON_ID = "allquestbutton";
  var renderOnButton = false;
  function removeFancyButton() {
    document.getElementById(BUTTON_ID)?.remove();
  }
  function renderFancyButton(state, language, isRunning2, onClick) {
    const questButton = document.querySelector(".quest.button");
    const parent = questButton?.parentElement;
    if (!parent) {
      removeFancyButton();
      return;
    }
    let button = document.getElementById(BUTTON_ID);
    if (button && button.parentElement !== parent) {
      button.remove();
      button = null;
    }
    if (!button) {
      button = document.createElement("button");
      button.id = BUTTON_ID;
      button.type = "button";
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        event.preventDefault();
        onClick();
      });
      parent.appendChild(button);
    }
    let className = "fancyButton";
    if (renderOnButton) className += " inside";
    let labelText;
    let countText = "";
    let details;
    if (state.fires <= 0) {
      className += " error";
      labelText = t(language, "error.no_energy");
      details = t(language, "button.details.none", {
        energyRequiredOne: state.energyRequiredOne
      });
    } else if (!state.canAll) {
      className += " warning";
      labelText = t(language, "button.use_available");
      countText = `\xD7${state.fires}`;
      details = t(language, "button.details.partial", {
        energyRequiredAll: state.energyRequiredAll,
        canSpend: state.fires * state.energyRequiredOne,
        fires: state.fires
      });
    } else {
      labelText = t(language, "button.use_all");
      countText = `\xD7${state.fires}`;
      details = t(language, "button.details.all", {
        energyRequiredAll: state.energyRequiredAll,
        fires: state.fires
      });
    }
    let label = button.querySelector(".fancyButton-label");
    let count = button.querySelector(".fancyButton-count");
    if (!label || !count) {
      button.replaceChildren();
      label = document.createElement("span");
      label.className = "fancyButton-label";
      count = document.createElement("span");
      count.className = "fancyButton-count";
      button.append(label, count);
    }
    if (label.textContent !== labelText) label.textContent = labelText;
    if (count.textContent !== countText) count.textContent = countText;
    if (button.className !== className) button.className = className;
    const disabled = isRunning2 || state.fires <= 0;
    if (button.disabled !== disabled) button.disabled = disabled;
    if (button.title !== details) button.title = details;
    if (button.getAttribute("aria-label") !== details) button.setAttribute("aria-label", details);
  }

  // src/content.js
  var DEFAULT_SETTINGS = {
    enabled: true,
    clickDelay: 250,
    language: "en"
  };
  var settings = { ...DEFAULT_SETTINGS };
  var isRunning = false;
  var updateQueued = false;
  function parseNumber(value) {
    const match = String(value ?? "").replace(/,/g, "").match(/-?\d+(?:\.\d+)?/);
    if (!match) return null;
    const number = Number(match[0]);
    return Number.isFinite(number) ? number : null;
  }
  function GetEnergy() {
    const energyText = document.querySelectorAll(".resource-bar-container")[1]?.querySelector(".ammount-left")?.querySelector("span")?.textContent?.split("/")[0];
    return energyText === void 0 ? null : parseNumber(energyText);
  }
  function readQuestState() {
    const remainingText = document.querySelector(".raid-bar-container.energy-bar span")?.textContent?.split("/")[0];
    const energyRequiredText = document.querySelector(".rpc-container span")?.textContent;
    const remaining = parseNumber(remainingText);
    const energyRequiredOne = parseNumber(energyRequiredText);
    const energyAvailable = GetEnergy();
    if (remaining === null || remaining <= 0 || energyRequiredOne === null || energyRequiredOne <= 0 || energyAvailable === null || energyAvailable < 0) {
      return null;
    }
    const energyRequiredAll = remaining * energyRequiredOne;
    const fires = Math.min(remaining, Math.floor(energyAvailable / energyRequiredOne));
    return {
      remaining,
      energyAvailable,
      energyRequiredOne,
      energyRequiredAll,
      fires,
      canAll: fires === remaining
    };
  }
  function updateButton() {
    updateQueued = false;
    if (!settings.enabled || !window.location.hash.includes("#/quest")) {
      removeFancyButton();
      return;
    }
    const state = readQuestState();
    if (!state) {
      removeFancyButton();
      return;
    }
    renderFancyButton(state, settings.language, isRunning, startQuestClicks);
  }
  function scheduleUpdate() {
    if (updateQueued) return;
    updateQueued = true;
    requestAnimationFrame(updateButton);
  }
  function wait(milliseconds) {
    return new Promise((resolve) => setTimeout(resolve, milliseconds));
  }
  async function startQuestClicks() {
    if (isRunning || !settings.enabled) return;
    const initialState = readQuestState();
    if (!initialState || initialState.fires <= 0) return;
    isRunning = true;
    scheduleUpdate();
    try {
      for (let index = 0; index < initialState.fires; index++) {
        if (!settings.enabled || !window.location.hash.includes("#/quest")) break;
        const currentState = readQuestState();
        const button = document.querySelector(".quest.button");
        if (!currentState || currentState.energyAvailable < currentState.energyRequiredOne || !button || button.disabled) {
          break;
        }
        button.click();
        if (index + 1 < initialState.fires) {
          await wait(settings.clickDelay);
        }
      }
    } finally {
      isRunning = false;
      scheduleUpdate();
    }
  }
  function normalizeSettings(value) {
    return {
      enabled: typeof value.enabled === "boolean" ? value.enabled : DEFAULT_SETTINGS.enabled,
      clickDelay: Number.isFinite(value.clickDelay) ? Math.min(1e3, Math.max(0, value.clickDelay)) : DEFAULT_SETTINGS.clickDelay,
      language: value.language === "pl" ? "pl" : "en"
    };
  }
  if (typeof chrome !== "undefined" && chrome.storage?.sync) {
    chrome.storage.sync.get(DEFAULT_SETTINGS, (stored) => {
      if (chrome.runtime.lastError) {
        console.error("Could not load extension settings:", chrome.runtime.lastError.message);
        return;
      }
      settings = normalizeSettings(stored);
      scheduleUpdate();
    });
    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName !== "sync") return;
      const updated = { ...settings };
      for (const key of Object.keys(DEFAULT_SETTINGS)) {
        if (changes[key]) updated[key] = changes[key].newValue;
      }
      settings = normalizeSettings(updated);
      scheduleUpdate();
    });
  }
  var observer = new MutationObserver(scheduleUpdate);
  if (document.body) {
    observer.observe(document.body, { childList: true, characterData: true, subtree: true });
  }
  window.addEventListener("hashchange", scheduleUpdate);
  scheduleUpdate();
})();
