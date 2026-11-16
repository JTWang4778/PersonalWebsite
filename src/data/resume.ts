export interface SkillGroup {
  name: string;
  items: string[];
  /** 标签下方的一句补充说明 */
  note?: string;
}

export interface Domain {
  title: string;
  description: string;
}

export interface Resume {
  headline: string;
  /** 关于我 */
  summary: string;
  /** 放在 public/ 下的 PDF，例如 /resume.pdf；不填则不显示下载按钮 */
  pdf?: string;
  skills: SkillGroup[];
  /** 做过的业务方向 */
  domains: Domain[];
  /** 正在探索 */
  exploring: string;
}

export const RESUME: Resume = {
  headline: 'iOS 开发者 · 正在探索 AI 全栈',
  summary:
    '我是一名以 iOS 开发为主的开发者，也有 Flutter 跨平台和 Java 后端开发经验。做过应用从 0 到 1 的技术选型、架构搭建与上线维护，关注交互体验、性能优化，以及代码的可测试性和复用性。',
  skills: [
    {
      name: '移动端开发',
      items: ['Swift', 'Objective-C', 'UIKit', 'SwiftUI', 'Flutter', 'Dart'],
      note: '以 Swift 和 UIKit 为主，熟悉 SwiftUI；用 Flutter 开发跨平台应用，并结合原生能力处理具体业务需求。',
    },
    {
      name: '后端与数据',
      items: ['Java', '接口设计', 'WebSocket', 'Realm', 'WCDB', 'SQLite'],
      note: '具备 Java 后端、接口设计与联调经验，用 WebSocket 实现实时通信，用本地数据库处理离线数据。',
    },
    {
      name: '应用能力',
      items: ['蓝牙设备通信', '图像与文档处理', '复杂编辑器', '音视频播放', 'StoreKit 2', '事件分析'],
      note: '涉及硬件通信、图像与文档处理、编辑器、音视频，以及内购订阅和事件分析。',
    },
    {
      name: '开发与交付',
      items: ['Git', 'CocoaPods', 'SPM', 'Fastlane', 'Appium', 'Cursor', 'Codex', 'Claude Code'],
      note: '通过 Fastlane、Appium 支持自动化交付与测试，也使用 AI 编程工具辅助开发。',
    },
  ],
  domains: [
    {
      title: '智能硬件配套应用',
      description: '设备连接、状态管理、文档与图片打印，以及图像处理性能优化。',
    },
    {
      title: '内容创作与编辑工具',
      description: '图片编辑、拼图、标签编辑器、本地素材管理与订阅服务。',
    },
    {
      title: '社区与交易应用',
      description: '内容展示、实时竞拍、订单支付、直播与实时消息。',
    },
    {
      title: '在线教育应用',
      description: '直播点播、互动课堂、课程资料管理与学习相关功能。',
    },
  ],
  exploring:
    '目前，我正在向 AI 全栈开发方向努力，在已有移动端与后端经验的基础上，逐步拓展 Web 开发与 AI 应用能力。希望把客户端、服务端和 AI 能力结合起来，独立完成从想法验证到产品交付的过程。',
};
