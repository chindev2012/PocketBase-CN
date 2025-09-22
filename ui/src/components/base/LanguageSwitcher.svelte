<script>
    import { currentLanguage } from '@/stores/language';
    import { t } from '@/i18n';
    
    // 定义支持的语言
    const languages = [
        { code: 'en', nameKey: 'english' },
        { code: 'zh', nameKey: 'simplified_chinese' }
    ];
    
    // 切换语言函数
    function switchLanguage(lang) {
        currentLanguage.set(lang);
    }
</script>

<div class="language-switcher">
    {#each languages as lang}
        <button 
            class="btn btn-transparent {$currentLanguage === lang.code ? 'active' : ''}"
            on:click={() => switchLanguage(lang.code)}
        >
            {t(lang.nameKey)}
        </button>
    {/each}
</div>

<style>
    .language-switcher {
        display: flex;
        flex-direction: column;
        gap: 5px;
        margin: 10px 0;
    }
    
    .language-switcher button {
        background: transparent;
        border: none;
        color: var(--txtPrimaryColor);
        cursor: pointer;
        padding: 5px;
        text-align: center;
    }
    
    .language-switcher button.active {
        color: var(--primaryColor);
        font-weight: bold;
    }
</style>