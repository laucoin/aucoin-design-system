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
}

/**
 * Termes d'une langue pour tout le design system : ceux de Web Awesome, puis ceux des `ads-*` sans équivalent Web
 * Awesome. Chaque composant qui affiche un libellé à lui y ajoute son terme, en français et en anglais.
 */
export type AdsTranslation = Translation & AdsTerms;

/** Termes propres aux `ads-*`, en français, ou qui remplacent celui de Web Awesome. */
const adsFrench: AdsTerms & Partial<Translation> = { copyFailed: "Échec de la copie", progress: "Progression" };

/** Termes propres aux `ads-*`, en anglais. */
const adsEnglish: AdsTerms = { copyFailed: "Copy failed" };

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
		const language = (this.host.lang || document.documentElement.lang || defaultLanguage).toLowerCase();
		return this.exists("$code", { lang: language }) ? language : defaultLanguage;
	}

	/** Terme propre aux `ads-*`, absent du type de Web Awesome. */
	adsTerm(key: keyof AdsTerms): string {
		return this.term(key as keyof Translation);
	}

	/** Langue d'un libellé : celui donné par l'application est dans la langue de la page, même non traduite. */
	labelLang(ownLabel: string | undefined): string {
		const pageLanguage = this.host.lang || document.documentElement.lang;
		return ownLabel && pageLanguage ? pageLanguage : this.lang();
	}
}
