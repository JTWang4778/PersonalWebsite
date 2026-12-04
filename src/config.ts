export interface ContactLink {
  label: string;
  href: string;
  /** 页面上显示的文字，不填则显示 href */
  text?: string;
}

export const SITE = {
  /** 浏览器标题后缀和页头左侧显示的名字 */
  title: 'JackWang',
  description: '一个程序员的个人网站：简历、文章和自己写的小游戏。',
  /** 页头提示符里的用户名，例如 ~/wjt */
  handle: 'JackWang',
  lang: 'zh-CN',
};

export const AUTHOR = {
  name: 'JackWang',
  /** 一句话定位 */
  tagline: 'iOS 开发者 · 关注智能硬件与前沿大模型',
  /** 首页简介，两三句话即可 */
  bio: [
    '我是一名以 iOS 开发为主的开发者，也有 Flutter 跨平台和 Java 后端开发经验，做过应用从 0 到 1 的技术选型、架构搭建与上线维护。',
    '我对智能硬件和前沿大模型比较感兴趣，有空闲时间会学习这方面的知识。完整介绍见简历页，平时的整理写在文章里，闲暇时写的小游戏也放在这里。',
  ],
};

/** 联系方式：只显示填写了的条目 */
export const CONTACTS: ContactLink[] = [
  {
    label: 'Email',
    href: 'mailto:coderjintaowang@gmail.com',
    text: 'coderjintaowang@gmail.com',
  },
  { label: 'GitHub', href: 'https://github.com/JTWang4778', text: 'github.com/JTWang4778' },
];

export const NAV = [
  { label: '首页', path: '/', cmd: '~' },
  { label: '文章', path: '/posts/', cmd: '~/posts' },
  { label: '新闻汇总', path: '/news/', cmd: '~/news' },
  { label: '游戏', path: '/games/', cmd: '~/games' },
  { label: '简历', path: '/resume/', cmd: '~/resume' },
];

/** 首页显示的最近文章数量 */
export const HOME_RECENT_POSTS = 5;
