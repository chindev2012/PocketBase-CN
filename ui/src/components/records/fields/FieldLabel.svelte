<script>
    import CommonHelper from "@/utils/CommonHelper";
    import { t } from "@/i18n";
    export let uniqueId;
    export let field;
    export let icon = true;
</script>

<label for={uniqueId}>
    {#if icon}
        {#if field.primaryKey}
            <i class={CommonHelper.getFieldTypeIcon("primary")} />
        {:else}
            <i class={CommonHelper.getFieldTypeIcon(field.type)} />
        {/if}
    {/if}

    <span class="txt">{field.name}</span>

    {#if field.hidden}
        <small class="label label-sm label-danger">{t('hidden')}</small>
    {/if}

    <slot />
</label>
