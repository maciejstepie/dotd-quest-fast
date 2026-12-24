import { renderFancyButton, removeFancyButton } from "./render";

const DEFAULT_SETTINGS = {
	enabled: true,
	clickDelay: 250,
	language: "en"
};

let settings = { ...DEFAULT_SETTINGS };
let isRunning = false;
let updateQueued = false;

function parseNumber(value) {
	const match = String(value ?? "").replace(/,/g, "").match(/-?\d+(?:\.\d+)?/);
	if (!match) return null;

	const number = Number(match[0]);
	return Number.isFinite(number) ? number : null;
}

export function GetEnergy() {
	const energyText = document.querySelectorAll(".resource-bar-container")[1]
		?.querySelector(".ammount-left")
		?.querySelector("span")
		?.textContent
		?.split("/")[0];

	return energyText === undefined ? null : parseNumber(energyText);
}

function readQuestState() {
	const remainingText = document.querySelector(".raid-bar-container.energy-bar span")
		?.textContent
		?.split("/")[0];
	const energyRequiredText = document.querySelector(".rpc-container span")?.textContent;
	const remaining = parseNumber(remainingText);
	const energyRequiredOne = parseNumber(energyRequiredText);
	const energyAvailable = GetEnergy();

	if (remaining === null || remaining <= 0 ||
		energyRequiredOne === null || energyRequiredOne <= 0 ||
		energyAvailable === null || energyAvailable < 0) {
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
	return new Promise(resolve => setTimeout(resolve, milliseconds));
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
			if (!currentState || currentState.energyAvailable < currentState.energyRequiredOne ||
				!button || button.disabled) {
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
		clickDelay: Number.isFinite(value.clickDelay)
			? Math.min(1000, Math.max(0, value.clickDelay))
			: DEFAULT_SETTINGS.clickDelay,
		language: value.language === "pl" ? "pl" : "en"
	};
}

if (typeof chrome !== "undefined" && chrome.storage?.sync) {
	chrome.storage.sync.get(DEFAULT_SETTINGS, stored => {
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

const observer = new MutationObserver(scheduleUpdate);
if (document.body) {
	observer.observe(document.body, { childList: true, characterData: true, subtree: true });
}
window.addEventListener("hashchange", scheduleUpdate);
scheduleUpdate();
