# Dark Mode Color Palette Guide

## 概述

本项目已完成从 Figma 设计稿（`/src/imports/New.tsx`）到前端 CSS 的 Dark 模式颜色库 1:1 还原。所有颜色变量均定义在 `/src/styles/theme.css` 文件中，并可通过 CSS 变量和 Tailwind CSS 类使用。

## 颜色分类

### 1. Primary 主色系

| 变量名 | Hex 值 | RGB 值 | 用途 |
|--------|--------|--------|------|
| `--ds-primary` | #F4D9BB | rgba(244, 217, 187, 1) | 主色 |
| `--ds-primaryHover` | #FFEDCE | rgba(255, 237, 206, 1) | 主色悬停态 |
| `--ds-primaryAccent-01` | #E6BC8B | rgba(230, 188, 139, 1) | 主色强调 |
| `--ds-highlight` | #F4D9BB | rgba(244, 217, 187, 1) | 高亮 |
| `--ds-brand` | #F4D9BB | rgba(244, 217, 187, 1) | 品牌色 |
| `--ds-secondary` | #C7CFFF | rgba(199, 207, 255, 1) | 次要色 |
| `--ds-button` | gradient | - | 按钮渐变 |
| `--ds-button-hover` | gradient | - | 按钮悬停渐变 |

### 2. Buy/Sell 交易色系

| 变量名 | Hex 值 | RGB 值 | 用途 |
|--------|--------|--------|------|
| `--ds-buy` | #0F8556 | rgba(15, 133, 86, 1) | 买入 |
| `--ds-buyHover` | #339C6B | rgba(51, 156, 107, 1) | 买入悬停 |
| `--ds-sell` | #C34242 | rgba(195, 66, 66, 1) | 卖出 |
| `--ds-sellHover` | #D85553 | rgba(216, 85, 83, 1) | 卖出悬停 |

### 3. Text/Icons 文字与图标

| 变量名 | Hex 值 | RGB 值 | 用途 |
|--------|--------|--------|------|
| `--ds-t_primay` | #FFFFFF | rgba(255, 255, 255, 1) | 主要文字 |
| `--ds-t_secondary` | #CACACB | rgba(202, 202, 203, 1) | 次要文字 |
| `--ds-t_third` | #7A7A7B | rgba(122, 122, 123, 1) | 第三级文字 |
| `--ds-t_disabled` | #666667 | rgba(102, 102, 103, 1) | 禁用文字 |
| `--ds-t_placeholder` | #585859 | rgba(88, 88, 89, 1) | 占位符文字 |
| `--ds-t_white` | #FFFFFF | rgba(255, 255, 255, 1) | 白色文字 |
| `--ds-t_black` | #121213 | rgba(18, 18, 19, 1) | 黑色文字 |
| `--ds-t_inverse` | #121213 | rgba(18, 18, 19, 1) | 反色文字 |
| `--ds-t_buy` | #1FCB87 | rgba(31, 203, 135, 1) | 买入文字 |
| `--ds-t_sell` | #F56C6A | rgba(245, 108, 106, 1) | 卖出文字 |
| `--ds-t_error` | #FF5370 | rgba(255, 83, 112, 1) | 错误文字 |
| `--ds-t_success` | #14B77D | rgba(20, 183, 125, 1) | 成功文字 |
| `--ds-t_warning` | #FFE57F | rgba(255, 229, 127, 1) | 警告文字 |
| `--ds-t_link` | #E6BC8B | rgba(230, 188, 139, 1) | 链接文字 |
| `--ds-t_linkHover` | #F4D9BB | rgba(244, 217, 187, 1) | 链接悬停文字 |

### 4. Line 线条

| 变量名 | Hex 值 | RGB 值 | 用途 |
|--------|--------|--------|------|
| `--ds-line` | #2E2E2F | rgba(46, 46, 47, 1) | 标准线条 |
| `--ds-lineSubtle` | #1D1D1E | rgba(29, 29, 30, 1) | 浅色线条 |
| `--ds-lineStrong` | #3B3B3C | rgba(59, 59, 60, 1) | 深色线条 |
| `--ds-button-line` | gradient | - | 按钮线条渐变 |
| `--ds-filter-selected-broderline` | gradient | - | 筛选边框渐变 |
| `--ds-dialog-line` | gradient | - | 对话框线条渐变 |

### 5. Background 背景

| 变量名 | Hex 值 | RGB 值 | 用途 |
|--------|--------|--------|------|
| `--ds-bg1` | #040405 | rgba(4, 4, 5, 1) | 主背景 |
| `--ds-interactive-bg` | #121213 | rgba(18, 18, 19, 1) | 交互元素背景 |
| `--ds-interactive-bg-hover` | #1D1D1E | rgba(29, 29, 30, 1) | 交互元素悬停背景 |
| `--ds-interactive-01` | #1D1D1E | rgba(29, 29, 30, 1) | 交互背景 01 |
| `--ds-interactive-01-hover` | #272728 | rgba(39, 39, 40, 1) | 交互背景 01 悬停 |
| `--ds-interactive-02` | #29292A | rgba(41, 41, 42, 1) | 交互背景 02 |
| `--ds-interactive-02-hover` | #333334 | rgba(51, 51, 52, 1) | 交互背景 02 悬停 |
| `--ds-interactive-03` | #383839 | rgba(56, 56, 57, 1) | 交互背景 03 |
| `--ds-interactive-03-hover` | #424243 | rgba(66, 66, 67, 1) | 交互背景 03 悬停 |
| `--ds-dialog` | gradient | - | 对话框背景渐变 |
| `--ds-interactive-disabled` | #2C2C2D | rgba(44, 44, 45, 1) | 禁用状态背景 |

## 使用方法

### 1. 直接使用 CSS 变量

```css
.my-element {
  background-color: var(--ds-primary);
  color: var(--ds-t_primay);
  border-color: var(--ds-line);
}
```

### 2. 在 React 组件中使用 style 属性

```tsx
<div style={{ 
  backgroundColor: 'var(--ds-primary)',
  color: 'var(--ds-t_primay)'
}}>
  Content
</div>
```

### 3. 使用 Tailwind CSS（推荐）

```tsx
// 背景色
<div className="bg-[color:var(--ds-primary)]">Content</div>

// 文字颜色
<p className="text-[color:var(--ds-t_primay)]">Text</p>

// 边框颜色
<div className="border border-[color:var(--ds-line)]">Bordered</div>

// 渐变背景（需要使用 style）
<div style={{ backgroundImage: 'var(--ds-button)' }}>Gradient</div>
```

### 4. 组合使用示例

```tsx
// 买入按钮
<button className="bg-[color:var(--ds-buy)] hover:bg-[color:var(--ds-buyHover)] text-white">
  Buy
</button>

// 卖出按钮
<button className="bg-[color:var(--ds-sell)] hover:bg-[color:var(--ds-sellHover)] text-white">
  Sell
</button>

// 链接
<a className="text-[color:var(--ds-t_link)] hover:text-[color:var(--ds-t_linkHover)]">
  Link Text
</a>

// 成功提示
<div className="bg-[color:var(--ds-interactive-01)] border-l-4 border-[color:var(--ds-t_success)] p-4">
  <p className="text-[color:var(--ds-t_success)]">Success message</p>
</div>
```

## 查看颜色库

访问应用中的 "Colors" 页面可以查看所有颜色的可视化展示，包括：
- 颜色名称
- Hex 值
- RGBA 值
- 实际颜色预览

## 注意事项

1. **命名保持一致**：所有颜色变量名称都严格按照 Figma 设计稿中的命名，包括 `t_primay` 的拼写错误（原设计如此）
2. **渐变色处理**：渐变色（如 `--ds-button`、`--ds-dialog` 等）需要使用 `backgroundImage` 而非 `backgroundColor`
3. **暗色模式专用**：当前颜色库为 Dark 模式专用，Light 模式颜色库可后续添加
4. **Tailwind 兼容**：所有颜色都已在 `@theme inline` 中定义，可通过 Tailwind 类使用

## 文件位置

- **颜色定义**：`/src/styles/theme.css`
- **展示组件**：`/src/app/components/showcase/ColorsSection.tsx`
- **Figma 原稿**：`/src/imports/New.tsx`
