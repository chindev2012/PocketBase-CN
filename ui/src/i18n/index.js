import { get } from 'svelte/store';
import { currentLanguage } from '@/stores/language';
import { translations } from './translations';

/**
 * 获取当前语言的翻译
 * @param {string} key 翻译键
 * @param {object} replacements 替换变量，例如 {email: 'test@example.com'}
 * @returns {string} 翻译文本
 */
export function t(key, replacements = {}) {
    const lang = get(currentLanguage);
    let text = translations[lang]?.[key] || key;
    
    // 处理变量替换
    Object.keys(replacements).forEach(replaceKey => {
        text = text.replace(new RegExp(`\\{${replaceKey}\\}`, 'g'), replacements[replaceKey]);
    });
    
    return text;
}