<script>
    import { t } from "@/i18n";
    import tooltip from "@/actions/tooltip";
    import { activeCollection } from "@/stores/collections";
    import CommonHelper from "@/utils/CommonHelper";
    import { link } from "svelte-spa-router";

    export let collection;
    export let pinnedIds;

    $: isPinned = pinnedIds.includes(collection.id);

    function toggleCollectionPin(collection) {
        if (pinnedIds.includes(collection.id)) {
            CommonHelper.removeByValue(pinnedIds, collection.id);
        } else {
            pinnedIds.push(collection.id);
        }

        pinnedIds = pinnedIds;
    }
</script>

<a
    href="/collections?collection={collection.id}"
    class="sidebar-list-item"
    title={collection.name}
    class:active={$activeCollection?.id === collection.id}
    use:link
>
    <i class={CommonHelper.getCollectionTypeIcon(collection.type)} aria-hidden="true" />

    <span class="txt">{collection.name}</span>

    {#if collection.type == "auth" && collection.oauth2?.enabled && !collection.oauth2.providers?.length}
        <i
            class="ri-alert-line txt-sm link-hint"
            aria-hidden="true"
            use:tooltip={t('oauth2_auth_enabled_no_providers')}
        />
    {/if}

    <!-- svelte-ignore a11y-no-static-element-interactions -->
    <!-- svelte-ignore a11y-click-events-have-key-events -->
    <span
        class="btn btn-xs btn-circle btn-hint btn-transparent btn-pin-collection m-l-auto"
        aria-label={t('pin_collection')}
        aria-hidden="true"
        use:tooltip={{ position: "right", text: (isPinned ? t('unpin_collection') : t('pin_collection_tooltip')) + " " + t('collection_suffix') }}
        on:click|preventDefault|stopPropagation={() => toggleCollectionPin(collection)}
    >
        {#if isPinned}
            <i class="ri-unpin-line" />
        {:else}
            <i class="ri-pushpin-line m-l-auto" />
        {/if}
    </span>
</a>

<style lang="scss">
    .btn-pin-collection {
        margin: 0 -7px 0 -15px;
        opacity: 0;
        transition: opacity var(--baseAnimationSpeed);
        i {
            font-size: inherit;
        }
    }
    a:hover .btn-pin-collection {
        opacity: 0.4;
        &:hover {
            opacity: 1;
        }
    }
</style>
