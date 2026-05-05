export type Province = '江苏' | '浙江' | '上海' | '安徽';

export interface City {
  id: string;
  name: string;
  province: Province;
  description: string;
  visited: boolean;
}

export interface TravelDocument {
  id: string;
  cityId: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface Photo {
  id: string;
  cityId: string;
  dataUrl: string;
  caption: string;
  createdAt: string;
}

export interface ProvinceGroup {
  name: Province;
  cities: City[];
}
