<script>
    import Field from "@/components/base/Field.svelte";

    import { t } from "@/i18n";
    export let key = "";
    export let config = {};
</script>

<div class="section-title">{t('azure_ad_endpoints')}</div>
<Field class="form-field required" name="{key}.authURL" let:uniqueId>
    <label for={uniqueId}>{t('auth_url')}</label>
    <input type="url" id={uniqueId} bind:value={config.authURL} required />
    <div class="help-block">
        Ex. {`https://login.microsoftonline.com/YOUR_DIRECTORY_TENANT_ID/oauth2/v2.0/authorize`}
    </div>
</Field>
<Field class="form-field required" name="{key}.tokenURL" let:uniqueId>
    <label for={uniqueId}>Token URL</label>
    <input type="url" id={uniqueId} bind:value={config.tokenURL} required />
    <div class="help-block">
        Ex. {`https://login.microsoftonline.com/YOUR_DIRECTORY_TENANT_ID/oauth2/v2.0/token`}
    </div>
</Field>
