import { Product, Expert, NewsItem } from './types';

export const NAV_ITEMS = [
  { label: '首页', value: 'HOME' },
  { label: '关于元气', value: 'ABOUT' },
  { label: '养生臻品', value: 'PRODUCTS' },
  { label: '名医团队', value: 'EXPERTS' },
  { label: '健康资讯', value: 'NEWS' },
  { label: '联系我们', value: 'CONTACT' },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "御制人参滋补汤",
    description: "精选长白山五年人参，搭配枸杞、红枣，古法熬制，补气养血，焕发活力。",
    category: "滋补汤品",
    imageUrl: "https://picsum.photos/id/106/400/400",
    price: "¥299"
  },
  {
    id: 2,
    name: "极品安溪铁观音",
    description: "源自高海拔茶园，兰花香韵，清心明目，消食去腻，养生首选。",
    category: "养生茶饮",
    imageUrl: "https://picsum.photos/id/225/400/400",
    price: "¥458"
  },
  {
    id: 3,
    name: "野生黑枸杞原浆",
    description: "富含花青素，抗氧化，延缓衰老，源自青海诺木洪，滴滴精华。",
    category: "原浆饮品",
    imageUrl: "https://picsum.photos/id/326/400/400",
    price: "¥198"
  },
  {
    id: 4,
    name: "手工艾草养生锤",
    description: "传统手工制作，选用三年陈艾，敲打经络，缓解疲劳，祛湿散寒。",
    category: "理疗器具",
    imageUrl: "https://picsum.photos/id/531/400/400",
    price: "¥88"
  }
];

export const EXPERTS: Expert[] = [
  {
    id: 1,
    name: "李华韵 教授",
    title: "首席中医顾问",
    description: "从事中医临床工作四十余年，擅长调理脾胃，运用食疗方案解决亚健康问题。",
    imageUrl: "https://picsum.photos/id/64/300/300"
  },
  {
    id: 2,
    name: "张泽民 博士",
    title: "中药研发总监",
    description: "中医药大学药学博士，致力于古方新用，将传统草本与现代提取技术完美结合。",
    imageUrl: "https://picsum.photos/id/91/300/300"
  },
  {
    id: 3,
    name: "王素芬 医师",
    title: "高级理疗师",
    description: "精通针灸推拿，对颈椎病、腰椎间盘突出有独特的非手术康复疗法。",
    imageUrl: "https://picsum.photos/id/338/300/300"
  }
];

export const NEWS: NewsItem[] = [
  {
    id: 1,
    title: "立秋养生：顺应天时，滋阴润肺",
    date: "2023-08-08",
    summary: "立秋之后，阳气渐收，阴气渐长。本文为您介绍如何在秋季通过饮食起居调节身体平衡。",
    imageUrl: "https://picsum.photos/id/292/600/400"
  },
  {
    id: 2,
    title: "元气集团荣获“年度健康诚信企业”称号",
    date: "2023-07-15",
    summary: "凭借对产品质量的严格把控和良好的用户口碑，元气集团在年度健康产业峰会上斩获殊荣。",
    imageUrl: "https://picsum.photos/id/445/600/400"
  },
  {
    id: 3,
    title: "现代人如何通过茶饮改善睡眠质量",
    date: "2023-06-22",
    summary: "失眠困扰着许多都市人，专家建议尝试酸枣仁茶等草本饮品，助您安然入梦。",
    imageUrl: "https://picsum.photos/id/507/600/400"
  }
];