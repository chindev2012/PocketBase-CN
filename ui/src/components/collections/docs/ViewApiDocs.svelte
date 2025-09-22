<script>
    import { t } from "@/i18n";
    import ApiClient from "@/utils/ApiClient";
    import CommonHelper from "@/utils/CommonHelper";
    import CodeBlock from "@/components/base/CodeBlock.svelte";
    import SdkTabs from "@/components/base/SdkTabs.svelte";
    import FieldsQueryParam from "@/components/collections/docs/FieldsQueryParam.svelte";

    export let collection;

    let responseTab = 200;
    let responses = [];

    $: superusersOnly = collection?.viewRule === null;

    $: backendAbsUrl = CommonHelper.getApiExampleUrl(ApiClient.baseURL);

    $: if (collection?.id) {
        responses.push({
            code: 200,
            body: JSON.stringify(CommonHelper.dummyCollectionRecord(collection), null, 2),
        });

        if (superusersOnly) {
            responses.push({
                code: 403,
                body: `
                    {
                      "status": 403,
                      "message": t('only_superusers_can_access_this_action'),
                      "data": {}
                    }
                `,
            });
        }

        responses.push({
            code: 404,
            body: `
                {
                  "status": 404,
                  "message": t('the_requested_resource_wasnt_found'),
                  "data": {}
                }
            `,
        });
    }
</script>

<h3 class="m-b-sm">{t('view')} ({collection.name})</h3>
<div class="content txt-lg m-b-sm">
    <p>{t('fetch_single_record', { collectionName: collection.name })}</p>
</div>

<SdkTabs
    js={`
        import PocketBase from 'pocketbase';

        const pb = new PocketBase('${backendAbsUrl}');

        ...

        const record = await pb.collection('${collection?.name}').getOne('RECORD_ID', {
            expand: 'relField1,relField2.subRelField',
        });
    `}
    dart={`
        import 'package:pocketbase/pocketbase.dart';

        final pb = PocketBase('${backendAbsUrl}');

        ...

        final record = await pb.collection('${collection?.name}').getOne('RECORD_ID',
          expand: 'relField1,relField2.subRelField',
        );
    `}
/>

<h6 class="m-b-xs">{t('api_details')}</h6>
<div class="alert alert-info">
    <strong class="label label-primary">GET</strong>
    <div class="content">
        <p>
            /api/collections/<strong>{collection.name}</strong>/records/<strong>:id</strong>
        </p>
    </div>
    {#if superusersOnly}
        <p class="txt-hint txt-sm txt-right">{t('requires_superuser_header')}</p>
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
            <td>{t('id_of_record_to_view')}</td>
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
                {t('auto_expand_record_relations')}
                <CodeBlock content={`?expand=relField1,relField2.subRelField`} />
                {t('supports_nested_relations_expansion')} <br />
                {t('expanded_relations_appended')}
                <code>expand</code> {t('property_eg')}
                <br />
                {t('only_permitted_relations_expanded')}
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
