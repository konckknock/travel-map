import type { BBox } from '../types';

// Approximate bounding boxes for each province-level division
// Key is the 2-digit province prefix + "0000"
export const PROVINCE_BOUNDS: Record<string, BBox> = {
  '110000': { minLng: 115.4, maxLng: 117.5, minLat: 39.4, maxLat: 41.1 },   // 北京市
  '120000': { minLng: 116.7, maxLng: 118.0, minLat: 38.5, maxLat: 40.3 },   // 天津市
  '130000': { minLng: 113.5, maxLng: 119.8, minLat: 36.0, maxLat: 42.6 },   // 河北省
  '140000': { minLng: 110.2, maxLng: 114.5, minLat: 34.6, maxLat: 40.7 },   // 山西省
  '150000': { minLng: 97.2,  maxLng: 126.0, minLat: 37.4, maxLat: 53.3 },   // 内蒙古
  '210000': { minLng: 118.8, maxLng: 125.8, minLat: 38.7, maxLat: 43.5 },   // 辽宁省
  '220000': { minLng: 121.6, maxLng: 131.3, minLat: 40.9, maxLat: 46.3 },   // 吉林省
  '230000': { minLng: 121.2, maxLng: 135.1, minLat: 43.4, maxLat: 53.6 },   // 黑龙江省
  '310000': { minLng: 120.8, maxLng: 122.0, minLat: 30.7, maxLat: 31.9 },   // 上海市
  '320000': { minLng: 116.3, maxLng: 121.9, minLat: 30.7, maxLat: 35.1 },   // 江苏省
  '330000': { minLng: 118.3, maxLng: 123.0, minLat: 27.1, maxLat: 31.2 },   // 浙江省
  '340000': { minLng: 114.9, maxLng: 119.6, minLat: 29.4, maxLat: 34.6 },   // 安徽省
  '350000': { minLng: 115.8, maxLng: 120.7, minLat: 23.5, maxLat: 28.3 },   // 福建省
  '360000': { minLng: 113.6, maxLng: 118.5, minLat: 24.5, maxLat: 30.1 },   // 江西省
  '370000': { minLng: 114.8, maxLng: 122.7, minLat: 34.3, maxLat: 38.4 },   // 山东省
  '410000': { minLng: 110.3, maxLng: 116.6, minLat: 31.4, maxLat: 36.4 },   // 河南省
  '420000': { minLng: 108.3, maxLng: 116.2, minLat: 29.0, maxLat: 33.3 },   // 湖北省
  '430000': { minLng: 108.8, maxLng: 114.2, minLat: 24.6, maxLat: 30.1 },   // 湖南省
  '440000': { minLng: 109.5, maxLng: 117.2, minLat: 20.2, maxLat: 25.5 },   // 广东省
  '450000': { minLng: 104.5, maxLng: 112.0, minLat: 20.9, maxLat: 26.4 },   // 广西
  '460000': { minLng: 108.6, maxLng: 111.3, minLat: 17.9, maxLat: 20.1 },   // 海南省
  '500000': { minLng: 105.3, maxLng: 110.2, minLat: 28.2, maxLat: 32.2 },   // 重庆市
  '510000': { minLng: 97.3,  maxLng: 108.5, minLat: 26.0, maxLat: 34.3 },   // 四川省
  '520000': { minLng: 103.6, maxLng: 109.6, minLat: 24.6, maxLat: 29.2 },   // 贵州省
  '530000': { minLng: 97.5,  maxLng: 106.2, minLat: 21.1, maxLat: 29.3 },   // 云南省
  '540000': { minLng: 78.4,  maxLng: 99.1,  minLat: 26.8, maxLat: 36.5 },   // 西藏
  '610000': { minLng: 105.5, maxLng: 111.3, minLat: 31.7, maxLat: 39.6 },   // 陕西省
  '620000': { minLng: 92.7,  maxLng: 108.7, minLat: 32.5, maxLat: 42.8 },   // 甘肃省
  '630000': { minLng: 89.4,  maxLng: 103.0, minLat: 31.5, maxLat: 39.3 },   // 青海省
  '640000': { minLng: 104.3, maxLng: 107.6, minLat: 35.2, maxLat: 39.4 },   // 宁夏
  '650000': { minLng: 73.5,  maxLng: 96.3,  minLat: 34.3, maxLat: 49.2 },   // 新疆
  '710000': { minLng: 120.0, maxLng: 122.0, minLat: 21.9, maxLat: 25.3 },   // 台湾省
  '810000': { minLng: 113.8, maxLng: 114.4, minLat: 22.1, maxLat: 22.6 },   // 香港
  '820000': { minLng: 113.5, maxLng: 113.6, minLat: 22.1, maxLat: 22.2 },   // 澳门
};
