import { userEvent } from "vitest/browser";

interface FormScene<Field> {
	form: HTMLFormElement;
	field: Field;
	/** Envois du formulaire, avec leurs valeurs. */
	sent: FormData[];
	submit: () => Promise<void>;
}

/** Ajoute un champ dans un formulaire qui n'ouvre aucune page à l'envoi. */
export async function addForm<Field extends HTMLElement & { updateComplete: Promise<boolean> }>(
	field: Field,
): Promise<FormScene<Field>> {
	const form = document.createElement("form");
	const button = document.createElement("button");
	const sent: FormData[] = [];
	button.textContent = "Envoyer";
	form.append(field, button);
	form.addEventListener("submit", (event) => {
		event.preventDefault();
		sent.push(new FormData(form));
	});
	document.body.append(form);
	await field.updateComplete;
	return { form, field, sent, submit: () => userEvent.click(button) };
}

/** Message affiché sous un champ, vide quand il n'y en a pas. */
export function shownError(field: HTMLElement): string {
	return field.shadowRoot?.querySelector("ads-field-error")?.textContent.trim() ?? "";
}
