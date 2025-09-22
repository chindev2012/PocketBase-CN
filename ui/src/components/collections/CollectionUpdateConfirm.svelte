<script>
    import { createEventDispatcher, tick } from "svelte";
    import ApiClient from "@/utils/ApiClient";
    import OverlayPanel from "@/components/base/OverlayPanel.svelte";
    import { t } from "@/i18n";

    const dispatch = createEventDispatcher();

    let panel;
    let oldCollection;
    let newCollection;
    let hideAfterSave;
    let conflictingOIDCs = [];
    let changedRules = [];

    $: isCollectionRenamed = oldCollection?.name != newCollection?.name;

    $: isNewCollectionView = newCollection?.type === "view";

    $: isNewCollectionAuth = newCollection?.type === "auth";

    $: renamedFields =
        (!isNewCollectionView &&
            newCollection?.fields?.filter(
                (field) => field.id && !field._toDelete && field._originalName != field.name,
            )) ||
        [];

    $: deletedFields =
        (!isNewCollectionView && newCollection?.fields?.filter((field) => field.id && field._toDelete)) || [];

    $: multipleToSingleFields =
        newCollection?.fields?.filter((field) => {
            const old = oldCollection?.fields?.find((f) => f.id == field.id);
            if (!old) {
                return false;
            }
            return old.maxSelect != 1 && field.maxSelect == 1;
        }) || [];

    $: showChanges = !isNewCollectionView || isCollectionRenamed || changedRules.length;

    export async function show(original, changed, hideAfterSaveArg = true) {
        oldCollection = original;
        newCollection = changed;
        hideAfterSave = hideAfterSaveArg;

        await detectConflictingOIDCs();

        detectRulesChange();

        await tick();

        if (
            isCollectionRenamed ||
            renamedFields.length ||
            deletedFields.length ||
            multipleToSingleFields.length ||
            conflictingOIDCs.length ||
            changedRules.length
        ) {
            panel?.show();
        } else {
            // no changes to review -> confirm directly
            confirm();
        }
    }

    export function hide() {
        panel?.hide();
    }

    function confirm() {
        hide();
        dispatch("confirm", hideAfterSave);
    }

    const oidcProviders = ["oidc", "oidc2", "oidc3"];

    async function detectConflictingOIDCs() {
        conflictingOIDCs = [];

        for (let name of oidcProviders) {
            let oldProvider = oldCollection?.oauth2?.providers?.find((p) => p.name == name);
            let newProvider = newCollection?.oauth2?.providers?.find((p) => p.name == name);

            if (!oldProvider || !newProvider) {
                continue;
            }

            let oldHost = new URL(oldProvider.authURL).host;
            let newHost = new URL(newProvider.authURL).host;
            if (oldHost == newHost) {
                continue;
            }

            // check if there are existing externalAuths
            if (await haveExternalAuths(name)) {
                conflictingOIDCs.push({ name, oldHost, newHost });
            }
        }
    }

    async function haveExternalAuths(provider) {
        try {
            await ApiClient.collection("_externalAuths").getFirstListItem(
                ApiClient.filter("collectionRef={:collectionId} && provider={:provider}", {
                    collectionId: newCollection?.id,
                    provider: provider,
                }),
            );
            return true;
        } catch {}

        return false;
    }

    function getExternalAuthsFilterLink(provider) {
        return `#/collections?collection=_externalAuths&filter=collectionRef%3D%22${newCollection?.id}%22+%26%26+provider%3D%22${provider}%22`;
    }

    function detectRulesChange() {
        changedRules = [];

        // for now enable only for "production"
        if (window.location.protocol != "https:") {
            return;
        }

        const ruleProps = ["listRule", "viewRule"];
        if (!isNewCollectionView) {
            ruleProps.push("createRule", "updateRule", "deleteRule");
        }
        if (isNewCollectionAuth) {
            ruleProps.push("manageRule", "authRule");
        }

        let oldRule, newRule;
        for (let prop of ruleProps) {
            oldRule = oldCollection?.[prop];
            newRule = newCollection?.[prop];
            if (oldRule === newRule) {
                continue;
            }

            changedRules.push({ prop, oldRule, newRule });
        }
    }
</script>

<OverlayPanel bind:this={panel} class="confirm-changes-panel" popup on:hide on:show>
    <svelte:fragment slot="header">
        <h4>{t('confirm_collection_changes')}</h4>
    </svelte:fragment>

    {#if isCollectionRenamed || deletedFields.length || renamedFields.length}
        <div class="alert alert-warning">
            <div class="icon">
                <i class="ri-error-warning-line" />
            </div>
            <div class="content txt-bold">
                <p>
                    {t('if_any_of_the_collection_changes_is_part_of_another_collection_rule_filter_or_view_query_youll_have_to_update_it_manually')}
                </p>
                {#if deletedFields.length}
                    <p>{t('all_data_associated_with_the_removed_fields_will_be_permanently_deleted')}</p>
                {/if}
            </div>
        </div>
    {/if}

    {#if showChanges}
        <h6>{t('changes')}:</h6>
        <ul class="changes-list">
            {#if isCollectionRenamed}
                <li>
                    <div class="inline-flex">
                        {t('renamed_collection')}
                        <strong class="txt-strikethrough txt-hint">{oldCollection?.name}</strong>
                        <i class="ri-arrow-right-line txt-sm" />
                        <strong class="txt"> {newCollection?.name}</strong>
                    </div>
                </li>
            {/if}

            {#if !isNewCollectionView}
                {#each multipleToSingleFields as field}
                    <li>
                        {t('multiple_to_single_value_conversion_of_field')}
                        <strong>{field.name}</strong>
                        <em class="txt-sm">({t('will_keep_only_the_last_array_item')})</em>
                    </li>
                {/each}

                {#each renamedFields as field}
                    <li>
                        <div class="inline-flex">
                            {t('renamed_field')}
                            <strong class="txt-strikethrough txt-hint">{field._originalName}</strong>
                            <i class="ri-arrow-right-line txt-sm" />
                            <strong class="txt">{field.name}</strong>
                        </div>
                    </li>
                {/each}

                {#each deletedFields as field}
                    <li class="txt-danger">
                        {t('removed_field')} <span class="txt-bold">{field.name}</span>
                    </li>
                {/each}
            {/if}

            {#each changedRules as ruleChange}
                <li>
                    {t('changed_api_rule')} <code class="txt-sm">{ruleChange.prop}</code>:
                    <br />
                    <small class="txt-mono txt-hint">
                        <strong>{t('old')}</strong>:
                        <span class="txt-preline">
                            {ruleChange.oldRule === null
                                ? t('null_superusers_only')
                                : ruleChange.oldRule || '""'}
                        </span>
                    </small>
                    <br />
                    <small class="txt-mono txt-success">
                        <strong>{t('new')}</strong>:
                        <span class="txt-preline">
                            {ruleChange.newRule === null
                                ? t('null_superusers_only')
                                : ruleChange.newRule || '""'}
                        </span>
                    </small>
                </li>
            {/each}

            {#each conflictingOIDCs as oidc}
                <li>
                    {t('changed_oidc_host', { name: oidc.name })}
                    <div class="inline-flex m-l-5">
                        <strong class="txt-strikethrough txt-hint">{oidc.oldHost}</strong>
                        <i class="ri-arrow-right-line txt-sm" />
                        <strong class="txt">{oidc.newHost}</strong>
                    </div>
                    <br />
                    <em class="txt-hint">
                        {t('if_the_old_and_new_oidc_configuration_is_not_for_the_same_provider_consider_deleting_all_old_external_auths_records_associated_to_the_current_collection_and_provider_otherwise_it_may_result_in_account_linking_errors')}
                        <a href={getExternalAuthsFilterLink(oidc.name)} target="_blank">
                            {t('review_existing_external_auths_records')}
                            <i class="ri-external-link-line txt-sm"></i>
                        </a>.
                    </em>
                </li>
            {/each}
        </ul>
    {/if}

    <svelte:fragment slot="footer">
        <!-- svelte-ignore a11y-autofocus -->
        <button autofocus type="button" class="btn btn-transparent" on:click={() => hide()}>
            <span class="txt">{t('cancel')}</span>
        </button>
        <button type="button" class="btn btn-expanded" on:click={() => confirm()}>
            <span class="txt">{t('confirm')}</span>
        </button>
    </svelte:fragment>
</OverlayPanel>

<style lang="scss">
    .changes-list {
        word-break: break-word;
        line-height: var(--smLineHeight);
        li {
            margin-top: 10px;
            margin-bottom: 10px;
        }
    }
</style>
