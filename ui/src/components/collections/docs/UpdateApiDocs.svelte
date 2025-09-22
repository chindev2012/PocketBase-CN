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

    $: isAuth = collection?.type === "auth";

    $: superusersOnly = collection?.updateRule === null;

    $: excludedTableFields = isAuth ? ["id", "password", "verified", "email", "emailVisibility"] : ["id"];

    $: tableFields =
        collection?.fields?.filter((f) => {
            return !f.hidden && f.type != "autodate" && !excludedTableFields.includes(f.name);
        }) || [];

    $: backendAbsUrl = CommonHelper.getApiExampleUrl(ApiClient.baseURL);

    $: responses = [
        {
            code: 200,
            body: JSON.stringify(CommonHelper.dummyCollectionRecord(collection), null, 2),
        },
        {
            code: 400,
            body: `
                {
                  "status": 400,
                  "message": t('failed_to_update_record'),
                  "data": {
                    "${collection?.fields?.[0]?.name}": {
                      "code": "validation_required",
                      "message": t('missing_required_value')
                    }
                  }
                }
            `,
        },
        {
            code: 403,
            body: `
                {
                  "status": 403,
                  "message": t('you_are_not_allowed_to_perform_this_request'),
                  "data": {}
                }
            `,
        },
        {
            code: 404,
            body: `
                {
                  "status": 404,
                  "message": t('the_requested_resource_wasnt_found'),
                  "data": {}
                }
            `,
        },
    ];

    function getPayload(collection) {
        let payload = CommonHelper.dummyCollectionSchemaData(collection, true);

        if (isAuth) {
            payload.oldPassword = "12345678";
            payload.password = "87654321";
            payload.passwordConfirm = "87654321";
            delete payload.verified;
            delete payload.email;
        }

        return payload;
    }
</script>

<h3 class="m-b-sm">{t('update')} ({collection.name})</h3>
<div class="content txt-lg m-b-sm">
    <p>{t('update_single_record', { collectionName: collection.name })}</p>
    <p>
        {t('body_parameters_could_be_sent')}
        <code>application/json</code> {t('or')}
        <code>multipart/form-data</code>.
    </p>
    <p>
        {t('file_upload_supported_only_via')}
        <code>multipart/form-data</code>.
        <br />
        {t('for_more_info_and_examples')}
        <a href={import.meta.env.PB_FILE_UPLOAD_DOCS} target="_blank" rel="noopener noreferrer">
            {t('files_upload_and_handling_docs')}
        </a>.
    </p>
    {#if isAuth}
        <p>
            <em>
                {t('note_that_in_case_of_password_change')}
            </em>
        </p>
    {/if}
</div>

<!-- prettier-ignore -->
<SdkTabs
    js={`
import PocketBase from 'pocketbase';

const pb = new PocketBase('${backendAbsUrl}');

...

// example update data
const data = ${JSON.stringify(getPayload(collection), null, 4)};

const record = await pb.collection('${collection?.name}').update('RECORD_ID', data);
    `}
    dart={`
import 'package:pocketbase/pocketbase.dart';

final pb = PocketBase('${backendAbsUrl}');

...

// example update body
final body = <String, dynamic>${JSON.stringify(getPayload(collection), null, 2)};

final record = await pb.collection('${collection?.name}').update('RECORD_ID', body: body);
    `}
/>

<h6 class="m-b-xs">{t('api_details')}</h6>
<div class="alert alert-warning">
    <strong class="label label-primary">PATCH</strong>
    <div class="content">
        <p>
            /api/collections/<strong>{collection.name}</strong>/records/<strong>:id</strong>
        </p>
    </div>
    {#if superusersOnly}
        <p class="txt-hint txt-sm txt-right">{t('requires_superuser')} <code>Authorization:TOKEN</code> {t('header')}</p>
    {/if}
</div>

<div class="section-title">{t('path_parameters')}</div>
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
            <td>id</td>
            <td>
                <span class="label">{t('string')}</span>
            </td>
            <td>{t('id_of_record_to_update')}</td>
        </tr>
    </tbody>
</table>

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
        {#if isAuth}
            <tr>
                <td colspan="3" class="txt-hint txt-bold">{t('auth_specific_fields')}</td>
            </tr>
            <tr>
                <td>
                    <div class="inline-flex">
                        <span class="label label-warning">{t('optional')}</span>
                        <span>email</span>
                    </div>
                </td>
                <td>
                    <span class="label">{t('string')}</span>
                </td>
                <td>
                    {t('the_auth_record_email_address')}
                    <br />
                    {t('this_field_can_be_updated_only_by_superusers')}
                    <br />
                    {t('regular_accounts_can_update_their_email')}
                </td>
            </tr>
            <tr>
                <td>
                    <div class="inline-flex">
                        {#if collection?.fields?.find((f) => f.name == "emailVisibility")?.required}
                            <span class="label label-success">{t('required')}</span>
                        {:else}
                            <span class="label label-warning">{t('optional')}</span>
                        {/if}
                        <span>emailVisibility</span>
                    </div>
                </td>
                <td>
                    <span class="label">{t('boolean')}</span>
                </td>
                <td>{t('whether_to_show_hide_auth_record_email')}</td>
            </tr>
            <tr>
                <td>
                    <div class="inline-flex">
                        <span class="label label-warning">{t('optional')}</span>
                        <span>oldPassword</span>
                    </div>
                </td>
                <td>
                    <span class="label">{t('string')}</span>
                </td>
                <td>
                    {t('old_auth_record_password')}
                    <br />
                    {t('this_field_is_required_only_when_changing_password')}
                </td>
            </tr>
            <tr>
                <td>
                    <div class="inline-flex">
                        <span class="label label-warning">{t('optional')}</span>
                        <span>password</span>
                    </div>
                </td>
                <td>
                    <span class="label">{t('string')}</span>
                </td>
                <td>{t('new_auth_record_password')}</td>
            </tr>
            <tr>
                <td>
                    <div class="inline-flex">
                        <span class="label label-warning">{t('optional')}</span>
                        <span>passwordConfirm</span>
                    </div>
                </td>
                <td>
                    <span class="label">{t('string')}</span>
                </td>
                <td>{t('new_auth_record_password_confirmation')}</td>
            </tr>
            <tr>
                <td>
                    <div class="inline-flex">
                        <span class="label label-warning">{t('optional')}</span>
                        <span>verified</span>
                    </div>
                </td>
                <td>
                    <span class="label">{t('boolean')}</span>
                </td>
                <td>
                    {t('indicates_whether_auth_record_verified')}
                    <br />
                    {t('this_field_can_be_set_only_by_superusers')}
                </td>
            </tr>
            <tr>
                <td colspan="3" class="txt-hint txt-bold">{t('other_fields')}</td>
            </tr>
        {/if}

        {#each tableFields as field (field.name)}
            <tr>
                <td>
                    <div class="inline-flex">
                        {#if field.required}
                            <span class="label label-success">{t('required')}</span>
                        {:else}
                            <span class="label label-warning">{t('optional')}</span>
                        {/if}
                        <span>{field.name}</span>
                    </div>
                </td>
                <td>
                    <span class="label">{CommonHelper.getFieldValueType(field)}</span>
                </td>
                <td>
                    {#if field.type === "text"}
                        {t('plain_text_value')}
                    {:else if field.type === "number"}
                        {t('number_value')}
                    {:else if field.type === "json"}
                        {t('json_array_or_object')}
                    {:else if field.type === "email"}
                        {t('email_address')}
                    {:else if field.type === "url"}
                        {t('url_address')}
                    {:else if field.type === "geoPoint"}
                        <code>{`{"lon":x,"lat":y}`}</code> {t('object')}.
                    {:else if field.type === "file"}
                        {t('file_object')}<br />
                        {t('set_to_empty_value')}
                        (<code>null</code>) {t('to_delete_already_uploaded_files')}
                    {:else if field.type === "relation"}
                        {t('relation_record_ids', { maxSelect: field.maxSelect === 1 ? t('id') : t('ids') })}
                    {/if}
                </td>
            </tr>
        {/each}
    </tbody>
</table>

<div class="section-title">{t('query_parameters')}</div>
<table class="table-compact table-border m-b-lg">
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
                {t('auto_expand_relations_when_returning_updated_record')}
                <CodeBlock content={`?expand=relField1,relField2.subRelField21`} />
                {t('supports_nested_relations_expansion')} <br />
                {t('expanded_relations_appended')}
                <code>expand</code> {t('property_eg')} {t('only_the_relations_that_the_user_has_permissions')}
            </td>
        </tr>
        <FieldsQueryParam />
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