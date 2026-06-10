import React, { useState } from 'react';
import { AGRI_EXPORTS, CPI_COMPONENTS, REAL_ESTATE_ZONES } from '../data';
import { AgriExportItem, CpiComponent, RealEstateZone } from '../types';
import { 
  Sprout, 
  ShoppingBag, 
  Building2, 
  Search, 
  ArrowUpRight, 
  ArrowDownRight, 
  Activity, 
  SlidersHorizontal,
  ChevronRight,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

type TabType = 'agriculture' | 'cpi' | 'realestate';

export default function LiveIntelligence() {
  const [activeTab, setActiveTab] = useState<TabType>('agriculture');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Handle queries
  const filteredAgri = AGRI_EXPORTS.filter(item => 
    item.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.mainMarket.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredCpi = CPI_COMPONENTS.filter(item => 
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredRealEstate = REAL_ESTATE_ZONES.filter(item => 
    item.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.segment.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-[#0A0A0A] border border-[#1E293B] rounded p-5 relative overflow-hidden" id="live-intelligence-module">
      <div className="absolute top-0 left-0 w-32 h-32 bg-[#00FFFF]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Title */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between mb-5 pb-4 border-b border-[#1E293B] gap-4 font-sans focus:outline-none">
        <div>
          <div className="flex items-center space-x-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
            </span>
            <h3 className="font-sans font-bold text-base text-[#E2E8F0] tracking-tight hover:text-[#00FFFF] transition-colors uppercase">
              LIVE INTELLIGENCE DASHBOARD
            </h3>
          </div>
          <p className="text-xs text-[#94A3B8] mt-0.5">
            Phân tích chuyên sâu diễn biến vĩ mô ngành và chuyển dịch cung cầu nội địa cập nhật liên tục
          </p>
        </div>

        {/* Tab selection */}
        <div className="flex flex-wrap items-center bg-black/30 p-1.5 rounded border border-[#1E293B] gap-1">
          <button
            onClick={() => { setActiveTab('agriculture'); setSearchQuery(''); }}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded text-xs font-semibold font-sans transition-all select-none cursor-pointer ${
              activeTab === 'agriculture' 
                ? 'bg-[#00FFFF]/10 text-[#00FFFF] border-b-2 border-[#00FFFF]' 
                : 'text-[#94A3B8] hover:text-white hover:bg-black/20'
            }`}
          >
            <Sprout className="w-3.5 h-3.5" />
            <span>Xuất Khẩu Nông Nghiệp</span>
          </button>

          <button
            onClick={() => { setActiveTab('cpi'); setSearchQuery(''); }}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded text-xs font-semibold font-sans transition-all select-none cursor-pointer ${
              activeTab === 'cpi' 
                ? 'bg-[#10B981]/10 text-[#10B981] border-b-2 border-[#10B981]' 
                : 'text-[#94A3B8] hover:text-white hover:bg-black/20'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Động Lực Chỉ Số CPI</span>
          </button>

          <button
            onClick={() => { setActiveTab('realestate'); setSearchQuery(''); }}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded text-xs font-semibold font-sans transition-all select-none cursor-pointer ${
              activeTab === 'realestate' 
                ? 'bg-[#F59E0B]/10 text-[#F59E0B] border-b-2 border-[#F59E0B]' 
                : 'text-[#94A3B8] hover:text-white hover:bg-black/20'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Nhiệt Bất Động Sản Đô Thị</span>
          </button>
        </div>
      </div>

      {/* Search Filter input */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-4">
        <div className="relative w-full sm:max-w-xs">
          <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={
              activeTab === 'agriculture' 
                ? 'Lọc theo nguồn nông sản hoặc thị trường...' 
                : activeTab === 'cpi' 
                  ? 'Lọc danh mục rổ hàng hoá CPI...' 
                  : 'Lọc địa bàn hoặc phân khúc bất động sản...'
            }
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 bg-[#050505] border border-[#1E293B] rounded text-xs text-white placeholder-[#64748B] focus:outline-none focus:ring-1 focus:ring-[#00FFFF]"
          />
        </div>
        <div className="flex items-center space-x-2 text-[11px] font-mono text-[#64748B] self-end sm:self-auto">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Lưu lượng dữ liệu: Đã đồng bộ [GTS_103]</span>
        </div>
      </div>

      {/* Scrollable table details container */}
      <div className="border border-[#1E293B] rounded overflow-hidden bg-black/20 max-h-[340px] overflow-y-auto">
        
        {/* Render Tab 1: Agriculture exports scrollable list */}
        {activeTab === 'agriculture' && (
          <div className="min-w-full overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-black/40 text-[10px] font-mono text-[#64748B] uppercase tracking-wider border-b border-[#1E293B] font-bold">
                  <th className="p-3">Danh mục Nông sản</th>
                  <th className="p-3 text-right">Xuất Khẩu (Tấn)</th>
                  <th className="p-3 text-right font-bold">Doanh Thu (Mil USD)</th>
                  <th className="p-3 text-right">Tăng trưởng YoY</th>
                  <th className="p-3">Thị trường chủ lực</th>
                  <th className="p-3 text-center">Trạng thái biên</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E293B]/60 text-xs">
                {filteredAgri.length > 0 ? (
                  filteredAgri.map((item, idx) => (
                    <tr key={idx} className="hover:bg-black/30 transition-colors">
                      <td className="p-3 font-semibold text-slate-100 flex items-center space-x-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00FFFF]" />
                        <span>{item.product}</span>
                      </td>
                      <td className="p-3 text-right font-mono text-[#94A3B8] font-medium">{item.volumeTonnes}</td>
                      <td className="p-3 text-right font-mono font-bold text-[#00FFFF]">${item.valueMilUSD.toLocaleString()}M</td>
                      <td className="p-3 text-right font-mono font-bold">
                        <span className={item.yoyGrowth >= 0 ? 'text-[#10B981]' : 'text-[#E11D48]'}>
                          {item.yoyGrowth >= 0 ? `+${item.yoyGrowth}%` : `${item.yoyGrowth}%`}
                        </span>
                      </td>
                      <td className="p-3 text-[#E2E8F0] font-sans">{item.mainMarket}</td>
                      <td className="p-3 text-center">
                        <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                          item.status === 'tăng' 
                            ? 'bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30' 
                            : item.status === 'giảm' 
                              ? 'bg-[#E11D48]/15 text-[#E11D48] border border-[#E11D48]/30' 
                              : 'bg-black/40 text-[#64748B] border border-[#1E293B]/60'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-xs text-[#64748B] italic">Không có dữ liệu trùng khớp</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Render Tab 2: CPI Indicators table */}
        {activeTab === 'cpi' && (
          <div className="min-w-full overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-black/40 text-[10px] font-mono text-[#64748B] uppercase tracking-wider border-b border-[#1E293B] font-bold">
                  <th className="p-3">Danh Mục Quyền Số Rổ Tiêu dùng</th>
                  <th className="p-3 text-right">Trọng Số (%)</th>
                  <th className="p-3 text-right font-bold">Thay đổi MoM (%)</th>
                  <th className="p-3 text-right">Thay đổi YoY (%)</th>
                  <th className="p-3 text-right font-extrabold">Đóng góp Biên (%)</th>
                  <th className="p-3 text-center">Rủi ro Lạm phát</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E293B]/60 text-xs">
                {filteredCpi.length > 0 ? (
                  filteredCpi.map((item, idx) => (
                    <tr key={idx} className="hover:bg-black/30 transition-colors">
                      <td className="p-3 font-semibold text-slate-100 flex items-center space-x-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                        <span>{item.category}</span>
                      </td>
                      <td className="p-3 text-right font-mono text-[#94A3B8] font-medium">{item.weight}%</td>
                      <td className="p-3 text-right font-mono font-bold">
                        <span className={item.momChange >= 0 ? 'text-[#E11D48]' : 'text-[#10B981]'}>
                          {item.momChange >= 0 ? `+${item.momChange}%` : `${item.momChange}%`}
                        </span>
                      </td>
                      <td className="p-3 text-right font-mono font-medium">
                        <span className="text-[#E2E8F0]">{item.yoyChange}%</span>
                      </td>
                      <td className="p-3 text-right font-mono font-bold text-[#10B981]">+{item.contribution}%</td>
                      <td className="p-3 text-center">
                        <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                          item.riskLevel === 'Cao' 
                            ? 'bg-[#E11D48]/15 text-[#E11D48] border border-[#E11D48]/30 animate-pulse' 
                            : item.riskLevel === 'Trung bình' 
                              ? 'bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30' 
                              : 'bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30'
                        }`}>
                          {item.riskLevel}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-xs text-[#64748B] italic">Không có dữ liệu trùng khớp</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Render Tab 3: Urban Real estate heatmap table */}
        {activeTab === 'realestate' && (
          <div className="min-w-full overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-black/40 text-[10px] font-mono text-[#64748B] uppercase tracking-wider border-b border-[#1E293B] font-bold">
                  <th className="p-3">Khu vực địa bàn hành chính</th>
                  <th className="p-3 text-center">Phân khúc sản phẩm</th>
                  <th className="p-3 text-right">Đơn giá TB (Triệu VND / m²)</th>
                  <th className="p-3 text-right">Lượng hàng tồn (Căn/Nền)</th>
                  <th className="p-3 text-right font-bold">Tăng trưởng KL giao dịch</th>
                  <th className="p-3 text-center">Độ Nóng Thị Trường</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E293B]/60 text-xs">
                {filteredRealEstate.length > 0 ? (
                  filteredRealEstate.map((item, idx) => (
                    <tr key={idx} className="hover:bg-black/30 transition-colors">
                      <td className="p-3 font-semibold text-slate-100 flex items-center space-x-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
                        <span>{item.area}</span>
                      </td>
                      <td className="p-3 text-center text-[#94A3B8] font-medium">{item.segment}</td>
                      <td className="p-3 text-right font-mono font-bold text-[#F59E0B]">{item.avgPricePerM2}M</td>
                      <td className="p-3 text-right font-mono text-[#94A3B8] font-medium">{item.inventoryCount.toLocaleString()}</td>
                      <td className="p-3 text-right font-mono font-bold">
                        <span className={item.transactionGrowth >= 0 ? 'text-[#10B981]' : 'text-[#E11D48]'}>
                          {item.transactionGrowth >= 0 ? `+${item.transactionGrowth}%` : `${item.transactionGrowth}%`}
                        </span>
                      </td>
                      <td className="p-3 text-center">
                        <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                          item.status === 'Sốt nóng' 
                            ? 'bg-[#E11D48]/15 text-[#E11D48] border border-[#E11D48]/30 shadow-[0_0_8px_rgba(244,63,94,0.15)] animate-pulse' 
                            : item.status === 'Trầm lắng' 
                              ? 'bg-black/40 text-[#64748B] border border-[#1E293B]/60' 
                              : 'bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-xs text-[#64748B] italic">Không có dữ liệu trùng khớp</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Summary report footers */}
      <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-[#64748B] gap-2 font-mono">
        <div>
          * Nguồn: Tổng cục Thống kê, Trung tâm Thông tin Hải quan và Viện Nghiên cứu Đất đai Việt Nam.
        </div>
        <div className="flex items-center space-x-1.5 text-[#00FFFF]">
          <Activity className="w-3.5 h-3.5" />
          <span>Thời gian lập biểu: 18:47 / 10 Tháng 6, 2026 UTC</span>
        </div>
      </div>
    </div>
  );
}
