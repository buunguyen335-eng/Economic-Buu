import React, { useState, useEffect } from 'react';
import { DIGITAL_GMV_SECTORS, BRAND_OWNER } from '../data';
import { 
  ShieldCheck, 
  Clock, 
  CloudSun, 
  Award, 
  MapPin, 
  CheckCircle2, 
  TrendingUp, 
  DollarSign, 
  Activity,
  Cpu,
  Bookmark
} from 'lucide-react';

export default function RightInfoCard() {
  const [timeState, setTimeState] = useState<string>("18:47:45");
  const [dateState, setDateState] = useState<string>("10/06/2026");

  useEffect(() => {
    // Dynamic timer ticker to make the dashboard alive in real-time
    const interval = setInterval(() => {
      const now = new Date();
      setTimeState(now.toLocaleTimeString('vi-VN'));
      setDateState(now.toLocaleDateString('vi-VN'));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-5" id="right-sidebar-info-card">
      {/* 1. Account Owner & Security Authentication Card */}
      <div className="bg-[#0A0A0A] border border-[#1E293B] rounded p-5 relative overflow-hidden">
        {/* Glow corner */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-[#00FFFF]/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-[#10B981]" />
            <span className="text-[10px] font-mono font-bold text-[#10B981] tracking-wider uppercase">
              XÁC THỰC DANH TÍNH CHỦ SỞ HỮU GNS
            </span>
          </div>
          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
        </div>

        <div className="space-y-3.5">
          <div>
            <span className="text-[9px] font-mono text-[#64748B] block uppercase tracking-wider">Tên chủ sở hữu tài khoản</span>
            <div className="text-lg font-sans font-extrabold text-white tracking-wider flex items-center space-x-1.5">
              <span className="neon-glow-cyan text-white">{BRAND_OWNER}</span>
            </div>
            <span className="text-[10px] font-mono text-[#00FFFF] block mt-0.5 uppercase tracking-wide font-semibold">
              Chuyên Gia Phân Tích Chiến Lược Cấp Cao
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 text-[10px] font-mono border-t border-[#1E293B]">
            <div>
              <span className="text-[#64748B] block uppercase">Nơi cư trú hành chính</span>
              <span className="text-[#94A3B8] font-medium flex items-center space-x-0.5 mt-0.5">
                <MapPin className="w-3 h-3 text-[#64748B] shrink-0" />
                <span>Hanoi, Vietnam</span>
              </span>
            </div>
            <div>
              <span className="text-[#64748B] block uppercase">Tình trạng bảo mật</span>
              <span className="text-[#10B981] font-semibold flex items-center space-x-1 mt-0.5">
                <CheckCircle2 className="w-3 h-3 text-[#10B981] shrink-0" />
                <span>Cơ quan xếp hạng AAA</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Real-time Status widgets (Time & Weather indicator) */}
      <div className="bg-[#0A0A0A] border border-[#1E293B] rounded p-4 grid grid-cols-2 gap-4">
        <div className="bg-black/30 p-3 rounded border border-[#1E293B] text-center flex flex-col justify-center items-center">
          <Clock className="w-5 h-5 text-[#00FFFF] mb-1.5 animate-pulse" />
          <span className="text-[9px] font-mono text-[#64748B] uppercase tracking-wide">ĐỒNG HỒ HỆ THỐNG</span>
          <span className="text-base font-mono font-bold text-[#E2E8F0] mt-1">{timeState}</span>
          <span className="text-[9px] font-mono text-[#00FFFF]/80 mt-0.5">{dateState} (UTC+7)</span>
        </div>

        <div className="bg-black/30 p-3 rounded border border-[#1E293B] text-center flex flex-col justify-center items-center">
          <CloudSun className="w-5 h-5 text-[#F59E0B] mb-1.5" />
          <span className="text-[9px] font-mono text-[#64748B] uppercase tracking-wide">THỜI TIẾT KINH DOANH</span>
          <span className="text-base font-sans font-bold text-[#E2E8F0] mt-1">32°C / Hà Nội</span>
          <span className="text-[9px] font-mono text-[#F59E0B]/80 mt-0.5">Nắng nhẹ / Khô thoáng</span>
        </div>
      </div>

      {/* 3. Mini Concentric Progress Gauge (Phân Khúc GMV Kỹ Thuật Số) */}
      <div className="bg-[#0A0A0A] border border-[#1E293B] rounded p-5 relative overflow-hidden">
        <div className="flex items-center space-x-2 mb-4 pb-2 border-b border-[#1E293B]">
          <Cpu className="w-4 h-4 text-[#00FFFF]" />
          <h4 className="font-sans font-bold text-xs text-[#E2E8F0] uppercase tracking-wider">
            PHÂN KHÚC GMV KỸ THUẬT SỐ VN (EST)
          </h4>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-center">
          {/* Radial Concentric Ring Builder SVG */}
          <div className="xl:col-span-5 flex justify-center py-2">
            <svg viewBox="0 0 100 100" className="w-20 h-20 overflow-visible">
              {/* Backing Track rings */}
              {[12, 19, 26, 33, 40].map((radius, idx) => (
                <circle
                  key={idx}
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.02)"
                  strokeWidth="3.5"
                />
              ))}

              {/* Colorful circular progress segments based on PERCENTAGE */}
              {DIGITAL_GMV_SECTORS.map((sector, idx) => {
                const radius = 40 - idx * 7;
                const circumference = 2 * Math.PI * radius;
                const strokeDashoffset = circumference - (sector.percentage / 100) * circumference;

                return (
                  <circle
                    key={idx}
                    cx="50"
                    cy="50"
                    r={radius}
                    fill="none"
                    stroke={sector.color}
                    strokeWidth="3.5"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    transform="rotate(-90 50 50)"
                    style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
                  />
                );
              })}
              
              {/* Center text metadata */}
              <text x="50" y="53" textAnchor="middle" fill="#E2E8F0" fontSize="8" fontWeight="bold" fontFamily="var(--font-mono)">
                GMV 2026
              </text>
            </svg>
          </div>

          {/* Core Legend and stats with small tracks */}
          <div className="xl:col-span-7 space-y-2">
            {DIGITAL_GMV_SECTORS.map((sector, idx) => (
              <div key={idx} className="space-y-0.5 text-[10px]">
                <div className="flex items-center justify-between font-mono">
                  <div className="flex items-center space-x-1.5 truncate max-w-[120px]">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: sector.color }} />
                    <span className="text-[#64748B] truncate" title={sector.name}>{sector.name}</span>
                  </div>
                  <span className="text-[#E2E8F0] font-bold">${sector.gmaValue.toFixed(1)}B ({sector.percentage}%)</span>
                </div>
                {/* Horizontal Progress Track under indicator */}
                <div className="h-1 bg-black/50 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full" 
                    style={{ 
                      width: `${sector.percentage}%`, 
                      backgroundColor: sector.color 
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 text-[9px] font-mono text-[#64748B] border-t border-[#1E293B] pt-2 flex justify-between">
          <span>Tốc độ phát triển:</span>
          <span className="text-[#10B981] font-bold flex items-center space-x-0.5">
            <TrendingUp className="w-2.5 h-2.5" />
            <span>Trung bình +18.5% YoY</span>
          </span>
        </div>
      </div>

      {/* 4. Business Activity Log Timeline for Quang Buu */}
      <div className="bg-[#0A0A0A] border border-[#1E293B] rounded p-5 relative">
        <div className="flex items-center space-x-2 mb-4 pb-2 border-b border-[#1E293B]">
          <Activity className="w-3.5 h-3.5 text-[#F59E0B]" />
          <h4 className="font-sans font-bold text-xs text-[#E2E8F0] uppercase tracking-wider">
            NHẬT KÝ CHIẾN LƯỢC VĨ MÔ
          </h4>
        </div>

        <div className="space-y-3.5 font-sans text-xs">
          {/* Item 1 */}
          <div className="flex items-start space-x-2.5">
            <div className="w-1.5 h-1.5 rounded-full bg-[#00FFFF] mt-1.5 shrink-0" />
            <div>
              <div className="text-[10px] font-mono text-[#64748B]">10 Tháng 6, 2026 - 15:40</div>
              <p className="text-[#94A3B8] font-medium leading-relaxed">
                Đánh giá điều kiện vĩ mô chuẩn bị chu kỳ dịch chuyển ODA song phương Việt - Nhật giai đoạn tiếp theo.
              </p>
            </div>
          </div>

          {/* Item 2 */}
          <div className="flex items-start space-x-2.5">
            <div className="w-1.5 h-1.5 rounded-full bg-[#10B981] mt-1.5 shrink-0" />
            <div>
              <div className="text-[10px] font-mono text-[#64748B]">09 Tháng 6, 2026 - 09:12</div>
              <p className="text-[#94A3B8] font-medium leading-relaxed">
                Phân tích tác động tăng rổ chỉ số của Căn hộ trung lâm phía Tây quận Tây Hồ đối với cán cân giao dịch thủ đô.
              </p>
            </div>
          </div>

          {/* Item 3 */}
          <div className="flex items-start space-x-2.5">
            <div className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] mt-1.5 shrink-0" />
            <div>
              <div className="text-[10px] font-mono text-[#64748B]">08 Tháng 6, 2026 - 11:22</div>
              <p className="text-[#94A3B8] font-medium leading-relaxed">
                Ký duyệt cấp tài chính cho chuỗi Logistics nông nghiệp liên thông Đồng bằng sông Cửu Long.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[#1E293B] flex justify-between text-[10px] text-[#64748B] font-mono">
          <span>Phiên đăng nhập: 21.0 - SECURE</span>
          <span className="text-[#00FFFF] hover:underline cursor-pointer select-none">Xem toàn bộ nhật ký ➔</span>
        </div>
      </div>
    </div>
  );
}
