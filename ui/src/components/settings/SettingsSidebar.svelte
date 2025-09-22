<script>
    import PageSidebar from "@/components/base/PageSidebar.svelte";
    import { hideControls } from "@/stores/app";
    import { currentLanguage } from "@/stores/language";
    import { link } from "svelte-spa-router";
    import active from "svelte-spa-router/active";
    import { t } from "@/i18n";
</script>

<PageSidebar class="settings-sidebar">
    <!-- 强制设置侧边栏在语言变化时重新渲染 -->
    {#key $currentLanguage}
        <div class="sidebar-content">
            <div class="sidebar-title">{t('system')}</div>
            <a href="/settings" class="sidebar-list-item" use:active={{ path: "/settings" }} use:link>
                <i class="ri-home-gear-line" aria-hidden="true" />
                <span class="txt">{t('application')}</span>
            </a>
            <a
                href="/settings/mail"
                class="sidebar-list-item"
                use:active={{ path: "/settings/mail/?.*" }}
                use:link
            >
                <i class="ri-send-plane-2-line" aria-hidden="true" />
                <span class="txt">{t('mail_settings')}</span>
            </a>
            <a
                href="/settings/storage"
                class="sidebar-list-item"
                use:active={{ path: "/settings/storage/?.*" }}
                use:link
            >
                <i class="ri-archive-drawer-line" aria-hidden="true" />
                <span class="txt">{t('storage_settings')}</span>
            </a>
            <a
                href="/settings/backups"
                class="sidebar-list-item"
                use:active={{ path: "/settings/backups/?.*" }}
                use:link
            >
                <i class="ri-archive-line" aria-hidden="true" />
                <span class="txt">{t('backups')}</span>
            </a>
            <a
                href="/settings/crons"
                class="sidebar-list-item"
                use:active={{ path: "/settings/crons/?.*" }}
                use:link
            >
                <i class="ri-time-line" aria-hidden="true"></i>
                <span class="txt">{t('crons')}</span>
            </a>

            {#if !$hideControls}
                <div class="sidebar-title">
                    <span class="txt">{t('sync')}</span>
                </div>
                <a
                    href="/settings/export-collections"
                    class="sidebar-list-item"
                    use:active={{ path: "/settings/export-collections/?.*" }}
                    use:link
                >
                    <i class="ri-uninstall-line" aria-hidden="true" />
                    <span class="txt">{t('export_collections')}</span>
                </a>
                <a
                    href="/settings/import-collections"
                    class="sidebar-list-item"
                    use:active={{ path: "/settings/import-collections/?.*" }}
                    use:link
                >
                    <i class="ri-install-line" aria-hidden="true" />
                    <span class="txt">{t('import_collections')}</span>
                </a>
            {/if}
        </div>
    {/key}
</PageSidebar>
