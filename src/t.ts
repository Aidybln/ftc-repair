import { kk } from './text/kk.ts'
import { ru } from './text/ru.ts'

/** Every sentence of the site in English. It is the key of its translations, so a missing one is a type error. */
export type Text = keyof typeof ru
export const LANGS = { en: 'Eng', ru: 'Рус', kk: 'Қаз' } as const
export type Lang = keyof typeof LANGS

export const TABLES: Record<Exclude<Lang, 'en'>, Record<Text, string>> = { ru, kk }
let lang: Lang = 'en'
export const getLang = () => lang
export const setLang = (next: Lang) => void (lang = next)
/** The first language of a list that the site speaks, such as ['', 'kk-KZ', 'ru']. */
export const firstLang = (codes: readonly string[]) => (codes.map((c) => c.slice(0, 2)).find((c) => c in LANGS) ?? 'en') as Lang

/** The sentence in the language of the site. {names} in it are replaced by values. */
export const say = (text: Text, to: Lang) => (to === 'en' ? text : (TABLES[to][text] ?? text))
export const t = (text: Text, values: Record<string, string | number> = {}) => say(text, lang).replace(/\{(\w+)\}/g, (_, name) => String(values[name]))
