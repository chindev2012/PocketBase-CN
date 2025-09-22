<script>
    import tooltip from "@/actions/tooltip";
    import RecordInfoContent from "@/components/records/RecordInfoContent.svelte";
    import CommonHelper from "@/utils/CommonHelper";
    import { t } from "@/i18n";

    export let record;

    function excludeProps(item, ...props) {
        const result = Object.assign({}, item);
        for (let prop of props) {
            delete result[prop];
        }
        return result;
    }
</script>

<div class="record-info">
    <RecordInfoContent {record} />

    <a
        href="#/collections?collection={record.collectionId}&recordId={record.id}"
        target="_blank"
        class="inline-flex link-hint"
        rel="noopener noreferrer"
        use:tooltip={t('open_relation_record_in_new_tab')}
        on:click|stopPropagation
        on:keydown|stopPropagation
    >
        <i class="ri-external-link-line txt-sm"></i>
    </a>
</div>

<style lang="scss">
    .record-info {
        display: inline-flex;
        vertical-align: top;
        align-items: center;
        justify-content: center;
        max-width: 100%;
        min-width: 0;
        gap: 5px;
        padding-left: 1px; // for visual alignment with the new tab icon
    }
</style>