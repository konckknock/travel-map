import { useEffect, useRef, useState, useCallback } from 'react';
import * as echarts from 'echarts';
import { loadMapByAdcode, PROVINCE_ADCODE, isMunicipality } from '../data/mapData';
import { PROVINCE_BOUNDS } from '../data/provinceBounds';
import { computeBBox, bboxToGeoConfig } from '../utils/bounds';
import { VISITED_PALETTE, COLORS } from '../utils/colors';
import type { MapLevel, BBox } from '../types';
import './ChinaMap.css';

interface ChinaMapProps {
  onAreaClick: (area: MapLevel) => void;
  onBack: (() => void) | null;
  currentLevel: 'country' | 'province' | 'city' | 'district';
  breadcrumb: MapLevel[];
  visitedCodes: Set<string>;
}

function getProvinceCode(adcode: string): string {
  return adcode.substring(0, 2) + '0000';
}

function getCityCode(adcode: string): string {
  return adcode.substring(0, 4) + '00';
}

let currentAdcodeMap: Map<string, string> | null = null;

export default function ChinaMap({
  onAreaClick, onBack, currentLevel, breadcrumb, visitedCodes,
}: ChinaMapProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mapTitle, setMapTitle] = useState('中国');
  const [chartSize, setChartSize] = useState({ w: 800, h: 600 });

  // Compute auto-zoom config based on visited codes at current level
  const computeGeoZoom = useCallback((adcodeMap: Map<string, string>): { center?: [number, number]; zoom?: number } => {
    if (visitedCodes.size === 0) return {};

    const relevantVisited: string[] = [];

    if (currentLevel === 'country') {
      // At country level: group visited districts by province
      const visitedProvinces = new Set<string>();
      for (const code of visitedCodes) {
        visitedProvinces.add(getProvinceCode(code));
      }

      if (visitedProvinces.size === 1) {
        // Single province → zoom to province bounds
        const pCode = visitedProvinces.values().next().value!;
        const bbox = PROVINCE_BOUNDS[pCode];
        if (bbox) return bboxToGeoConfig(bbox, chartSize.w, chartSize.h);
      }

      // Multiple provinces → compute bbox from province bounds
      const bboxes: BBox[] = [];
      for (const pCode of visitedProvinces) {
        const bbox = PROVINCE_BOUNDS[pCode];
        if (bbox) bboxes.push(bbox);
      }
      if (bboxes.length > 0) {
        const merged: BBox = {
          minLng: Math.min(...bboxes.map(b => b.minLng)),
          maxLng: Math.max(...bboxes.map(b => b.maxLng)),
          minLat: Math.min(...bboxes.map(b => b.minLat)),
          maxLat: Math.max(...bboxes.map(b => b.maxLat)),
        };
        return bboxToGeoConfig(merged, chartSize.w, chartSize.h);
      }
    } else if (currentLevel === 'province' || currentLevel === 'city') {
      // At province/city level: find visited sub-regions that belong to current area
      const currentArea = breadcrumb[breadcrumb.length - 1];
      if (!currentArea) return {};

      const prefix = currentArea.id.substring(0, currentLevel === 'province' ? 2 : 4);
      for (const code of visitedCodes) {
        if (code.startsWith(prefix)) {
          relevantVisited.push(code);
        }
      }

      if (relevantVisited.length > 0) {
        // Use adcodeMap to find names, then get centroids from GeoJSON features
        // Simplified: just use the adcode map to collect visited sub-region names
        // and let ECharts handle it — we can't easily get centroids here
        // Fallback: don't zoom at lower levels for now, or use a province-level zoom
        return {};
      }
    }

    return {};
  }, [visitedCodes, currentLevel, breadcrumb, chartSize]);

  const renderMap = useCallback(async () => {
    if (!chartRef.current) return;

    setLoading(true);
    setError(null);

    try {
      let adcode: string;
      let mapName: string;

      if (currentLevel === 'country') {
        adcode = '100000';
        mapName = 'china';
        setMapTitle('中国');
      } else if (currentLevel === 'district') {
        setLoading(false);
        return;
      } else {
        const area = breadcrumb[breadcrumb.length - 1];
        adcode = PROVINCE_ADCODE[area.name] || area.id;
        mapName = `region_${adcode}`;
        setMapTitle(area.name);
      }

      const result = await loadMapByAdcode(adcode);
      if (!result) {
        setError('地图数据加载失败');
        setLoading(false);
        return;
      }

      currentAdcodeMap = result.adcodeMap;

      echarts.registerMap(mapName, result.geo as never);

      if (!chartInstance.current) {
        chartInstance.current = echarts.init(chartRef.current);
      }

      // Build map data with coordinated colors
      const mapData: { name: string; itemStyle: { areaColor: string } }[] = [];
      if (visitedCodes.size > 0 && currentLevel !== 'district') {
        if (currentLevel === 'country') {
          // Country level: group visited districts by province, assign colors by province
          const provinceVisits = new Map<string, string[]>(); // provinceCode → district names
          for (const code of visitedCodes) {
            const pCode = getProvinceCode(code);
            if (!provinceVisits.has(pCode)) provinceVisits.set(pCode, []);
          }

          // Now map each visited province to a name and assign a color
          let colorIdx = 0;
          for (const pCode of provinceVisits.keys()) {
            // Find province name from adcodeMap or PROVINCE_ADCODE reverse lookup
            let provinceName = '';
            for (const [name, code] of currentAdcodeMap) {
              if (code === pCode) { provinceName = name; break; }
            }
            if (provinceName) {
              mapData.push({
                name: provinceName,
                itemStyle: { areaColor: VISITED_PALETTE[colorIdx % VISITED_PALETTE.length] },
              });
              colorIdx++;
            }
          }
        } else {
          // Province/City level: color each visited sub-region
          const parentArea = breadcrumb[breadcrumb.length - 1];
          const prefix = parentArea?.id.substring(0, currentLevel === 'province' ? 2 : 4) || '';

          // Collect relevant visited codes
          const levelVisited = new Map<string, number>(); // region code → color index
          let colorIdx = 0;

          for (const code of visitedCodes) {
            if (!code.startsWith(prefix)) continue;
            let regionCode: string;
            if (currentLevel === 'province') {
              regionCode = getCityCode(code);
            } else {
              // city level → district
              regionCode = code;
            }

            if (!levelVisited.has(regionCode)) {
              levelVisited.set(regionCode, colorIdx++);
            }
          }

          for (const [rCode, cIdx] of levelVisited) {
            // Find name from adcodeMap
            for (const [name, code] of currentAdcodeMap) {
              if (code === rCode) {
                mapData.push({
                  name,
                  itemStyle: { areaColor: VISITED_PALETTE[cIdx % VISITED_PALETTE.length] },
                });
                break;
              }
            }
          }
        }
      }

      // Compute auto-zoom
      const geoZoom = computeGeoZoom(currentAdcodeMap);

      const option: echarts.EChartsOption = {
        backgroundColor: 'transparent',
        title: {
          text: mapTitle,
          left: 'center',
          top: 16,
          textStyle: {
            fontSize: 22,
            fontWeight: 700,
            color: '#3b3028',
            fontFamily: '"PingFang SC", "Microsoft YaHei", sans-serif',
          },
        },
        tooltip: {
          trigger: 'item',
          backgroundColor: 'rgba(255,253,248,0.97)',
          borderColor: '#d9cfbf',
          borderWidth: 1,
          textStyle: { color: '#3b3028', fontSize: 14 },
          formatter: (params: unknown) => {
            const p = params as { name: string };
            const code = currentAdcodeMap?.get(p.name);
            const visited = code && visitedCodes.has(code);
            if (currentLevel === 'country') {
              // Check if any district in this province is visited
              const provCode = PROVINCE_ADCODE[p.name];
              if (!provCode) return `<strong>${p.name}</strong>`;
              let hasVisited = false;
              for (const vc of visitedCodes) {
                if (getProvinceCode(vc) === provCode) { hasVisited = true; break; }
              }
              return hasVisited ? `<strong>${p.name}</strong> ✨ 已点亮` : `<strong>${p.name}</strong>`;
            }
            return visited ? `<strong>${p.name}</strong> ✨` : `<strong>${p.name}</strong>`;
          },
        },
        series: [
          {
            type: 'map',
            map: mapName,
            roam: true,
            center: geoZoom.center,
            zoom: geoZoom.zoom,
            scaleLimit: { min: 1, max: 8 },
            label: {
              show: true,
              color: '#6b5e4f',
              fontSize: currentLevel === 'country' ? 11 : currentLevel === 'city' ? 10 : 12,
              fontFamily: '"PingFang SC", "Microsoft YaHei", sans-serif',
            },
            emphasis: {
              label: {
                show: true,
                fontSize: 14,
                fontWeight: 'bold',
                color: '#3b3028',
              },
              itemStyle: {
                areaColor: '#d4c4a8',
                shadowBlur: 16,
                shadowColor: 'rgba(0,0,0,0.2)',
                shadowOffsetY: 4,
              },
            },
            itemStyle: {
              areaColor: '#ebe3d5',
              borderColor: '#f5efe4',
              borderWidth: 2,
              shadowBlur: 4,
              shadowColor: 'rgba(0,0,0,0.04)',
            },
            data: mapData.length > 0 ? mapData : undefined,
            selectedMode: false,
          },
        ],
      };

      chartInstance.current.setOption(option, true);

      chartInstance.current.off('click');
      chartInstance.current.on('click', (params: { name?: string }) => {
        if (!params.name) return;

        let nextCode: string | undefined;
        if (currentLevel === 'country') {
          nextCode = PROVINCE_ADCODE[params.name];
        } else {
          nextCode = currentAdcodeMap?.get(params.name);
        }

        if (!nextCode) {
          console.warn('未找到区域代码:', params.name);
          return;
        }

        const nextLevel: MapLevel['level'] =
          currentLevel === 'country'
            ? 'province'
            : currentLevel === 'province'
              ? isMunicipality(nextCode) ? 'district' : 'city'
              : 'district';

        onAreaClick({
          id: nextCode,
          name: params.name,
          level: nextLevel,
          parentId: breadcrumb[breadcrumb.length - 1]?.id,
        });
      });

      // Apply auto-zoom after initial render (slight delay for proper sizing)
      if (geoZoom.center && geoZoom.zoom && geoZoom.zoom > 1) {
        setTimeout(() => {
          chartInstance.current?.setOption({
            series: [{ center: geoZoom.center, zoom: geoZoom.zoom }],
          });
        }, 300);
      }

      setLoading(false);
    } catch (err) {
      console.error('地图渲染失败:', err);
      setError('地图加载失败，请检查网络连接');
      setLoading(false);
    }
  }, [currentLevel, breadcrumb, onAreaClick, visitedCodes, computeGeoZoom]);

  useEffect(() => {
    renderMap();
    const handleResize = () => chartInstance.current?.resize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [renderMap]);

  // Track chart size for auto-zoom calculations
  useEffect(() => {
    if (!chartRef.current) return;
    const observer = new ResizeObserver(entries => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        setChartSize({ w: Math.round(width), h: Math.round(height) });
      }
    });
    observer.observe(chartRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => { chartInstance.current?.dispose(); };
  }, []);

  return (
    <div className="map-container">
      <div className="map-topbar">
        {onBack && (
          <button className="map-back-btn" onClick={onBack}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            返回
          </button>
        )}

        <div className="breadcrumb">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="breadcrumb-icon">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          {breadcrumb.map((item, i) => (
            <span key={item.id} className="breadcrumb-segment">
              {i > 0 && <span className="breadcrumb-arrow">›</span>}
              <span className="breadcrumb-item">{item.name}</span>
            </span>
          ))}
        </div>

        {visitedCodes.size > 0 && (
          <div className="visited-badge" title={`已点亮 ${visitedCodes.size} 个区域`}>
            <span className="visited-dot" />
            {visitedCodes.size}
          </div>
        )}
      </div>

      {loading && (
        <div className="map-loading">
          <div className="loading-spinner" />
          <span>加载中...</span>
        </div>
      )}

      {error && (
        <div className="map-error">
          <div className="error-icon">!</div>
          <p>{error}</p>
          <button onClick={renderMap}>重新加载</button>
        </div>
      )}

      <div ref={chartRef} className="map-chart" style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.4s' }} />
    </div>
  );
}
