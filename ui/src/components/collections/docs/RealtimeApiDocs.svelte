<script>
    import CodeBlock from "@/components/base/CodeBlock.svelte";
    import SdkTabs from "@/components/base/SdkTabs.svelte";
    import ApiClient from "@/utils/ApiClient";
    import CommonHelper from "@/utils/CommonHelper";
    import { t } from "@/i18n";

    export let collection;

    $: backendAbsUrl = CommonHelper.getApiExampleUrl(ApiClient.baseURL);
</script>

<h3 class="m-b-sm">{t('realtime')} ({collection.name})</h3>
<div class="content txt-lg m-b-sm">
    <p>{t('subscribe_to_realtime_changes_via_sse')}</p>
    <p>
        {t('events_are_sent_for')}
        <strong>{t('create')}</strong>, <strong>{t('update')}</strong>
        {t('and')}
        <strong>{t('delete')}</strong> {t('record_operations')}
    </p>
</div>
<div class="alert alert-info m-t-10 m-b-sm">
    <div class="icon">
        <i class="ri-information-line" />
    </div>
    <div class="contet">
        <p>
            <strong>{t('you_could_subscribe_to_single_record_or_entire_collection')}</strong>
        </p>
        <p>
            {t('when_you_subscribe_to_single_record')}
            <strong>{t('view_rule')}</strong> {t('will_be_used_to_determine')}
        </p>
        <p>
            {t('when_you_subscribe_to_entire_collection')}
            <strong>{t('list_rule')}</strong> {t('will_be_used_to_determine')}
        </p>
    </div>
</div>

<SdkTabs
    js={`
        import PocketBase from 'pocketbase';

        const pb = new PocketBase('${backendAbsUrl}');

        ...

        // (Optionally) authenticate
        await pb.collection('users').authWithPassword('test@example.com', '123456');

        // Subscribe to changes in any ${collection?.name} record
        pb.collection('${collection?.name}').subscribe('*', function (e) {
            console.log(e.action);
            console.log(e.record);
        }, { /* other options like: filter, expand, custom headers, etc. */ });

        // Subscribe to changes only in the specified record
        pb.collection('${collection?.name}').subscribe('RECORD_ID', function (e) {
            console.log(e.action);
            console.log(e.record);
        }, { /* other options like: filter, expand, custom headers, etc. */ });

        // Unsubscribe
        pb.collection('${collection?.name}').unsubscribe('RECORD_ID'); // remove all 'RECORD_ID' subscriptions
        pb.collection('${collection?.name}').unsubscribe('*'); // remove all '*' topic subscriptions
        pb.collection('${collection?.name}').unsubscribe(); // remove all subscriptions in the collection
    `}
    dart={`
        import 'package:pocketbase/pocketbase.dart';

        final pb = PocketBase('${backendAbsUrl}');

        ...

        // (Optionally) authenticate
        await pb.collection('users').authWithPassword('test@example.com', '123456');

        // Subscribe to changes in any ${collection?.name} record
        pb.collection('${collection?.name}').subscribe('*', (e) {
            print(e.action);
            print(e.record);
        }, /* other options like: filter, expand, custom headers, etc. */);

        // Subscribe to changes only in the specified record
        pb.collection('${collection?.name}').subscribe('RECORD_ID', (e) {
            print(e.action);
            print(e.record);
        }, /* other options like: filter, expand, custom headers, etc. */);

        // Unsubscribe
        pb.collection('${collection?.name}').unsubscribe('RECORD_ID'); // remove all 'RECORD_ID' subscriptions
        pb.collection('${collection?.name}').unsubscribe('*'); // remove all '*' topic subscriptions
        pb.collection('${collection?.name}').unsubscribe(); // remove all subscriptions in the collection
    `}
/>

<h6 class="m-b-xs">{t('api_details')}</h6>
<div class="alert">
    <strong class="label label-primary">SSE</strong>
    <div class="content">
        <p>/api/realtime</p>
    </div>
</div>

<div class="section-title">{t('event_data_format')}</div>
<CodeBlock
    content={JSON.stringify(
        {
            action: "create",
            record: CommonHelper.dummyCollectionRecord(collection),
        },
        null,
        2,
    ).replace('"action": "create"', '"action": "create" // create, update or delete')}
/>