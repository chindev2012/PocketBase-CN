<script>
    import { t } from "@/i18n";
    let expanded = false;

    function toggle() {
        expanded = !expanded;
    }
</script>

<button class="btn btn-sm btn-secondary m-t-10" on:click={toggle}>
    {#if expanded}
        <span class="txt">{t('hide_details')}</span>
        <i class="ri-arrow-up-s-line" />
    {:else}
        <span class="txt">{t('show_details')}</span>
        <i class="ri-arrow-down-s-line" />
    {/if}
</button>

{#if expanded}
    <p>
        {t('the_syntax_basically_follows_the_format')}
        <code>
            <span class="txt-success">{t('operand')}</span>
            <span class="txt-danger">{t('operator')}</span>
            <span class="txt-success">{t('operand')}</span></code
        >, {t('where')}:
    </p>
    <ul>
        <li>
            <code class="txt-success">{t('operand')}</code> - {t('could_be_any_of_the_above_field_literal')}
        </li>
        <li>
            <code class="txt-danger">{t('operator')}</code> - {t('is_one_of')}:
            <br />
            <ul>
                <li>
                    <code class="filter-op">{"="}</code>
                    <span class="txt">{t('equal')}</span>
                </li>
                <li>
                    <code class="filter-op">{"!="}</code>
                    <span class="txt">{t('not_equal')}</span>
                </li>
                <li>
                    <code class="filter-op">{">"}</code>
                    <span class="txt">{t('greater_than')}</span>
                </li>
                <li>
                    <code class="filter-op">{">="}</code>
                    <span class="txt">{t('greater_than_or_equal')}</span>
                </li>
                <li>
                    <code class="filter-op">{"<"}</code>
                    <span class="txt">{t('less_than')}</span>
                </li>
                <li>
                    <code class="filter-op">{"<="}</code>
                    <span class="txt">{t('less_than_or_equal')}</span>
                </li>
                <li>
                    <code class="filter-op">{"~"}</code>
                    <span class="txt">
                        {t('like_contains')}
                    </span>
                </li>
                <li>
                    <code class="filter-op">{"!~"}</code>
                    <span class="txt">
                        {t('not_like_contains')}
                    </span>
                </li>

                <li>
                    <code class="filter-op">{"?="}</code>
                    <em class="txt-hint">{t('any_at_least_one_of')}</em>
                    <span class="txt">{t('equal')}</span>
                </li>
                <li>
                    <code class="filter-op">{"?!="}</code>
                    <em class="txt-hint">{t('any_at_least_one_of')}</em>
                    <span class="txt">{t('not_equal')}</span>
                </li>
                <li>
                    <code class="filter-op">{"?>"}</code>
                    <em class="txt-hint">{t('any_at_least_one_of')}</em>
                    <span class="txt">{t('greater_than')}</span>
                </li>
                <li>
                    <code class="filter-op">{"?>="}</code>
                    <em class="txt-hint">{t('any_at_least_one_of')}</em>
                    <span class="txt">{t('greater_than_or_equal')}</span>
                </li>
                <li>
                    <code class="filter-op">{"?<"}</code>
                    <em class="txt-hint">{t('any_at_least_one_of')}</em>
                    <span class="txt">{t('less_than')}</span>
                </li>
                <li>
                    <code class="filter-op">{"?<="}</code>
                    <em class="txt-hint">{t('any_at_least_one_of')}</em>
                    <span class="txt">{t('less_than_or_equal')}</span>
                </li>
                <li>
                    <code class="filter-op">{"?~"}</code>
                    <em class="txt-hint">{t('any_at_least_one_of')}</em>
                    <span class="txt">
                        {t('like_contains')}
                    </span>
                </li>
                <li>
                    <code class="filter-op">{"?!~"}</code>
                    <em class="txt-hint">{t('any_at_least_one_of')}</em>
                    <span class="txt">
                        {t('not_like_contains')}
                    </span>
                </li>
            </ul>
        </li>
    </ul>

    <p>
        {t('to_group_and_combine_several_expressions_you_could_use_brackets')}
        <code>(...)</code>, <code>&&</code> ({t('and')}) {t('and')} <code>||</code> ({t('or')}) {t('tokens')}.
    </p>
{/if}

<style>
    .filter-op {
        display: inline-block;
        vertical-align: top;
        margin-right: 5px;
        width: 30px;
        text-align: center;
        padding-left: 0;
        padding-right: 0;
    }
</style>