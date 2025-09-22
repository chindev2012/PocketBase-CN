import { writable } from 'svelte/store';
const browser = typeof window !== 'undefined';

// 默认语言
const DEFAULT_LANGUAGE = 'zh';

// 从localStorage获取保存的语言设置
const initialLanguage = browser ? localStorage.getItem('pb_language') || DEFAULT_LANGUAGE : DEFAULT_LANGUAGE;

export const currentLanguage = writable(initialLanguage);

// 订阅语言变化并保存到localStorage
if (browser) {
    currentLanguage.subscribe((lang) => {
        localStorage.setItem('pb_language', lang);
    });
}