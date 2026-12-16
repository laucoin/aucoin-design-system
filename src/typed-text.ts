/** Passage du texte tapé à la valeur, et retour, dans une langue. */
export interface Writing {
	/** Valeur d'un texte, ou rien s'il ne se lit pas. */
	read: (text: string, language: string) => string | undefined;
	write: (value: string, language: string) => string;
	/** Reconnaît une valeur de l'application. */
	isValue: (value: string) => boolean;
}

/** Texte d'un champ dont la valeur a un autre format que la saisie. Il reste tel quel tant que l'utilisateur tape. */
export class TypedText {
	value = "";

	private typed: string | undefined;
	private typedLanguage = "";

	constructor(private readonly writing: Writing) {}

	/** L'utilisateur tape : la valeur suit, vide tant que le texte ne se lit pas. */
	type(text: string, language: string): void {
		this.typed = text;
		this.typedLanguage = language;
		this.value = this.writing.read(text, language) ?? "";
	}

	/** La langue du champ a changé : un texte lu s'y réécrit, un texte illisible y est relu. */
	translate(language: string): void {
		if (this.typed === undefined || language === this.typedLanguage) return;
		if (this.value) this.typed = undefined;
		else this.type(this.typed, language);
	}

	/** L'utilisateur a fini : un texte lu est remis en forme, un texte illisible reste à corriger. */
	settle(): void {
		if (!this.isUnreadable) this.typed = undefined;
	}

	/** Donne une valeur, qui remplace le texte. Illisible, elle vaut une valeur vide. */
	set(value: string): void {
		this.typed = undefined;
		this.value = this.writing.isValue(value) ? value : "";
	}

	shown(language: string): string {
		return this.typed ?? (this.value && this.writing.write(this.value, language));
	}

	get isEmpty(): boolean {
		return !this.value && !this.typed;
	}

	get isUnreadable(): boolean {
		return !this.value && Boolean(this.typed?.trim());
	}
}
