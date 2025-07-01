export type Translations = {
    [key: string]: Record<Language, string>;
};

export type Language = 'en' | 'fr';

export type LanguageContextType = {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string | undefined;
};
