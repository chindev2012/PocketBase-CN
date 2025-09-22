# PocketBase 国际化 (i18n) 系统

本项目实现了完整的多语言支持系统，包括简体中文翻译。

## 文件结构

- `i18n/index.js` - 翻译函数和工具
- `i18n/translations.js` - 翻译内容定义
- `stores/language.js` - 语言状态管理
- `components/base/LanguageSwitcher.svelte` - 语言切换组件

## 使用方法

### 基本翻译
```javascript
import { t } from '@/i18n';

// 简单翻译
const title = t('login'); // 返回 "登录" (中文) 或 "Login" (英文)
```

### 带变量的翻译
```javascript
import { t } from '@/i18n';

// 带变量替换的翻译
const message = t('check_inbox_otp', {email: 'user@example.com'});
// 返回 "请检查您的 user@example.com 收件箱中的验证码"
```

### 在 Svelte 组件中使用
```svelte
<script>
import { t } from '@/i18n';
</script>

<h1>{t('superuser_login')}</h1>
<p>{@html t('check_inbox_otp', {email: 'test@example.com'})}</p>
```

## 支持的语言

- `en` - English (英语)
- `zh` - 简体中文

## 添加新翻译

1. 在 `translations.js` 中添加新的翻译键值对
2. 在需要的组件中使用 `t('key')` 函数
3. 测试不同语言下的显示效果

## 语言切换

用户可以在"设置"页面中切换界面语言，选择会自动保存到 localStorage 中。