<script>
    import CodeBlock from "@/components/base/CodeBlock.svelte";
    import { t } from "@/i18n";

    export let collection;

    let responseTab = 204;
    let responses = [];

    $: responses = [
        {
            code: 204,
            body: "null",
        },
        {
            code: 400,
            body: `
                {
                  "status": 400,
                  "message": t('an_error_occurred_while_validating_the_submitted_data'),
                  "data": {
                    "newEmail": {
                      "code": "validation_required",
                      "message": t('missing_required_value')
                    }
                  }
                }
            `,
        },
        {
            code: 401,
            body: `
                {
                  "status": 401,
                  "message": t('the_request_requires_valid_record_authorization_token_to_be_set'),
                  "data": {}
                }
            `,
        },
        {
            code: 403,
            body: `
                {
                  "status": 403,
                  "message": t('the_authorized_record_model_is_not_allowed_to_perform_this_action'),
                  "data": {}
                }
            `,
        },
    ];
</script>

<div class="alert alert-success">
    <strong class="label label-primary">POST</strong>
    <div class="content">
        <p>
            /api/collections/<strong>{collection.name}</strong>/request-email-change
        </p>
    </div>
    <p class="txt-hint txt-sm txt-right">{t('requires')} <code>Authorization:TOKEN</code></p>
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
                    <span>newEmail</span>
                </div>
            </td>
            <td>
                <span class="label">{t('string')}</span>
            </td>
            <td>{t('the_new_email_address_to_send_the_change_email_request')}.</td>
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