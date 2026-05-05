interface CityLegendProps {
  visitedCount: number;
  provinceCount: number;
}

export default function CityLegend({ visitedCount, provinceCount }: CityLegendProps) {
  return (
    <div className="city-legend">
      <div className="city-legend-item">
        <span className="city-legend-dot visited" />
        <span>已点亮 {visitedCount} 个区域</span>
      </div>
      <div className="city-legend-item">
        <span className="city-legend-dot province" />
        <span>覆盖 {provinceCount} 个省份</span>
      </div>
    </div>
  );
}
