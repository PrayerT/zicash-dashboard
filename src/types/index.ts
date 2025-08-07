// 数据类型定义
export interface StateDatum {
  name: string;            // 需与 GeoJSON properties.name 对应
  code?: string;           // 可选，本地州代码
  value: number;           // 当前选中指标的值
  yoy?: number;            // 同比（%）
  qoq?: number;            // 环比（%）
}

export interface Kpi {
  label: string;
  value: number;
  delta?: number;
  deltaType?: 'up' | 'down' | 'flat';
}

export interface FeatureUsage {
  name: string;
  value: number;
}

export interface VendorsByCategory {
  category: string;
  count: number;
}

export interface RankRow {
  name: string;
  value: number;           // 0-100 映射后的百分比
}

export interface AlertItem {
  title: string;
  stateName: string;
  severity: 'high' | 'medium' | 'low';
  reason: string;
  action?: string;
}

export interface GroupSeries {
  x: string[];             // 州名
  series: {
    name: '客户量' | '订单量' | 'GMV';
    data: number[];
  }[];
}

export interface DashboardState {
  selectedState?: string;
  selectedMetric: 'orders' | 'customers' | 'gmv' | 'avgOrder';
  timeRange: 'week' | 'month' | 'quarter' | 'custom';
  selectedIndustry?: string;
}

export type MetricType = 'orders' | 'customers' | 'gmv' | 'avgOrder';
