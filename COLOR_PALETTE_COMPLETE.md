# 完整颜色库文档 (Dark & Light Mode)

## 概述

本项目已完成 Dark 和 Light 两种模式的完整颜色库 1:1 还原，从 Figma 设计稿精确提取。所有颜色变量均定义在 `/src/styles/theme.css` 文件中，并支持主题模式自动切换。

## 颜色对照表

### 1. Primary 主色系

| 变量名 | Dark Mode | Light Mode | 用途 |
|--------|-----------|------------|------|
| `--ds-primary` | #F4D9BB<br/>rgba(244, 217, 187, 1) | #121213<br/>rgba(18, 18, 19, 1) | 主色 |
| `--ds-primaryHover` | #FFEDCE<br/>rgba(255, 237, 206, 1) | #3B3B3C<br/>rgba(59, 59, 60, 1) | 主色悬停态 |
| `--ds-primaryAccent-01` | #E6BC8B<br/>rgba(230, 188, 139, 1) | #E6BC8B<br/>rgba(230, 188, 139, 1) | 主色强调 |
| `--ds-highlight` | #F4D9BB<br/>rgba(244, 217, 187, 1) | #8D5900<br/>rgba(141, 89, 0, 1) | 高亮 |
| `--ds-brand` | #F4D9BB<br/>rgba(244, 217, 187, 1) | #F4D9BB<br/>rgba(244, 217, 187, 1) | 品牌色 |
| `--ds-secondary` | #C7CFFF<br/>rgba(199, 207, 255, 1) | #2E5BF1<br/>rgba(46, 91, 241, 1) | 次要色 |
| `--ds-button` | gradient | gradient | 按钮渐变 |
| `--ds-button-hover` | gradient | gradient | 按钮悬停渐变 |

### 2. Buy/Sell 交易色系

| 变量名 | Dark Mode | Light Mode | 用途 |
|--------|-----------|------------|------|
| `--ds-buy` | #0F8556<br/>rgba(15, 133, 86, 1) | #139E5F<br/>rgba(19, 158, 95, 1) | 买入 |
| `--ds-buyHover` | #339C6B<br/>rgba(51, 156, 107, 1) | #39AF75<br/>rgba(57, 175, 117, 1) | 买入悬停 |
| `--ds-sell` | #C34242<br/>rgba(195, 66, 66, 1) | #DA514F<br/>rgba(218, 81, 79, 1) | 卖出 |
| `--ds-sellHover` | #D85553<br/>rgba(216, 85, 83, 1) | #EA6360<br/>rgba(234, 99, 96, 1) | 卖出悬停 |

### 3. Text/Icons 文字与图标

| 变量名 | Dark Mode | Light Mode | 用途 |
|--------|-----------|------------|------|
| `--ds-t_primay` | #FFFFFF<br/>rgba(255, 255, 255, 1) | #121213<br/>rgba(18, 18, 19, 1) | 主要文字 |
| `--ds-t_secondary` | #CACACB<br/>rgba(202, 202, 203, 1) | #333333<br/>rgba(51, 51, 51, 1) | 次要文字 |
| `--ds-t_third` | #7A7A7B<br/>rgba(122, 122, 123, 1) | #666666<br/>rgba(102, 102, 102, 1) | 第三级文字 |
| `--ds-t_disabled` | #666667<br/>rgba(102, 102, 103, 1) | #89898A<br/>rgba(137, 137, 138, 1) | 禁用文字 |
| `--ds-t_placeholder` | #585859<br/>rgba(88, 88, 89, 1) | #9E9E9F<br/>rgba(158, 158, 159, 1) | 占位符文字 |
| `--ds-t_white` | #FFFFFF<br/>rgba(255, 255, 255, 1) | #FFFFFF<br/>rgba(255, 255, 255, 1) | 白色文字 |
| `--ds-t_black` | #121213<br/>rgba(18, 18, 19, 1) | #121213<br/>rgba(18, 18, 19, 1) | 黑色文字 |
| `--ds-t_inverse` | #121213<br/>rgba(18, 18, 19, 1) | #FFFFFF<br/>rgba(255, 255, 255, 1) | 反色文字 |
| `--ds-t_buy` | #1FCB87<br/>rgba(31, 203, 135, 1) | #139E5F<br/>rgba(19, 158, 95, 1) | 买入文字 |
| `--ds-t_sell` | #F56C6A<br/>rgba(245, 108, 106, 1) | #DA514F<br/>rgba(218, 81, 79, 1) | 卖出文字 |
| `--ds-t_error` | #FF5370<br/>rgba(255, 83, 112, 1) | #EE4363<br/>rgba(238, 67, 99, 1) | 错误文字 |
| `--ds-t_success` | #14B77D<br/>rgba(20, 183, 125, 1) | #00AA71<br/>rgba(0, 170, 113, 1) | 成功文字 |
| `--ds-t_warning` | #FFE57F<br/>rgba(255, 229, 127, 1) | #BF7C00<br/>rgba(191, 124, 0, 1) | 警告文字 |
| `--ds-t_link` | #E6BC8B<br/>rgba(230, 188, 139, 1) | #122CC4<br/>rgba(18, 44, 196, 1) | 链接文字 |
| `--ds-t_linkHover` | #F4D9BB<br/>rgba(244, 217, 187, 1) | #2E5BF1<br/>rgba(46, 91, 241, 1) | 链接悬停文字 |

### 4. Line 线条

| 变量名 | Dark Mode | Light Mode | 用途 |
|--------|-----------|------------|------|
| `--ds-line` | #2E2E2F<br/>rgba(46, 46, 47, 1) | #DEDFE1<br/>rgba(222, 223, 225, 1) | 标准线条 |
| `--ds-lineSubtle` | #1D1D1E<br/>rgba(29, 29, 30, 1) | #EDEEF0<br/>rgba(237, 238, 240, 1) | 浅色线条 |
| `--ds-lineStrong` | #3B3B3C<br/>rgba(59, 59, 60, 1) | #BDBEC0<br/>rgba(189, 190, 192, 1) | 深色线条 |
| `--ds-button-line` | gradient | gradient | 按钮线条渐变 |
| `--ds-filter-selected-broderline` | gradient | gradient | 筛选边框渐变 |
| `--ds-dialog-line` | gradient (Dark) | gradient (Light) | 对话框线条渐变 |

### 5. Background 背景

| 变量名 | Dark Mode | Light Mode | 用途 |
|--------|-----------|------------|------|
| `--ds-bg1` | #040405<br/>rgba(4, 4, 5, 1) | #F4F4F8<br/>rgba(244, 244, 248, 1) | 主背景 |
| `--ds-interactive-bg` | #121213<br/>rgba(18, 18, 19, 1) | #FEFEFF<br/>rgba(254, 254, 255, 1) | 交互元素背景 |
| `--ds-interactive-bg-hover` | #1D1D1E<br/>rgba(29, 29, 30, 1) | #F7F8FA<br/>rgba(247, 248, 250, 1) | 交互元素悬停背景 |
| `--ds-interactive-01` | #1D1D1E<br/>rgba(29, 29, 30, 1) | #F0F1F3<br/>rgba(240, 241, 243, 1) | 交互背景 01 |
| `--ds-interactive-01-hover` | #272728<br/>rgba(39, 39, 40, 1) | #E9EAEC<br/>rgba(233, 234, 236, 1) | 交互背景 01 悬停 |
| `--ds-interactive-02` | #29292A<br/>rgba(41, 41, 42, 1) | #E8E8E9<br/>rgba(232, 232, 233, 1) | 交互背景 02 |
| `--ds-interactive-02-hover` | #333334<br/>rgba(51, 51, 52, 1) | #E1E1E2<br/>rgba(225, 225, 226, 1) | 交互背景 02 悬停 |
| `--ds-interactive-03` | #383839<br/>rgba(56, 56, 57, 1) | #DEDEDF<br/>rgba(222, 222, 223, 1) | 交互背景 03 |
| `--ds-interactive-03-hover` | #424243<br/>rgba(66, 66, 67, 1) | #D7D7D8<br/>rgba(215, 215, 216, 1) | 交互背景 03 悬停 |
| `--ds-dialog` | gradient (Dark) | gradient (Light) | 对话框背景渐变 |
| `--ds-interactive-disabled` | #2C2C2D<br/>rgba(44, 44, 45, 1) | #D7D7D8<br/>rgba(215, 215, 216, 1) | 禁用状态背景 |

## 渐变色详细定义

### Dark Mode 渐变

```css
/* 按钮渐变 */
--ds-button: linear-gradient(-72.1222deg, rgb(255, 237, 206) 0%, rgb(240, 203, 164) 84.776%);

/* 按钮悬停渐变 */
--ds-button-hover: linear-gradient(-72.1222deg, rgb(255, 255, 255) 0%, rgb(255, 237, 206) 84.776%);

/* 按钮线条渐变 */
--ds-button-line: linear-gradient(110.565deg, rgb(255, 255, 255) 9.9461%, rgba(255, 255, 255, 0) 42.41%, rgba(255, 255, 255, 0.7) 85.066%);

/* 筛选边框渐变 */
--ds-filter-selected-broderline: linear-gradient(-49.2047deg, rgba(230, 188, 139, 0.3) 27.409%, rgba(230, 188, 139, 0.1) 72.591%);

/* 对话框线条渐变 */
--ds-dialog-line: linear-gradient(172.592deg, rgba(41, 41, 42, 0.5) 0%, rgb(4, 4, 5) 53.971%, rgb(29, 29, 30) 100%);

/* 对话框背景渐变 */
--ds-dialog: linear-gradient(143.179deg, rgb(18, 18, 19) 31.558%, rgb(0, 0, 0) 100%);
```

### Light Mode 渐变

```css
/* 按钮渐变（与 Dark Mode 相同）*/
--ds-button: linear-gradient(-72.1222deg, rgb(255, 237, 206) 0%, rgb(240, 203, 164) 84.776%);

/* 按钮悬停渐变（与 Dark Mode 相同）*/
--ds-button-hover: linear-gradient(-72.1222deg, rgb(255, 255, 255) 0%, rgb(255, 237, 206) 84.776%);

/* 按钮线条渐变（与 Dark Mode 相同）*/
--ds-button-line: linear-gradient(110.565deg, rgb(255, 255, 255) 9.9461%, rgba(255, 255, 255, 0) 42.41%, rgba(255, 255, 255, 0.7) 85.066%);

/* 筛选边框渐变（与 Dark Mode 相同）*/
--ds-filter-selected-broderline: linear-gradient(-49.2047deg, rgba(230, 188, 139, 0.3) 27.409%, rgba(230, 188, 139, 0.1) 72.591%);

/* 对话框线条渐变（Light Mode 专用）*/
--ds-dialog-line: linear-gradient(162.877deg, rgba(232, 232, 233, 0.5) 0%, rgb(255, 255, 255) 50.117%, rgb(222, 222, 223) 100%);

/* 对话框背景渐变（Light Mode 专用）*/
--ds-dialog: linear-gradient(162.877deg, rgb(254, 254, 255) 0%, rgb(244, 244, 248) 100%);
```

## 使用方法

### 1. 基础使用（自动适配主题）

颜色变量会根据当前主题模式（Dark/Light）自动切换：

```css
.my-element {
  background-color: var(--ds-primary);
  color: var(--ds-t_primay);
  border-color: var(--ds-line);
}
```

### 2. React 组件中使用

```tsx
<div style={{ 
  backgroundColor: 'var(--ds-primary)',
  color: 'var(--ds-t_primay)'
}}>
  Content
</div>
```

### 3. Tailwind CSS 使用

```tsx
// 背景色
<div className="bg-[color:var(--ds-primary)]">Content</div>

// 文字颜色
<p className="text-[color:var(--ds-t_primay)]">Text</p>

// 边框颜色
<div className="border border-[color:var(--ds-line)]">Bordered</div>
```

### 4. 渐变背景使用

```tsx
<div style={{ backgroundImage: 'var(--ds-button)' }}>
  Gradient Background
</div>
```

### 5. 完整示例

```tsx
// 自适应主题的按钮组件
function ThemedButton({ children, variant = 'buy' }) {
  const bgColor = variant === 'buy' ? 'var(--ds-buy)' : 'var(--ds-sell)';
  const hoverBgColor = variant === 'buy' ? 'var(--ds-buyHover)' : 'var(--ds-sellHover)';
  
  return (
    <button 
      style={{ 
        backgroundColor: bgColor,
        color: 'var(--ds-t_white)',
        borderColor: 'var(--ds-line)'
      }}
      onMouseOver={(e) => e.currentTarget.style.backgroundColor = hoverBgColor}
      onMouseOut={(e) => e.currentTarget.style.backgroundColor = bgColor}
    >
      {children}
    </button>
  );
}

// 使用
<ThemedButton variant="buy">Buy</ThemedButton>
<ThemedButton variant="sell">Sell</ThemedButton>
```

## 主题切换

主题切换通过在 `<html>` 标签上添加/移除 `.light` 类实现：

```typescript
// 切换到 Light 模式
document.documentElement.classList.add('light');

// 切换到 Dark 模式
document.documentElement.classList.remove('light');
```

## 查看颜色库

访问应用中的 "Colors" 页面可以：
- 查看所有颜色的可视化展示
- 切换 Dark / Light 模式预览
- 使用对照模式同时查看两种模式的颜色差异

## 统计信息

### 总体统计

| 项目 | 数量 |
|------|------|
| 总颜色变量 | 44 |
| 纯色变量 | 38 |
| 渐变变量 | 6 |
| Dark 专用渐变 | 2 |
| Light 专用渐变 | 2 |
| 共享渐变 | 4 |

### 分类统计

| 分类 | 变量数量 |
|------|----------|
| Primary 主色系 | 8 |
| Buy/Sell 交易色系 | 4 |
| Text/Icons 文字与图标 | 15 |
| Line 线条 | 6 |
| Background 背景 | 11 |

## 文件位置

- **颜色定义**：`/src/styles/theme.css`
- **展示组件**：`/src/app/components/showcase/ColorsSection.tsx`
- **Dark 模式原稿**：`/src/imports/New.tsx`
- **Light 模式原稿**：`/src/imports/New-18-369.tsx`
- **文档**：
  - `/COLOR_PALETTE_COMPLETE.md` - 完整文档（本文件）
  - `/COLOR_PALETTE_GUIDE.md` - 使用指南
  - `/COLORS_CHEATSHEET.md` - 快速查询表

## 注意事项

1. **命名保持一致**：所有颜色变量名称严格按照 Figma 设计稿，包括 `t_primay` 的拼写（原设计如此）
2. **渐变色处理**：渐变色需要使用 `backgroundImage` 而非 `backgroundColor`
3. **自动切换**：颜色变量会根据 `html.light` 类自动切换，无需手动处理
4. **跨模式一致**：某些颜色（如 `brand`、`t_white`、`t_black`）在两种模式下保持一致

---

**创建日期**：2026-03-11  
**版本**：v1.0  
**状态**：✅ 完成
