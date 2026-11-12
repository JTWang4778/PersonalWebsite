export interface ResumeEntry {
  title: string;
  org: string;
  /** 例如 2021.03 */
  start: string;
  /** 不填表示「至今」 */
  end?: string;
  summary?: string;
  highlights?: string[];
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface Resume {
  headline: string;
  location?: string;
  summary: string;
  /** 放在 public/ 下的 PDF，例如 /resume.pdf；不填则不显示下载按钮 */
  pdf?: string;
  experience: ResumeEntry[];
  projects: ResumeEntry[];
  skills: SkillGroup[];
  education: ResumeEntry[];
}

export const RESUME: Resume = {
  headline: '高级软件工程师',
  location: '城市 · 可远程',
  summary:
    '这里写两三句职业概述：多少年经验、主要做过哪类系统、擅长解决什么问题，以及现在想做什么方向。',
  experience: [
    {
      title: '职位名称',
      org: '公司名称',
      start: '2022.01',
      summary: '一句话说明负责的业务和团队规模。',
      highlights: ['用一个具体成果开头，最好带数字', '第二个代表性的工作', '第三个代表性的工作'],
    },
    {
      title: '职位名称',
      org: '公司名称',
      start: '2018.07',
      end: '2021.12',
      summary: '一句话说明负责的业务和团队规模。',
      highlights: ['代表性的工作一', '代表性的工作二'],
    },
  ],
  projects: [
    {
      title: '项目名称',
      org: '个人项目 / 公司项目',
      start: '2023.05',
      end: '2023.10',
      summary: '项目是什么、你承担的角色、用到的关键技术和结果。',
    },
  ],
  skills: [
    { name: '语言', items: ['TypeScript', 'Go', 'Python'] },
    { name: '后端', items: ['待填写'] },
    { name: '前端', items: ['待填写'] },
    { name: '工具与平台', items: ['Git', 'Docker', 'Linux'] },
  ],
  education: [
    {
      title: '专业 · 学位',
      org: '学校名称',
      start: '2014.09',
      end: '2018.06',
    },
  ],
};
