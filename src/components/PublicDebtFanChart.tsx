import React, { useState } from 'react';
import { DEBT_FORECAST_DATA, DEBT_BREAKDOWN } from '../data';
import { PublicDebtForecastSegment, DebtBreakdownItem } from '../types';
import { Landmark, TrendingUp, HelpCircle, ChevronRight, Activity, Percent } from 'lucide-react';

export default function PublicDebtFanChart() {
  const [selectedYearIndex, setSelectedYearIndex] = useState<number>(2); // Default to year 2026 index

  const activeSegment = DEBT_FORECAST_DATA[selectedYearIndex];

  // Map years to horizontal X space, rate values to vertical Y space
  const width = 420;
  const height = 180;
  const marginX = 40;
  const marginY = 20;

  const minRate = 2.0;
  const maxRate = 8.0;

  const getX = (index: number) => {
    return marginX + (index / (DEBT_FORECAST_DATA.length - 1)) * (width - 2 * marginX);
  };

  const getY = (rate: number) => {
    return height - marginY - ((rate - minRate) / (maxRate - minRate)) * (height - 2 * marginY);
  };

  // Build SVG polygon points for channels
  const buildAreaPoints = (
    highKey: keyof PublicDebtForecastSegment,
    lowKey: keyof PublicDebtForecastSegment
  ) => {
    const topPoints: string[] = [];
    const bottomPoints: string[] = [];

    DEBT_FORECAST_DATA.forEach((seg, idx) => {
      const x = getX(idx);
      topPoints.push(`${x},${getY(Number(seg[highKey]))}`);
      // Unshift to draw continuous loop clockwise
      bottomPoints.unshift(`${x},${getY(Number(seg[lowKey]))}`);
    });

    return [...topPoints, ...bottomPoints].join(' ');
  };

  const p90Points = buildAreaPoints('p90High', 'p90Low');
  const p75Points = buildAreaPoints('p75High', 'p75Low');
  const p50Points = buildAreaPoints('p50High', 'p50Low');

  // Total debt value calculation
  const totalDebtVND = DEBT_BREAKDOWN.reduce((acc, curr) => acc + curr.amountVND, 0);

  return (
    <div className="bg-[#0A0A0A] border border-[#1E293B] rounded p-5 relative overflow-hidden" id="debt-forecasting-module">
      <div className="absolute top-0 left-0 w-32 h-32 bg-[#F59E0B]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-5 pb-4 border-b border-[#1E293B]">
        <div>
          <div className="flex items-center space-x-2">
            <Landmark className="w-4 h-4 text-[#00FFFF]" />
            <h3 className="font-sans font-bold text-base text-[#E2E8F0] tracking-tight hover:text-[#00FFFF] transition-colors">
              DỰ BÁO LÃI SUẤT NỢ CÔNG VND (FAN CHART CHANNELS)
            </h3>
          </div>
          <p className="text-xs text-[#94A3B8] mt-1">
            Biểu đồ dải xác suất dự báo chi phí nợ trung hạn và các kênh cấu trúc thành phần vốn vay chính phủ
          </p>
        </div>
        <div className="mt-2 sm:mt-0 font-mono text-[10px] text-[#94A3B8] flex items-center space-x-2 bg-black/30 p-1.5 rounded border border-[#1E293B]">
          <Activity className="w-3.5 h-3.5 text-[#00FFFF] animate-pulse" />
          <span>Mô hình Monte-Carlo v5.1</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Side: Custom Fan Chart SVG */}
        <div className="lg:col-span-7 bg-black/20 border border-[#1E293B]/40 p-4 rounded flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono text-[#64748B] uppercase block">Dải dự báo dải suất nợ công tương lai</span>
              <div className="flex items-center space-x-2 text-[10px] font-mono text-[#94A3B8]">
                <span className="inline-block w-2.5 h-1.5 bg-[#00FFFF]/20 rounded-sm" /> <span>90% CB</span>
                <span className="inline-block w-2.5 h-1.5 bg-[#00FFFF]/35 rounded-sm ml-1" /> <span>75% CB</span>
                <span className="inline-block w-2.5 h-1.5 bg-[#00FFFF]/50 rounded-sm ml-1" /> <span>50% CB</span>
              </div>
            </div>

            {/* SVG Canvas Area */}
            <div className="w-full h-[180px] bg-[#050505] rounded border border-[#1E293B] relative">
              <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
                {/* Horizontal grid dashed levels */}
                {[2, 4, 6, 8].map((rate) => (
                  <g key={rate}>
                    <line
                      x1={marginX}
                      y1={getY(rate)}
                      x2={width - marginX}
                      y2={getY(rate)}
                      stroke="rgba(255,255,255,0.02)"
                      strokeDasharray="3 3"
                    />
                    <text
                      x={marginX - 10}
                      y={getY(rate) + 3}
                      fill="rgba(255,255,255,0.3)"
                      fontSize="8"
                      fontFamily="var(--font-mono)"
                      textAnchor="end"
                    >
                      {rate.toFixed(1)}%
                    </text>
                  </g>
                ))}

                {/* Shaded Channel Zones */}
                {/* 90% Confidence Interval */}
                <polygon points={p90Points} fill="rgba(0, 255, 255, 0.12)" />
                {/* 75% Confidence Interval */}
                <polygon points={p75Points} fill="rgba(0, 255, 255, 0.22)" />
                {/* 50% Confidence Interval */}
                <polygon points={p50Points} fill="rgba(0, 255, 255, 0.35)" />

                {/* Base Rate Forecast Line (Mean) */}
                <path
                  d={DEBT_FORECAST_DATA.map((s, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(s.baseRate)}`).join(' ')}
                  fill="none"
                  stroke="#00FFFF"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                />

                {/* Year labels with vertical ticks */}
                {DEBT_FORECAST_DATA.map((seg, idx) => {
                  const x = getX(idx);
                  const isSelected = selectedYearIndex === idx;

                  return (
                    <g key={seg.year}>
                      <line
                        x1={x}
                        y1={marginY}
                        x2={x}
                        y2={height - marginY}
                        stroke={isSelected ? 'rgba(0, 255, 255, 0.35)' : 'rgba(255,255,255,0.02)'}
                        strokeWidth={isSelected ? '1.5' : '1'}
                      />
                      <text
                        x={x}
                        y={height - marginY + 12}
                        fill={isSelected ? '#00FFFF' : 'rgba(255,255,255,0.3)'}
                        fontSize="8.5"
                        fontWeight={isSelected ? 'bold' : 'normal'}
                        fontFamily="var(--font-mono)"
                        textAnchor="middle"
                        className="cursor-pointer select-none hover:fill-[#00FFFF] transition-colors"
                        onClick={() => setSelectedYearIndex(idx)}
                      >
                        {seg.year}
                      </text>

                      {/* Dot indicators */}
                      <circle
                        cx={x}
                        cy={getY(seg.baseRate)}
                        r={isSelected ? '4' : '2.5'}
                        fill={isSelected ? '#ffffff' : '#00FFFF'}
                        stroke="#050505"
                        strokeWidth="1"
                        className="cursor-pointer"
                        onClick={() => setSelectedYearIndex(idx)}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>
            
            <div className="mt-3 text-[10px] font-mono text-[#64748B] text-center uppercase">
              💡 Bấm vào mã Năm (ví dụ: <span className="text-[#00FFFF]">2026, 2028</span>) để lọc dải xác suất lãi suất nợ công
            </div>
          </div>

          {/* Interactive display of active year band parameters */}
          <div className="mt-4 bg-black/30 p-3 rounded border border-[#1E293B] flex justify-between items-center text-xs">
            <div>
              <span className="text-[#64748B] uppercase font-mono text-[9px] block">Năm kiểm thử</span>
              <span className="text-white font-bold text-sm tracking-wide">{activeSegment.year}</span>
            </div>
            <div className="text-center">
              <span className="text-[#64748B] uppercase font-mono text-[9px] block">Dự báo Cơ bản</span>
              <span className="text-[#00FFFF] font-bold font-mono">{activeSegment.baseRate.toFixed(2)}%</span>
            </div>
            <div className="text-center">
              <span className="text-[#64748B] uppercase font-mono text-[9px] block">Khoảng 50% CB</span>
              <span className="text-[#E2E8F0] font-medium font-mono">
                {activeSegment.p50Low.toFixed(2)}% - {activeSegment.p50High.toFixed(2)}%
              </span>
            </div>
            <div className="text-right">
              <span className="text-[#64748B] uppercase font-mono text-[9px] block">Khoảng cực biên (90% CB)</span>
              <span className="text-[#94A3B8] font-medium font-mono">
                {activeSegment.p90Low.toFixed(2)}% - {activeSegment.p90High.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Debt components breakdown */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-[#94A3B8] tracking-wide uppercase border-l-2 border-[#10B981] pl-2">
                CHI TIẾT VÀ TỔNG CƠ CẤU NỢ VND
              </span>
              <span className="text-[10px] font-mono font-bold text-[#F59E0B]">
                Tổng: ~{totalDebtVND.toLocaleString()} Tỷ Tỷ VND
              </span>
            </div>

            {/* List components */}
            <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
              {DEBT_BREAKDOWN.map((item, idx) => (
                <div 
                  key={idx} 
                  className="bg-black/30 p-2.5 rounded border border-[#1E293B] hover:border-[#334155] transition-colors"
                >
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-sans font-semibold text-[#E2E8F0] line-clamp-1">
                      {item.source}
                    </span>
                    <span className="font-mono text-[#00FFFF] font-bold whitespace-nowrap">
                      {item.percentage}%
                    </span>
                  </div>

                  <div className="h-1 bg-[#050505] rounded-full overflow-hidden mb-1.5">
                    <div 
                      className="h-full bg-[#00FFFF] rounded-full" 
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>

                  <div className="flex justify-between items-center text-[10px] font-mono text-[#64748B]">
                    <span>Số dư: <strong className="text-[#94A3B8] font-medium">{item.amountVND.toLocaleString()} TN VND</strong></span>
                    <span>Lãi suất: <strong className="text-[#10B981]/80">{item.costOfDebt}</strong></span>
                    <span>Kỳ hạn bình quân: <strong className="text-[#94A3B8] font-medium">{item.maturityYears} năm</strong></span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 text-[10px] font-mono text-[#64748B] p-2.5 border border-[#1E293B]/60 rounded flex items-center space-x-1.5 bg-black/20">
            <Percent className="w-3.5 h-3.5 text-[#00FFFF] shrink-0" />
            <span>Chỉ số chi phí nợ trung hạn VND duy trì ổn định nhờ dư địa nguồn cung ODA đa phương.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
