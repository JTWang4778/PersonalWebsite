export interface ContactLink {
  label: string;
  href: string;
  /** 页面上显示的文字，不填则显示 href */
  text?: string;
}

export const SITE = {
  /** 浏览器标题后缀和页头左侧显示的名字 */
  title: '待填写的站点名',
  description: '一个程序员的个人网站：简历、文章和自己写的小游戏。',
  /** 页头提示符里的用户名，例如 ~/wjt */
  handle: 'wjt',
  lang: 'zh-CN',
};

export const AUTHOR = {
  name: '你的名字',
  /** 一句话定位 */
  tagline: '多年经验的程序员 · 待填写方向',
  /** 首页简介，两三句话即可 */
  bio: [
    '这里写一段简短的自我介绍：现在在做什么、擅长什么、关注什么。',
    '完整经历见简历页，平时的思考写在文章里，闲暇时写的小游戏也放在这里。',
  ],
};

/** 联系方式：只显示填写了的条目 */
export const CONTACTS: ContactLink[] = [
  { label: 'Email', href: 'mailto:you@example.com', text: 'you@example.com' },
  { label: 'GitHub', href: 'https://github.com/your-name', text: 'github.com/your-name' },
];

export const NAV = [
  { label: '首页', path: '/', cmd: '~' },
  { label: '文章', path: '/posts/', cmd: '~/posts' },
  { label: '游戏', path: '/games/', cmd: '~/games' },
  { label: '简历', path: '/resume/', cmd: '~/resume' },
];

/** 首页显示的最近文章数量 */
export const HOME_RECENT_POSTS = 5;
