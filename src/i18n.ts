import english from "@awesome.me/webawesome/dist/translations/en.js";
import french from "@awesome.me/webawesome/dist/translations/fr.js";
import {
	LocalizeController,
	registerTranslation as registerWebAwesomeTranslation,
	type Translation,
} from "@awesome.me/webawesome/dist/utilities/localize.js";

/** Termes des `ads-*` sans équivalent Web Awesome. */
interface AdsTerms {
	copyFailed: string;
	valueMissing: string;
	tooLong: (maximum: number) => string;
	checkboxRequired: string;
	choiceRequired: string;
	switchRequired: string;
	noOptions: string;
	noResults: string;
	numResults: (count: number) => string;
	searchOptions: string;
	retry: string;
	removeOption: (option: string) => string;
	invalidEmail: string;
	invalidUrl: string;
	patternMismatch: string;
	incompleteMask: (example: string) => string;
	tooShort: (minimum: number) => string;
	missingDigits: (count: number) => string;
	missingCharacters: (count: number) => string;
	invalidNumber: string;
	chooseFile: string;
	chooseFiles: string;
	dropFiles: string;
	chosenFiles: string;
	fileTypeRejected: (name: string, types: string) => string;
	fileTooLarge: (name: string, maximum: string) => string;
	tooManyFiles: (name: string, maximum: number) => string;
	imageFiles: string;
	filePending: string;
	fileUploading: string;
	fileUploaded: string;
	fileFailed: string;
	downloadFile: (name: string) => string;
	videoFiles: string;
	audioFiles: string;
	noColor: string;
	colorShade: string;
	colorShadeValue: (saturation: number, brightness: number) => string;
	colorHue: string;
	colorOpacity: string;
	tagLimitReached: (maximum: number) => string;
	ratingValue: (value: string, max: string) => string;
	minimum: string;
	maximum: string;
	numberTooLow: (minimum: string) => string;
	numberTooHigh: (maximum: string) => string;
	numberStep: (nearest: string[]) => string;
	required: string;
	tooFewChoices: (minimum: number) => string;
	tooManyChoices: (maximum: number) => string;
	breadcrumb: string;
	pageNumber: (page: string) => string;
	resultsSummary: (first: string, last: string, total: string) => string;
	previousTabs: string;
	nextTabs: string;
	stepDone: string;
	stepCurrent: string;
	stepUpcoming: string;
	stepLoading: string;
	stepFailed: string;
	stepLocked: string;
	stepDisabled: string;
	sideNavigation: string;
	mainNavigation: string;
	secondaryNavigation: string;
	moreItems: string;
	back: string;
	dayLetters: string;
	monthLetters: string;
	yearLetters: string;
	invalidDate: (example: string) => string;
	dateTooEarly: (minimum: string) => string;
	dateTooLate: (maximum: string) => string;
	dateUnavailable: string;
	dateMissing: string;
	timeMissing: string;
	timeline: string;
	periodStart: string;
	periodEnd: string;
	periodStartTime: string;
	periodEndTime: string;
	startMissing: string;
	endMissing: string;
	endBeforeStart: string;
	chooseStart: string;
	chooseEnd: (start: string) => string;
	boundProblem: (bound: string, message: string) => string;
	timePlaceholder: string;
	invalidTime: (example: string) => string;
	timeTooEarly: (minimum: string) => string;
	timeTooLate: (maximum: string) => string;
	stepReached: (position: number, count: number, name: string) => string;
	trendUp: string;
	trendDown: string;
	trendFlat: string;
	notAvailable: string;
	slide: string;
	chooseSlide: string;
	compareImages: string;
	previewZoom: string;
	previewFailed: string;
	athena: string;
	hephaestus: string;
	hermes: string;
	nemesis: string;
}

type TermParameters<Term> = Term extends (...parameters: infer Parameters) => string ? Parameters : [];

/**
 * Termes d'une langue pour tout le design system : ceux de Web Awesome, puis ceux des `ads-*` sans équivalent Web
 * Awesome. Chaque composant qui affiche un libellé à lui y ajoute son terme, en français et en anglais.
 */
export type AdsTranslation = Translation & AdsTerms;

/** Termes propres aux `ads-*`, en français, ou qui remplacent celui de Web Awesome. */
const adsFrench: AdsTerms & Partial<Translation> = {
	copyFailed: "Échec de la copie",
	progress: "Progression",
	valueMissing: "Ce champ est obligatoire",
	tooLong: (maximum) => `Saisissez au plus ${String(maximum)} ${maximum > 1 ? "caractères" : "caractère"}`,
	checkboxRequired: "Cochez cette case pour continuer",
	choiceRequired: "Choisissez une option",
	switchRequired: "Activez ce réglage pour continuer",
	noOptions: "Aucune option",
	noResults: "Aucun résultat",
	numResults: (count) => `${String(count)} ${count > 1 ? "résultats" : "résultat"}`,
	searchOptions: "Rechercher dans la liste",
	retry: "Réessayer",
	removeOption: (option) => `Retirer ${option}`,
	invalidEmail: "Saisissez une adresse e-mail complète, par exemple nom@exemple.fr",
	invalidUrl: "Saisissez une adresse web complète, par exemple https://exemple.fr",
	patternMismatch: "Respectez le format demandé",
	incompleteMask: (example) => `Complétez la valeur, au format ${example}`,
	missingDigits: (count) => `Il manque ${String(count)} ${count > 1 ? "chiffres" : "chiffre"}`,
	missingCharacters: (count) => `Il manque ${String(count)} ${count > 1 ? "caractères" : "caractère"}`,
	tooShort: (minimum) => `Saisissez au moins ${String(minimum)} ${minimum > 1 ? "caractères" : "caractère"}`,
	minimum: "minimum",
	maximum: "maximum",
	ratingValue: (value, max) => `${value} sur ${max}`,
	tagLimitReached: (maximum) =>
		maximum > 1
			? `${String(maximum)} étiquettes au plus : retirez-en une pour en ajouter une autre`
			: "Une seule étiquette : retirez-la pour en ajouter une autre",
	noColor: "Aucune couleur",
	colorShade: "Nuance",
	colorShadeValue: (saturation, brightness) => `saturation ${String(saturation)} %, luminosité ${String(brightness)} %`,
	colorHue: "Teinte",
	colorOpacity: "Opacité",
	chooseFile: "Choisir un fichier",
	chooseFiles: "Choisir des fichiers",
	dropFiles: "ou glisser-déposer ici",
	chosenFiles: "Fichiers choisis",
	fileTypeRejected: (name, types) => `${name} n'est pas accepté. Types acceptés : ${types}`,
	fileTooLarge: (name, maximum) => `${name} est trop lourd : ${maximum} au plus`,
	tooManyFiles: (name, maximum) =>
		`${name} n'est pas ajouté : ${maximum > 1 ? `${String(maximum)} fichiers` : "un seul fichier"} au plus`,
	filePending: "À envoyer",
	fileUploading: "Envoi en cours",
	fileUploaded: "Envoyé",
	fileFailed: "Échec de l'envoi",
	downloadFile: (name) => `Télécharger ${name}`,
	imageFiles: "images",
	videoFiles: "vidéos",
	audioFiles: "sons",
	invalidNumber: "Saisissez un nombre",
	numberTooLow: (minimum) => `Le minimum est ${minimum}`,
	numberTooHigh: (maximum) => `Le maximum est ${maximum}`,
	numberStep: (nearest) =>
		nearest.length > 1
			? `Valeurs acceptées les plus proches : ${nearest.join(" et ")}`
			: `Valeur acceptée la plus proche : ${nearest.join()}`,
	clearEntry: "Effacer",
	showPassword: "Afficher le mot de passe",
	numCharactersRemaining: (count) =>
		`${String(count)} ${Math.abs(count) > 1 ? "caractères restants" : "caractère restant"}`,
	required: "Obligatoire",
	tooFewChoices: (minimum) => `Cochez au moins ${minimum > 1 ? `${String(minimum)} options` : "une option"}`,
	tooManyChoices: (maximum) => `Cochez au plus ${maximum > 1 ? `${String(maximum)} options` : "une option"}`,
	breadcrumb: "Fil d'Ariane",
	pageNumber: (page) => `Page ${page}`,
	resultsSummary: (first, last, total) => `Résultats ${first} à ${last} sur ${total}`,
	previousTabs: "Voir les onglets précédents",
	nextTabs: "Voir les onglets suivants",
	stepDone: "faite",
	stepCurrent: "en cours",
	stepUpcoming: "à venir",
	stepLoading: "en chargement",
	stepFailed: "en erreur",
	stepLocked: "verrouillée",
	stepDisabled: "désactivée",
	sideNavigation: "Navigation latérale",
	mainNavigation: "Navigation principale",
	secondaryNavigation: "Navigation secondaire",
	moreItems: "Plus",
	back: "Retour",
	dayLetters: "jj",
	monthLetters: "mm",
	yearLetters: "aaaa",
	invalidDate: (example) => `Saisissez une date qui existe, avec l'année sur quatre chiffres, par exemple ${example}`,
	dateTooEarly: (minimum) => `Saisissez le ${minimum} ou une date plus tardive`,
	dateTooLate: (maximum) => `Saisissez le ${maximum} ou une date antérieure`,
	dateUnavailable: "Cette date n'est pas disponible, choisissez-en une autre",
	dateMissing: "Saisissez aussi la date",
	timeMissing: "Saisissez aussi l'heure",
	timeline: "Frise chronologique",
	periodStart: "Début",
	periodEnd: "Fin",
	periodStartTime: "Heure de début",
	periodEndTime: "Heure de fin",
	startMissing: "Saisissez aussi le début de la période",
	endMissing: "Saisissez aussi la fin de la période",
	endBeforeStart: "La fin précède le début : corrigez l'un des deux",
	chooseStart: "Choisissez le début",
	chooseEnd: (start) => `Début le ${start}. Choisissez la fin`,
	boundProblem: (bound, message) => `${bound} : ${message}`,
	timePlaceholder: "hh:mm",
	invalidTime: (example) => `Saisissez une heure qui existe, par exemple ${example}`,
	timeTooEarly: (minimum) => `Saisissez ${minimum} ou une heure plus tardive`,
	timeTooLate: (maximum) => `Saisissez ${maximum} ou une heure plus tôt`,
	stepReached: (position, count, name) => `Étape ${String(position)} sur ${String(count)} : ${name}`,
	trendUp: "En hausse",
	trendDown: "En baisse",
	trendFlat: "Stable",
	notAvailable: "Non disponible",
	slide: "vue",
	chooseSlide: "Choisir une vue",
	compareImages: "Comparer avant et après",
	previewZoom: "Zoom de l'aperçu",
	previewFailed: "Impossible de charger l'aperçu",
	previousSlide: "Vue précédente",
	nextSlide: "Vue suivante",
	goToSlide: (slide, count) => `Aller à la vue ${String(slide)} sur ${String(count)}`,
	zoomIn: "Agrandir",
	zoomOut: "Réduire",
	scrollableRegion: "Zone défilante",
	athena: "Athéna",
	hephaestus: "Héphaïstos",
	hermes: "Hermès",
	nemesis: "Némésis",
};

/** Termes propres aux `ads-*`, en anglais, ou qui remplacent celui de Web Awesome. */
const adsEnglish: AdsTerms & Partial<Translation> = {
	copyFailed: "Copy failed",
	valueMissing: "This field is required",
	tooLong: (maximum) => `Enter at most ${String(maximum)} ${maximum > 1 ? "characters" : "character"}`,
	checkboxRequired: "Check this box to continue",
	choiceRequired: "Choose an option",
	switchRequired: "Turn on this setting to continue",
	noOptions: "No options",
	noResults: "No results",
	numResults: (count) => `${String(count)} ${count > 1 ? "results" : "result"}`,
	searchOptions: "Search the list",
	retry: "Try again",
	removeOption: (option) => `Remove ${option}`,
	invalidEmail: "Enter a full email address, for example name@example.com",
	invalidUrl: "Enter a full web address, for example https://example.com",
	patternMismatch: "Match the requested format",
	incompleteMask: (example) => `Complete the value, in the format ${example}`,
	missingDigits: (count) => `${String(count)} ${count > 1 ? "digits are" : "digit is"} missing`,
	missingCharacters: (count) => `${String(count)} ${count > 1 ? "characters are" : "character is"} missing`,
	tooShort: (minimum) => `Enter at least ${String(minimum)} ${minimum > 1 ? "characters" : "character"}`,
	minimum: "minimum",
	maximum: "maximum",
	ratingValue: (value, max) => `${value} out of ${max}`,
	tagLimitReached: (maximum) =>
		maximum > 1
			? `${String(maximum)} tags at most: remove one to add another`
			: "Only one tag: remove it to add another",
	noColor: "No color",
	colorShade: "Shade",
	colorShadeValue: (saturation, brightness) => `saturation ${String(saturation)}%, brightness ${String(brightness)}%`,
	colorHue: "Hue",
	colorOpacity: "Opacity",
	chooseFile: "Choose a file",
	chooseFiles: "Choose files",
	dropFiles: "or drag and drop here",
	chosenFiles: "Chosen files",
	fileTypeRejected: (name, types) => `${name} is not accepted. Accepted types: ${types}`,
	fileTooLarge: (name, maximum) => `${name} is too large: ${maximum} at most`,
	tooManyFiles: (name, maximum) =>
		`${name} was not added: ${maximum > 1 ? `${String(maximum)} files` : "one file"} at most`,
	filePending: "To be sent",
	fileUploading: "Uploading",
	fileUploaded: "Uploaded",
	fileFailed: "Upload failed",
	downloadFile: (name) => `Download ${name}`,
	imageFiles: "images",
	videoFiles: "videos",
	audioFiles: "audio files",
	invalidNumber: "Enter a number",
	numberTooLow: (minimum) => `The minimum is ${minimum}`,
	numberTooHigh: (maximum) => `The maximum is ${maximum}`,
	numberStep: (nearest) =>
		nearest.length > 1
			? `Nearest accepted values: ${nearest.join(" and ")}`
			: `Nearest accepted value: ${nearest.join()}`,
	clearEntry: "Clear",
	increment: "Increase",
	decrement: "Decrease",
	required: "Required",
	tooFewChoices: (minimum) => `Check at least ${minimum > 1 ? `${String(minimum)} options` : "one option"}`,
	tooManyChoices: (maximum) => `Check at most ${maximum > 1 ? `${String(maximum)} options` : "one option"}`,
	breadcrumb: "Breadcrumb",
	pageNumber: (page) => `Page ${page}`,
	resultsSummary: (first, last, total) => `Results ${first} to ${last} of ${total}`,
	previousTabs: "Show previous tabs",
	nextTabs: "Show next tabs",
	stepDone: "done",
	stepCurrent: "in progress",
	stepUpcoming: "upcoming",
	stepLoading: "loading",
	stepFailed: "in error",
	stepLocked: "locked",
	stepDisabled: "disabled",
	sideNavigation: "Side navigation",
	mainNavigation: "Main navigation",
	secondaryNavigation: "Secondary navigation",
	moreItems: "More",
	back: "Back",
	dayLetters: "dd",
	monthLetters: "mm",
	yearLetters: "yyyy",
	invalidDate: (example) => `Enter a valid date with a four-digit year, for example ${example}`,
	dateTooEarly: (minimum) => `Enter ${minimum} or a later date`,
	dateTooLate: (maximum) => `Enter ${maximum} or an earlier date`,
	dateUnavailable: "This date is not available, choose another one",
	dateMissing: "Enter the date too",
	timeMissing: "Enter the time too",
	timeline: "Timeline",
	periodStart: "Start",
	periodEnd: "End",
	periodStartTime: "Start time",
	periodEndTime: "End time",
	startMissing: "Enter the start of the period too",
	endMissing: "Enter the end of the period too",
	endBeforeStart: "The end is before the start: correct one of them",
	chooseStart: "Choose the start",
	chooseEnd: (start) => `Starts on ${start}. Choose the end`,
	boundProblem: (bound, message) => `${bound}: ${message}`,
	timePlaceholder: "hh:mm",
	invalidTime: (example) => `Enter a valid time, for example ${example}`,
	timeTooEarly: (minimum) => `Enter ${minimum} or later`,
	timeTooLate: (maximum) => `Enter ${maximum} or earlier`,
	stepReached: (position, count, name) => `Step ${String(position)} of ${String(count)}: ${name}`,
	trendUp: "Increasing",
	trendDown: "Decreasing",
	trendFlat: "Stable",
	notAvailable: "Not available",
	slide: "slide",
	chooseSlide: "Choose a slide",
	compareImages: "Compare before and after",
	previewZoom: "Preview zoom",
	previewFailed: "The preview could not be loaded",
	scrollableRegion: "Scrollable area",
	athena: "Athena",
	hephaestus: "Hephaestus",
	hermes: "Hermes",
	nemesis: "Nemesis",
};

const frenchTranslation: AdsTranslation = { ...french, ...adsFrench };

/** Langue des `ads-*` quand ni l'élément ni la page n'en donnent une fournie. */
const defaultLanguage = frenchTranslation.$code;

/** Langues déjà enregistrées par ce module, complètes. */
const registeredLanguages = new Set([defaultLanguage, english.$code]);

registerWebAwesomeTranslation(frenchTranslation, { ...english, ...adsEnglish });

/**
 * Enregistre une langue, ou remplace des termes d'une langue déjà là, pour les `ads-*` comme pour les éléments Web
 * Awesome. La première fois qu'une langue est enregistrée, ses termes absents prennent le français ; une variante
 * régionale les prend de sa langue quand elle est enregistrée.
 *
 * @param translations - Une traduction par langue : `$code`, `$name`, `$dir`, puis les termes fournis ou remplacés.
 */
export function registerTranslation(
	...translations: (Pick<AdsTranslation, "$code" | "$name" | "$dir"> & Partial<AdsTranslation>)[]
): void {
	for (const translation of translations) {
		const code = translation.$code.toLowerCase();
		const [language = code] = code.split("-");
		// Une variante régionale (en-gb) prend ses termes absents de sa langue (en), déjà enregistrée
		const known = registeredLanguages.has(code) || registeredLanguages.has(language);
		registeredLanguages.add(code);
		if (code === defaultLanguage) Object.assign(frenchTranslation, translation);
		registerWebAwesomeTranslation(known ? translation : { ...frenchTranslation, ...translation });
	}
}

/**
 * Langue des libellés d'un `ads-*` : son attribut `lang`, sinon celui de `<html>`, sinon le français ; jamais la langue
 * du navigateur. Une langue sans traduction s'affiche en français.
 */
export class AdsLocalizeController extends LocalizeController {
	override lang(): string {
		const language = this.contentLang;
		return this.exists("$code", { lang: language }) ? language : defaultLanguage;
	}

	/** Langue d'un libellé affiché : celle du contenu s'il vient de l'application, sinon celle des termes internes. */
	langOf(customLabel: string): string {
		return customLabel ? this.contentLang : this.lang();
	}

	// fr_FR, écrit ainsi par bien des serveurs, n'est pas une langue pour le navigateur
	private get contentLang(): string {
		return (this.host.lang || document.documentElement.lang || defaultLanguage).replaceAll("_", "-").toLowerCase();
	}

	// Le sens peut venir d'un parent, et pas seulement du composant ou de la page
	override dir(): string {
		return this.host.matches(":dir(rtl)") ? "rtl" : "ltr";
	}

	/** Terme propre aux `ads-*`, absent du type de Web Awesome. */
	adsTerm<Key extends keyof AdsTerms>(key: Key, ...parameters: TermParameters<AdsTerms[Key]>): string {
		return this.term(key as keyof Translation, ...(parameters as []));
	}

	/** Langue d'un libellé : celui donné par l'application est dans la langue de la page, même non traduite. */
	labelLang(ownLabel: string | undefined): string {
		const pageLanguage = this.host.lang || document.documentElement.lang;
		return ownLabel && pageLanguage ? pageLanguage : this.lang();
	}
}
