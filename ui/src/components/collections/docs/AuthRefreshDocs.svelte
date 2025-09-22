<script>
    import CodeBlock from "@/components/base/CodeBlock.svelte";
    import FieldsQueryParam from "@/components/collections/docs/FieldsQueryParam.svelte";
    import SdkTabs from "@/components/base/SdkTabs.svelte";
    import ApiClient from "@/utils/ApiClient";
    import CommonHelper from "@/utils/CommonHelper";
    import { t } from "@/i18n";

    export let collection;

    let responseTab = 200;
    let responses = [];

    $: backendAbsUrl = CommonHelper.getApiExampleUrl(ApiClient.baseURL);

    $: responses = [
        {
            code: 200,
            body: JSON.stringify(
                {
                    token: "JWT_TOKEN",
                    record: CommonHelper.dummyCollectionRecord(collection),
                },
                null,
                2,
            ),
        },
        {
            code: 401,
            body: `
                {
                  "status": 401,
                  "message": t('request_requires_valid_record_authorization_token'),
                  "data": {}
                }
            `,
        },
        {
            code: 403,
            body: `
                {
                  "status": 403,
                  "message": t('authorized_record_model_not_allowed'),
                  "data": {}
                }
            `,
        },
        {
            code: 404,
            body: `
                {
                  "status": 404,
                  "message": t('missing_auth_record_context'),
                  "data": {}
                }
            `,
        },
    ];
</script>

<h3 class="m-b-sm">{t('auth_refresh')} ({collection.name})</h3>
<div class="content txt-lg m-b-sm">
    <p>
        {t('returns_a_new_auth_response')} (<strong>{t('token')}</strong> {t('and')} <strong>{t('record')}</strong> {t('data')}) {t('for_an')}
        <strong>{t('already_authenticated_record')}</strong>.
    </p>
    <p>
        {t('this_method_is_usually_called_by_users_on_page_screen_reload')}
    </p>
</div>

<SdkTabs
    js={`
        import PocketBase from 'pocketbase';

        const pb = new PocketBase('${backendAbsUrl}');

        ...

        const authData = await pb.collection('${collection?.name}').authRefresh();

        // after the above you can also access the refreshed auth data from the authStore
        console.log(pb.authStore.isValid);
        console.log(pb.authStore.token);
        console.log(pb.authStore.record.id);
    `}
    dart={`
        import 'package:pocketbase/pocketbase.dart';

        final pb = PocketBase('${backendAbsUrl}');

        ...

        final authData = await pb.collection('${collection?.name}').authRefresh();

        // after the above you can also access the refreshed auth data from the authStore
        print(pb.authStore.isValid);
        print(pb.authStore.token);
        print(pb.authStore.record.id);
    `}
/>

<h6 class="m-b-xs">{t('api_details')}</h6>
<div class="alert alert-success">
    <strong class="label label-primary">POST</strong>
    <div class="content">
        <p>
            /api/collections/<strong>{collection.name}</strong>/auth-refresh
        </p>
    </div>
    <p class="txt-hint txt-sm txt-right">{t('requires')} <code>Authorization:TOKEN</code> {t('header')}</p>
</div>

<div class="section-title">{t('query_parameters')}</div>
<table class="table-compact table-border m-b-base">
    <thead>
        <tr>
            <th>{t('param')}</th>
            <th>{t('type')}</th>
            <th width="60%">{t('description')}</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>expand</td>
            <td>
                <span class="label">{t('string')}</span>
            </td>
            <td>
                {t('auto_expand_record_relations')} {t('example')}:
                <CodeBlock content={`?expand=relField1,relField2.subRelField`} />
                {t('supports_up_to_6_levels_depth_nested_relations_expansion')} <br />
                {t('the_expanded_relations_will_be_appended_to_the_record_under_the')}
                <code>expand</code> {t('property_eg')} <code>{`"expand": {"relField1": {...}, ...}`}</code>.
                <br />
                {t('only_the_relations_to_which_the_request_user_has_permissions_to')} <strong>{t('view')}</strong> {t('will_be_expanded')}.
            </td>
        </tr>
        <FieldsQueryParam prefix="record." />
    </tbody>
</table>

<div class="section-title">{t('responses')}</div>
<div class="tabs">
    <div class="tabs-header compact combined left">
        {#each responses as response (response.code)}
            <button
                class="tab-item"
                class:active={responseTab === response.code}
                on:click={() => (responseTab = response.code)}
            >
                {response.code}
            </button>
        {/each}
    </div>
    <div class="tabs-content">
        {#each responses as response (response.code)}
            <div class="tab-item" class:active={responseTab === response.code}>
                <CodeBlock content={response.body} />
            </div>
        {/each}
    </div>
</div>