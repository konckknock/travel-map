export interface MapLevel {
  id: string;       // adcode
  name: string;     // 区域名称
  level: 'country' | 'province' | 'city' | 'district';
  parentId?: string;
}

export interface TravelNote {
  id: string;
  mapId: string;    // 关联的地图区域 adcode
  title: string;
  content: string;
  images: string[];
  createdAt: string;
  updatedAt: string;
}

// 点亮记录
export interface VisitRecord {
  adcode: string;
  name: string;
  visitedAt: string;
}
