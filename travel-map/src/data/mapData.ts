// 中国地图 GeoJSON 数据加载
// 数据源: DataV.GeoAtlas (阿里云)

const MAP_DATA_CACHE: Record<string, { geo: unknown; adcodeMap: Map<string, string> }> = {};

interface GeoFeature {
  properties: {
    adcode: number;
    name: string;
    level?: string;
    center?: [number, number];
    centroid?: [number, number];
  };
}

interface GeoCollection {
  type: 'FeatureCollection';
  features: GeoFeature[];
}

// 根据 adcode 加载地图数据
export async function loadMapByAdcode(adcode: string): Promise<{ geo: unknown; adcodeMap: Map<string, string> } | null> {
  const cacheKey = adcode;
  if (MAP_DATA_CACHE[cacheKey]) return MAP_DATA_CACHE[cacheKey];

  try {
    const res = await fetch(`https://geo.datav.aliyun.com/areas_v3/bound/${adcode}_full.json`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data: GeoCollection = await res.json();

    // 构建 name → adcode 映射，用于点击事件查找下级 adcode
    const adcodeMap = new Map<string, string>();
    if (data.features) {
      for (const f of data.features) {
        const code = String(f.properties.adcode);
        adcodeMap.set(f.properties.name, code);
      }
    }

    const result = { geo: data, adcodeMap };
    MAP_DATA_CACHE[cacheKey] = result;
    return result;
  } catch {
    return null;
  }
}

// 省份名称到 adcode 的映射（全国级别使用）
export const PROVINCE_ADCODE: Record<string, string> = {
  '北京市': '110000', '天津市': '120000', '河北省': '130000',
  '山西省': '140000', '内蒙古自治区': '150000', '辽宁省': '210000',
  '吉林省': '220000', '黑龙江省': '230000', '上海市': '310000',
  '江苏省': '320000', '浙江省': '330000', '安徽省': '340000',
  '福建省': '350000', '江西省': '360000', '山东省': '370000',
  '河南省': '410000', '湖北省': '420000', '湖南省': '430000',
  '广东省': '440000', '广西壮族自治区': '450000', '海南省': '460000',
  '重庆市': '500000', '四川省': '510000', '贵州省': '520000',
  '云南省': '530000', '西藏自治区': '540000', '陕西省': '610000',
  '甘肃省': '620000', '青海省': '630000', '宁夏回族自治区': '640000',
  '新疆维吾尔自治区': '650000', '台湾省': '710000',
  '香港特别行政区': '810000', '澳门特别行政区': '820000',
};

// 直辖市 adcode，其下级直接为区
const MUNICIPALITY_CODES = new Set(['110000', '120000', '310000', '500000']);

// 判断某个 adcode 是否为省级（前2位后4个0）
export function isProvinceCode(code: string): boolean {
  return /^\d{2}0000$/.test(code) && !['710000', '810000', '820000'].includes(code);
}

// 判断是否为直辖市
export function isMunicipality(code: string): boolean {
  return MUNICIPALITY_CODES.has(code);
}

// 判断是否为地市级 adcode（前4位后2个0，且不是省级）
export function isCityCode(code: string): boolean {
  return /^\d{4}00$/.test(code) && !isProvinceCode(code);
}

// 根据 adcode 推算出其上级 code
export function getParentCode(code: string): string {
  if (code === '100000') return '';
  if (code.endsWith('0000')) return '100000'; // 省级 → 全国
  // 市/区级：取前几位补0
  const prefix2 = code.substring(0, 2);
  if (isProvinceCode(prefix2 + '0000')) return prefix2 + '0000';
  return '100000';
}
