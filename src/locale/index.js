import en from "./en";
import pl from "./pl";

const translations = { en, pl };

export default function t(language, key, variables = {}) {
	const selected = translations[language] || translations.en;
	let text = selected[key] ?? translations.en[key] ?? key;

	for (const [name, value] of Object.entries(variables)) {
		text = text.split(`{{${name}}}`).join(String(value));
	}

	return text;
}
