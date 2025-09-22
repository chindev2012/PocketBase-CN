<script>
    import { t } from "@/i18n";
    import { scale } from "svelte/transition";
    import CommonHelper from "@/utils/CommonHelper";
    import tooltip from "@/actions/tooltip";
    import { errors } from "@/stores/errors";
    import Accordion from "@/components/base/Accordion.svelte";
    import Field from "@/components/base/Field.svelte";
    import RuleField from "@/components/collections/RuleField.svelte";

    export let collection;

    $: hasErrors = !CommonHelper.isEmpty($errors?.mfa);
</script>

<Accordion single>
    <svelte:fragment slot="header">
        <div class="inline-flex">
            <i class="ri-shield-check-line"></i>
            <span class="txt">{t('multi_factor_auth')}</span>
        </div>

        <div class="flex-fill" />

        {#if collection.mfa.enabled}
            <span class="label label-success">{t('enabled')}</span>
        {:else}
            <span class="label">{t('disabled')}</span>
        {/if}

        {#if hasErrors}
            <i
                class="ri-error-warning-fill txt-danger"
                transition:scale={{ duration: 150, start: 0.7 }}
                use:tooltip={{ text: t('has_errors'), position: "left" }}
            />
        {/if}
    </svelte:fragment>

    <div class="content m-b-sm">
        <p class="txt-bold">{t('mfa_experimental_warning')}</p>
        <p>
            {t('mfa_description')}
            <a
                href={import.meta.env.PB_MFA_DOCS}
                target="_blank"
                rel="noopener noreferrer"
                class="txt-sm link-hint"
                title={t('learn_more')}
            >
                <em>(Learn more)</em>
            </a>.
        </p>
    </div>

    <div class="grid">
        <Field class="form-field form-field-toggle" name="mfa.enabled" let:uniqueId>
            <input type="checkbox" id={uniqueId} bind:checked={collection.mfa.enabled} />
            <label for={uniqueId}>
                <span class="txt">{t('enable')}</span>
            </label>
        </Field>

        <div class="content" class:fade={!collection.mfa.enabled}>
            <RuleField
                label={t('mfa_rule')}
                formKey="mfa.rule"
                superuserToggle={false}
                disabled={!collection.mfa.enabled}
                placeholder={t('mfa_rule_placeholder')}
                {collection}
                bind:rule={collection.mfa.rule}
            >
                <svelte:fragment>
                    <p>{t('mfa_rule_description')}</p>
                    <p>
                        {t('mfa_rule_example')}
                    </p>
                    <p>{t('mfa_rule_empty_for_everyone')}</p>
                </svelte:fragment>
            </RuleField>
        </div>
    </div>
</Accordion>
