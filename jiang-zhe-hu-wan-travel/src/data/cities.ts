import type { ProvinceGroup } from '../types';

export const provinceGroups: ProvinceGroup[] = [
  {
    name: '江苏',
    cities: [
      { id: 'nanjing', name: '南京', province: '江苏', description: '六朝古都，秦淮河畔', visited: false },
      { id: 'suzhou', name: '苏州', province: '江苏', description: '园林之城，水乡古镇', visited: false },
      { id: 'wuxi', name: '无锡', province: '江苏', description: '太湖明珠，灵山胜境', visited: false },
      { id: 'yangzhou', name: '扬州', province: '江苏', description: '烟花三月，瘦西湖畔', visited: false },
      { id: 'changzhou', name: '常州', province: '江苏', description: '恐龙乐园，天目湖畔', visited: false },
      { id: 'zhenjiang', name: '镇江', province: '江苏', description: '金山寺古，醋香千年', visited: false },
    ],
  },
  {
    name: '浙江',
    cities: [
      { id: 'hangzhou', name: '杭州', province: '浙江', description: '西湖美景，人间天堂', visited: false },
      { id: 'ningbo', name: '宁波', province: '浙江', description: '港通天下的海港之城', visited: false },
      { id: 'wenzhou', name: '温州', province: '浙江', description: '山水温州，商行天下', visited: false },
      { id: 'shaoxing', name: '绍兴', province: '浙江', description: '水乡酒乡，名士之乡', visited: false },
      { id: 'jiaxing', name: '嘉兴', province: '浙江', description: '红色南湖，乌镇西塘', visited: false },
      { id: 'huzhou', name: '湖州', province: '浙江', description: '太湖之滨，竹海莫干', visited: false },
    ],
  },
  {
    name: '上海',
    cities: [
      { id: 'shanghai', name: '上海', province: '上海', description: '魔都风情，外滩霓虹', visited: false },
    ],
  },
  {
    name: '安徽',
    cities: [
      { id: 'hefei', name: '合肥', province: '安徽', description: '大湖名城，创新高地', visited: false },
      { id: 'huangshan', name: '黄山', province: '安徽', description: '天下第一奇山', visited: false },
      { id: 'wuhu', name: '芜湖', province: '安徽', description: '江城如画，方特乐园', visited: false },
      { id: 'huizhou', name: '徽州', province: '安徽', description: '徽派古韵，水墨宏村', visited: false },
      { id: 'anqing', name: '安庆', province: '安徽', description: '黄梅之乡，天柱巍峨', visited: false },
    ],
  },
];
