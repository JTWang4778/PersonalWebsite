---
title: 自己实现一个 DeepSeek iOS APP
date: 2026-11-16
summary: 用 Swift 和 UIKit 仿写 DeepSeek 的聊天体验，支持深度思考、智能搜索、图片提问和语音交互。
tags: [项目, iOS]
draft: false
---

最近，DeepSeek 开放了「全家桶 API」，将网页端和 App 中的多项能力以 API 的形式提供给开发者，让我们也能动手打造一个拥有类似体验的 DeepSeek 应用。出于学习这些 API 及其调用方式的初心，我开始了这个项目，希望通过实践，把日常使用的 AI 对话体验一步步变成自己的作品。

一个使用 Swift 和 UIKit 编写的原生 iOS AI 对话应用，参考 DeepSeek 的聊天体验，适合个人学习与体验。你可以用它进行日常问答、开启深度思考和智能搜索，也可以上传图片，让 AI 帮助理解图片中的内容。

应用提供浅色与深色外观，支持查看历史对话、调整对话偏好和管理本地记录。本项目为非官方学习项目，与 DeepSeek 官方 App 无隶属关系。

项目地址：[github.com/JTWang4778/MyDeepSeek](https://github.com/JTWang4778/MyDeepSeek)

## 主要功能

- **日常对话**：回答逐步显示，支持停止生成、复制回答、编辑提问和重新生成。
- **深度思考与智能搜索**：按需开启思考和联网搜索，查看思考内容与搜索来源。
- **图片与文件提问**：从相册或文件中添加附件，结合文字提问；图片理解请选择 Flash 模型。
- **语音交互**：按住说话输入问题，也可以朗读回答。
- **历史对话**：查看、搜索、重命名和删除对话，支持导入与导出本项目的历史记录。
- **个性化设置**：切换模型，选择跟随系统、浅色或深色外观，调整深度思考等偏好。

## 使用方式

需要一台安装了 Xcode 的 Mac，以及 iOS 15.0 或更高版本的 iPhone 或模拟器。使用在线对话功能前，请准备好**自己的 DeepSeek API key**。

### 1. 添加个人 API key

从 GitHub 下载工程后，在工程根目录打开终端，复制配置模板：

```sh
cp -n App/APIKey.example.swift App/APIKey.local.swift
```

打开 `App/APIKey.local.swift`，将空字符串替换为自己的 DeepSeek API key：

```swift
enum LocalSecrets {
    static let apiKey = "在这里填写你自己的 DeepSeek API key"
}
```

如果该文件已经存在，直接编辑即可。请只在 `APIKey.local.swift` 中填写真实 Key，保留示例文件中的空值。本地配置已加入 `.gitignore`，不要将它提交到 GitHub，也不要公开分发包含个人 Key 的 App。

### 2. 打开并运行

1. 使用 Xcode 打开 `DeepSeekUIKit.xcodeproj`。
2. 选择 **DeepSeekUIKit** Scheme 和目标 iPhone 模拟器。
3. 点击 Run，或按 **⌘R** 编译运行。
4. 如需在真机上运行，在 **Signing & Capabilities** 中选择自己的开发团队，并按需修改 Bundle Identifier。

工程已包含 Xcode 项目文件，无需生成脚本。修改 API key 后，需要重新编译运行。

### 3. 开始对话

在底部输入框中输入问题并发送；需要深入分析或查找资料时，可开启「深度思考」或「智能搜索」。点击「＋」添加图片或文件，点击语音按钮切换为按住说话。左上角可打开历史对话，右上角可进入设置或开始新对话。

对话记录保存在本机，目前不提供账号登录与云端同步。在线功能的可用性取决于所用模型和 API 账户权限；API 调用可能产生费用。

## 致谢

感谢 DeepSeek 提供的模型服务。第三方许可说明见 [THIRD_PARTY_NOTICES.md](https://github.com/JTWang4778/MyDeepSeek/blob/main/THIRD_PARTY_NOTICES.md)。
