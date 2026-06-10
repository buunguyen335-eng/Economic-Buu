/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Sparkline series structure
export interface SparklineData {
  value: number;
  label: string;
}

export interface MetricItem {
  id: string;
  name: string;
  currentValue: string;
  changeRate: number; // positive or negative percentage
  isPositive: boolean;
  history: SparklineData[];
  accentColor: 'cyan' | 'green' | 'gold';
}

// FDI Vietnam Zone structure
export interface FdiZone {
  id: string;
  name: string;
  fdiValueUSD: number; // Billions USD
  projectCount: number;
  topSectors: { sector: string; value: number }[];
  color: string;
  hoverColor: string;
}

export interface FdiIndustryShare {
  industry: string;
  share: number; // Percentage
  valueUSD: number; // Billions USD
  color: string;
}

// Supply Chain Interface
export interface SChainNode {
  id: string; // e.g. "VN", "SG"
  name: string; // "Việt Nam", "Singapore"
  x: number; // coord for visual layout
  y: number;
  size: number;
  type: 'core' | 'hub' | 'tier2';
}

export interface SChainLink {
  source: string;
  target: string;
  flowValue: number; // Relative width/thickness
  flowSpeed: 'fast' | 'normal' | 'slow';
  activeCount: number;
  cargoType: string;
}

// Multi-Asset Correlation Heatmap
export interface AssetInfo {
  id: string;
  name: string;
  ticker: string;
  category: string;
  volatility: string;
  dailyVolume: string;
}

export interface CorrelationCell {
  rowAssetId: string;
  colAssetId: string;
  value: number; // e.g., -1.0 to 1.0
}

export interface ScatterPoint {
  x: number; // asset A daily return %
  y: number; // asset B daily return %
  date: string;
  isOutlier?: boolean;
}

// VND Public Debt Fan Chart Forecast
export interface PublicDebtForecastSegment {
  year: string;
  baseRate: number; // standard central line
  p50High: number;  // 50% confidence upper bound
  p50Low: number;   // 50% confidence lower bound
  p75High: number;  // 75% confidence upper bound
  p75Low: number;   // 75% confidence lower bound
  p90High: number;  // 90% confidence upper bound
  p90Low: number;   // 90% confidence lower bound
}

export interface DebtBreakdownItem {
  source: string;
  amountVND: number; // Trillion VND
  percentage: number;
  costOfDebt: string;
  maturityYears: number;
}

// Sector Specific Bottom Mini Dashboard Items
export interface AgriExportItem {
  product: string;
  volumeTonnes: string;
  valueMilUSD: number;
  yoyGrowth: number;
  mainMarket: string;
  status: 'tăng' | 'giảm' | 'ổn định';
}

export interface CpiComponent {
  category: string;
  weight: number; // CPI basket weight
  momChange: number; // %
  yoyChange: number; // %
  contribution: number; // CPI contribution
  riskLevel: 'Thấp' | 'Trung bình' | 'Cao';
}

export interface RealEstateZone {
  area: string; // Hanoi, HCMC, Binh Duong
  segment: string; // Can ho, Biet thu, Dat nen
  avgPricePerM2: number; // Million VND
  inventoryCount: number;
  transactionGrowth: number; // %
  status: 'Sốt nóng' | 'Cân bằng' | 'Trầm lắng';
}

// Right column Info Items
export interface DigitalGmvSector {
  name: string;
  gmaValue: number; // Billions
  growthYoy: number;
  percentage: number;
  color: string;
}
