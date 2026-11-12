---
title: Hello, World
date: 2026-11-12
summary: 网站上线的第一篇文章，也是一篇占位文章，之后替换成正式内容。
tags: [随笔]
---

这是一篇占位文章，用来确认网站的文章页能正常工作。正式写作时，删掉这个文件，或者直接改写它的内容。

## 怎么新增一篇文章

在 `src/content/posts/` 下新建一个 Markdown 文件，文件名就是文章地址。例如 `my-first-post.md` 会生成 `/posts/my-first-post/`。

文件开头需要这样一段信息：

```yaml
---
title: 文章标题
date: 2026-11-12
summary: 一句话摘要，显示在列表和搜索引擎结果里。
tags: [标签一, 标签二]
draft: false
---
```

`draft: true` 的文章只在本地 `npm run dev` 时能看到，不会被发布。

## 这个网站用到了什么

- [Astro](https://astro.build/)：生成纯静态页面
- 原生 CSS：亮色和暗色两套配色
- [Netlify](https://www.netlify.com/)：推送代码后自动构建和发布

> 文章越少越要认真写。
