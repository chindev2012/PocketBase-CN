<script>
    import { t } from "@/i18n";
    import tooltip from "@/actions/tooltip";
    import Accordion from "@/components/base/Accordion.svelte";
    import Field from "@/components/base/Field.svelte";
    import MultipleValueInput from "@/components/base/MultipleValueInput.svelte";
    import ObjectSelect from "@/components/base/ObjectSelect.svelte";
    import { errors } from "@/stores/errors";
    import CommonHelper from "@/utils/CommonHelper";
    import { scale } from "svelte/transition";

    const commonProxyHeaders = ["X-Forwarded-For", "Fly-Client-IP", "CF-Connecting-IP"];

    export let formSettings;
    export let healthData;

    let initialSettingsHash = "";

    $: settingsHash = JSON.stringify(formSettings);

    $: if (initialSettingsHash != settingsHash) {
        initialSettingsHash = settingsHash;
    }

    $: hasChanges = initialSettingsHash != settingsHash;

    $: hasErrors = !CommonHelper.isEmpty($errors?.trustedProxy);

    $: isEnabled = !CommonHelper.isEmpty(formSettings.trustedProxy.headers);

    $: suggestedProxyHeaders = !healthData.possibleProxyHeader
        ? commonProxyHeaders
        : [healthData.possibleProxyHeader].concat(
              commonProxyHeaders.filter((h) => h != healthData.possibleProxyHeader),
          );

    function setHeader(val) {
        formSettings.trustedProxy.headers = [val];
    }

    const ipOptions = [
        { label: t('use_leftmost_ip'), value: true },
        { label: t('use_rightmost_ip'), value: false },
    ];
</script>

<Accordion single>
    <svelte:fragment slot="header">
        <div class="inline-flex">
            <i class="ri-route-line"></i>
            <span class="txt">{t('user_ip_proxy_headers')}</span>
            {#if !isEnabled && healthData.possibleProxyHeader}
                <i
                    class="ri-alert-line txt-sm txt-warning"
                    use:tooltip={t('detected_proxy_header_recommend')}
                />
            {:else if isEnabled && !hasChanges && !formSettings.trustedProxy.headers.includes(healthData.possibleProxyHeader)}
                <i
                    class="ri-alert-line txt-sm txt-hint"
                    use:tooltip={t('configured_proxy_header_mismatch')}
                />
            {/if}
        </div>

        <div class="flex-fill" />

        {#if isEnabled}
            <span class="label label-success">{t('enabled_label')}</span>
        {:else}
            <span class="label">{t('disabled')}</span>
        {/if}

        {#if hasErrors}
            <i
                class="ri-error-warning-fill txt-danger"
                transition:scale={{ duration: 150, start: 0.7 }}
                use:tooltip={{ text: t('has_errors_tooltip'), position: "left" }}
            />
        {/if}
    </svelte:fragment>

    <div class="alert alert-info m-b-sm">
        <div class="content">
            <div class="inline-flex flex-gap-5">
                <span>{t('resolved_user_ip')}:</span>
                <strong>{healthData.realIP || t('na')}</strong>
                <i
                    class="ri-information-line txt-sm link-hint"
                    use:tooltip={t('must_show_actual_ip')}
                />
            </div>
            <br />
            <div class="inline-flex flex-gap-5">
                <span>{t('detected_proxy_header')}:</span>
                <strong>{healthData.possibleProxyHeader || t('na')}</strong>
            </div>
        </div>
    </div>

    <div class="content m-b-sm">
        <p>
            {t('proxy_description_part1')}
        </p>
        <p>
            {t('proxy_description_part2')}
        </p>
        <p class="txt-bold">{t('proxy_security_recommendation')}:</p>
        <ul class="m-t-0 txt-bold">
            <li>{t('use_proxy_controlled_headers')}</li>
            <li>{t('ensure_proxy_only_access')}</li>
        </ul>
        <p>{t('clear_headers_if_no_proxy')}</p>
    </div>

    <div class="grid grid-sm">
        <div class="col-lg-9">
            <Field class="form-field m-b-0" name="trustedProxy.headers" let:uniqueId>
                <label for={uniqueId}>{t('trusted_ip_proxy_headers')}</label>
                <MultipleValueInput
                    id={uniqueId}
                    placeholder={t('leave_empty_to_disable')}
                    bind:value={formSettings.trustedProxy.headers}
                />
                <div class="form-field-addon">
                    <button
                        type="button"
                        class="btn btn-sm btn-hint btn-transparent btn-clear"
                        class:hidden={CommonHelper.isEmpty(formSettings.trustedProxy.headers)}
                        on:click={() => (formSettings.trustedProxy.headers = [])}
                    >
                        {t('clear')}
                    </button>
                </div>
                <div class="help-block">
                    <p>
                        {t('comma_separated_headers_help')}:
                        {#each suggestedProxyHeaders as header}
                            <button
                                type="button"
                                class="label label-sm link-primary txt-mono"
                                on:click={() => setHeader(header)}
                            >
                                {header}
                            </button>&nbsp;
                        {/each}
                    </p>
                </div>
            </Field>
        </div>
        <div class="col-lg-3">
            <Field class="form-field m-0" name="trustedProxy.useLeftmostIP" let:uniqueId>
                <label for={uniqueId}>
                    <span class="txt">{t('ip_priority_selection')}</span>
                    <i
                        class="ri-information-line link-hint"
                        use:tooltip={{
                            text: t('proxy_ip_priority_hint'),
                            position: "right",
                        }}
                    />
                </label>
                <ObjectSelect
                    items={ipOptions}
                    bind:keyOfSelected={formSettings.trustedProxy.useLeftmostIP}
                />
            </Field>
        </div>
    </div>
</Accordion>
