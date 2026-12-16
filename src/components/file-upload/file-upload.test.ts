import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import { addForm } from "../../testing/form.js";
import "../../testing/theme.js";
import { droppedFiles } from "./file-selection.js";
import "./file-upload.js";
import type { AdsFileItem, AdsFileUpload, AdsRejectedFile } from "./file-upload.js";

const megabyte = 1024 * 1024;

function createFile(name: string, size = 3, type = ""): File {
	return new File([new Uint8Array(size)], name, { type, lastModified: 0 });
}

function createUpload(attributes: Record<string, string> = {}, files: AdsFileItem[] = []): AdsFileUpload {
	const field = document.createElement("ads-file-upload");
	for (const [name, value] of Object.entries({ label: "Plans", name: "plans", ...attributes })) {
		field.setAttribute(name, value);
	}
	field.files = files;
	return field;
}

function zoneOf(field: AdsFileUpload): HTMLElement {
	const zone = field.shadowRoot?.querySelector<HTMLElement>(".zone");
	if (!zone) throw new Error("Zone absente");
	return zone;
}

function drag(field: AdsFileUpload, type: string, files: File[] = []): DragEvent {
	const dataTransfer = new DataTransfer();
	for (const file of files) dataTransfer.items.add(file);
	const event = new DragEvent(type, { dataTransfer, bubbles: true, cancelable: true, composed: true });
	zoneOf(field).dispatchEvent(event);
	return event;
}

async function choose(field: AdsFileUpload, ...files: File[]): Promise<void> {
	const input = field.shadowRoot?.querySelector("input");
	if (!input) throw new Error("Contrôle absent");
	await userEvent.upload(input, files);
}

const namesOf = (field: AdsFileUpload) => field.files.map((file) => file.name);
const textOf = (field: AdsFileUpload, selector: string) =>
	field.shadowRoot?.querySelector(selector)?.textContent.replace(/\s+/g, " ").trim() ?? "";
const shownFiles = (field: AdsFileUpload) =>
	[...(field.shadowRoot?.querySelectorAll(".file") ?? [])].map((file) => file.textContent.replace(/\s+/g, " ").trim());
const input = () => page.getByLabelText(/^Plans/);

describe("ads-file-upload", () => {
	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(800, 600);
	});
	afterEach(() => {
		document.body.replaceChildren();
		setMode(undefined);
	});

	it.each([
		{ lang: "fr", size: "2 Mo À envoyer", added: "plan.pdf ajouté" },
		{ lang: "en", size: "2 MB To be sent", added: "plan.pdf added" },
	])("liste le fichier choisi avec sa taille, et l'annonce ($lang)", async ({ lang, size, added }) => {
		// given
		document.documentElement.lang = lang;
		const { field } = await addForm(createUpload());
		const events: string[] = [];
		for (const name of ["input", "change"]) {
			field.addEventListener(name, () => events.push(`${name} ${namesOf(field).join()}`));
		}
		// when
		await choose(field, createFile("plan.pdf", 2 * megabyte));
		// then
		await expect.poll(() => events).toEqual(["input plan.pdf", "change plan.pdf"]);
		expect(shownFiles(field)[0]?.replace(/\s/g, " ")).toBe(`plan.pdf ${size}`);
		expect(textOf(field, '[role="status"]')).toContain(added);
	});

	it("se trouve au clavier, avec son libellé et son action", async () => {
		// given
		const { field } = await addForm(createUpload({ hint: "PDF, 5 Mo au plus" }));
		// when
		await userEvent.tab();
		// then
		expect(field.shadowRoot?.activeElement?.localName).toBe("input");
		await expect.element(input()).toHaveAccessibleName("Plans Choisir un fichier");
		await expect.element(input()).toHaveAccessibleDescription("PDF, 5 Mo au plus");
	});

	it("masque son libellé, qu'un lecteur d'écran lit toujours", async () => {
		// when
		const { field } = await addForm(createUpload({ "without-label": "" }));
		// then
		expect(field.shadowRoot?.querySelector("#label")?.getBoundingClientRect().height).toBeLessThanOrEqual(1);
		await expect.element(input()).toHaveAccessibleName("Plans Choisir un fichier");
	});

	it("signale un fichier survolant la zone, puis l'ajoute", async () => {
		// given
		const { field } = await addForm(createUpload());
		// when
		drag(field, "dragover", [createFile("plan.pdf")]);
		await field.updateComplete;
		// then
		expect(zoneOf(field).classList).toContain("is-dragging");
		// when
		const drop = drag(field, "drop", [createFile("plan.pdf")]);
		await field.updateComplete;
		// then
		expect(drop.defaultPrevented).toBe(true);
		expect(zoneOf(field).classList).not.toContain("is-dragging");
		expect(namesOf(field)).toEqual(["plan.pdf"]);
	});

	it("n'est plus survolée quand le fichier sort de la zone", async () => {
		// given
		const { field } = await addForm(createUpload());
		drag(field, "dragover", [createFile("plan.pdf")]);
		// when
		drag(field, "dragleave");
		await field.updateComplete;
		// then
		expect(zoneOf(field).classList).not.toContain("is-dragging");
	});

	it.each([
		{ attributes: { multiple: "" }, expected: ["a.pdf", "b.pdf", "c.pdf"] },
		{ attributes: {}, expected: ["b.pdf"] },
	])("avec %o, garde $expected", async ({ attributes, expected }) => {
		// given
		const { field } = await addForm(createUpload(attributes, [createFile("a.pdf")]));
		// when
		drag(field, "drop", "multiple" in attributes ? [createFile("b.pdf"), createFile("c.pdf")] : [createFile("b.pdf")]);
		await field.updateComplete;
		// then
		expect(namesOf(field)).toEqual(expected);
	});

	it.each([
		{
			rule: "type",
			attributes: { accept: ".pdf, image/*" },
			file: createFile("devis.docx", 3, "application/msword"),
			message: "devis.docx n'est pas accepté. Types acceptés : .pdf, images",
		},
		{
			rule: "size",
			attributes: { "max-size": String(5 * megabyte) },
			file: createFile("plan.pdf", 8 * megabyte),
			message: "plan.pdf est trop lourd : 5 Mo au plus",
		},
		{
			rule: "count",
			attributes: { multiple: "", "max-files": "1" },
			file: createFile("b.pdf"),
			message: "b.pdf n'est pas ajouté : un seul fichier au plus",
		},
		{
			rule: "duplicate",
			attributes: { multiple: "" },
			file: createFile("a.pdf"),
			message: "a.pdf existe déjà",
		},
	])("refuse un fichier et dit pourquoi : $rule", async ({ rule, attributes, file, message }) => {
		// given
		const { field } = await addForm(createUpload(attributes, [createFile("a.pdf")]));
		const rejected: AdsRejectedFile[] = [];
		const change = vi.fn();
		field.addEventListener("change", change);
		field.addEventListener("ads-reject", (event) => {
			rejected.push(...(event as CustomEvent<{ files: AdsRejectedFile[] }>).detail.files);
		});
		// when
		drag(field, "drop", [file]);
		await field.updateComplete;
		// then
		expect(namesOf(field)).toEqual(["a.pdf"]);
		expect(rejected).toEqual([{ file, reason: rule }]);
		expect(textOf(field, "#rejections").replace(/\s/g, " ")).toBe(message);
		expect(change).not.toHaveBeenCalled();
	});

	it("accepte un fichier corrigé, de même nom et de même taille", async () => {
		// given
		const { field } = await addForm(createUpload({ multiple: "" }, [createFile("a.pdf")]));
		// when
		drag(field, "drop", [new File([new Uint8Array(3)], "a.pdf", { lastModified: 1 })]);
		await field.updateComplete;
		// then
		expect(field.files).toHaveLength(2);
	});

	it.each([{ accept: "*/*" }, { accept: "*" }, { accept: undefined }, { accept: null }])(
		"accepte tous les fichiers avec %o",
		async (options) => {
			// given
			const { field } = await addForm(Object.assign<AdsFileUpload, object>(createUpload(), options));
			// when
			drag(field, "drop", [createFile("plan.dwg")]);
			await field.updateComplete;
			// then
			expect(namesOf(field)).toEqual(["plan.dwg"]);
		},
	);

	it("nomme les types acceptés par leur extension, ou par leur type quand elle est inconnue", async () => {
		// given
		const { field } = await addForm(createUpload({ accept: "application/msword, text/plain, model/step" }));
		// when
		drag(field, "drop", [createFile("plan.pdf")]);
		await field.updateComplete;
		// then
		expect(textOf(field, "#rejections")).toContain("Types acceptés : .doc, .txt, model/step");
	});

	it("ignore un dossier déposé", () => {
		// given
		const file = createFile("plan.pdf");
		const item = (isDirectory: boolean) => ({
			kind: "file",
			getAsFile: () => file,
			webkitGetAsEntry: () => ({ isDirectory }),
		});
		// when
		const files = droppedFiles([item(true), item(false)] as unknown as DataTransferItem[]);
		// then
		expect(files).toEqual([file]);
	});

	it("ne réagit pas à un texte qui survole la zone", async () => {
		// given
		const { field } = await addForm(createUpload());
		// when
		const over = drag(field, "dragover");
		await field.updateComplete;
		// then
		expect(over.defaultPrevented).toBe(false);
		expect(zoneOf(field).classList).not.toContain("is-dragging");
	});

	it("montre la vraie extension d'un nom qui la cache", async () => {
		// when
		const { field } = await addForm(createUpload({}, [createFile("facture\u202Efdp.exe")]));
		// then
		expect(shownFiles(field)[0]).toContain("facturefdp.exe");
	});

	it.each([
		{ size: 5 * megabyte - 1, isAccepted: true },
		{ size: 5 * megabyte, isAccepted: true },
		{ size: 5 * megabyte + 1, isAccepted: false },
	])("pour 5 Mo au plus, accepte $size octets : $isAccepted", async ({ size, isAccepted }) => {
		// given
		const { field } = await addForm(createUpload({ "max-size": String(5 * megabyte) }));
		// when
		drag(field, "drop", [createFile("plan.pdf", size)]);
		await field.updateComplete;
		// then
		expect(field.files).toHaveLength(isAccepted ? 1 : 0);
	});

	it("ajoute les bons fichiers et refuse les autres, jusqu'au choix suivant", async () => {
		// given
		const { field } = await addForm(createUpload({ multiple: "", accept: ".pdf" }));
		drag(field, "drop", [createFile("a.pdf"), createFile("photo.png")]);
		await field.updateComplete;
		expect(namesOf(field)).toEqual(["a.pdf"]);
		expect(textOf(field, "#rejections")).toContain("photo.png");
		// when
		drag(field, "drop", [createFile("b.pdf")]);
		await field.updateComplete;
		// then
		expect(textOf(field, "#rejections")).toBe("");
	});

	it("retire un fichier au clavier, l'annonce et passe au suivant", async () => {
		// given
		const files = [createFile("a.pdf"), createFile("b.pdf")];
		const { field } = await addForm(createUpload({ multiple: "" }, files));
		const focused = () => field.shadowRoot?.activeElement;
		await userEvent.tab();
		await userEvent.tab();
		// when
		await userEvent.keyboard("{Enter}");
		// then
		await expect.poll(() => namesOf(field)).toEqual(["b.pdf"]);
		expect(textOf(field, '[role="status"]')).toContain("a.pdf retiré");
		await expect.poll(() => focused()?.querySelector("wa-icon")?.getAttribute("label")).toBe("Retirer b.pdf");
		// when
		await userEvent.keyboard("{Enter}");
		// then
		await expect.poll(() => focused()?.localName).toBe("input");
	});

	it("envoie ses fichiers, puis se vide à la remise à zéro", async () => {
		// given
		const files = [createFile("a.pdf"), createFile("b.pdf")];
		const { field, form, sent, submit } = await addForm(createUpload({ multiple: "" }, files));
		// when
		await submit();
		form.reset();
		await field.updateComplete;
		// then
		expect(sent[0]?.getAll("plans").map((file) => (file as File).name)).toEqual(["a.pdf", "b.pdf"]);
		expect(shownFiles(field)).toEqual([]);
	});

	it("peut être envoyé dès son changement", async () => {
		// given
		const { field, form, sent } = await addForm(createUpload({ required: "" }));
		field.addEventListener("change", () => {
			form.requestSubmit();
		});
		// when
		await choose(field, createFile("a.pdf"));
		// then
		await expect.poll(() => sent).toHaveLength(1);
	});

	it.each([
		{ lang: "fr", expected: "Ce champ est obligatoire" },
		{ lang: "en", expected: "This field is required" },
	])("obligatoire et vide, bloque l'envoi, prend le focus et l'explique ($lang)", async ({ lang, expected }) => {
		// given
		document.documentElement.lang = lang;
		const { field, sent, submit } = await addForm(createUpload({ required: "" }));
		// when
		await submit();
		// then
		expect(sent).toHaveLength(0);
		await expect.poll(() => textOf(field, "#error")).toBe(expected);
		expect(field.matches(":focus-within")).toBe(true);
	});

	it("affiche l'erreur de l'application, reliée au champ", async () => {
		// when
		const { field } = await addForm(createUpload({ hint: "PDF", error: "Fichier illisible" }));
		// then
		expect(textOf(field, "#error")).toBe("Fichier illisible");
		await expect.element(input()).toHaveAccessibleDescription("PDF Fichier illisible");
		await expect.element(input()).toHaveAttribute("aria-invalid", "true");
	});

	it("affiche tel quel un nom qui contient du HTML", async () => {
		// given
		const { field } = await addForm(createUpload({ accept: ".pdf", multiple: "" }));
		const name = "<img src=x onerror=alert(1)>";
		// when
		drag(field, "drop", [createFile(`${name}.pdf`), createFile(name)]);
		await field.updateComplete;
		// then
		expect(shownFiles(field)[0]).toContain(`${name}.pdf`);
		expect(textOf(field, "#rejections")).toContain(name);
		expect(field.shadowRoot?.querySelector("img")).toBeNull();
	});

	it.each(["field", "fieldset"])("désactivé par $0, n'ajoute rien et ne s'envoie pas", async (source) => {
		// given
		const { field, form, sent, submit } = await addForm(createUpload({ multiple: "" }, [createFile("a.pdf")]));
		const fieldset = document.createElement("fieldset");
		form.prepend(fieldset);
		fieldset.append(field);
		(source === "field" ? field : fieldset).disabled = true;
		await field.updateComplete;
		// when
		const drop = drag(field, "drop", [createFile("b.pdf")]);
		await field.updateComplete;
		await submit();
		// then
		expect(drop.defaultPrevented).toBe(true);
		expect(namesOf(field)).toEqual(["a.pdf"]);
		expect(sent[0]?.has("plans")).toBe(false);
		await expect.element(input()).toBeDisabled();
	});

	it("accepte des limites en texte et une liste absente", async () => {
		// given
		const field = createUpload({ multiple: "" });
		Object.assign(field, { files: undefined, maxFiles: "1", maxSize: "10" });
		await addForm(field);
		// when
		drag(field, "drop", [createFile("a.pdf"), createFile("b.pdf"), createFile("lourd.pdf", 11)]);
		await field.updateComplete;
		// then
		expect(namesOf(field)).toEqual(["a.pdf"]);
	});

	it.each(modes)("reste lisible : %s", async (mode) => {
		// given
		setMode(mode);
		const { field } = await addForm(createUpload({ hint: "PDF", error: "Refusé", accept: ".pdf" }));
		// when
		drag(field, "drop", [createFile("a.pdf")]);
		await field.updateComplete;
		// then
		for (const selector of ["#label", ".prompt", ".name", ".size", "#hint", "#error"]) {
			const element = field.shadowRoot?.querySelector(selector);
			if (!element) throw new Error(`Élément absent : ${selector}`);
			expect(textContrast(element), selector).toBeGreaterThanOrEqual(4.5);
		}
	});

	it("tient dans un écran de 320 px avec de longs noms", async () => {
		// given
		await page.viewport(320, 640);
		const long = "anticonstitutionnellement".repeat(4);
		// when
		const { field } = await addForm(createUpload({ label: long, multiple: "", accept: ".pdf" }));
		drag(field, "drop", [createFile(`${long}.pdf`), createFile(`${long}.png`)]);
		await field.updateComplete;
		// then
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
	});

	describe("avec des fichiers suivis par l'application", () => {
		it.each([
			{ lang: "fr", expected: ["a.pdf 2 ko Envoyé", "b.pdf Envoyé"] },
			{ lang: "en", expected: ["a.pdf 2 kB Uploaded", "b.pdf Uploaded"] },
		])("liste ceux déjà envoyés ($lang)", async ({ lang, expected }) => {
			// given
			document.documentElement.lang = lang;
			// when
			const { field } = await addForm(createUpload({}, [{ name: "a.pdf", size: 2048 }, { name: "b.pdf" }]));
			// then
			expect(shownFiles(field).map((text) => text.replace(/\s/g, " "))).toEqual(expected);
		});

		it("télécharge un fichier au nom piégé sous le nom lu à l'écran", async () => {
			// when
			await addForm(createUpload({}, [{ name: "facture\u202Efdp.exe", href: "/plans/1" }]));
			// then
			const link = page.getByRole("link", { name: "Télécharger facturefdp.exe" });
			await expect.element(link).toHaveAttribute("download", "facturefdp.exe");
		});

		it("télécharge un fichier déjà envoyé par son nom", async () => {
			// when
			await addForm(createUpload({}, [{ name: "a.pdf", href: "/plans/1" }]));
			// then
			const link = page.getByRole("link", { name: "Télécharger a.pdf" });
			await expect.element(link).toHaveAttribute("href", new URL("/plans/1", document.baseURI).href);
			await expect.element(link).toHaveAttribute("download", "a.pdf");
		});

		it.each([
			"javascript:alert(1)",
			" JavaScript:alert(1)",
			"java\nscript:alert(1)",
			"data:text/html,<script>alert(1)</script>",
			"vbscript:alert(1)",
			"http://",
		])("ne fait pas un lien de l'adresse %j", async (href) => {
			// when
			const { field } = await addForm(createUpload({}, [{ name: "a.pdf", href }]));
			// then
			expect(field.shadowRoot?.querySelector("a")).toBeNull();
			expect(shownFiles(field)[0]).toContain("a.pdf");
		});

		it("montre et lit l'avancement d'un envoi", async () => {
			// when
			const { field } = await addForm(
				createUpload({ multiple: "" }, [
					{ name: "a.pdf", status: "uploading", progress: 40 },
					{ name: "b.pdf", status: "uploading" },
				]),
			);
			// then
			expect(shownFiles(field)).toEqual(["a.pdf Envoi en cours", "b.pdf Envoi en cours"]);
			const progress = (name: string) => page.getByRole("progressbar", { name });
			await expect.element(progress("a.pdf")).toHaveAttribute("aria-valuenow", "40");
			await expect.element(progress("b.pdf")).not.toHaveAttribute("aria-valuenow");
		});

		it.each([
			{ end: { status: "uploaded" as const }, expected: "a.pdf, Envoyé" },
			{ end: { status: "failed" as const }, expected: "a.pdf, Échec de l'envoi" },
			{ end: { status: "failed" as const, error: "Réseau coupé" }, expected: "a.pdf, Réseau coupé" },
		])("annonce la fin d'un envoi : $expected", async ({ end, expected }) => {
			// given
			const { field } = await addForm(createUpload({}, [{ name: "a.pdf", status: "uploading", progress: 40 }]));
			expect(textOf(field, '[role="status"]')).toBe("");
			// when
			field.files = [{ name: "a.pdf", ...end }];
			await field.updateComplete;
			// then
			expect(textOf(field, '[role="status"]')).toBe(expected);
			expect(field.shadowRoot?.querySelector("ads-progress-bar")).toBeNull();
		});

		it("annonce la fin d'un envoi dans un objet modifié, même avec un autre fichier du même nom", async () => {
			// given
			const uploading: AdsFileItem = { name: "a.pdf", status: "uploading" };
			const { field } = await addForm(createUpload({ multiple: "" }, [{ name: "a.pdf" }, uploading]));
			// when
			uploading.status = "uploaded";
			field.files = [...field.files];
			await field.updateComplete;
			// then
			expect(textOf(field, '[role="status"]')).toBe("a.pdf, Envoyé");
		});

		it("garde le focus sur le fichier quand « Réessayer » disparaît", async () => {
			// given
			const { field } = await addForm(createUpload({}, [{ name: "a.pdf", status: "failed" }]));
			field.addEventListener("ads-retry", () => {
				field.files = [{ name: "a.pdf", status: "uploading" }];
			});
			field.shadowRoot?.querySelector<HTMLElement>(".retry")?.focus();
			// when
			await userEvent.keyboard("{Enter}");
			await field.updateComplete;
			// then
			expect(field.shadowRoot?.activeElement?.querySelector("wa-icon")?.getAttribute("label")).toBe("Retirer a.pdf");
		});

		it("annonce un fichier retiré plus tard par l'application, sans perdre le focus", async () => {
			// given
			const { field } = await addForm(createUpload({ multiple: "" }, [{ name: "a.pdf" }, { name: "b.pdf" }]));
			field.addEventListener("ads-remove", (event) => {
				event.preventDefault();
			});
			field.shadowRoot?.querySelectorAll<HTMLElement>(".file wa-button")[1]?.focus();
			await userEvent.keyboard("{Enter}");
			// when
			field.files = field.files.slice(0, 1);
			await field.updateComplete;
			// then
			expect(textOf(field, '[role="status"]')).toBe("b.pdf retiré");
			expect(field.shadowRoot?.activeElement?.querySelector("wa-icon")?.getAttribute("label")).toBe("Retirer a.pdf");
		});

		it("se lit sans taille ni avancement connus", async () => {
			// when
			const item: AdsFileItem = { name: "a.pdf", size: null, status: "uploading", progress: null };
			const { field } = await addForm(createUpload({}, [item]));
			// then
			expect(shownFiles(field)).toEqual(["a.pdf Envoi en cours"]);
			await expect.element(page.getByRole("progressbar")).not.toHaveAttribute("aria-valuenow");
		});

		it("retrouve les fichiers du navigateur avec le bouton Précédent", async () => {
			// given
			const { field } = await addForm(createUpload({ multiple: "" }, [{ name: "a.pdf" }]));
			const state = new FormData();
			state.append("files", createFile("b.pdf"));
			// when
			field.formStateRestoreCallback(state);
			await field.updateComplete;
			// then
			expect(namesOf(field)).toEqual(["a.pdf", "b.pdf"]);
		});

		it("propose un nouvel essai après un échec", async () => {
			// given
			const failed = { name: "a.pdf", status: "failed" as const, error: "Réseau coupé" };
			const { field } = await addForm(createUpload({}, [failed]));
			const retried: unknown[] = [];
			field.addEventListener("ads-retry", (event) => retried.push((event as CustomEvent).detail));
			expect(shownFiles(field)[0]).toContain("Réseau coupé");
			// when
			await userEvent.click(page.getByRole("button", { name: "Réessayer a.pdf" }));
			// then
			expect(retried).toEqual([{ file: failed }]);
		});

		it.each([
			{ isCanceled: true, expected: ["a.pdf"] },
			{ isCanceled: false, expected: [] },
		])("laisse l'application garder un fichier retiré (annulé : $isCanceled)", async ({ isCanceled, expected }) => {
			// given
			const uploaded = { name: "a.pdf" };
			const { field } = await addForm(createUpload({}, [uploaded]));
			const removed: unknown[] = [];
			field.addEventListener("ads-remove", (event) => {
				removed.push((event as CustomEvent).detail);
				if (isCanceled) event.preventDefault();
			});
			// when
			await userEvent.click(page.getByRole("button", { name: "Retirer a.pdf" }));
			await field.updateComplete;
			// then
			expect(removed).toEqual([{ file: uploaded }]);
			expect(namesOf(field)).toEqual(expected);
		});

		it.each([
			{ isCanceled: true, expected: ["a.pdf"] },
			{ isCanceled: false, expected: ["b.pdf"] },
		])("demande aussi avant d'en remplacer un (annulé : $isCanceled)", async ({ isCanceled, expected }) => {
			// given
			const { field } = await addForm(createUpload({}, [{ name: "a.pdf" }]));
			field.addEventListener("ads-remove", (event) => {
				if (isCanceled) event.preventDefault();
			});
			// when
			drag(field, "drop", [createFile("b.pdf")]);
			await field.updateComplete;
			// then
			expect(namesOf(field)).toEqual(expected);
		});

		it.each([
			{ status: "uploaded" as const, count: 1 },
			{ status: "failed" as const, count: 0 },
		])("obligatoire, compte un fichier $status : $count envoi", async ({ status, count }) => {
			// given
			const { sent, submit } = await addForm(createUpload({ required: "" }, [{ name: "a.pdf", status }]));
			// when
			await submit();
			// then
			expect(sent).toHaveLength(count);
		});

		it("n'envoie avec le formulaire que les fichiers en attente, et garde les autres à la remise à zéro", async () => {
			// given
			const { field, form, sent, submit } = await addForm(
				createUpload({ multiple: "" }, [
					{ name: "a.pdf" },
					createFile("b.pdf"),
					{ name: "c.pdf", status: "pending", file: createFile("c.pdf") },
					{ name: "d.pdf", status: "uploading", file: createFile("d.pdf") },
				]),
			);
			// when
			await submit();
			form.reset();
			await field.updateComplete;
			// then
			expect(sent[0]?.getAll("plans").map((file) => (file as File).name)).toEqual(["b.pdf", "c.pdf"]);
			expect(namesOf(field)).toEqual(["a.pdf", "d.pdf"]);
		});

		it.each(modes)("garde des états lisibles : %s", async (mode) => {
			// given
			setMode(mode);
			// when
			const { field } = await addForm(
				createUpload({ multiple: "" }, [
					{ name: "a.pdf", href: "/a" },
					{ name: "b.pdf", status: "uploading" },
					{ name: "c.pdf", status: "failed" },
				]),
			);
			// then
			for (const element of field.shadowRoot?.querySelectorAll(".name, .status, .retry") ?? []) {
				expect(textContrast(element), element.className).toBeGreaterThanOrEqual(4.5);
			}
		});
	});
});
