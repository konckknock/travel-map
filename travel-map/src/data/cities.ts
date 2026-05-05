import type { City } from '../types';

export const MAJOR_CITIES: City[] = [
  // 直辖市
  { id: '110000', name: '北京', province: '北京市', adcode: '110000', coordinates: [116.4074, 39.9042] },
  { id: '310000', name: '上海', province: '上海市', adcode: '310000', coordinates: [121.4737, 31.2304] },
  { id: '120000', name: '天津', province: '天津市', adcode: '120000', coordinates: [117.1902, 39.1252] },
  { id: '500000', name: '重庆', province: '重庆市', adcode: '500000', coordinates: [106.5044, 29.5332] },

  // 浙江省
  { id: '330100', name: '杭州', province: '浙江省', adcode: '330100', coordinates: [120.1551, 30.2741] },
  { id: '330200', name: '宁波', province: '浙江省', adcode: '330200', coordinates: [121.5440, 29.8683] },
  { id: '330300', name: '温州', province: '浙江省', adcode: '330300', coordinates: [120.6994, 27.9943] },
  { id: '330400', name: '嘉兴', province: '浙江省', adcode: '330400', coordinates: [120.7555, 30.7460] },
  { id: '330500', name: '湖州', province: '浙江省', adcode: '330500', coordinates: [120.0880, 30.8930] },
  { id: '330600', name: '绍兴', province: '浙江省', adcode: '330600', coordinates: [120.5821, 30.0530] },
  { id: '330700', name: '金华', province: '浙江省', adcode: '330700', coordinates: [119.6476, 29.0792] },
  { id: '330800', name: '衢州', province: '浙江省', adcode: '330800', coordinates: [118.8595, 28.9700] },
  { id: '330900', name: '舟山', province: '浙江省', adcode: '330900', coordinates: [122.2072, 29.9853] },
  { id: '331000', name: '台州', province: '浙江省', adcode: '331000', coordinates: [121.4206, 28.6561] },
  { id: '331100', name: '丽水', province: '浙江省', adcode: '331100', coordinates: [119.9228, 28.4672] },

  // 江苏省
  { id: '320100', name: '南京', province: '江苏省', adcode: '320100', coordinates: [118.7969, 32.0603] },
  { id: '320200', name: '无锡', province: '江苏省', adcode: '320200', coordinates: [120.3119, 31.4912] },
  { id: '320300', name: '徐州', province: '江苏省', adcode: '320300', coordinates: [117.2841, 34.2048] },
  { id: '320400', name: '常州', province: '江苏省', adcode: '320400', coordinates: [119.9740, 31.8107] },
  { id: '320500', name: '苏州', province: '江苏省', adcode: '320500', coordinates: [120.5853, 31.2989] },
  { id: '320600', name: '南通', province: '江苏省', adcode: '320600', coordinates: [120.8943, 31.9802] },
  { id: '320700', name: '连云港', province: '江苏省', adcode: '320700', coordinates: [119.2229, 34.5967] },
  { id: '320800', name: '淮安', province: '江苏省', adcode: '320800', coordinates: [119.0153, 33.6105] },
  { id: '320900', name: '盐城', province: '江苏省', adcode: '320900', coordinates: [120.1616, 33.3495] },
  { id: '321000', name: '扬州', province: '江苏省', adcode: '321000', coordinates: [119.4127, 32.3942] },
  { id: '321100', name: '镇江', province: '江苏省', adcode: '321100', coordinates: [119.4258, 32.1898] },
  { id: '321200', name: '泰州', province: '江苏省', adcode: '321200', coordinates: [119.9255, 32.4555] },
  { id: '321300', name: '宿迁', province: '江苏省', adcode: '321300', coordinates: [118.2755, 33.9620] },

  // 广东省
  { id: '440100', name: '广州', province: '广东省', adcode: '440100', coordinates: [113.2644, 23.1292] },
  { id: '440200', name: '韶关', province: '广东省', adcode: '440200', coordinates: [113.5975, 24.8104] },
  { id: '440300', name: '深圳', province: '广东省', adcode: '440300', coordinates: [114.0579, 22.5431] },
  { id: '440400', name: '珠海', province: '广东省', adcode: '440400', coordinates: [113.5767, 22.2707] },
  { id: '440500', name: '汕头', province: '广东省', adcode: '440500', coordinates: [116.6822, 23.3541] },
  { id: '440600', name: '佛山', province: '广东省', adcode: '440600', coordinates: [113.1219, 23.0218] },
  { id: '440700', name: '江门', province: '广东省', adcode: '440700', coordinates: [113.0819, 22.5787] },
  { id: '440800', name: '湛江', province: '广东省', adcode: '440800', coordinates: [110.3594, 21.2707] },
  { id: '441200', name: '肇庆', province: '广东省', adcode: '441200', coordinates: [112.4651, 23.0470] },
  { id: '441300', name: '惠州', province: '广东省', adcode: '441300', coordinates: [114.4168, 23.1118] },
  { id: '441400', name: '梅州', province: '广东省', adcode: '441400', coordinates: [116.1222, 24.2886] },
  { id: '441900', name: '东莞', province: '广东省', adcode: '441900', coordinates: [113.7518, 23.0205] },
  { id: '442000', name: '中山', province: '广东省', adcode: '442000', coordinates: [113.3824, 22.5211] },

  // 山东省
  { id: '370100', name: '济南', province: '山东省', adcode: '370100', coordinates: [117.0009, 36.6758] },
  { id: '370200', name: '青岛', province: '山东省', adcode: '370200', coordinates: [120.3826, 36.0671] },
  { id: '370300', name: '淄博', province: '山东省', adcode: '370300', coordinates: [118.0550, 36.8131] },
  { id: '370500', name: '东营', province: '山东省', adcode: '370500', coordinates: [118.6746, 37.4337] },
  { id: '370600', name: '烟台', province: '山东省', adcode: '370600', coordinates: [121.4479, 37.4638] },
  { id: '370700', name: '潍坊', province: '山东省', adcode: '370700', coordinates: [119.1618, 36.7069] },
  { id: '370800', name: '济宁', province: '山东省', adcode: '370800', coordinates: [116.5871, 35.4149] },
  { id: '370900', name: '泰安', province: '山东省', adcode: '370900', coordinates: [117.0876, 36.2000] },
  { id: '371000', name: '威海', province: '山东省', adcode: '371000', coordinates: [122.1204, 37.5131] },
  { id: '371300', name: '临沂', province: '山东省', adcode: '371300', coordinates: [118.3564, 35.1047] },

  // 河南省
  { id: '410100', name: '郑州', province: '河南省', adcode: '410100', coordinates: [113.6254, 34.7466] },
  { id: '410200', name: '开封', province: '河南省', adcode: '410200', coordinates: [114.3073, 34.7973] },
  { id: '410300', name: '洛阳', province: '河南省', adcode: '410300', coordinates: [112.4540, 34.6197] },
  { id: '410400', name: '平顶山', province: '河南省', adcode: '410400', coordinates: [113.1927, 33.7661] },
  { id: '410500', name: '安阳', province: '河南省', adcode: '410500', coordinates: [114.3931, 36.0977] },
  { id: '410700', name: '新乡', province: '河南省', adcode: '410700', coordinates: [113.9268, 35.3030] },
  { id: '411000', name: '许昌', province: '河南省', adcode: '411000', coordinates: [113.8526, 34.0358] },
  { id: '411300', name: '南阳', province: '河南省', adcode: '411300', coordinates: [112.5283, 32.9907] },

  // 四川省
  { id: '510100', name: '成都', province: '四川省', adcode: '510100', coordinates: [104.0665, 30.5728] },
  { id: '510300', name: '自贡', province: '四川省', adcode: '510300', coordinates: [104.7784, 29.3392] },
  { id: '510400', name: '攀枝花', province: '四川省', adcode: '510400', coordinates: [101.7186, 26.5824] },
  { id: '510700', name: '绵阳', province: '四川省', adcode: '510700', coordinates: [104.6791, 31.4675] },
  { id: '510900', name: '遂宁', province: '四川省', adcode: '510900', coordinates: [105.5929, 30.5328] },
  { id: '511000', name: '内江', province: '四川省', adcode: '511000', coordinates: [105.0584, 29.5802] },
  { id: '511100', name: '乐山', province: '四川省', adcode: '511100', coordinates: [103.7656, 29.5521] },
  { id: '511300', name: '南充', province: '四川省', adcode: '511300', coordinates: [106.1107, 30.8378] },
  { id: '511500', name: '宜宾', province: '四川省', adcode: '511500', coordinates: [104.6433, 28.7518] },

  // 湖北省
  { id: '420100', name: '武汉', province: '湖北省', adcode: '420100', coordinates: [114.3054, 30.5931] },
  { id: '420200', name: '黄石', province: '湖北省', adcode: '420200', coordinates: [115.0385, 30.1995] },
  { id: '420300', name: '十堰', province: '湖北省', adcode: '420300', coordinates: [110.7989, 32.6292] },
  { id: '420500', name: '宜昌', province: '湖北省', adcode: '420500', coordinates: [111.2864, 30.6919] },
  { id: '420600', name: '襄阳', province: '湖北省', adcode: '420600', coordinates: [112.1224, 32.0090] },
  { id: '420700', name: '鄂州', province: '湖北省', adcode: '420700', coordinates: [114.8949, 30.3911] },
  { id: '421000', name: '荆州', province: '湖北省', adcode: '421000', coordinates: [112.2407, 30.3348] },

  // 湖南省
  { id: '430100', name: '长沙', province: '湖南省', adcode: '430100', coordinates: [112.9388, 28.2282] },
  { id: '430200', name: '株洲', province: '湖南省', adcode: '430200', coordinates: [113.1340, 27.8276] },
  { id: '430300', name: '湘潭', province: '湖南省', adcode: '430300', coordinates: [112.9440, 27.8297] },
  { id: '430400', name: '衡阳', province: '湖南省', adcode: '430400', coordinates: [112.5720, 26.8932] },
  { id: '430600', name: '岳阳', province: '湖南省', adcode: '430600', coordinates: [113.1292, 29.3570] },
  { id: '430700', name: '常德', province: '湖南省', adcode: '430700', coordinates: [111.6985, 29.0317] },
  { id: '430800', name: '张家界', province: '湖南省', adcode: '430800', coordinates: [110.4789, 29.1170] },

  // 福建省
  { id: '350100', name: '福州', province: '福建省', adcode: '350100', coordinates: [119.2965, 26.0745] },
  { id: '350200', name: '厦门', province: '福建省', adcode: '350200', coordinates: [118.0894, 24.4798] },
  { id: '350300', name: '莆田', province: '福建省', adcode: '350300', coordinates: [119.0077, 25.4540] },
  { id: '350400', name: '三明', province: '福建省', adcode: '350400', coordinates: [117.6387, 26.2634] },
  { id: '350500', name: '泉州', province: '福建省', adcode: '350500', coordinates: [118.6759, 24.8741] },
  { id: '350600', name: '漳州', province: '福建省', adcode: '350600', coordinates: [117.6475, 24.5130] },
  { id: '350700', name: '南平', province: '福建省', adcode: '350700', coordinates: [118.1204, 27.3318] },
  { id: '350800', name: '龙岩', province: '福建省', adcode: '350800', coordinates: [117.0175, 25.0750] },

  // 安徽省
  { id: '340100', name: '合肥', province: '安徽省', adcode: '340100', coordinates: [117.2272, 31.8206] },
  { id: '340200', name: '芜湖', province: '安徽省', adcode: '340200', coordinates: [118.4331, 31.3525] },
  { id: '340300', name: '蚌埠', province: '安徽省', adcode: '340300', coordinates: [117.3897, 32.9163] },
  { id: '340400', name: '淮南', province: '安徽省', adcode: '340400', coordinates: [116.9998, 32.6255] },
  { id: '340800', name: '安庆', province: '安徽省', adcode: '340800', coordinates: [117.0626, 30.5430] },
  { id: '341000', name: '黄山', province: '安徽省', adcode: '341000', coordinates: [118.3377, 29.7147] },

  // 河北省
  { id: '130100', name: '石家庄', province: '河北省', adcode: '130100', coordinates: [114.5149, 38.0428] },
  { id: '130200', name: '唐山', province: '河北省', adcode: '130200', coordinates: [118.1802, 39.6305] },
  { id: '130300', name: '秦皇岛', province: '河北省', adcode: '130300', coordinates: [119.6005, 39.9354] },
  { id: '130400', name: '邯郸', province: '河北省', adcode: '130400', coordinates: [114.5390, 36.6256] },
  { id: '130600', name: '保定', province: '河北省', adcode: '130600', coordinates: [115.4648, 38.8739] },
  { id: '130700', name: '张家口', province: '河北省', adcode: '130700', coordinates: [114.8863, 40.7686] },

  // 辽宁省
  { id: '210100', name: '沈阳', province: '辽宁省', adcode: '210100', coordinates: [123.4315, 41.8057] },
  { id: '210200', name: '大连', province: '辽宁省', adcode: '210200', coordinates: [121.6147, 38.9140] },
  { id: '210300', name: '鞍山', province: '辽宁省', adcode: '210300', coordinates: [122.9946, 41.1078] },
  { id: '210400', name: '抚顺', province: '辽宁省', adcode: '210400', coordinates: [123.9572, 41.8809] },
  { id: '210600', name: '丹东', province: '辽宁省', adcode: '210600', coordinates: [124.3547, 40.0005] },
  { id: '210700', name: '锦州', province: '辽宁省', adcode: '210700', coordinates: [121.1270, 41.0951] },

  // 陕西省
  { id: '610100', name: '西安', province: '陕西省', adcode: '610100', coordinates: [108.9402, 34.3416] },
  { id: '610300', name: '宝鸡', province: '陕西省', adcode: '610300', coordinates: [107.2377, 34.3620] },
  { id: '610400', name: '咸阳', province: '陕西省', adcode: '610400', coordinates: [108.7091, 34.3293] },
  { id: '610600', name: '延安', province: '陕西省', adcode: '610600', coordinates: [109.4896, 36.5853] },
  { id: '610700', name: '汉中', province: '陕西省', adcode: '610700', coordinates: [107.0230, 33.0666] },

  // 黑龙江省
  { id: '230100', name: '哈尔滨', province: '黑龙江省', adcode: '230100', coordinates: [126.6424, 45.7567] },
  { id: '230200', name: '齐齐哈尔', province: '黑龙江省', adcode: '230200', coordinates: [123.9580, 47.3543] },
  { id: '230600', name: '大庆', province: '黑龙江省', adcode: '230600', coordinates: [125.1046, 46.5893] },
  { id: '231000', name: '牡丹江', province: '黑龙江省', adcode: '231000', coordinates: [129.6324, 44.5527] },

  // 吉林省
  { id: '220100', name: '长春', province: '吉林省', adcode: '220100', coordinates: [125.3235, 43.8171] },
  { id: '220200', name: '吉林', province: '吉林省', adcode: '220200', coordinates: [126.5494, 43.8378] },
  { id: '222400', name: '延边', province: '吉林省', adcode: '222400', coordinates: [129.5087, 42.8912] },

  // 云南省
  { id: '530100', name: '昆明', province: '云南省', adcode: '530100', coordinates: [102.8329, 24.8801] },
  { id: '530300', name: '曲靖', province: '云南省', adcode: '530300', coordinates: [103.7962, 25.4900] },
  { id: '530400', name: '玉溪', province: '云南省', adcode: '530400', coordinates: [102.5465, 24.3519] },
  { id: '532900', name: '大理', province: '云南省', adcode: '532900', coordinates: [100.2676, 25.6065] },
  { id: '533100', name: '丽江', province: '云南省', adcode: '533100', coordinates: [100.2271, 26.8565] },
  { id: '532800', name: '西双版纳', province: '云南省', adcode: '532800', coordinates: [100.7974, 22.0088] },

  // 贵州省
  { id: '520100', name: '贵阳', province: '贵州省', adcode: '520100', coordinates: [106.6302, 26.6477] },
  { id: '520200', name: '六盘水', province: '贵州省', adcode: '520200', coordinates: [104.8302, 26.5934] },
  { id: '520300', name: '遵义', province: '贵州省', adcode: '520300', coordinates: [106.9274, 27.7257] },
  { id: '522600', name: '黔东南', province: '贵州省', adcode: '522600', coordinates: [107.9824, 26.5834] },

  // 广西壮族自治区
  { id: '450100', name: '南宁', province: '广西壮族自治区', adcode: '450100', coordinates: [108.3665, 22.8170] },
  { id: '450200', name: '柳州', province: '广西壮族自治区', adcode: '450200', coordinates: [109.4155, 24.3255] },
  { id: '450300', name: '桂林', province: '广西壮族自治区', adcode: '450300', coordinates: [110.2900, 25.2736] },
  { id: '450500', name: '北海', province: '广西壮族自治区', adcode: '450500', coordinates: [109.1202, 21.4811] },

  // 江西省
  { id: '360100', name: '南昌', province: '江西省', adcode: '360100', coordinates: [115.8579, 28.6820] },
  { id: '360200', name: '景德镇', province: '江西省', adcode: '360200', coordinates: [117.1785, 29.2688] },
  { id: '360400', name: '九江', province: '江西省', adcode: '360400', coordinates: [116.0019, 29.7051] },
  { id: '360700', name: '赣州', province: '江西省', adcode: '360700', coordinates: [114.9344, 25.8318] },
  { id: '361100', name: '上饶', province: '江西省', adcode: '361100', coordinates: [117.9434, 28.4546] },

  // 山西省
  { id: '140100', name: '太原', province: '山西省', adcode: '140100', coordinates: [112.5489, 37.8706] },
  { id: '140200', name: '大同', province: '山西省', adcode: '140200', coordinates: [113.3000, 40.0768] },
  { id: '140500', name: '晋城', province: '山西省', adcode: '140500', coordinates: [112.8518, 35.4904] },
  { id: '141000', name: '临汾', province: '山西省', adcode: '141000', coordinates: [111.5192, 36.0880] },

  // 甘肃省
  { id: '620100', name: '兰州', province: '甘肃省', adcode: '620100', coordinates: [103.8343, 36.0611] },
  { id: '620300', name: '金昌', province: '甘肃省', adcode: '620300', coordinates: [102.1880, 38.5201] },
  { id: '620700', name: '张掖', province: '甘肃省', adcode: '620700', coordinates: [100.4498, 38.9259] },
  { id: '621000', name: '酒泉', province: '甘肃省', adcode: '621000', coordinates: [98.4940, 39.7324] },

  // 内蒙古自治区
  { id: '150100', name: '呼和浩特', province: '内蒙古自治区', adcode: '150100', coordinates: [111.7490, 40.8424] },
  { id: '150200', name: '包头', province: '内蒙古自治区', adcode: '150200', coordinates: [109.8403, 40.6582] },
  { id: '150400', name: '赤峰', province: '内蒙古自治区', adcode: '150400', coordinates: [118.8889, 42.2586] },
  { id: '152500', name: '呼伦贝尔', province: '内蒙古自治区', adcode: '152500', coordinates: [119.7658, 49.2116] },

  // 新疆维吾尔自治区
  { id: '650100', name: '乌鲁木齐', province: '新疆维吾尔自治区', adcode: '650100', coordinates: [87.6168, 43.8256] },
  { id: '652900', name: '喀什', province: '新疆维吾尔自治区', adcode: '652900', coordinates: [75.9897, 39.4704] },
  { id: '654000', name: '伊犁', province: '新疆维吾尔自治区', adcode: '654000', coordinates: [81.3241, 43.9168] },

  // 西藏自治区
  { id: '540100', name: '拉萨', province: '西藏自治区', adcode: '540100', coordinates: [91.1119, 29.6625] },
  { id: '540200', name: '日喀则', province: '西藏自治区', adcode: '540200', coordinates: [88.8812, 29.2669] },
  { id: '542600', name: '林芝', province: '西藏自治区', adcode: '542600', coordinates: [94.3615, 29.6490] },

  // 青海省
  { id: '630100', name: '西宁', province: '青海省', adcode: '630100', coordinates: [101.7782, 36.6171] },
  { id: '632800', name: '海西', province: '青海省', adcode: '632800', coordinates: [97.3708, 37.3771] },

  // 宁夏回族自治区
  { id: '640100', name: '银川', province: '宁夏回族自治区', adcode: '640100', coordinates: [106.2309, 38.4872] },
  { id: '640200', name: '中卫', province: '宁夏回族自治区', adcode: '640200', coordinates: [105.1967, 37.5003] },

  // 海南省
  { id: '460100', name: '海口', province: '海南省', adcode: '460100', coordinates: [110.1983, 20.0440] },
  { id: '460200', name: '三亚', province: '海南省', adcode: '460200', coordinates: [109.5122, 18.2528] },
  { id: '469000', name: '三沙', province: '海南省', adcode: '469000', coordinates: [112.3336, 16.8310] },

  // 台湾省
  { id: '710100', name: '台北', province: '台湾省', adcode: '710100', coordinates: [121.5654, 25.0330] },
  { id: '710200', name: '高雄', province: '台湾省', adcode: '710200', coordinates: [120.3119, 22.6208] },
  { id: '710300', name: '台中', province: '台湾省', adcode: '710300', coordinates: [120.6478, 24.1630] },

  // 香港特别行政区
  { id: '810000', name: '香港', province: '香港特别行政区', adcode: '810000', coordinates: [114.1734, 22.3070] },

  // 澳门特别行政区
  { id: '820000', name: '澳门', province: '澳门特别行政区', adcode: '820000', coordinates: [113.5491, 22.1987] },
];
