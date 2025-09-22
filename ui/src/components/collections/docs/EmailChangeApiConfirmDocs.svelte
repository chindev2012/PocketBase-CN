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
                    "token": {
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
            /api/collections/<strong>{collection.name}</strong>/confirm-email-change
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
                    <span>token</span>
                </div>
            </td>
            <td>
                <span class="label">{t('string')}</span>
            </td>
            <td>{t('the_token_from_the_change_email_request_email')}.</td>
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
            <td>{t('the_account_password_to_confirm_the_email_change')}.</td>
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