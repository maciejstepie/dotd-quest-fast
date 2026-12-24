import t from "./locale";

const DEFAULT_SETTINGS = {
	enabled: true,
	clickDelay: 250,
	language: "en"
};

const enabledInput = document.getElementById("enabled");
const delayInput = document.getElementById("click-delay");
const delayValue = document.getElementById("delay-value");
const languageInput = document.getElementById("language");
const settingsStatus = document.getElementById("settings-status");
const updateStatus = document.getElementById("update-status");
const updateButton = document.getElementById("check-update");
const currentVersion = chrome.runtime.getManifest().version;
let language = DEFAULT_SETTINGS.language;

document.getElementById("current-version").textContent = currentVersion;

function message(key, values = {}) {
	return t(language, `popup.${key}`, values);
}

function applyTranslations() {
	document.documentElement.lang = language;
	document.querySelectorAll("[data-i18n]").forEach(element => {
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
		clickDelay: Number.isFinite(stored.clickDelay)
			? Math.min(1000, Math.max(0, stored.clickDelay))
			: DEFAULT_SETTINGS.clickDelay,
		language: stored.language === "pl" ? "pl" : "en"
	};
}

chrome.storage.sync.get(DEFAULT_SETTINGS, stored => {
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
	const parse = version => {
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

		showStatus(updateStatus, comparison > 0
			? message("updateAvailable", { version: remotePackage.version })
			: message("upToDate", { version: currentVersion }));
	} catch (error) {
		console.error("Update check failed:", error);
		showStatus(updateStatus, message("checkFailed"), true);
	} finally {
		updateButton.disabled = false;
	}
});

applyTranslations();
