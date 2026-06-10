import React, { useState } from 'react';
import { SUPPLY_NODES, SUPPLY_LINKS } from '../data';
import { SChainNode, SChainLink } from '../types';
import { Network, Orbit, Sailboat, Globe, Info } from 'lucide-react';

export default function RegionalSupplyChain() {
  const [selectedNode, setSelectedNode] = useState<SChainNode | null>(SUPPLY_NODES[0]);
  const [hoveredLink, setHoveredLink] = useState<SChainLink | null>(null);

  // Filter links connected to selected/hovered node
  const activeLinks = SUPPLY_LINKS.filter(
    link => link.source === selectedNode?.id || link.target === selectedNode?.id
  );

  return (
    <div className="bg-[#0A0A0A] border border-[#1E293B] rounded p-5 relative overflow-hidden h-full flex flex-col justify-between" id="supply-chain-module">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#10B981]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="mb-4 pb-4 border-b border-[#1E293B]">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-ping" />
            <h3 className="font-sans font-bold text-base text-[#E2E8F0] tracking-tight hover:text-[#10B981] transition-colors">
              ĐỒ THỊ MẠNG LƯỚI CHUỖI CUNG ỨNG KHU VỰC
            </h3>
          </div>
          <span className="text-[10px] font-mono text-[#10B981] px-2 py-0.5 rounded bg-[#10B981]/5 border border-[#10B981]/20">
            Realtime Shipping Feed
          </span>
        </div>
        <p className="text-xs text-[#94A3B8] mt-1">
          Dòng chảy vận tải hàng hóa và bán thành phẩm giữa các trung tâm sản xuất ASEAN
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch flex-1">
        {/* Network diagram panel */}
        <div className="md:col-span-7 bg-black/20 border border-[#1E293B]/40 rounded p-3 relative flex items-center justify-center min-h-[300px]">
          <div className="absolute top-2 left-2 text-[10px] font-mono text-[#475569]">
            [SƠ ĐỒ TRỌNG SỐ VECTOR CHUỖI CUNG ỨNG]
          </div>

          <div className="w-full h-full max-w-[420px] max-h-[360px] relative">
            <svg 
              viewBox="0 0 440 380" 
              className="w-full h-full"
            >
              <defs>
                {/* Glow effects for connections */}
                <filter id="lineGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                {/* Radial gradient for node glow */}
                <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Grid backdrop for network */}
              <circle cx="210" cy="190" r="150" fill="none" stroke="rgba(255,255,255,0.01)" strokeDasharray="3 6" />
              <circle cx="210" cy="190" r="80" fill="none" stroke="rgba(255,255,255,0.01)" strokeDasharray="3 6" />

              {/* Draw Shipping Links / Paths */}
              {SUPPLY_LINKS.map((link, idx) => {
                const sourceNode = SUPPLY_NODES.find(n => n.id === link.source);
                const targetNode = SUPPLY_NODES.find(n => n.id === link.target);
                if (!sourceNode || !targetNode) return null;

                const isLinkActive = 
                  selectedNode?.id === link.source || 
                  selectedNode?.id === link.target;

                const flowClass = 
                  link.flowSpeed === 'fast' 
                    ? 'flow-link-fast' 
                    : link.flowSpeed === 'slow' 
                      ? 'flow-link-slow' 
                      : 'flow-link';

                return (
                  <g 
                    key={idx} 
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredLink(link)}
                    onMouseLeave={() => setHoveredLink(null)}
                  >
                    {/* Background wider touch-sensitive / hovering path */}
                    <line
                      x1={sourceNode.x}
                      y1={sourceNode.y}
                      x2={targetNode.x}
                      y2={targetNode.y}
                      stroke="transparent"
                      strokeWidth="10"
                    />

                    {/* Faint static connection path */}
                    <line
                      x1={sourceNode.x}
                      y1={sourceNode.y}
                      x2={targetNode.x}
                      y2={targetNode.y}
                      stroke={isLinkActive ? 'rgba(16, 185, 129, 0.4)' : 'rgba(255,255,255,0.04)'}
                      strokeWidth={link.flowValue / 2.5}
                      strokeLinecap="round"
                    />

                    {/* Animated running photon particle link */}
                    <line
                      x1={sourceNode.x}
                      y1={sourceNode.y}
                      x2={targetNode.x}
                      y2={targetNode.y}
                      stroke={
                        isLinkActive 
                          ? '#10b981' 
                          : hoveredLink === link 
                            ? '#00ffff' 
                            : 'rgba(16, 185, 129, 0.2)'
                      }
                      strokeWidth={isLinkActive || hoveredLink === link ? '2' : '1.2'}
                      className={flowClass}
                      style={{ filter: isLinkActive ? 'url(#lineGlow)' : 'none' }}
                    />
                  </g>
                );
              })}

              {/* Draw Nodes */}
              {SUPPLY_NODES.map((node, idx) => {
                const isNodeSelected = selectedNode?.id === node.id;
                
                return (
                  <g 
                    key={idx}
                    transform={`translate(${node.x}, ${node.y})`}
                    className="cursor-pointer"
                    onClick={() => setSelectedNode(node)}
                  >
                    {/* Ripple background ring for core hubs */}
                    {node.type === 'core' && (
                      <circle 
                        r={node.size + 14} 
                        fill="none" 
                        stroke="rgba(16, 185, 129, 0.15)" 
                        strokeWidth="1"
                        className="animate-ping"
                        style={{ animationDuration: '3s' }}
                      />
                    )}

                    {/* Glow radial circle behind */}
                    <circle 
                      r={node.size + 8} 
                      fill="url(#nodeGlow)" 
                      className="transition-opacity duration-300"
                      opacity={isNodeSelected ? 1 : 0.4}
                    />

                    {/* Primary node body */}
                    <circle
                      r={node.size / 2}
                      fill={isNodeSelected ? '#050505' : '#0A0A0A'}
                      stroke={isNodeSelected ? '#10b981' : node.type === 'core' ? '#10B981' : '#475569'}
                      strokeWidth={isNodeSelected ? '2.5' : '1.5'}
                      className="transition-all duration-300 hover:scale-110"
                    />

                    {/* Smaller inner core visual tag */}
                    <circle
                      r={3}
                      fill={node.type === 'core' ? '#10b981' : '#64748b'}
                    />

                    {/* Outer label tag text */}
                    <text
                      y={node.size / 2 + 13}
                      fill={isNodeSelected ? '#ffffff' : '#94a3b8'}
                      fontSize="9"
                      fontWeight={isNodeSelected ? 'bold' : 'normal'}
                      fontFamily="var(--font-mono)"
                      textAnchor="middle"
                      className="select-none pointer-events-none"
                    >
                      {node.id}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Informative description col */}
        <div className="md:col-span-5 flex flex-col justify-between">
          <div className="space-y-4">
            {/* Display Node Specific Details */}
            {selectedNode && (
              <div className="bg-black/30 p-4 border border-[#1E293B] rounded">
                <div className="flex items-center space-x-2 mb-2">
                  <Globe className="w-4 h-4 text-[#10B981]" />
                  <span className="font-mono text-[10px] text-[#475569] uppercase">Điểm kết nối đã chọn</span>
                </div>
                <h4 className="text-white font-sans font-bold text-sm">
                  {selectedNode.name}
                </h4>
                <div className="text-[11px] text-[#94A3B8] font-mono mt-0.5">
                  Phân cấp: <span className="text-[#10B981] font-semibold">{selectedNode.type === 'core' ? 'Khu vực Trung tâm' : selectedNode.type === 'hub' ? 'Cảng Trung trung chuyển' : 'Vệ tinh phụ hỗ trợ'}</span>
                </div>

                <div className="mt-3 pt-3 border-t border-[#1E293B]/60 space-y-2">
                  <span className="text-[10px] font-mono text-[#94A3B8] block uppercase">
                    Tuyến vận tải chủ lực Kết nối ({activeLinks.length})
                  </span>
                  <div className="max-h-[120px] overflow-y-auto space-y-1.5 pr-1">
                    {activeLinks.map((link, i) => {
                      const peerId = link.source === selectedNode.id ? link.target : link.source;
                      const peerNode = SUPPLY_NODES.find(n => n.id === peerId);
                      return (
                        <div key={i} className="bg-[#050505]/60 p-1.5 rounded border border-[#1E293B]/45 text-[10px] flex items-center justify-between">
                          <div>
                            <span className="font-sans font-semibold text-slate-200">➔ {peerNode?.name || peerId}</span>
                            <span className="text-[9px] text-[#475569] block truncate max-w-[150px]">{link.cargoType}</span>
                          </div>
                          <div className="text-right">
                            <span className="font-mono text-[#10B981] font-bold">{link.activeCount} chuyền/tuần</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Hover details for quick summary */}
            {hoveredLink && (
              <div className="bg-[#00FFFF]/5 border border-[#00FFFF]/25 p-3.5 rounded animate-fadeIn text-[11px]">
                <div className="flex items-center space-x-1.5 mb-1.5">
                  <Sailboat className="w-3.5 h-3.5 text-[#00FFFF]" />
                  <span className="font-sans font-bold text-slate-200 uppercase tracking-wide">Tuyến liên thông hoạt động</span>
                </div>
                <div className="text-slate-300 font-semibold">
                  {SUPPLY_NODES.find(n => n.id === hoveredLink.source)?.name} ⇄ {SUPPLY_NODES.find(n => n.id === hoveredLink.target)?.name}
                </div>
                <div className="mt-1 space-y-0.5 font-mono text-[#94A3B8] text-[10px]">
                  <div>Hàng hóa: <span className="text-white">{hoveredLink.cargoType}</span></div>
                  <div>Tần suất: <span className="text-[#00FFFF] font-semibold">{hoveredLink.activeCount} tàu lớn/tuần</span></div>
                  <div>Tốc độ dịch chuyển: <span className="text-[#10B981]">{hoveredLink.flowSpeed === 'fast' ? 'Ưu tiên cao (Khẩn cấp)' : hoveredLink.flowSpeed === 'slow' ? 'Vận tải thủy thường nhật' : 'Vận tải tiêu chuẩn'}</span></div>
                </div>
              </div>
            )}
            
            {!hoveredLink && (
              <div className="bg-black/20 p-3.5 rounded border border-dashed border-[#1E293B] text-[11px] text-[#64748B] flex items-start space-x-2">
                <Info className="w-4 h-4 shrink-0 text-[#64748B]" />
                <span>Rê chuột vào các luồng liên kết màu lục trên đồ thị để kiểm tra chi tiết các loại mặt hàng và tần suất di chuyển tàu hàng tuần.</span>
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-[#1E293B]/60 font-mono text-[9px] text-[#475569] flex justify-between">
            <span>DỮ LIỆU ĐƯỢC ỦY QUYỀN GNS</span>
            <span>Cập nhật: 10/06/2026</span>
          </div>
        </div>
      </div>
    </div>
  );
}
