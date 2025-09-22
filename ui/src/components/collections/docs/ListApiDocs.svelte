<script>
    import ApiClient from "@/utils/ApiClient";
    import CommonHelper from "@/utils/CommonHelper";
    import CodeBlock from "@/components/base/CodeBlock.svelte";
    import FilterSyntax from "@/components/collections/docs/FilterSyntax.svelte";
    import SdkTabs from "@/components/base/SdkTabs.svelte";
    import FieldsQueryParam from "@/components/collections/docs/FieldsQueryParam.svelte";
    import { t } from "@/i18n";

    export let collection;

    let responseTab = 200;
    let responses = [];

    $: fieldNames = CommonHelper.getAllCollectionIdentifiers(collection);

    $: superusersOnly = collection?.listRule === null;

    $: backendAbsUrl = CommonHelper.getApiExampleUrl(ApiClient.baseURL);

    $: dummyRecord = CommonHelper.dummyCollectionRecord(collection);

    $: if (collection?.id) {
        responses.push({
            code: 200,
            body: JSON.stringify(
                {
                    page: 1,
                    perPage: 30,
                    totalPages: 1,
                    totalItems: 2,
                    items: [dummyRecord, Object.assign({}, dummyRecord, { id: dummyRecord.id + "2" })],
                },
                null,
                2,
            ),
        });

        responses.push({
            code: 400,
            body: `
                {
                  "status": 400,
                  "message": t('something_went_wrong_while_processing_your_request_invalid_filter'),
                  "data": {}
                }
            `,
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
    }
</script>

<h3 class="m-b-sm">{t('list_search')} ({collection.name})</h3>
<div class="content txt-lg m-b-sm">
    <p>
        {t('fetch_paginated_records_list', { collectionName: collection.name })}
    </p>
</div>

<SdkTabs
    js={`
        import PocketBase from 'pocketbase';

        const pb = new PocketBase('${backendAbsUrl}');

        ...

        // fetch a paginated records list
        const resultList = await pb.collection('${collection?.name}').getList(1, 50, {
            filter: 'someField1 != someField2',
        });

        // you can also fetch all records at once via getFullList
        const records = await pb.collection('${collection?.name}').getFullList({
            sort: '-someField',
        });

        // or fetch only the first record that matches the specified filter
        const record = await pb.collection('${collection?.name}').getFirstListItem('someField="test"', {
            expand: 'relField1,relField2.subRelField',
        });
    `}
    dart={`
        import 'package:pocketbase/pocketbase.dart';

        final pb = PocketBase('${backendAbsUrl}');

        ...

        // fetch a paginated records list
        final resultList = await pb.collection('${collection?.name}').getList(
          page: 1,
          perPage: 50,
          filter: 'someField1 != someField2',
        );

        // you can also fetch all records at once via getFullList
        final records = await pb.collection('${collection?.name}').getFullList(
          sort: '-someField',
        );

        // or fetch only the first record that matches the specified filter
        final record = await pb.collection('${collection?.name}').getFirstListItem(
          'someField="test"',
          expand: 'relField1,relField2.subRelField',
        );
    `}
/>

<h6 class="m-b-xs">{t('api_details')}</h6>
<div class="alert alert-info">
    <strong class="label label-primary">GET</strong>
    <div class="content">
        <p>
            /api/collections/<strong>{collection.name}</strong>/records
        </p>
    </div>
    {#if superusersOnly}
        <p class="txt-hint txt-sm txt-right">{t('requires_superuser')} <code>Authorization:TOKEN</code> {t('header')}</p>
    {/if}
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
            <td>page</td>
            <td>
                <span class="label">{t('number')}</span>
            </td>
            <td>
                {t('the_page_offset', { defaultPage: 1 })}
            </td>
        </tr>
        <tr>
            <td>perPage</td>
            <td>
                <span class="label">{t('number')}</span>
            </td>
            <td>{t('specify_max_returned_records', { defaultPerPage: 30 })}</td>
        </tr>
        <tr>
            <td>sort</td>
            <td>
                <span class="label">{t('string')}</span>
            </td>
            <td>
                {t('specify_records_order_attributes')} <br />
                {t('add_minus_plus')} 
                {t('example_sort')}
                <CodeBlock
                    content={`
                        // DESC by created and ASC by id
                        ?sort=-created,id
                    `}
                />
                <p>
                    <strong>{t('supported_record_sort_fields')}:</strong> <br />
                    <code>@random</code>,
                    <code>@rowid</code>,
                    {#each fieldNames as name, i}
                        <code>{name}</code>{i < fieldNames.length - 1 ? ", " : ""}
                    {/each}
                </p>
            </td>
        </tr>
        <tr>
            <td>filter</td>
            <td>
                <span class="label">{t('string')}</span>
            </td>
            <td>
                {t('filter_returned_records')}
                <CodeBlock
                    content={`
                        ?filter=(id='abc' && created>'2022-01-01')
                    `}
                />
                <FilterSyntax />
            </td>
        </tr>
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
        <tr>
            <td id="query-page">skipTotal</td>
            <td>
                <span class="label">{t('boolean')}</span>
            </td>
            <td>
                {t('if_it_is_set_the_total_counts_query_will_be_skipped')} 
                <code>totalItems</code> {t('and')} <code>totalPages</code> {t('will_have_value')}
                <br />
                {t('this_could_drastically_speed_up_the_search_queries')}
                <br />
                {t('for_optimization_purposes_it_is_set_by_default')}
                <code>getFirstListItem()</code>
                {t('and')}
                <code>getFullList()</code> {t('sdks_methods')}.
            </td>
        </tr>
    </tbody>
</table>

<div class="section-title">{t('responses')}</div>
<div class="tabs">
    <div class="tabs-header compact combined left">
        {#each responses as response (response.code)}
            <button
                type="button"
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