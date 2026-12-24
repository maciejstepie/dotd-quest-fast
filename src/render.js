import t from "./locale";

const BUTTON_ID = "allquestbutton";
const renderOnButton = false;

export function removeFancyButton() {
	document.getElementById(BUTTON_ID)?.remove();
}

export function renderFancyButton(state, language, isRunning, onClick) {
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
		button.addEventListener("click", event => {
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
		countText = `×${state.fires}`;
		details = t(language, "button.details.partial", {
			energyRequiredAll: state.energyRequiredAll,
			canSpend: state.fires * state.energyRequiredOne,
			fires: state.fires
		});
	} else {
		labelText = t(language, "button.use_all");
		countText = `×${state.fires}`;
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

	const disabled = isRunning || state.fires <= 0;
	if (button.disabled !== disabled) button.disabled = disabled;
	if (button.title !== details) button.title = details;
	if (button.getAttribute("aria-label") !== details) button.setAttribute("aria-label", details);
}
