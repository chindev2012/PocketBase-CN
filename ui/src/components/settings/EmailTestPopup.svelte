<script>
    import Field from "@/components/base/Field.svelte";
    import OverlayPanel from "@/components/base/OverlayPanel.svelte";
    import ObjectSelect from "@/components/base/ObjectSelect.svelte";
    import { setErrors } from "@/stores/errors";
    import { addErrorToast, addSuccessToast } from "@/stores/toasts";
    import ApiClient from "@/utils/ApiClient";
    import CommonHelper from "@/utils/CommonHelper";
    import { t } from "@/i18n";
import { createEventDispatcher, tick } from "svelte";

    const dispatch = createEventDispatcher();

    const formId = "email_test_" + CommonHelper.randomString(5);
    const emailStorageKey = "last_email_test";
    const testRequestKey = "email_test_request";

    $: templateOptions = [
        { label: t('verification'), value: "verification" },
        { label: t('password_reset'), value: "password-reset" },
        { label: t('confirm_email_change'), value: "email-change" },
        { label: t('otp'), value: "otp" },
        { label: t('login_alert'), value: "login-alert" },
    ];

    let panel;
    let collectionIdOrName = "";
    let email = localStorage.getItem(emailStorageKey);
    let template = "verification"; // 设置默认值
    let isSubmitting = false;
    let testTimeoutId = null;
    let authCollections = [];
    let isAuthCollectionsLoading = false;
    let showAuthCollections = false;

    $: canSubmit = !!email && !!template && !!collectionIdOrName;

    export function show(collectionArg = "", emailArg = "", templateArg = "") {
        setErrors({}); // reset any previous errors

        showAuthCollections = false;

        collectionIdOrName = collectionArg || "";
        if (!collectionIdOrName) {
            loadAuthCollections();
        }

        email = emailArg || localStorage.getItem(emailStorageKey);

        template = templateArg || "verification"; // 直接使用默认值

        panel?.show();
    }

    export function hide() {
        clearTimeout(testTimeoutId);
        return panel?.hide();
    }

    async function submit() {
        if (!canSubmit || isSubmitting || !collectionIdOrName) {
            return;
        }

        isSubmitting = true;

        // store in local storage for later use
        localStorage?.setItem(emailStorageKey, email);

        // auto cancel the test request after 30sec
        clearTimeout(testTimeoutId);
        testTimeoutId = setTimeout(() => {
            ApiClient.cancelRequest(testRequestKey);
            addErrorToast(t('test_email_timeout'));
        }, 30000);

        try {
            await ApiClient.settings.testEmail(collectionIdOrName, email, template, {
                $cancelKey: testRequestKey,
            });

            addSuccessToast(t('test_email_success'));
            dispatch("submit");
            isSubmitting = false;

            await tick();

            hide();
        } catch (err) {
            isSubmitting = false;
            ApiClient.error(err);
        }

        clearTimeout(testTimeoutId);
    }

    async function loadAuthCollections() {
        showAuthCollections = true;
        isAuthCollectionsLoading = true;

        try {
            authCollections = await ApiClient.collections.getFullList({
                filter: "type='auth'",
                sort: "+name",
                requestKey: formId + "_collections_loading",
            });

            collectionIdOrName = authCollections[0]?.id || "";
            isAuthCollectionsLoading = false;
        } catch (err) {
            if (!err.isAbort) {
                isAuthCollectionsLoading = false;
                ApiClient.error(err);
            }
        }
    }
</script>

<OverlayPanel
    bind:this={panel}
    class="overlay-panel-sm email-test-popup"
    overlayClose={!isSubmitting}
    escClose={!isSubmitting}
    beforeHide={() => !isSubmitting}
    popup
    on:show
    on:hide
>
    <svelte:fragment slot="header">
        <h4 class="center txt-break">{t('send_test_email_title')}</h4>
    </svelte:fragment>

    <form id={formId} autocomplete="off" on:submit|preventDefault={() => submit()}>
        <Field class="form-field required" name="template" let:uniqueId>
            {#each templateOptions as option (option.value)}
                <div class="form-field-block">
                    <input
                        type="radio"
                        name="template"
                        id={uniqueId + option.value}
                        value={option.value}
                        bind:group={template}
                    />
                    <label for={uniqueId + option.value}>{option.label}</label>
                </div>
            {/each}
        </Field>

        {#if showAuthCollections}
            <Field class="form-field required" name="collection" let:uniqueId>
                <label for={uniqueId}>{t('auth_collection')}</label>
                <ObjectSelect
                    id={uniqueId}
                    selectPlaceholder={isAuthCollectionsLoading
                        ? t('loading_auth_collections')
                        : t('select_auth_collection')}
                    noOptionsText={t('no_auth_collections_found')}
                    selectionKey="id"
                    items={authCollections}
                    bind:keyOfSelected={collectionIdOrName}
                />
            </Field>
        {/if}

        <Field class="form-field required m-0" name="email" let:uniqueId>
            <label for={uniqueId}>{t('to_email_address')}</label>
            <!-- svelte-ignore a11y-autofocus -->
            <input type="email" id={uniqueId} autofocus required bind:value={email} />
        </Field>
    </form>

    <svelte:fragment slot="footer">
        <button type="button" class="btn btn-transparent" on:click={hide} disabled={isSubmitting}
            >{t('close')}</button
        >
        <button
            type="submit"
            form={formId}
            class="btn btn-expanded"
            class:btn-loading={isSubmitting}
            disabled={!canSubmit || isSubmitting}
        >
            <i class="ri-mail-send-line" />
            <span class="txt">{t('send')}</span>
        </button>
    </svelte:fragment>
</OverlayPanel>
