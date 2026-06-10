import {
  MetricItem,
  FdiZone,
  FdiIndustryShare,
  SChainNode,
  SChainLink,
  AssetInfo,
  CorrelationCell,
  ScatterPoint,
  PublicDebtForecastSegment,
  DebtBreakdownItem,
  AgriExportItem,
  CpiComponent,
  RealEstateZone,
  DigitalGmvSector
} from './types';

// Owner details as requested
export const BRAND_OWNER = "NGUYỄN QUANG BỬU";
export const BRAND_SUBTITLE = "PHÂN TÍCH VĨ MÔ TÍCH HỢP & CẤU TRÚC THỊ TRƯỜNG";

// 1. Sparklines for Key Summary Metrics
export const METRIC_ITEMS: MetricItem[] = [
  {
    id: "gva_growth",
    name: "TĂNG TRƯỞNG GVA (TÌNH THẾ)",
    currentValue: "+6.82%",
    changeRate: 0.14,
    isPositive: true,
    accentColor: "cyan",
    history: [
      { label: "Q1-24", value: 5.8 },
      { label: "Q2-24", value: 6.1 },
      { label: "Q3-24", value: 6.4 },
      { label: "Q4-24", value: 6.7 },
      { label: "Q1-25", value: 6.5 },
      { label: "Q2-25", value: 6.6 },
      { label: "Q3-25", value: 6.8 },
      { label: "Q4-25", value: 7.0 },
      { label: "Q1-26", value: 6.75 },
      { label: "Q2-26 (P)", value: 6.82 }
    ]
  },
  {
    id: "supply_resilience",
    name: "SỨC BỀN CHUỖI CUNG ỨNG",
    currentValue: "84.5 PTS",
    changeRate: 1.2,
    isPositive: true,
    accentColor: "green",
    history: [
      { label: "Q1-24", value: 72 },
      { label: "Q2-24", value: 75 },
      { label: "Q3-24", value: 78 },
      { label: "Q4-24", value: 81 },
      { label: "Q1-25", value: 80 },
      { label: "Q2-25", value: 82 },
      { label: "Q3-25", value: 83 },
      { label: "Q4-25", value: 85 },
      { label: "Q1-26", value: 83.8 },
      { label: "Q2-26 (P)", value: 84.5 }
    ]
  },
  {
    id: "market_sentiment",
    name: "CHỈ SỐ NIỀM TIN THỊ TRƯỜNG",
    currentValue: "68.2 %",
    changeRate: -0.4,
    isPositive: false,
    accentColor: "gold",
    history: [
      { label: "Q1-24", value: 55 },
      { label: "Q2-24", value: 59 },
      { label: "Q3-24", value: 62 },
      { label: "Q4-24", value: 68 },
      { label: "Q1-25", value: 64 },
      { label: "Q2-25", value: 66 },
      { label: "Q3-25", value: 69 },
      { label: "Q4-25", value: 71 },
      { label: "Q1-26", value: 68.9 },
      { label: "Q2-26 (P)", value: 68.2 }
    ]
  }
];

// 2. Vietnam Zones for Regional FDI
export const FDI_ZONES: FdiZone[] = [
  {
    id: "north",
    name: "VÙNG KINH TẾ PHÍA BẮC",
    fdiValueUSD: 14.8, // Billions
    projectCount: 420,
    color: "#06b6d4", // Cyan
    hoverColor: "#22d3ee",
    topSectors: [
      { sector: "Điện tử & Bán dẫn", value: 7.2 },
      { sector: "Công nghệ phụ trợ", value: 4.1 },
      { sector: "Bất động sản công nghiệp", value: 3.5 }
    ]
  },
  {
    id: "central",
    name: "VÙNG KINH TẾ MIỀN TRUNG",
    fdiValueUSD: 5.2,
    projectCount: 180,
    color: "#34d399", // Green
    hoverColor: "#6ee7b7",
    topSectors: [
      { sector: "Năng lượng tái tạo", value: 2.1 },
      { sector: "Chế biến nông thủy sản", value: 1.8 },
      { sector: "Du lịch & Dịch vụ", value: 1.3 }
    ]
  },
  {
    id: "south",
    name: "VÙNG KINH TẾ PHÍA NAM",
    fdiValueUSD: 18.5,
    projectCount: 560,
    color: "#fbbf24", // Gold
    hoverColor: "#fcd34d",
    topSectors: [
      { sector: "Sản xuất & Lắp ráp", value: 8.5 },
      { sector: "Hạ tầng Logictics", value: 5.5 },
      { sector: "Công nghệ thông tin & Số", value: 4.5 }
    ]
  }
];

export const FDI_SECTOR_DISTRIBUTION: FdiIndustryShare[] = [
  { industry: "Thiết bị điện tử / Bán dẫn", share: 38.5, valueUSD: 14.82, color: "#06b6d4" },
  { industry: "Chế biến, Chế tạo & Máy móc", share: 26.1, valueUSD: 10.05, color: "#10b981" },
  { industry: "Năng lượng & Điện khí", share: 15.4, valueUSD: 5.93, color: "#f59e0b" },
  { industry: "Logistics & Đô thị", share: 11.2, valueUSD: 4.31, color: "#8b5cf6" },
  { industry: "Dệt can / Giày da cao cấp", share: 8.8, valueUSD: 3.39, color: "#ec4899" }
];

// 3. Regional Supply Chain Network Map
export const SUPPLY_NODES: SChainNode[] = [
  { id: "VN", name: "Việt Nam (Hải Phòng - HCMC)", x: 260, y: 130, size: 28, type: "core" },
  { id: "SG", name: "Singapore (Hub Trung Chuyển)", x: 180, y: 320, size: 24, type: "hub" },
  { id: "MY", name: "Malaysia (Penang Chip Hub)", x: 120, y: 250, size: 18, type: "tier2" },
  { id: "TH", name: "Thái Lan (Bangkok Auto-Cluster)", x: 90, y: 150, size: 20, type: "tier2" },
  { id: "ID", name: "Indonesia (Jakarta Mineral Hub)", x: 320, y: 340, size: 22, type: "tier2" },
  { id: "PH", name: "Philippines (Manila Outsourcing)", x: 380, y: 170, size: 16, type: "tier2" }
];

export const SUPPLY_LINKS: SChainLink[] = [
  { source: "VN", target: "SG", flowValue: 8, flowSpeed: "fast", activeCount: 52, cargoType: "Linh kiện Điện tử & Hải sản" },
  { source: "MY", target: "VN", flowValue: 6, flowSpeed: "fast", activeCount: 38, cargoType: "Bán dẫn sơ cấp & Bo mạch" },
  { source: "TH", target: "VN", flowValue: 4, flowSpeed: "normal", activeCount: 22, cargoType: "Phụ tùng ô tô & Hóa chất" },
  { source: "VN", target: "PH", flowValue: 3, flowSpeed: "slow", activeCount: 15, cargoType: "Gạo Xuất khẩu & Nông sản" },
  { source: "ID", target: "VN", flowValue: 5, flowSpeed: "normal", activeCount: 29, cargoType: "Than đá & Kim loại thô" },
  { source: "SG", target: "ID", flowValue: 4, flowSpeed: "fast", activeCount: 31, cargoType: "Thiết bị lọc hóa dầu & Tài chính" },
  { source: "TH", target: "SG", flowValue: 5, flowSpeed: "normal", activeCount: 27, cargoType: "Vật liệu Polyme & Linh kiện cơ khí" }
];

// 4. Asset Correlation Heatmap & Scatter outlier detector
export const ASSET_LIST: AssetInfo[] = [
  { id: "stock", name: "Cổ phiếu (VN-Index)", ticker: "VNINDEX", category: "Vốn cổ phần", volatility: "Trung-Cao", dailyVolume: "18.5 TN VND" },
  { id: "bond", name: "Trái phiếu CP 10Y", ticker: "VN10Y", category: "Nợ chính phủ", volatility: "Thấp", dailyVolume: "4.2 TN VND" },
  { id: "crypto", name: "Tài sản số (Index)", ticker: "DIGITAL", category: "Thay thế", volatility: "Rất Cao", dailyVolume: "8.1 TN VND (Est)" },
  { id: "property", name: "Bất động sản Đô thị", ticker: "VNREAL", category: "Tài sản thực", volatility: "Thây đổi chậm", dailyVolume: "12.0 TN VND" },
  { id: "gold", name: "Vàng SJC Miếng", ticker: "SJC", category: "Hàng hóa phòng thủ", volatility: "Trung bình", dailyVolume: "2.8 TN VND" },
  { id: "exchange", name: "Tỷ giá USD/VND", ticker: "USDVND", category: "Ngoại hối", volatility: "Thấp-Trung", dailyVolume: "45.0 TN VND" }
];

export const CORRELATION_MATRIX: CorrelationCell[] = [
  // VNINDEX
  { rowAssetId: "stock", colAssetId: "stock", value: 1.00 },
  { rowAssetId: "stock", colAssetId: "bond", value: -0.42 },
  { rowAssetId: "stock", colAssetId: "crypto", value: 0.58 },
  { rowAssetId: "stock", colAssetId: "property", value: 0.72 },
  { rowAssetId: "stock", colAssetId: "gold", value: -0.15 },
  { rowAssetId: "stock", colAssetId: "exchange", value: -0.31 },

  // Bond
  { rowAssetId: "bond", colAssetId: "stock", value: -0.42 },
  { rowAssetId: "bond", colAssetId: "bond", value: 1.00 },
  { rowAssetId: "bond", colAssetId: "crypto", value: -0.28 },
  { rowAssetId: "bond", colAssetId: "property", value: -0.49 },
  { rowAssetId: "bond", colAssetId: "gold", value: 0.35 },
  { rowAssetId: "bond", colAssetId: "exchange", value: 0.62 },

  // Crypto
  { rowAssetId: "crypto", colAssetId: "stock", value: 0.58 },
  { rowAssetId: "crypto", colAssetId: "bond", value: -0.28 },
  { rowAssetId: "crypto", colAssetId: "crypto", value: 1.00 },
  { rowAssetId: "crypto", colAssetId: "property", value: 0.41 },
  { rowAssetId: "crypto", colAssetId: "gold", value: -0.05 },
  { rowAssetId: "crypto", colAssetId: "exchange", value: -0.18 },

  // Property
  { rowAssetId: "property", colAssetId: "stock", value: 0.72 },
  { rowAssetId: "property", colAssetId: "bond", value: -0.49 },
  { rowAssetId: "property", colAssetId: "crypto", value: 0.41 },
  { rowAssetId: "property", colAssetId: "property", value: 1.00 },
  { rowAssetId: "property", colAssetId: "gold", value: -0.10 },
  { rowAssetId: "property", colAssetId: "exchange", value: -0.28 },

  // Gold
  { rowAssetId: "gold", colAssetId: "stock", value: -0.15 },
  { rowAssetId: "gold", colAssetId: "bond", value: 0.35 },
  { rowAssetId: "gold", colAssetId: "crypto", value: -0.05 },
  { rowAssetId: "gold", colAssetId: "property", value: -0.10 },
  { rowAssetId: "gold", colAssetId: "gold", value: 1.00 },
  { rowAssetId: "gold", colAssetId: "exchange", value: 0.48 },

  // Exchange
  { rowAssetId: "exchange", colAssetId: "stock", value: -0.31 },
  { rowAssetId: "exchange", colAssetId: "bond", value: 0.62 },
  { rowAssetId: "exchange", colAssetId: "crypto", value: -0.18 },
  { rowAssetId: "exchange", colAssetId: "property", value: -0.28 },
  { rowAssetId: "exchange", colAssetId: "gold", value: 0.48 },
  { rowAssetId: "exchange", colAssetId: "exchange", value: 1.00 }
];

// Scatter points simulating Joint Returns between VNINDEX and other assets to highlight custom pairs
export const MOCK_SCATTER_DATA: Record<string, ScatterPoint[]> = {
  "stock_crypto": [
    { x: -2.3, y: -4.5, date: "10-05-2026" },
    { x: 1.2, y: 2.1, date: "12-05-2026" },
    { x: 0.5, y: -0.8, date: "15-05-2026" },
    { x: 3.4, y: 7.8, date: "18-05-2026", isOutlier: true }, // Highlighted outlier
    { x: -1.1, y: -2.0, date: "20-05-2026" },
    { x: -0.2, y: 0.5, date: "22-05-2026" },
    { x: 1.8, y: 3.9, date: "25-05-2026" },
    { x: 2.1, y: 5.6, date: "28-05-2026" },
    { x: -3.5, y: -9.1, date: "01-06-2026", isOutlier: true }, // Outlier
    { x: 0.9, y: 1.5, date: "03-06-2026" },
    { x: -0.5, y: -1.2, date: "05-06-2026" },
    { x: 1.5, y: 2.8, date: "08-06-2026" },
    { x: 0.8, y: 1.9, date: "10-06-2026" }
  ],
  "stock_bond": [
    { x: -2.0, y: 0.4, date: "10-05-2026" },
    { x: 1.5, y: -0.3, date: "12-05-2026" },
    { x: 0.8, y: -0.1, date: "15-05-2026" },
    { x: 3.1, y: -1.2, date: "18-05-2026" },
    { x: -1.5, y: 0.5, date: "20-05-2026" },
    { x: -0.5, y: 0.1, date: "22-05-2026" },
    { x: 2.0, y: -0.4, date: "25-05-2026" },
    { x: 2.5, y: 1.2, date: "28-05-2026", isOutlier: true }, // positive relation outlier
    { x: -3.0, y: 0.9, date: "01-06-2026" },
    { x: 1.0, y: -0.2, date: "03-06-2026" },
    { x: -0.8, y: 0.2, date: "05-06-2026" },
    { x: 1.4, y: -0.4, date: "08-06-2026" }
  ],
  "default": [
    { x: -1.2, y: -1.0, date: "10-05-2026" },
    { x: 1.0, y: 1.1, date: "12-05-2026" },
    { x: 0.2, y: 0.3, date: "15-05-2026" },
    { x: 2.1, y: 2.4, date: "18-05-2026" },
    { x: -0.8, y: -0.7, date: "20-05-2026" },
    { x: -0.1, y: 0.0, date: "22-05-2026" },
    { x: 1.5, y: 1.6, date: "25-05-2026" },
    { x: 2.5, y: -1.5, date: "28-05-2026", isOutlier: true },
    { x: -2.5, y: -2.3, date: "01-06-2026" }
  ]
};

// 5. VND Public Debt Interest Rates Forecast (Fan Chart Channels)
export const DEBT_FORECAST_DATA: PublicDebtForecastSegment[] = [
  { year: "2024", baseRate: 3.50, p50High: 3.50, p50Low: 3.50, p75High: 3.50, p75Low: 3.50, p90High: 3.50, p90Low: 3.50 },
  { year: "2025", baseRate: 3.82, p50High: 3.98, p50Low: 3.65, p75High: 4.12, p75Low: 3.50, p90High: 4.30, p90Low: 3.32 },
  { year: "2026", baseRate: 4.15, p50High: 4.45, p50Low: 3.85, p75High: 4.70, p75Low: 3.60, p90High: 5.05, p90Low: 3.25 },
  { year: "2027", baseRate: 4.38, p50High: 4.80, p50Low: 3.95, p75High: 5.15, p75Low: 3.61, p90High: 5.60, p90Low: 3.10 },
  { year: "2028", baseRate: 4.52, p50High: 5.10, p50Low: 3.98, p75High: 5.58, p75Low: 3.55, p90High: 6.12, p90Low: 2.95 },
  { year: "2029", baseRate: 4.60, p50High: 5.35, p50Low: 3.88, p75High: 5.92, p75Low: 3.32, p90High: 6.65, p90Low: 2.65 },
  { year: "2030", baseRate: 4.75, p50High: 5.70, p50Low: 3.80, p75High: 6.40, p75Low: 3.10, p90High: 7.20, p90Low: 2.30 }
];

export const DEBT_BREAKDOWN: DebtBreakdownItem[] = [
  { source: "Trái phiếu Chính phủ Việt Nam", amountVND: 2280, percentage: 58.5, costOfDebt: "3.75 - 4.85%", maturityYears: 12.4 },
  { source: "Vay hợp vốn định chế đa quốc gia (ADB/WB)", amountVND: 980, percentage: 25.1, costOfDebt: "1.50 - 2.80%", maturityYears: 18.2 },
  { source: "Vay song phương ODA chiến lược", amountVND: 440, percentage: 11.3, costOfDebt: "0.95 - 1.80%", maturityYears: 22.0 },
  { source: "Trái phiếu quốc tế (Dự phòng)", amountVND: 200, percentage: 5.1, costOfDebt: "5.12 - 5.80%", maturityYears: 7.5 }
];

// 6. BOTTOM SECTOR MINI-DASHBOARD DATA
export const AGRI_EXPORTS: AgriExportItem[] = [
  { product: "Gạo chất lượng cao (ST25)", volumeTonnes: "3,820,000", valueMilUSD: 2450, yoyGrowth: 18.5, mainMarket: "Philippines / Indonesia", status: "tăng" },
  { product: "Cà phê Robusta chuyên sâu", volumeTonnes: "1,220,000", valueMilUSD: 3680, yoyGrowth: 32.4, mainMarket: "EU / Hoa Kỳ", status: "tăng" },
  { product: "Hạt điều tinh chế xuất khẩu", volumeTonnes: "480,000", valueMilUSD: 1890, yoyGrowth: 5.2, mainMarket: "Trung Quốc / EU", status: "ổn định" },
  { product: "Cao su tự nhiên tinh chế", volumeTonnes: "1,050,000", valueMilUSD: 1420, yoyGrowth: -2.8, mainMarket: "Trung Quốc / Nhật Bản", status: "giảm" },
  { product: "Rau quả và Trái cây nhiệt đới", volumeTonnes: "2,500,000", valueMilUSD: 2850, yoyGrowth: 22.1, mainMarket: "Đông Bắc Á", status: "tăng" },
  { product: "Tôm nước lợ & Thủy sản đông lạnh", volumeTonnes: "850,000", valueMilUSD: 3120, yoyGrowth: 4.8, mainMarket: "Nhật Bản / Mỹ", status: "ổn định" }
];

export const CPI_COMPONENTS: CpiComponent[] = [
  { category: "Hàng ăn & dịch vụ ăn ứng (33.5% Basket)", weight: 33.5, momChange: 0.28, yoyChange: 3.42, contribution: 1.15, riskLevel: "Trung bình" },
  { category: "Nhà ở, điện nước, VLXD (18.8% Basket)", weight: 18.8, momChange: 0.42, yoyChange: 4.15, contribution: 0.78, riskLevel: "Cao" },
  { category: "Giao thông & Nhiên liệu (9.7% Basket)", weight: 9.7, momChange: -1.05, yoyChange: 2.12, contribution: 0.21, riskLevel: "Thấp" },
  { category: "Giáo dục (6.2% Basket)", weight: 6.2, momChange: 0.00, yoyChange: 4.85, contribution: 0.30, riskLevel: "Trung bình" },
  { category: "Thiết bị & Đồ dùng gia đình (6.7% Basket)", weight: 6.7, momChange: 0.12, yoyChange: 1.85, contribution: 0.12, riskLevel: "Thấp" },
  { category: "Dịch vụ Y tế & Sức khỏe (5.4% Basket)", weight: 5.4, momChange: 0.55, yoyChange: 3.90, contribution: 0.21, riskLevel: "Trung bình" }
];

export const REAL_ESTATE_ZONES: RealEstateZone[] = [
  { area: "TP. Hồ Chí Minh (TP. Thủ Đức - Q.2)", segment: "Căn hộ Cao cấp", avgPricePerM2: 125, inventoryCount: 1420, transactionGrowth: 15.4, status: "Sốt nóng" },
  { area: "Hà Nội (Khu vực Tây Hồ)", segment: "Biệt thự / Nhà liền kề", avgPricePerM2: 240, inventoryCount: 380, transactionGrowth: 8.2, status: "Sốt nóng" },
  { area: "Bình Dương (Dĩ An - Thuận An)", segment: "Đất nền / Nhà xưởng giá tốt", avgPricePerM2: 45, inventoryCount: 2200, transactionGrowth: -4.5, status: "Trầm lắng" },
  { area: "Hà Nội (Nam Từ Liêm)", segment: "Căn hộ Khách hàng Trung lưu", avgPricePerM2: 68, inventoryCount: 1850, transactionGrowth: 12.1, status: "Cân bằng" },
  { area: "TP. Hồ Chí Minh (Quận 9 cũ)", segment: "Nhà phố dân cư / Shophouse", avgPricePerM2: 85, inventoryCount: 950, transactionGrowth: 2.8, status: "Cân bằng" }
];

// 7. DIGITAL GMV SECTORS FOR MINI SUNBURST-STYLE CHART (RIGHT COLUMN)
export const DIGITAL_GMV_SECTORS: DigitalGmvSector[] = [
  { name: "Thương mại điện tử (E-Commerce)", gmaValue: 18.2, growthYoy: 24.5, percentage: 56, color: "#06b6d4" },
  { name: "Du lịch trực tuyến (OTA)", gmaValue: 5.4, growthYoy: 18.2, percentage: 17, color: "#10b981" },
  { name: "Giao đồ ăn & Gọi xe (Food / Ride)", gmaValue: 3.9, growthYoy: 15.0, percentage: 12, color: "#fbbf24" },
  { name: "Truyền thông số & Giải trí", gmaValue: 2.8, growthYoy: 8.5, percentage: 9, color: "#8b5cf6" },
  { name: "Fintech & Tiện ích số khác", gmaValue: 1.9, growthYoy: 30.1, percentage: 6, color: "#ec4899" }
];
