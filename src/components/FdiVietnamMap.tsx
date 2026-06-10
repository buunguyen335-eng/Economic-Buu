import React, { useState } from 'react';
import { FDI_ZONES, FDI_SECTOR_DISTRIBUTION } from '../data';
import { FdiZone } from '../types';
import { Landmark, TrendingUp, Compass, Award, ExternalLink } from 'lucide-react';

export default function FdiVietnamMap() {
  const [selectedZone, setSelectedZone] = useState<FdiZone | null>(FDI_ZONES[0]);
  const [hoveredZone, setHoveredZone] = useState<FdiZone | null>(null);

  // Total sum of FDI values for all regions
  const totalFdiUSD = FDI_ZONES.reduce((acc, curr) => acc + curr.fdiValueUSD, 0);

  return (
    <div className="bg-[#0A0A0A] border border-[#1E293B] rounded p-5 relative overflow-hidden" id="fdi-vietnam-module">
      <div className="absolute top-0 left-0 w-32 h-32 bg-[#00FFFF]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#10B981]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 pb-4 border-b border-[#1E293B]">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00FFFF] animate-pulse" />
            <h3 className="font-sans font-bold text-base text-[#E2E8F0] tracking-tight hover:text-[#00FFFF] transition-colors">
              LUỒNG FDI QUY KHÁC BIỆT & CẤU TRÚC SẢN XUẤT
            </h3>
          </div>
          <p className="text-xs text-[#94A3B8] mt-1">
            Bản đồ nhiệt dòng vốn đầu tư trực tiếp nước ngoài & đóng góp ngành trọng điểm
          </p>
        </div>
        <div className="mt-2 sm:mt-0 px-3 py-1.5 rounded bg-[#00FFFF]/5 border border-[#00FFFF]/20 font-mono text-[11px] text-[#00FFFF]">
          Tổng vốn thu hút: <span className="font-semibold text-white">${totalFdiUSD.toFixed(1)}B USD</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[400px]">
        {/* Left column: Stylized Vietnam map (SVG representation) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center bg-black/20 border border-[#1E293B]/50 p-4 rounded relative select-none min-h-[320px]">
          <div className="absolute top-2 left-3 font-mono text-[10px] text-[#475569]">
            [MÔ HÌNH VÙNG GRADIENT 3D QUỐC GIA]
          </div>
          
          <div className="w-full max-w-[220px] h-[340px] relative flex justify-center">
            {/* Real SVG stylized Cartogram S-shape of Vietnam */}
            <svg 
              viewBox="0 0 160 300" 
              className="w-full h-full filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.95)]"
            >
              <defs>
                {/* Metallic neon gradients for each zone */}
                <linearGradient id="northGradient" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#00FFFF" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#1E293B" stopOpacity="0.45" />
                </linearGradient>
                <linearGradient id="centralGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#059669" stopOpacity="0.4" />
                </linearGradient>
                <linearGradient id="southGradient" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#78350F" stopOpacity="0.45" />
                </linearGradient>

                <filter id="glowCyan" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Background faint mesh/lines for visual high-tech style */}
              <line x1="80" y1="10" x2="80" y2="290" stroke="rgba(255,255,255,0.02)" strokeDasharray="4 4" />
              <line x1="10" y1="150" x2="150" y2="150" stroke="rgba(255,255,255,0.02)" strokeDasharray="4 4" />

              {/* NORTH REGION - Hexagon blocks or organic paths representing the mountainous/industrial North */}
              <path
                id="north"
                d="M 68 20 L 110 24 L 115 50 L 98 72 L 78 78 L 52 75 L 42 48 L 55 25 Z"
                fill="url(#northGradient)"
                stroke={selectedZone?.id === 'north' || hoveredZone?.id === 'north' ? '#e2e8f0' : 'rgba(0, 255, 255, 0.4)'}
                strokeWidth={selectedZone?.id === 'north' ? '2' : '1'}
                className="transition-all duration-300 cursor-pointer hover:opacity-100"
                opacity={selectedZone && selectedZone.id !== 'north' ? 0.75 : 1}
                onClick={() => setSelectedZone(FDI_ZONES[0])}
                onMouseEnter={() => setHoveredZone(FDI_ZONES[0])}
                onMouseLeave={() => setHoveredZone(null)}
                style={selectedZone?.id === 'north' ? { filter: 'url(#glowCyan)' } : {}}
              />
              <text x="76" y="46" fill="#ffffff" fontSize="9" fontWeight="bold" fontFamily="var(--font-sans)" pointerEvents="none" className="select-none tracking-wider opacity-90">K-PHÍA BẮC</text>

              {/* CENTRAL REGION - Narrow path representing Central Vietnam */}
              <path
                id="central"
                d="M 98 74 L 111 82 L 126 100 L 135 125 L 124 148 L 108 152 L 100 128 L 82 85 Z"
                fill="url(#centralGradient)"
                stroke={selectedZone?.id === 'central' || hoveredZone?.id === 'central' ? '#e2e8f0' : 'rgba(16, 185, 129, 0.4)'}
                strokeWidth={selectedZone?.id === 'central' ? '2' : '1'}
                className="transition-all duration-300 cursor-pointer hover:opacity-100"
                opacity={selectedZone && selectedZone.id !== 'central' ? 0.75 : 1}
                onClick={() => setSelectedZone(FDI_ZONES[1])}
                onMouseEnter={() => setHoveredZone(FDI_ZONES[1])}
                onMouseLeave={() => setHoveredZone(null)}
                style={selectedZone?.id === 'central' ? { filter: 'url(#glowCyan)' } : {}}
              />
              <text x="110" y="115" fill="#ffffff" fontSize="9" fontWeight="bold" fontFamily="var(--font-sans)" pointerEvents="none" className="select-none tracking-wider opacity-90">K-TRUNG</text>

              {/* SOUTH REGION - Delta and southern industrial plains */}
              <path
                id="south"
                d="M 124 150 L 132 178 L 118 208 L 102 232 L 80 252 L 58 268 L 38 274 L 30 250 L 45 220 L 72 195 L 94 172 L 106 156 Z"
                fill="url(#southGradient)"
                stroke={selectedZone?.id === 'south' || hoveredZone?.id === 'south' ? '#e2e8f0' : 'rgba(245, 158, 11, 0.4)'}
                strokeWidth={selectedZone?.id === 'south' ? '2' : '1'}
                className="transition-all duration-300 cursor-pointer hover:opacity-100"
                opacity={selectedZone && selectedZone.id !== 'south' ? 0.75 : 1}
                onClick={() => setSelectedZone(FDI_ZONES[2])}
                onMouseEnter={() => setHoveredZone(FDI_ZONES[2])}
                onMouseLeave={() => setHoveredZone(null)}
                style={selectedZone?.id === 'south' ? { filter: 'url(#glowCyan)' } : {}}
              />
              <text x="68" y="222" fill="#ffffff" fontSize="9" fontWeight="bold" fontFamily="var(--font-sans)" pointerEvents="none" className="select-none tracking-wider opacity-90">K-PHÍA NAM</text>

              {/* Paracel Islands (Hoàng Sa) stylized indicator */}
              <g transform="translate(142, 92)" className="opacity-70 pointer-events-none">
                <circle cx="0" cy="0" r="3" fill="#10B981" />
                <circle cx="5" cy="4" r="2" fill="#10B981" />
                <circle cx="-3" cy="8" r="2.5" fill="#10B981" />
                <text x="-2" y="-5" fill="rgba(255,255,255,0.4)" fontSize="6" fontFamily="var(--font-mono)">Hoàng Sa (VN)</text>
              </g>

              {/* Spratly Islands (Trường Sa) stylized indicator */}
              <g transform="translate(125, 230)" className="opacity-70 pointer-events-none">
                <circle cx="0" cy="0" r="2.5" fill="#F59E0B" />
                <circle cx="10" cy="12" r="3" fill="#F59E0B" />
                <circle cx="4" cy="18" r="2" fill="#F59E0B" />
                <circle cx="-12" cy="10" r="2" fill="#F59E0B" />
                <text x="15" y="-2" fill="rgba(255,255,255,0.4)" fontSize="6" fontFamily="var(--font-mono)" textAnchor="start">Trường Sa (VN)</text>
              </g>
            </svg>
          </div>

          <div className="mt-3 flex space-x-2 text-[10px] text-[#64748B] text-center font-mono">
            <span>💡 Nhấn vào phân vùng bản đồ để lọc chi tiết FDI vùng</span>
          </div>
        </div>

        {/* Right column: FDI details or sectoral stacked bar */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            {/* Regional specifics panel */}
            {selectedZone ? (
              <div className="bg-black/30 border border-[#1E293B] rounded p-4 mb-5 transition-all duration-300">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded" 
                      style={{ backgroundColor: selectedZone.color }}
                    />
                    <h4 className="font-sans font-bold text-sm text-white uppercase tracking-wider">
                      {selectedZone.name}
                    </h4>
                  </div>
                  <div className="font-mono text-xs text-[#94A3B8]">
                    Dự án hoạt động: <span className="text-white font-bold">{selectedZone.projectCount}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-[#050505]/60 p-3 border border-[#1E293B]/80 rounded">
                    <span className="text-[10px] font-mono text-[#64748B] block uppercase">Thu hút FDI Luỹ kế</span>
                    <span className="text-lg font-mono font-bold text-white tracking-tight">
                      ${selectedZone.fdiValueUSD.toFixed(1)}B USD
                    </span>
                    <span className="text-[9px] font-mono text-[#10B981] block mt-0.5">
                      Đạt {((selectedZone.fdiValueUSD / totalFdiUSD) * 100).toFixed(1)}% tỷ trọng cả nước
                    </span>
                  </div>
                  <div className="bg-[#050505]/60 p-3 border border-[#1E293B]/80 rounded flex flex-col justify-center">
                    <span className="text-[10px] font-mono text-[#64748B] block uppercase">Ngành đầu tàu</span>
                    <span className="text-xs font-semibold text-[#E2E8F0] truncate mt-1">
                      {selectedZone.topSectors[0].sector}
                    </span>
                    <span className="text-[10px] font-mono text-[#00FFFF]">
                      Vốn: ${selectedZone.topSectors[0].value.toFixed(1)}B USD
                    </span>
                  </div>
                </div>

                {/* Sub sectors stacked bar for this specific region */}
                <div>
                  <h5 className="text-[11px] font-mono text-[#94A3B8] mb-2 uppercase tracking-wide">
                    Phân bổ cơ cấu FDI Theo ngành vùng
                  </h5>
                  <div className="space-y-2">
                    {selectedZone.topSectors.map((sector, idx) => {
                      const share = (sector.value / selectedZone.fdiValueUSD) * 100;
                      return (
                        <div key={idx} className="space-y-1">
                          <div className="flex justify-between text-[11px]">
                            <span className="text-[#94A3B8] font-medium">{sector.sector}</span>
                            <span className="font-mono text-[#64748B]">
                              ${sector.value.toFixed(1)}B ({share.toFixed(1)}%)
                            </span>
                          </div>
                          <div className="h-1.5 w-full bg-[#050505] rounded-full overflow-hidden">
                            <div 
                              className="h-full rounded-full transition-all duration-500"
                              style={{ 
                                width: `${share}%`, 
                                backgroundColor: selectedZone.color,
                                boxShadow: `0 0 8px ${selectedZone.color}60`
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-32 flex items-center justify-center text-xs text-[#64748B] italic border border-dashed border-[#1E293B] rounded mb-5">
                Rê chuột hoặc nhấp vào bản đồ để hiển thị chi tiết vùng
              </div>
            )}

            {/* Nationwide general FDI sectoral stacked bar */}
            <div className="bg-black/20 border border-[#1E293B]/60 rounded p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-[#94A3B8] tracking-wide uppercase border-l-2 border-[#00FFFF] pl-2">
                  TỶ TRỌNG CƠ CẤU FDI CẢ NƯỚC THEO LĨNH VỰC KHÁC BIỆT
                </span>
                <span className="text-[10px] font-mono text-[#64748B]">2026/YTD</span>
              </div>

              {/* Stacked Horizontal Bar */}
              <div className="h-4 w-full bg-[#050505] rounded overflow-hidden flex mb-4 border border-[#1E293B]">
                {FDI_SECTOR_DISTRIBUTION.map((item, idx) => (
                  <div
                    key={idx}
                    style={{ width: `${item.share}%`, backgroundColor: item.color }}
                    className="h-full relative group transition-all duration-300 hover:brightness-110"
                    title={`${item.industry}: $${item.valueUSD}B (${item.share}%)`}
                  />
                ))}
              </div>

              {/* Stacked Horizontal Legend */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {FDI_SECTOR_DISTRIBUTION.map((item, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <div className="flex items-center space-x-1.5">
                      <span 
                        className="w-2 h-2 rounded-full shrink-0" 
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-[10px] text-[#94A3B8] font-semibold truncate" title={item.industry}>
                        {item.industry}
                      </span>
                    </div>
                    <div className="font-mono text-[10px] text-[#94A3B8] pl-3.5">
                      {item.share}% <span className="text-[#475569]">(${item.valueUSD}B)</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-[11px] text-[#94A3B8] bg-black/30 p-2.5 rounded border border-[#1E293B]">
            <span className="flex items-center space-x-1">
              <Compass className="w-3.5 h-3.5 text-[#00FFFF]" />
              <span>Chuyển dịch FDI có dấu hiệu định hướng dòng vốn cao cấp thế hệ mới.</span>
            </span>
            <span className="text-[#00FFFF] font-mono hover:underline cursor-pointer flex items-center space-x-0.5 select-none text-[10px]">
              <span>Tải Báo Cáo</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
