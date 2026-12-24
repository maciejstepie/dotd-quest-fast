(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // src/locale/en.js
  var en_default;
  var init_en = __esm({
    "src/locale/en.js"() {
      en_default = {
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
    }
  });

  // src/locale/pl.js
  var pl_default;
  var init_pl = __esm({
    "src/locale/pl.js"() {
      pl_default = {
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
    }
  });

  // src/locale/index.js
  function t(language, key, variables = {}) {
    const selected = translations[language] || translations.en;
    let text = selected[key] ?? translations.en[key] ?? key;
    for (const [name, value] of Object.entries(variables)) {
      text = text.split(`{{${name}}}`).join(String(value));
    }
    return text;
  }
  var translations;
  var init_locale = __esm({
    "src/locale/index.js"() {
      init_en();
      init_pl();
      translations = { en: en_default, pl: pl_default };
    }
  });

  // src/popup.js
  var require_popup = __commonJS({
    "src/popup.js"() {
      init_locale();
      var DEFAULT_SETTINGS = {
        enabled: true,
        clickDelay: 250,
        language: "en"
      };
      var enabledInput = document.getElementById("enabled");
      var delayInput = document.getElementById("click-delay");
      var delayValue = document.getElementById("delay-value");
      var languageInput = document.getElementById("language");
      var settingsStatus = document.getElementById("settings-status");
      var updateStatus = document.getElementById("update-status");
      var updateButton = document.getElementById("check-update");
      var currentVersion = chrome.runtime.getManifest().version;
      var language = DEFAULT_SETTINGS.language;
      document.getElementById("current-version").textContent = currentVersion;
      function message(key, values = {}) {
        return t(language, `popup.${key}`, values);
      }
      function applyTranslations() {
        document.documentElement.lang = language;
        document.querySelectorAll("[data-i18n]").forEach((element) => {
          element.textContent = message(element.dataset.i18n);
        });
        delayValue.textContent = message("delayValue", { value: delayInput.value });
      }
      function showStatus(element, text, isError = false) {
        element.textContent = text;
        element.classList.toggle("error", isError);
      }
      function saveSettings(changes) {
        chrome.storage.sync.set(changes, () => {
          if (chrome.runtime.lastError) {
            showStatus(settingsStatus, message("saveFailed"), true);
            return;
          }
          showStatus(settingsStatus, message("saved"));
        });
      }
      function normalizeSettings(stored) {
        return {
          enabled: typeof stored.enabled === "boolean" ? stored.enabled : DEFAULT_SETTINGS.enabled,
          clickDelay: Number.isFinite(stored.clickDelay) ? Math.min(1e3, Math.max(0, stored.clickDelay)) : DEFAULT_SETTINGS.clickDelay,
          language: stored.language === "pl" ? "pl" : "en"
        };
      }
      chrome.storage.sync.get(DEFAULT_SETTINGS, (stored) => {
        if (chrome.runtime.lastError) {
          showStatus(settingsStatus, message("loadFailed"), true);
          return;
        }
        const settings = normalizeSettings(stored);
        enabledInput.checked = settings.enabled;
        delayInput.value = String(settings.clickDelay);
        language = settings.language;
        languageInput.value = language;
        applyTranslations();
      });
      enabledInput.addEventListener("change", () => {
        saveSettings({ enabled: enabledInput.checked });
      });
      delayInput.addEventListener("input", () => {
        delayValue.textContent = message("delayValue", { value: delayInput.value });
      });
      delayInput.addEventListener("change", () => {
        saveSettings({ clickDelay: Number(delayInput.value) });
      });
      languageInput.addEventListener("change", () => {
        language = languageInput.value === "pl" ? "pl" : "en";
        applyTranslations();
        saveSettings({ language });
      });
      function compareVersions(first, second) {
        const parse = (version) => {
          if (typeof version !== "string") return null;
          const match = version.match(/^(\d+)\.(\d+)\.(\d+)$/);
          return match ? match.slice(1).map(Number) : null;
        };
        const left = parse(first);
        const right = parse(second);
        if (!left || !right) return null;
        for (let index = 0; index < left.length; index++) {
          if (left[index] !== right[index]) return left[index] > right[index] ? 1 : -1;
        }
        return 0;
      }
      updateButton.addEventListener("click", async () => {
        updateButton.disabled = true;
        showStatus(updateStatus, message("checking"));
        try {
          const response = await fetch(
            "https://raw.githubusercontent.com/maciejstepie/dotd-quest-fast/main/package.json",
            { cache: "no-store" }
          );
          if (!response.ok) throw new Error(`Update check returned HTTP ${response.status}`);
          const remotePackage = await response.json();
          const comparison = compareVersions(remotePackage.version, currentVersion);
          if (comparison === null) throw new Error("The repository version is not a valid release version.");
          showStatus(updateStatus, comparison > 0 ? message("updateAvailable", { version: remotePackage.version }) : message("upToDate", { version: currentVersion }));
        } catch (error) {
          console.error("Update check failed:", error);
          showStatus(updateStatus, message("checkFailed"), true);
        } finally {
          updateButton.disabled = false;
        }
      });
      applyTranslations();
    }
  });
  require_popup();
})();
