<script>
    import { logLevels } from "@/utils/CommonHelper";
    import { t } from "@/i18n";

    let classes = "";
    export { classes as class }; // export reserved keyword
</script>

<div class={classes}>
    {t('default_log_levels')}:
    <div class="inline-flex flex-gap-5">
        {#each logLevels as options}
            <code class="txt-xs">{options.level}:{options.label}</code>
        {/each}
    </div>
</div>
