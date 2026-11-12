---
title: 贪吃蛇
summary: 经典贪吃蛇，单个 HTML 文件写成，支持键盘和触屏滑动。
date: 2026-11-12
entry: /play/snake/index.html
aspectRatio: 1 / 1
controls: [keyboard, touch]
featured: true
---

一个示例游戏，用来演示游戏页面的结构。之后把你自己的游戏放进来，再删掉这个示例。

## 玩法

- 方向键或 `W` `A` `S` `D` 控制方向
- 手机上在画面里滑动控制方向
- 空格、回车或轻点画面：开始和暂停
- 最高分保存在浏览器里

## 怎么添加你自己的游戏

1. 把游戏文件放到 `public/play/<名字>/`，入口文件通常是 `index.html`
2. 在 `src/content/games/` 下新建 `<名字>.md`，写好标题、简介、入口地址和操作方式
3. 如果游戏用到方向键或空格，记得在按键处理里调用 `event.preventDefault()`，避免外层页面跟着滚动
