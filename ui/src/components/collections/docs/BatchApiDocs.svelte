<script>
    import { t } from "@/i18n";
    import { link } from "svelte-spa-router";
    import ApiClient from "@/utils/ApiClient";
    import CommonHelper from "@/utils/CommonHelper";
    import CodeBlock from "@/components/base/CodeBlock.svelte";
    import SdkTabs from "@/components/base/SdkTabs.svelte";

    export let collection;

    let responseTab = 200;
    let responses = [];

    $: backendAbsUrl = CommonHelper.getApiExampleUrl(ApiClient.baseURL);

    $: dummyRecord = CommonHelper.dummyCollectionRecord(collection);

    $: if (collection?.id) {
        responses.push({
            code: 200,
            body: JSON.stringify(
                [
                    {
                        status: 200,
                        body: dummyRecord,
                    },
                    {
                        status: 200,
                        body: Object.assign({}, dummyRecord, { id: dummyRecord.id + "2" }),
                    },
                ],
                null,
                2,
            ),
        });

        responses.push({
            code: 400,
            body: `
                {
                  "status": 400,
                  "message": t('batch_transaction_failed'),
                  "data": {
                    "requests": {
                      "1": {
                        "code": "batch_request_failed",
                        "message": t('batch_request_failed'),
                        "response": {
                          "status": 400,
                          "message": t('failed_to_create_record'),
                          "data": {
                            "id": {
                              "code": "validation_min_text_constraint",
                              "message": t('must_be_at_least_character'),
                              "params": { "min": 3 }
                            }
                          }
                        }
                      }
                    }
                  }
                }
            `,
        });

        responses.push({
            code: 403,
            body: `
                {
                  "status": 403,
                  "message": t('batch_requests_are_not_allowed'),
                  "data": {}
                }
            `,
        });
    }
</script>

<h3 class="m-b-sm">{t('batch_operations')} ({collection.name})</h3>
<div class="content txt-lg m-b-sm">
    <p>{t('batch_operations_desc')}</p>
</div>

<div class="alert alert-warning">
    <div class="icon">
        <i class="ri-error-warning-line" />
    </div>
    <div class="content">
        <p>
            {t('batch_api_web_need_enabled')}
            <a href="/settings" use:link>{t('dashboard_settings')}</a>.
        </p>
        <p>
            {t('batch_endpoint_process_single_transaction')}
            <em
                >{t('batch_performance_degradation')}</em
            >.
        </p>
    </div>
</div>

<SdkTabs
    js={`
        import PocketBase from 'pocketbase';

        const pb = new PocketBase('${backendAbsUrl}');

        ...

        const batch = pb.createBatch();

        batch.collection('${collection?.name}').create({ ... });
        batch.collection('${collection?.name}').update('RECORD_ID', { ... });
        batch.collection('${collection?.name}').delete('RECORD_ID');
        batch.collection('${collection?.name}').upsert({ ... });

        const result = await batch.send();
    `}
    dart={`
        import 'package:pocketbase/pocketbase.dart';

        final pb = PocketBase('${backendAbsUrl}');

        ...

        final batch = pb.createBatch();

        batch.collection('${collection?.name}').create(body: { ... });
        batch.collection('${collection?.name}').update('RECORD_ID', body: { ... });
        batch.collection('${collection?.name}').delete('RECORD_ID');
        batch.collection('${collection?.name}').upsert(body: { ... });

        final result = await batch.send();
    `}
/>

<h6 class="m-b-xs">{t('api_details')}</h6>
<div class="api-route alert alert-success">
    <strong class="label label-primary">POST</strong>
    <div class="content">/api/batch</div>
</div>

<div class="section-title">{t('body_parameters')}</div>
<p>
    {t('body_parameters_description')}
    <br />
    {t('file_upload_supported')}
</p>
<table class="table-compact table-border m-t-xs m-b-base">
    <thead>
        <tr>
            <th>{t('param')}</th>
            <th width="80%">{t('description')}</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td valign="top">
                <div class="flex txt-nowrap">
                    <span class="label label-success">{t('required')}</span>
                    <span>requests</span>
                </div>
            </td>
            <td>
                <span class="label">{`Array<Request>`}</span> - {t('list_requests_process')}.

                <p>{t('supported_batch_request_actions')}:</p>
                <ul>
                    <li>{t('record_create')} - <code>POST /api/collections/{`{collection}`}/records</code></li>
                    <li>
                        {t('record_update')} -
                        <code>PATCH /api/collections/{`{collection}`}/records/{`{id}`}</code>
                    </li>
                    <li>
                        {t('record_upsert')} - <code>PUT /api/collections/{`{collection}`}/records</code>
                        <br />
                        <small class="txt-hint">
                            ({t('body_must_have_id_field')})
                        </small>
                    </li>
                    <li>
                        {t('record_delete')} -
                        <code>DELETE /api/collections/{`{collection}`}/records/{`{id}`}</code>
                    </li>
                </ul>
                <p>{t('each_batch_request_element_properties')}:</p>
                <ul>
                    <li><code>{t('url_path')}</code> <em>({t('could_include_query_parameters')})</em></li>
                    <li><code>{t('method')}</code> <em>(GET, POST, PUT, PATCH, DELETE)</em></li>
                    <li>
                        <code>{t('headers')}</code>
                        <br />
                        <em>
                            ({t('custom_per_request_authorization_header')})
                        </em>
                    </li>
                    <li><code>{t('body')}</code></li>
                </ul>
                <p>
                    <strong>{t('nb')}</strong> {t('when_batch_request_send_multipart')}
                    <code>multipart/form-data</code>, {t('regular_batch_action_fields_expected')}
                    <code>@jsonPayload</code> {t('field_and_file_keys_need_follow')}
                    <code>requests.N.fileField</code> {t('or')}
                    <code>requests[N].fileField</code>
                    <em>
                        ({t('this_is_usually_handled_transparently')})
                    </em>.
                    <br />
                    {t('if_you_dont_use_sdks')}
                    <code>FormData</code>
                    {t('body_then_it_could_look_something_like')}:
                    <CodeBlock
                        language="javascript"
                        content={`
                            const formData = new FormData();

                            formData.append("@jsonPayload", JSON.stringify({
                                requests: [
                                    {
                                        method: "POST",
                                        url: "/api/collections/${collection.name}/records?fields=id",
                                        body: { someField: "test1" }
                                    },
                                    {
                                        method: "PATCH",
                                        url: "/api/collections/${collection.name}/records/RECORD_ID",
                                        body: { someField: "test2" }
                                    }
                                ]
                            }))

                            // file for the first request
                            formData.append("requests.0.someFileField", new File(...))

                            // file for the second request
                            formData.append("requests.1.someFileField", new File(...))
                        `}
                    />
                </p>
            </td>
        </tr>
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
