import  { createI18n, type I18n } from "vue-i18n";
import { store } from '@du/utils'
import zh from "./lang/zh";
import en from "./lang/en";


export const localeMessages = {
  zh,
  en,
} as const;

export type LocaleMessages = keyof typeof localeMessages;

// export type EmapTranslate = (key: string, ...args: unknown[]) => string;

// let emapTranslate: EmapTranslate = key => key;



export function mergeLocaleMessage(i18n: I18n) {
  (Object.keys(localeMessages) as LocaleMessages[]).forEach(locale => {
    i18n.global.mergeLocaleMessage(locale, localeMessages[locale]);
  });
}

// export function setEmapTranslator(translator: EmapTranslate) {
//   emapTranslate = translator;
// }

// export function translateEmapMessage(key: string, ...args: unknown[]) {
//   return emapTranslate(key, ...args);
// }

const language = store.getStorage<'zh' | 'en'>('lang') || 'zh';

export const i18n: I18n = createI18n({
  legacy: false, // 使用Composition API，这里必须设置为false
  locale: language === "zh" ? "zh" : "en", // 默认显示语言
  globalInjection: true, // 全局注册$t方法
  messages: {
    // 配置语言对应的文件
    zh,
    en,
  }
});