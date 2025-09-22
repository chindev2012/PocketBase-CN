<script>
    import { t } from "@/i18n";
    import tooltip from "@/actions/tooltip";
    import Accordion from "@/components/base/Accordion.svelte";
    import Field from "@/components/base/Field.svelte";
    import { errors } from "@/stores/errors";
    import CommonHelper from "@/utils/CommonHelper";
    import { scale } from "svelte/transition";

    export let formSettings;

    $: hasErrors = !CommonHelper.isEmpty($errors?.batch);

    $: isEnabled = !!formSettings.batch?.enabled;
</script>

<Accordion single>
    <svelte:fragment slot="header">
        <div class="inline-flex">
            <i class="ri-archive-stack-line"></i>
            <span class="txt">{t('batch_api')}</span>
        </div>

        <div class="flex-fill" />

        {#if isEnabled}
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

    <Field class="form-field form-field-toggle m-b-sm" name="batch.enabled" let:uniqueId>
        <input type="checkbox" id={uniqueId} bind:checked={formSettings.batch.enabled} />
        <label for={uniqueId}>{t('enable_with_experimental')} <small class="txt-hint">({t('experimental_hint')})</small></label>
    </Field>

    <div class="grid">
        <div class="col-lg-4">
            <Field class="form-field {isEnabled ? 'required' : ''}" name="batch.maxRequests" let:uniqueId>
                <label for={uniqueId}>
                    <span class="txt">{t('max_requests_in_batch')}</span>
                    <i
                        class="ri-information-line link-hint"
                        use:tooltip={{
                            text: t('batch_rate_limiting_hint'),
                            position: "right",
                        }}
                    />
                </label>
                <input
                    type="number"
                    id={uniqueId}
                    min="0"
                    step="1"
                    required={isEnabled}
                    bind:value={formSettings.batch.maxRequests}
                />
            </Field>
        </div>

        <div class="col-lg-4">
            <Field class="form-field {isEnabled ? 'required' : ''}" name="batch.timeout" let:uniqueId>
                <label for={uniqueId}>
                    <span class="txt">{t('max_processing_time_seconds')}</span>
                </label>
                <input
                    type="number"
                    id={uniqueId}
                    min="0"
                    step="1"
                    required={isEnabled}
                    bind:value={formSettings.batch.timeout}
                />
            </Field>
        </div>

        <div class="col-lg-4">
            <Field class="form-field" name="batch.maxBodySize" let:uniqueId>
                <label for={uniqueId}>{t('max_body_size_bytes')}</label>
                <input
                    type="number"
                    id={uniqueId}
                    min="0"
                    step="1"
                    placeholder={t('default_to_128mb')}
                    value={formSettings.batch.maxBodySize || ""}
                    on:input={(e) => (formSettings.batch.maxBodySize = e.target.value << 0)}
                />
            </Field>
        </div>
    </div>
</Accordion>
