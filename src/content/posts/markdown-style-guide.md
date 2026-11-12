---
title: Markdown 样式示例
date: 2025-06-01
summary: 展示文章正文支持的各种 Markdown 元素，方便检查排版，确认后可以删除。
tags: [示例]
---

这篇文章用来检查正文排版：标题、列表、引用、代码、表格和图片在亮色和暗色主题下的显示效果。可以在确认样式后删除。

## 文本

普通段落里可以有 **加粗**、*斜体*、`行内代码` 和 [链接](https://example.com)。中文和 English 混排时，行高和字距应该保持舒适。

## 列表

- 无序列表第一项
- 第二项
  - 嵌套的一项
- 第三项

1. 有序列表第一项
2. 第二项
3. 第三项

## 引用

> 简单比复杂更好，但复杂比混乱更好。

## 代码

```ts
interface Point {
  x: number;
  y: number;
}

export function distance(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}
```

```bash
npm run dev
```

## 表格

| 命令              | 作用                   |
| ----------------- | ---------------------- |
| `npm run dev`     | 本地开发，支持热更新   |
| `npm run build`   | 类型检查并构建静态文件 |
| `npm run preview` | 预览构建产物           |

---

文章到此结束。
