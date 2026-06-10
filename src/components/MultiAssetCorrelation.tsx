import React, { useState } from 'react';
import { ASSET_LIST, CORRELATION_MATRIX, MOCK_SCATTER_DATA } from '../data';
import { AssetInfo, CorrelationCell, ScatterPoint } from '../types';
import { Scale, RefreshCw, BarChart2, HelpCircle, TrendingDown, Target, AlertTriangle } from 'lucide-react';

export default function MultiAssetCorrelation() {
  const [selectedRow, setSelectedRow] = useState<string>("stock");
  const [selectedCol, setSelectedCol] = useState<string>("crypto");
  const [hoveredCell, setHoveredCell] = useState<{ r: string; c: string } | null>(null);

  const rowAsset = ASSET_LIST.find(a => a.id === selectedRow) || ASSET_LIST[0];
  const colAsset = ASSET_LIST.find(a => a.id === selectedCol) || ASSET_LIST[1];

  // Find exact correlation value
  const getCorrelation = (rId: string, cId: string): number => {
    const cell = CORRELATION_MATRIX.find(
      c => (c.rowAssetId === rId && c.colAssetId === cId)
    );
    return cell ? cell.value : 0;
  };

  const activeCorrValue = getCorrelation(selectedRow, selectedCol);

  // Get scatter points for selected assets
  const getScatterPoints = (): ScatterPoint[] => {
    const key = `${selectedRow}_${selectedCol}`;
    const reverseKey = `${selectedCol}_${selectedRow}`;
    if (MOCK_SCATTER_DATA[key]) return MOCK_SCATTER_DATA[key];
    if (MOCK_SCATTER_DATA[reverseKey]) {
      // Invert coordinates if reversed to match properly
      return MOCK_SCATTER_DATA[reverseKey].map(p => ({
        x: p.y,
        y: p.x,
        date: p.date,
        isOutlier: p.isOutlier
      }));
    }
    return MOCK_SCATTER_DATA.default;
  };

  const scatterData = getScatterPoints();

  // Helper to color code heatmap cells in premium style
  const getCellBgColor = (val: number) => {
    if (val === 1) return 'rgba(30, 41, 59, 0.9)'; // self relation slate
    if (val > 0) {
      // Green color intensity for positive correlation
      return `rgba(16, 185, 129, ${val * 0.75})`;
    } else {
      // Magenta/Cyan/Orange warm intensity for negative correlation
      return `rgba(236, 72, 153, ${Math.abs(val) * 0.75})`;
    }
  };

  // Convert scatter coords x,y (% -10 to +10) into visual coordinates within 300x220 container
  const mapCoords = (val: number, isX: boolean, width = 280, height = 200) => {
    const margin = 20;
    const minVal = -10;
    const maxVal = 10;
    
    if (isX) {
      return margin + ((val - minVal) / (maxVal - minVal)) * (width - 2 * margin);
    } else {
      return height - margin - ((val - minVal) / (maxVal - minVal)) * (height - 2 * margin);
    }
  };

  return (
    <div className="bg-[#0A0A0A] border border-[#1E293B] rounded p-5 relative overflow-hidden" id="asset-correlation-module">
      <div className="absolute top-0 left-0 w-32 h-32 bg-[#00FFFF]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-5 pb-4 border-b border-[#1E293B]">
        <div>
          <div className="flex items-center space-x-2">
            <Scale className="w-4 h-4 text-[#F59E0B]" />
            <h3 className="font-sans font-bold text-base text-[#E2E8F0] tracking-tight hover:text-[#00FFFF] transition-colors">
              MA TRẬN TƯƠNG QUAN ĐA TÀI SẢN & ĐIỂM DỊ BIỆT SCATTER
            </h3>
          </div>
          <p className="text-xs text-[#94A3B8] mt-1">
            Chỉ số liên hệ lịch sử & Trực quan hoá scatter phân bố hoàn vốn ngày tìm kiếm outlier
          </p>
        </div>
        <div className="mt-2 sm:mt-0 font-mono text-[10px] text-[#64748B] flex items-center space-x-2">
          <span className="w-2.5 h-2.5 bg-[#10B981] rounded-sm inline-block" />
          <span>Tương quan Dương</span>
          <span className="w-2.5 h-2.5 bg-[#E11D48] rounded-sm inline-block ml-2" />
          <span>Tương quan Âm</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Column: Interactive Heatmap Grid */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="p-1 px-2 text-left text-[9px] font-mono text-[#64748B] border border-[#1E293B]">
                      TÀI SẢN
                    </th>
                    {ASSET_LIST.map(asset => (
                      <th 
                        key={asset.id} 
                        className="p-1.5 text-center text-[10px] font-mono text-[#94A3B8] font-bold border border-[#1E293B] min-w-[55px]"
                        title={asset.name}
                      >
                        {asset.ticker}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ASSET_LIST.map((rowAsset) => (
                    <tr key={rowAsset.id} className="transition-colors hover:bg-black/20">
                      <td className="p-2 border border-[#1E293B] text-[10px] font-mono font-medium text-[#94A3B8] whitespace-nowrap">
                        <div className="flex flex-col">
                          <span className="text-white font-semibold">{rowAsset.ticker}</span>
                          <span className="text-[8px] text-[#64748B] truncate max-w-[100px]">{rowAsset.name}</span>
                        </div>
                      </td>
                      {ASSET_LIST.map((colAsset) => {
                        const val = getCorrelation(rowAsset.id, colAsset.id);
                        const isSelected = selectedRow === rowAsset.id && selectedCol === colAsset.id;
                        const isHovered = hoveredCell?.r === rowAsset.id && hoveredCell?.c === colAsset.id;

                        return (
                          <td
                            key={colAsset.id}
                            className="p-1.5 border border-[#1E293B] text-center text-xs font-mono font-bold transition-all cursor-pointer select-none"
                            style={{ 
                              backgroundColor: getCellBgColor(val),
                              boxShadow: isSelected ? 'inset 0 0 0 2px #00FFFF' : 'none'
                            }}
                            onClick={() => {
                              setSelectedRow(rowAsset.id);
                              setSelectedCol(colAsset.id);
                            }}
                            onMouseEnter={() => setHoveredCell({ r: rowAsset.id, c: colAsset.id })}
                            onMouseLeave={() => setHoveredCell(null)}
                          >
                            <span 
                              className={`
                                ${val === 1 ? 'text-[#64748B]' : 'text-white'}
                                ${isHovered ? 'scale-110 inline-block font-extrabold' : ''}
                              `}
                            >
                              {val === 1 ? "1.0" : val > 0 ? `+${val.toFixed(2)}` : val.toFixed(2)}
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="mt-3 p-2 border border-[#1E293B] rounded bg-[#050505]/40 font-mono text-[9px] text-[#64748B]">
              💡 <span className="text-[#94A3B8]">Ấn vào một ô bất kỳ</span> trên bảng ma trận để cập nhật phân phối liên kết tỷ suất sinh lời ngày của cặp tài sản ở biểu đồ Scatter bên phải.
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#1E293B] space-y-2 text-xs">
            <h5 className="font-sans font-bold text-[#E2E8F0] text-xs">THÀNH PHẦN HỆ CHIẾU</h5>
            <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
              <div className="bg-black/30 p-2 rounded border border-[#1E293B]">
                <span className="text-[#64748B] block uppercase">Dòng {rowAsset.ticker}</span>
                <span className="text-white font-semibold">{rowAsset.name}</span>
                <span className="text-[9px] text-[#94A3B8] block">Khối lượng: {rowAsset.dailyVolume}</span>
              </div>
              <div className="bg-black/30 p-2 rounded border border-[#1E293B]">
                <span className="text-[#64748B] block uppercase font-mono">Cột {colAsset.ticker}</span>
                <span className="text-white font-semibold">{colAsset.name}</span>
                <span className="text-[9px] text-[#94A3B8] block">Phân nhóm: {colAsset.category}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Scatter Plot Outlier Detector */}
        <div className="lg:col-span-6 bg-[#050505] border border-[#1E293B] p-4 rounded flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-[10px] font-mono text-[#64748B] uppercase block">Trực quan Scatter Plot lân cận</span>
                <h4 className="text-[#E2E8F0] text-xs font-sans font-bold">
                  Tỷ suất sinh lời: <span className="text-[#F59E0B] font-bold">{rowAsset.ticker}</span> ⇄ <span className="text-[#10B981] font-bold">{colAsset.ticker}</span>
                </h4>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-mono text-[#64748B] block">Hệ số Pearson</span>
                <span className={`text-xs font-mono font-bold ${activeCorrValue >= 0 ? 'text-[#10B981]' : 'text-[#E11D48]'}`}>
                  {activeCorrValue >= 0 ? `+${activeCorrValue.toFixed(2)}` : activeCorrValue.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Scatter coordinate grid */}
            <div className="w-full h-[220px] bg-black/40 rounded border border-[#1E293B] relative">
              <svg viewBox="0 0 300 220" className="w-full h-full overflow-visible">
                {/* Horizontal & Vertical Axis lines */}
                <line 
                  x1={mapCoords(-10, true)} 
                  y1={mapCoords(0, false)} 
                  x2={mapCoords(10, true)} 
                  y2={mapCoords(0, false)} 
                  stroke="rgba(255,255,255,0.12)" 
                />
                <line 
                  x1={mapCoords(0, true)} 
                  y1={mapCoords(-10, false)} 
                  x2={mapCoords(0, true)} 
                  y2={mapCoords(10, false)} 
                  stroke="rgba(255,255,255,0.12)" 
                />

                {/* Sub grid dash borders */}
                <line x1="20" y1="20" x2="280" y2="20" stroke="rgba(255,255,255,0.01)" />
                <line x1="20" y1="200" x2="280" y2="200" stroke="rgba(255,255,255,0.01)" />
                <line x1="20" y1="20" x2="20" y2="200" stroke="rgba(255,255,255,0.01)" />
                <line x1="280" y1="20" x2="280" y2="200" stroke="rgba(255,255,255,0.01)" />

                {/* Axis Labels */}
                <text x="270" y={mapCoords(0, false) - 5} fill="rgba(255,255,255,0.25)" fontSize="7" textAnchor="end" fontFamily="var(--font-mono)">
                  {rowAsset.ticker} (% ngày)
                </text>
                <text x={mapCoords(0, true) + 5} y="30" fill="rgba(255,255,255,0.25)" fontSize="7" textAnchor="start" fontFamily="var(--font-mono)">
                  {colAsset.ticker} (% ngày)
                </text>

                {/* Scatter plot points */}
                {scatterData.map((pt, index) => {
                  const cx = mapCoords(pt.x, true);
                  const cy = mapCoords(pt.y, false);

                  return (
                    <g key={index} className="group cursor-pointer">
                      {pt.isOutlier ? (
                        <>
                          {/* Pulsing ring for outliers */}
                          <circle cx={cx} cy={cy} r="7" fill="none" stroke="#F59E0B" strokeWidth="1" className="animate-ping" style={{ animationDuration: '2s' }} />
                          <circle cx={cx} cy={cy} r="4" fill="#F59E0B" stroke="#ffffff" strokeWidth="1" />
                        </>
                      ) : (
                        <circle cx={cx} cy={cy} r="3" fill="#10B981" fillOpacity="0.75" />
                      )}

                      {/* Micro inline tooltip on hover over nodes */}
                      <title>{`Ngày: ${pt.date}\n${rowAsset.ticker}: ${pt.x >= 0 ? '+' : ''}${pt.x}%\n${colAsset.ticker}: ${pt.y >= 0 ? '+' : ''}${pt.y}%\n${pt.isOutlier ? '⚠️ ĐIỂM DỊ BIỆT CỰC ĐOAN' : 'Bình thường'}`}</title>
                    </g>
                  );
                })}
              </svg>

              {/* Quadrant hints */}
              <div className="absolute top-2 right-2 text-[8px] font-mono text-[#475569] bg-black/60 px-1 rounded uppercase">Q1 (Thuần tăng)</div>
              <div className="absolute bottom-2 left-2 text-[8px] font-mono text-[#475569] bg-black/60 px-1 rounded uppercase">Q3 (Thuần giảm)</div>
            </div>
          </div>

          <div className="mt-4 space-y-2 animate-fadeIn">
            <div className="flex items-start space-x-2 bg-black/40 p-2.5 rounded border border-[#1E293B]">
              <AlertTriangle className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
              <div className="text-[10px] text-[#94A3B8] font-sans leading-relaxed">
                <span className="text-[#F59E0B] font-bold uppercase block">PHÁT HIỆN ĐIỂM DỊ BIỆT (OUTLIERS):</span>
                Các điểm màu vàng nhấp nháy thể hiện sự phá vỡ quy luật tương quan thông thường giữa {rowAsset.ticker} và {colAsset.ticker}, dự báo tín hiệu đảo chiều tiềm năng.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
