<script>
    import CommonHelper from "@/utils/CommonHelper";
    import CodeBlock from "@/components/base/CodeBlock.svelte";
    import FieldsQueryParam from "@/components/collections/docs/FieldsQueryParam.svelte";
    import { t } from "@/i18n";

    export let collection;

    let responseTab = 200;
    let responses = [];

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
            code: 400,
            body: `
                {
                  "status": 400,
                  "message": t('failed_to_authenticate'),
                  "data": {
                    "otpId": {
                      "code": "validation_required",
                      "message": t('missing_required_value')
                    }
                  }
                }
            `,
        },
    ];
</script>

<div class="alert alert-success">
    <strong class="label label-primary">POST</strong>
    <div class="content">
        <p>
            /api/collections/<strong>{collection.name}</strong>/auth-with-otp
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
                    <span>otpId</span>
                </div>
            </td>
            <td>
                <span class="label">{t('string')}</span>
            </td>
            <td>{t('the_id_of_the_otp_request')}.</td>
        </tr>
        <tr>
            <td>
                <div class="inline-flex">
                    <span class="label label-success">{t('required')}</span>
                    <span>password</span>
                </div>
            </td>
            <td>
                <span class="label">{t('string')}</span>
            </td>
            <td>{t('the_one_time_password')}.</td>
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