# 颜色库速查表 (Dark & Light Mode)

## 快速参考

### Primary 主色
```css
              Dark Mode    Light Mode
primary       #F4D9BB      #121213
primaryHover  #FFEDCE      #3B3B3C
primaryAccent #E6BC8B      #E6BC8B
brand         #F4D9BB      #F4D9BB
secondary     #C7CFFF      #2E5BF1
highlight     #F4D9BB      #8D5900
```

### Buy/Sell 交易
```css
              Dark Mode    Light Mode
buy           #0F8556      #139E5F
buyHover      #339C6B      #39AF75
sell          #C34242      #DA514F
sellHover     #D85553      #EA6360
```

### Text 文字
```css
              Dark Mode    Light Mode
t_primay      #FFFFFF      #121213
t_secondary   #CACACB      #333333
t_third       #7A7A7B      #666666
t_disabled    #666667      #89898A
t_placeholder #585859      #9E9E9F
t_buy         #1FCB87      #139E5F
t_sell        #F56C6A      #DA514F
t_error       #FF5370      #EE4363
t_success     #14B77D      #00AA71
t_warning     #FFE57F      #BF7C00
t_link        #E6BC8B      #122CC4
t_linkHover   #F4D9BB      #2E5BF1
```

### Line 线条
```css
              Dark Mode    Light Mode
line          #2E2E2F      #DEDFE1
lineSubtle    #1D1D1E      #EDEEF0
lineStrong    #3B3B3C      #BDBEC0
```

### Background 背景
```css
                      Dark Mode    Light Mode
bg1                   #040405      #F4F4F8
interactive-bg        #121213      #FEFEFF
interactive-bg-hover  #1D1D1E      #F7F8FA
interactive-01        #1D1D1E      #F0F1F3
interactive-01-hover  #272728      #E9EAEC
interactive-02        #29292A      #E8E8E9
interactive-02-hover  #333334      #E1E1E2
interactive-03        #383839      #DEDEDF
interactive-03-hover  #424243      #D7D7D8
interactive-disabled  #2C2C2D      #D7D7D8
```

## 使用示例

### CSS 变量（自动适配主题）
```css
.button-buy {
  background-color: var(--ds-buy);
  color: var(--ds-t_white);
}

.button-buy:hover {
  background-color: var(--ds-buyHover);
}
```

### Tailwind
```tsx
<button className="bg-[color:var(--ds-buy)] text-[color:var(--ds-t_white)]">
  Buy
</button>
```

### React Inline Style
```tsx
<div style={{ 
  backgroundColor: 'var(--ds-primary)',
  color: 'var(--ds-t_primay)' 
}}>
  Content
</div>
```

### 渐变背景
```tsx
<div style={{ backgroundImage: 'var(--ds-button)' }}>
  Gradient Button
</div>
```

## 主题切换

```typescript
// 切换到 Light 模式
document.documentElement.classList.add('light');

// 切换到 Dark 模式（默认）
document.documentElement.classList.remove('light');
```

## 颜色用途速查

| 用途 | Dark 变量 | Light 变量 |
|------|----------|-----------|
| 主文字 | `--ds-t_primay` (#FFFFFF) | `--ds-t_primay` (#121213) |
| 成功状态 | `--ds-t_success` (#14B77D) | `--ds-t_success` (#00AA71) |
| 错误状态 | `--ds-t_error` (#FF5370) | `--ds-t_error` (#EE4363) |
| 警告状态 | `--ds-t_warning` (#FFE57F) | `--ds-t_warning` (#BF7C00) |
| 买入按钮 | `--ds-buy` (#0F8556) | `--ds-buy` (#139E5F) |
| 卖出按钮 | `--ds-sell` (#C34242) | `--ds-sell` (#DA514F) |
| 主背景 | `--ds-bg1` (#040405) | `--ds-bg1` (#F4F4F8) |
| 分割线 | `--ds-line` (#2E2E2F) | `--ds-line` (#DEDFE1) |
| 链接 | `--ds-t_link` (#E6BC8B) | `--ds-t_link` (#122CC4) |

## 命名规范

- `--ds-*` 前缀表示设计系统颜色
- `t_*` 表示文字/图标颜色
- `*Hover` 表示悬停状态
- 颜色会根据主题自动切换
- 保留 Figma 原始命名（如 `t_primay` 的拼写）

## 查看完整颜色库

访问应用中的 "Colors" 页面，可以：
- 实时预览所有颜色
- 切换 Dark / Light 模式
- 查看颜色对照表
