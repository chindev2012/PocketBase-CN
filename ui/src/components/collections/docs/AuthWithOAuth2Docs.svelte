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
                    token: "JWT_AUTH_TOKEN",
                    record: CommonHelper.dummyCollectionRecord(collection),
                    meta: {
                        id: "abc123",
                        name: "John Doe",
                        username: "john.doe",
                        email: "test@example.com",
                        avatarURL: "https://example.com/avatar.png",
                        accessToken: "...",
                        refreshToken: "...",
                        expiry: "2022-01-01 10:00:00.123Z",
                        isNew: false,
                        rawUser: {},
                    },
                },
                null,
                2,
            ),
        },
        {
            code: 400,
            body: `
                {
                  "status": 400,
                  "message": t('error_occurred_while_submitting_form'),
                  "data": {
                    "provider": {
                      "code": "validation_required",
                      "message": t('missing_required_value')
                    }
                  }
                }
            `,
        },
    ];
</script>

<h3 class="m-b-sm">{t('auth_with_oauth2')} ({collection.name})</h3>
<div class="content txt-lg m-b-sm">
    <p>{t('authenticate_with_an_oauth2_provider')}</p>
    <p>
        {t('for_more_details_please_check_the')}
        <a href={import.meta.env.PB_OAUTH2_EXAMPLE} target="_blank" rel="noopener noreferrer">
            {t('oauth2_integration_documentation')}
        </a>.
    </p>
</div>

<SdkTabs
    js={`
        import PocketBase from 'pocketbase';

        const pb = new PocketBase('${backendAbsUrl}');

        ...

        // OAuth2 authentication with a single realtime call.
        //
        // Make sure to register ${backendAbsUrl}/api/oauth2-redirect as redirect url.
        const authData = await pb.collection('${collection.name}').authWithOAuth2({ provider: 'google' });

        // OR authenticate with manual OAuth2 code exchange
        // const authData = await pb.collection('${collection.name}').authWithOAuth2Code(...);

        // after the above you can also access the auth data from the authStore
        console.log(pb.authStore.isValid);
        console.log(pb.authStore.token);
        console.log(pb.authStore.record.id);

        // "logout"
        pb.authStore.clear();
    `}
    dart={`
        import 'package:pocketbase/pocketbase.dart';
        import 'package:url_launcher/url_launcher.dart';

        final pb = PocketBase('${backendAbsUrl}');

        ...

        // OAuth2 authentication with a single realtime call.
        //
        // Make sure to register ${backendAbsUrl}/api/oauth2-redirect as redirect url.
        final authData = await pb.collection('${collection.name}').authWithOAuth2('google', (url) async {
          await launchUrl(url);
        });

        // OR authenticate with manual OAuth2 code exchange
        // final authData = await pb.collection('${collection.name}').authWithOAuth2Code(...);

        // after the above you can also access the auth data from the authStore
        print(pb.authStore.isValid);
        print(pb.authStore.token);
        print(pb.authStore.record.id);

        // "logout"
        pb.authStore.clear();
    `}
/>

<h6 class="m-b-xs">{t('api_details')}</h6>
<div class="alert alert-success">
    <strong class="label label-primary">POST</strong>
    <div class="content">
        <p>
            /api/collections/<strong>{collection.name}</strong>/auth-with-oauth2
        </p>
    </div>
</div>

<div class="section-title">{t('body_parameters')}</div>
<table class="table-compact table-border m-b-base">
    <thead>
        <tr>
            <th>{t('param')}</th>
            <th>{t('type')}</th>
            <th width="50%">{t('description')}</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>
                <div class="inline-flex">
                    <span class="label label-success">{t('required')}</span>
                    <span>provider</span>
                </div>
            </td>
            <td>
                <span class="label">{t('string')}</span>
            </td>
            <td>{t('the_name_of_the_oauth2_client_provider')} ({t('eg')}. "google").</td>
        </tr>
        <tr>
            <td>
                <div class="inline-flex">
                    <span class="label label-success">{t('required')}</span>
                    <span>code</span>
                </div>
            </td>
            <td>
                <span class="label">{t('string')}</span>
            </td>
            <td>{t('the_authorization_code_returned_from_the_initial_request')}.</td>
        </tr>
        <tr>
            <td>
                <div class="inline-flex">
                    <span class="label label-success">{t('required')}</span>
                    <span>codeVerifier</span>
                </div>
            </td>
            <td>
                <span class="label">{t('string')}</span>
            </td>
            <td>{t('the_code_verifier_sent_with_the_initial_request_as_part_of_the_code_challenge')}.</td>
        </tr>
        <tr>
            <td>
                <div class="inline-flex">
                    <span class="label label-success">{t('required')}</span>
                    <span>redirectURL</span>
                </div>
            </td>
            <td>
                <span class="label">{t('string')}</span>
            </td>
            <td>{t('the_redirect_url_sent_with_the_initial_request')}.</td>
        </tr>
        <tr>
            <td>
                <div class="inline-flex">
                    <span class="label label-warning">{t('optional')}</span>
                    <span>createData</span>
                </div>
            </td>
            <td>
                <span class="label">{t('object')}</span>
            </td>
            <td>
                <p>{t('optional_data_that_will_be_used_when_creating_the_auth_record_on_oauth2_sign_up')}.</p>
                <p>
                    {t('the_created_auth_record_must_comply_with_the_same_requirements_and_validations_in_the')}
                    {t('regular')} <strong>{t('create')}</strong> {t('action')}.
                    <br />
                    <em>
                        {t('the_data_can_only_be_in')} <code>json</code>, {t('aka')} <code>multipart/form-data</code> {t('and_files')}
                        {t('upload_currently_are_not_supported_during_oauth2_sign_ups')}.
                    </em>
                </p>
            </td>
        </tr>
    </tbody>
</table>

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