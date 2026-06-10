/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { METRIC_ITEMS, BRAND_OWNER, BRAND_SUBTITLE } from './data';
import Sparkline from './components/Sparkline';
import FdiVietnamMap from './components/FdiVietnamMap';
import RegionalSupplyChain from './components/RegionalSupplyChain';
import MultiAssetCorrelation from './components/MultiAssetCorrelation';
import PublicDebtFanChart from './components/PublicDebtFanChart';
import LiveIntelligence from './components/LiveIntelligence';
import RightInfoCard from './components/RightInfoCard';
import { 
  TrendingUp, 
  TrendingDown, 
  Shield, 
  HelpCircle, 
  Maximize2, 
  RefreshCw, 
  Briefcase, 
  BarChart4, 
  Sparkles,
  Search,
  Globe2,
  Lock
} from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#E2E8F0] font-sans grid-bg relative" id="gns-macro-app-root">
      
      {/* Dynamic top ambient light flares */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[300px] bg-[#00FFFF]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[500px] h-[300px] bg-[#10B981]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Modern 5-Star Header Bar */}
      <header className="border-b border-[#334155] bg-[#0A0A0A]/90 backdrop-blur sticky top-0 z-50 px-4 py-3.5 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* On-Page Branding - Owner Names */}
          <div className="flex items-center space-x-3.5">
            <div className="relative flex items-center justify-center w-10 h-10 rounded bg-gradient-to-tr from-[#00FFFF] to-[#10B981] p-0.5 shadow-lg shadow-[#00FFFF]/10 shrink-0">
              <div className="w-full h-full bg-[#050505] rounded-sm flex items-center justify-center">
                <BarChart4 className="w-5 h-5 text-[#00FFFF]" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-sm font-mono tracking-widest font-black text-[#94A3B8] uppercase">
                  HỆ THỐNG GNS
                </h1>
                <span className="text-[9px] font-mono font-bold bg-[#00FFFF]/5 text-[#00FFFF] px-1.5 py-0.5 rounded border border-[#00FFFF]/20 tracking-wider">
                  BẢO MẬT CẤP AAA
                </span>
              </div>
              <p className="text-xs text-[#64748B] mt-0.5 font-semibold uppercase font-sans">
                {BRAND_SUBTITLE}
              </p>
            </div>
          </div>

          {/* On-Page Large Hero title / owner and filters */}
          <div className="flex flex-wrap items-center gap-3 md:gap-5">
            <div className="px-3.5 py-1.5 rounded bg-[#0A0A0A] border border-[#1E293B] flex items-center space-x-2.5">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <div className="text-left font-mono">
                <span className="text-[9px] text-[#64748B] block uppercase">Chỉ số tài khoản</span>
                <span className="text-xs text-white font-bold tracking-wide uppercase">{BRAND_OWNER}</span>
              </div>
            </div>

            <div className="flex items-center space-x-2 font-mono text-[10px] text-[#64748B]">
              <Lock className="w-3.5 h-3.5 text-[#475569]" />
              <span>PHÂN QUYỀN : DIỄN ĐÀN tự do</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Body Layout */}
      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:py-8 space-y-6">
        
        {/* On-Page HERO / TIÊU ĐỀ CHÍNH SẮC NÉT tiếng Việt */}
        <div className="bg-[#0A0A0A] border border-[#1E293B] rounded p-5 md:p-6 relative overflow-hidden backdrop-blur-sm shadow-[0_10px_30px_rgba(0,0,0,0.7)]">
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#00FFFF]/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center space-x-2 text-[10px] sm:text-xs font-mono font-bold text-[#00FFFF] uppercase tracking-widest bg-[#00FFFF]/5 px-2.5 py-1 rounded border border-[#00FFFF]/20 w-fit">
                <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
                <span>NỀN TẢNG KINH TẾ TIÊN TIẾN - THÔNG TIN TÌNH CHẤT</span>
              </div>
              
              <h2 className="text-2xl sm:text-3.5xl font-sans tracking-tight font-black text-white leading-tight">
                <span className="text-[#00FFFF] font-bold text-4xl tracking-tighter leading-none block uppercase">
                  {BRAND_OWNER}
                </span>
                <span className="block text-[#94A3B8] text-xs tracking-[0.3em] font-semibold mt-1 uppercase">
                  {BRAND_SUBTITLE}
                </span>
              </h2>
              
              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed font-sans max-w-xl">
                Bảng thông tin tổng duyệt đa lớp phân tích biến động vĩ mô thực, khảo sát liên hệ hệ số và cấu trúc sản xuất công nghiệp, dịch chuyển dòng vốn nước ngoài.
              </p>
            </div>

            {/* Quick stats grid inside hero section */}
            <div className="grid grid-cols-2 gap-3 shrink-0">
              <div className="bg-[#050505]/60 p-3 rounded border border-[#1E293B] text-center font-mono">
                <span className="text-[9px] text-[#64748B] block uppercase">Múi giờ giám sát</span>
                <span className="text-xs text-[#94A3B8] font-bold block mt-0.5">ASIA/HO_CHI_MINH</span>
              </div>
              <div className="bg-[#050505]/60 p-3 rounded border border-[#1E293B] text-center font-mono">
                <span className="text-[9px] text-[#64748B] block uppercase">PHÂN HẠNG TƯ THẾ</span>
                <span className="text-xs text-[#00FFFF] font-bold block mt-0.5">TỰ DO CHIẾN LƯỢC</span>
              </div>
            </div>
          </div>
        </div>

        {/* 1. Sparkline summaries (replacing static parameters) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5" id="summary-metrics-sparklines">
          {METRIC_ITEMS.map((metric) => {
            const isPos = metric.isPositive;
            const changeColor = isPos ? 'text-[#10B981]' : 'text-rose-500';
            const arrowSpan = isPos ? <TrendingUp className="w-4 h-4 text-[#10B981]" /> : <TrendingDown className="w-4 h-4 text-rose-500" />;

            return (
              <div 
                key={metric.id}
                className="bg-[#0A0A0A] border border-[#1E293B] rounded p-4.5 flex flex-col justify-between transition-all duration-300 hover:border-[#334155] shadow-md hover:shadow-lg relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-2 text-[8px] text-[#475569] font-mono">SEC_{metric.id.toUpperCase()}</div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono text-[#94A3B8] tracking-wider font-semibold uppercase border-l-2 border-[#F59E0B] pl-2">
                    {metric.name}
                  </span>
                  <div className="flex items-center space-x-1 font-mono text-xs">
                    {arrowSpan}
                    <span className={`${changeColor} font-bold`}>
                      {isPos ? '+' : ''}{metric.changeRate}%
                    </span>
                  </div>
                </div>

                <div className="flex items-end justify-between mt-1">
                  <div>
                    <span className={`text-2xl font-mono font-extrabold tracking-tight text-white ${
                      metric.accentColor === 'cyan' ? 'neon-glow-cyan text-[#00FFFF]' : metric.accentColor === 'green' ? 'neon-glow-green text-[#10B981]' : 'neon-glow-gold'
                    }`}>
                      {metric.currentValue}
                    </span>
                    <span className="text-[9px] font-mono text-[#475569] block mt-1">
                      Kỳ kiểm kê: Q2-2026 (Xu thế thực)
                    </span>
                  </div>

                  {/* SVG Sparkline hook */}
                  <Sparkline data={metric.history} color={metric.accentColor} />
                </div>
              </div>
            );
          })}
        </div>

        {/* 2. Primary grid structure (Charts, Maps, Tables) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left panel & middle visualizers (Lg cols: 8) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Model A: FDI flows and Vietnam cartogram */}
            <FdiVietnamMap />

            {/* Grid structure for Supply Chain and Public Debt */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              
              {/* Model B: Supply chain nodes */}
              <div className="h-full">
                <RegionalSupplyChain />
              </div>

              {/* Model D: VND Public debt forecasting fan chart */}
              <div className="h-full">
                <PublicDebtFanChart />
              </div>
            </div>

            {/* Model C: Multi-asset correlation heatmap */}
            <MultiAssetCorrelation />

            {/* Model E: Bottom Live Intelligence tables */}
            <LiveIntelligence />

          </div>

          {/* Right sidebar details info columns (Lg cols: 4) */}
          <div className="lg:col-span-4 shrink-0">
            <RightInfoCard />
          </div>

        </div>

      </main>

      {/* Footer bar - Sophisticated Dark Premium Feed Footing */}
      <footer className="border-t border-[#334155] bg-[#0A0A0A] py-6 mt-12 px-4 font-mono text-xs text-[#94A3B8]">
        <div className="max-w-7xl mx-auto flex flex-col xl:flex-row items-center justify-between gap-6">
          <div className="flex flex-col min-w-[150px] text-center xl:text-left">
            <span className="text-[10px] font-bold text-[#00FFFF] uppercase tracking-wider">Live Intelligence</span>
            <span className="text-[8px] text-[#475569] uppercase tracking-tighter mt-0.5">Streaming Market Feeds</span>
          </div>
          
          <div className="flex flex-wrap gap-4 flex-1 items-center justify-center xl:justify-between w-full">
            <div className="bg-black/50 border border-[#1E293B] px-4 py-2 flex flex-col min-w-[200px] flex-1">
              <span className="text-[9px] text-[#64748B] uppercase italic font-bold">Xu hướng Nông nghiệp</span>
              <div className="flex justify-between items-baseline mt-1">
                <span className="text-xs text-white">Gạo ST25 Export Index</span>
                <span className="text-xs font-mono text-[#10B981]">▲ 14.5%</span>
              </div>
            </div>
            
            <div className="bg-black/50 border border-[#1E293B] px-4 py-2 flex flex-col min-w-[200px] flex-1">
              <span className="text-[9px] text-[#64748B] uppercase italic font-bold">Chỉ số Giá Tiêu Dùng</span>
              <div className="flex justify-between items-baseline mt-1">
                <span className="text-xs text-white">CPI Core Baseline</span>
                <span className="text-xs font-mono text-[#F59E0B]">● 3.22</span>
              </div>
            </div>
            
            <div className="bg-black/50 border border-[#1E293B] px-4 py-2 flex flex-col min-w-[200px] flex-1">
              <span className="text-[9px] text-[#64748B] uppercase italic font-bold">BĐS Đô Thị</span>
              <div className="flex justify-between items-baseline mt-1">
                <span className="text-xs text-white">Real Estate Heatmap</span>
                <span className="text-xs font-mono text-[#00FFFF]">HOT</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col text-center xl:text-right min-w-[150px]">
            <span className="text-[8px] text-[#475569] uppercase font-bold">System Status</span>
            <span className="text-[10px] font-mono text-[#10B981] mt-0.5 flex items-center justify-center xl:justify-end gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse"></span>
              OPTIMIZED
            </span>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-[#1E293B] mt-4 pt-4 text-center text-[9px] text-[#475569] flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>© 2026 GNS INTEL SYSTEMS. ĐÃ ỦY QUYỀN ĐỘC QUYỀN CHO CHỦ TÀI KHOẢN {BRAND_OWNER}.</span>
          <span>MÁY CHỦ BẢO MẬT TRUNG TÂM HOẠT ĐỘNG HOÀN HẢO - PORT: 3000</span>
        </div>
      </footer>

    </div>
  );
}
