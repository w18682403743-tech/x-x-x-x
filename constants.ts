import { Project, Designer } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'p2',
    title: '工会小蓝书',
    description: '温暖人心，服务职工的掌上百科全书。',
    fullDetails: '“小蓝书”是一款服务于工会会员的移动端H5应用。设计注重亲和力与易读性，采用了插画风格与暖色调，极大地提升了用户的阅读体验与情感连接。',
    image: 'https://picsum.photos/800/600?random=2',
    tags: ['Mobile UI', 'Illustration', 'App'],
    teamIds: ['d2', 'd4'],
    dmoreLink: '#',
    liveLink: '#'
  },
  {
    id: 'p3',
    title: '海运市值后台',
    description: '精准高效，掌控全局的数据可视化中台。',
    fullDetails: '针对海运业务的庞大数据量，我们设计了一套高效的B端管理后台。通过模块化的设计语言和暗黑模式的数据大屏，帮助决策者实时监控市值波动与物流状态。',
    image: 'https://picsum.photos/800/600?random=3',
    tags: ['Dashboard', 'B-End', 'Data Viz'],
    teamIds: ['d1', 'd5'],
    dmoreLink: '#',
    liveLink: '#'
  },
  {
    id: 'p4',
    title: '学习强国',
    description: '国民级应用，亿万用户的掌上学习平台。',
    fullDetails: '参与学习强国特定板块的UI重构，优化了学习路径的交互逻辑，并引入了更具激励性的Gamification（游戏化）设计元素，提升用户活跃度。这是一次面向亿级用户体量的体验升级挑战。',
    image: 'https://picsum.photos/800/600?random=4',
    tags: ['National App', 'UI/UX', 'Education'],
    teamIds: ['d2', 'd3', 'd5'],
    dmoreLink: '#',
    liveLink: '#'
  },
  {
    id: 'p1',
    title: '中试基地官网',
    description: '科技赋能，连接未来的工业互联网平台门户。',
    fullDetails: '本项目旨在为中试基地打造一个集信息发布、成果展示、技术对接为一体的数字化门户。设计风格采用极简科技风，强调数据的可视化与交互的流畅性。核心挑战在于如何将复杂的科研数据以直观、美观的方式呈现给公众。',
    image: 'https://picsum.photos/800/600?random=1',
    tags: ['Web Design', '3D Visualization', 'Enterprise'],
    teamIds: ['d1', 'd3'],
    dmoreLink: '#',
    liveLink: '#'
  },
  {
    id: 'p5',
    title: '智慧物流数据大脑',
    description: '全链路监控，智能调度的物流指挥中心。',
    fullDetails: '为大型物流集团打造的智慧指挥中心大屏。通过数字孪生技术还原物流园区实景，结合实时数据流，实现车辆调度、货物追踪的全链路可视化监控。',
    image: 'https://picsum.photos/800/600?random=5',
    tags: ['Digital Twin', 'Big Data', 'Smart City'],
    teamIds: ['d1', 'd5', 'd4'],
    dmoreLink: '#',
    liveLink: '#'
  }
];

export const MORE_PROJECTS: Project[] = [
  { 
    id: 'm1', 
    title: '云端CRM系统', 
    description: '下一代客户关系管理平台', 
    fullDetails: '基于SaaS模式的CRM系统，注重高效的销售漏斗管理和客户画像分析。', 
    image: 'https://picsum.photos/800/600?random=20', 
    tags: ['SaaS', 'B-End'], 
    teamIds: ['d1'], 
    dmoreLink: '#', 
    liveLink: '#' 
  },
  { 
    id: 'm2', 
    title: '未来医疗App', 
    description: '互联网医院一站式挂号问诊', 
    fullDetails: '连接患者与医生的移动端桥梁，设计风格干净、专业，注重信任感的传递。', 
    image: 'https://picsum.photos/800/600?random=21', 
    tags: ['App', 'Healthcare'], 
    teamIds: ['d2'], 
    dmoreLink: '#', 
    liveLink: '#' 
  },
  { 
    id: 'm3', 
    title: '金融风控大屏', 
    description: '实时金融交易风险监控', 
    fullDetails: '高密度的金融数据可视化，通过动态热力图和流光效果展示资金流向。', 
    image: 'https://picsum.photos/800/600?random=22', 
    tags: ['Data', 'Finance'], 
    teamIds: ['d5'], 
    dmoreLink: '#', 
    liveLink: '#' 
  },
  { 
    id: 'm4', 
    title: '新能源车机HMI', 
    description: '智能座舱人机交互界面', 
    fullDetails: '为某头部造车新势力打造的中控HMI，融合了3D车控与多媒体娱乐系统。', 
    image: 'https://picsum.photos/800/600?random=23', 
    tags: ['HMI', 'Automotive'], 
    teamIds: ['d3'], 
    dmoreLink: '#', 
    liveLink: '#' 
  },
];

export const DESIGNERS: Designer[] = [
  {
    id: 'd1',
    name: '张伟',
    alias: '阿伟',
    avatar: 'https://picsum.photos/150/150?random=10',
    role: '资深UI设计师',
    specialties: ['B端设计', '数据可视化', 'Design System'],
    isAvailable: true,
    yearsExperience: 8,
    pastProjects: ['海运市值后台', '中试基地官网', '云端CRM'],
    reviews: [
      { client: '某物流CTO', comment: '阿伟的设计非常严谨，逻辑清晰，交付质量很高。', rating: 5 },
      { client: '产品总监', comment: '交付效率极高，组件库很好用。', rating: 4.8 }
    ]
  },
  {
    id: 'd2',
    name: '李娜',
    alias: 'Nana',
    avatar: 'https://picsum.photos/150/150?random=11',
    role: '视觉创意专家',
    specialties: ['C端运营', '手绘插画', '动效设计'],
    isAvailable: false,
    yearsExperience: 5,
    pastProjects: ['工会小蓝书', '学习强国', '未来医疗App'],
    reviews: [
      { client: '运营经理', comment: '插画风格太棒了，活动页面的点击率提升了20%。', rating: 5 }
    ]
  },
  {
    id: 'd3',
    name: '王强',
    alias: 'Leo',
    avatar: 'https://picsum.photos/150/150?random=12',
    role: '交互设计师',
    specialties: ['用户体验', '交互原型', '可用性测试'],
    isAvailable: true,
    yearsExperience: 6,
    pastProjects: ['新能源车机', '学习强国', '中试基地官网'],
    reviews: [
      { client: '项目经理', comment: '原型非常细致，开发几乎没有歧义，省了很多沟通成本。', rating: 4.9 }
    ]
  },
  {
    id: 'd4',
    name: '赵敏',
    alias: 'Momo',
    avatar: 'https://picsum.photos/150/150?random=13',
    role: 'UI设计师',
    specialties: ['网页设计', '移动端界面', '图标设计'],
    isAvailable: true,
    yearsExperience: 3,
    pastProjects: ['工会小蓝书', '智慧物流数据大脑'],
    reviews: [
      { client: '创业公司CEO', comment: '审美在线，年轻有活力，沟通很愉快。', rating: 4.7 }
    ]
  },
  {
    id: 'd5',
    name: '陈杰',
    alias: 'Jacky',
    avatar: 'https://picsum.photos/150/150?random=14',
    role: '全栈设计师',
    specialties: ['3D建模', '前端开发基础', '动效'],
    isAvailable: false,
    yearsExperience: 7,
    pastProjects: ['智慧物流数据大脑', '金融风控大屏', '海运市值后台'],
    reviews: [
      { client: '技术总监', comment: '懂代码的设计师沟通起来太省心了，还原度满分。', rating: 5 }
    ]
  }
];
