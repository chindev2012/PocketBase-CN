<script>
    import CodeBlock from "@/components/base/CodeBlock.svelte";
    import { t } from "@/i18n";

    export let prefix = ""; // examples prefix (eg. "record.")
</script>

<tr>
    <td id="query-page">fields</td>
    <td>
        <span class="label">{t('string')}</span>
    </td>
    <td>
        <p>
            {t('comma_separated_string_of_fields_to_return')}
            <em>{t('by_default_returns_all_fields')}</em>. {t('example')}:
            <CodeBlock content="?fields=*,{prefix}expand.relField.name" />
        </p>
        <p>
            <code>*</code> {t('targets_all_keys_from_specific_depth_level')}
        </p>
        <p>{t('in_addition_following_field_modifiers_are_supported')}:</p>
        <ul>
            <li>
                <code>:excerpt(maxLength, withEllipsis?)</code>
                <br />
                {t('returns_short_plain_text_version_of_field')}
                <br />
                {t('example')}:
                <code>?fields=*,{prefix}description:excerpt(200,true)</code>
            </li>
        </ul>
    </td>
</tr>