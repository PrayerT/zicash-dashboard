import { Kpi, StateDatum, FeatureUsage, VendorsByCategory, RankRow, AlertItem, GroupSeries } from '../types';

// KPI 数据
export const kpis: Kpi[] = [
  { label: "平台访问量", value: 211472, delta: 12.3, deltaType: "up" },
  { label: "平台访问人数", value: 153201, delta: 9.6, deltaType: "up" },
  { label: "用户数量", value: 40211, delta: 3.2, deltaType: "up" },
  { label: "客户总量", value: 98231, delta: -1.1, deltaType: "down" },
  { label: "订单量", value: 65432, delta: 5.0, deltaType: "up" },
  { label: "平台合作商户", value: 12087, delta: 2.4, deltaType: "up" },
];

// 地图数据（墨西哥32个州）
export const mapStates: StateDatum[] = [
  { name: "Ciudad de México", code: "09", value: 320, yoy: 10.2, qoq: 3.1 },
  { name: "México", code: "15", value: 280, yoy: 7.5, qoq: 2.2 },
  { name: "Jalisco", code: "14", value: 190, yoy: 5.0, qoq: 1.8 },
  { name: "Nuevo León", code: "19", value: 240, yoy: 8.1, qoq: 2.6 },
  { name: "Puebla", code: "21", value: 150, yoy: 4.2, qoq: 1.2 },
  { name: "Guanajuato", code: "11", value: 170, yoy: 6.8, qoq: 2.1 },
  { name: "Chihuahua", code: "08", value: 130, yoy: 3.5, qoq: 0.9 },
  { name: "Sonora", code: "26", value: 110, yoy: 2.8, qoq: 0.7 },
  { name: "Veracruz de Ignacio de la Llave", code: "30", value: 140, yoy: 4.1, qoq: 1.3 },
  { name: "Tamaulipas", code: "28", value: 95, yoy: 2.2, qoq: 0.5 },
  { name: "Michoacán de Ocampo", code: "16", value: 85, yoy: 1.8, qoq: 0.4 },
  { name: "Baja California", code: "02", value: 120, yoy: 3.8, qoq: 1.1 },
  { name: "Oaxaca", code: "20", value: 75, yoy: 1.5, qoq: 0.3 },
  { name: "Chiapas", code: "07", value: 65, yoy: 1.2, qoq: 0.2 },
  { name: "Guerrero", code: "12", value: 55, yoy: 0.9, qoq: 0.1 },
  { name: "Hidalgo", code: "13", value: 45, yoy: 0.7, qoq: 0.1 },
  { name: "Coahuila de Zaragoza", code: "05", value: 90, yoy: 2.1, qoq: 0.6 },
  { name: "Sinaloa", code: "25", value: 80, yoy: 1.7, qoq: 0.4 },
  { name: "San Luis Potosí", code: "24", value: 70, yoy: 1.4, qoq: 0.3 },
  { name: "Yucatán", code: "31", value: 60, yoy: 1.1, qoq: 0.2 },
  { name: "Querétaro", code: "22", value: 100, yoy: 2.5, qoq: 0.7 },
  { name: "Morelos", code: "17", value: 40, yoy: 0.6, qoq: 0.1 },
  { name: "Durango", code: "10", value: 35, yoy: 0.5, qoq: 0.1 },
  { name: "Zacatecas", code: "32", value: 30, yoy: 0.4, qoq: 0.1 },
  { name: "Tabasco", code: "27", value: 50, yoy: 0.8, qoq: 0.2 },
  { name: "Aguascalientes", code: "01", value: 65, yoy: 1.3, qoq: 0.3 },
  { name: "Nayarit", code: "18", value: 25, yoy: 0.3, qoq: 0.1 },
  { name: "Campeche", code: "04", value: 20, yoy: 0.2, qoq: 0.1 },
  { name: "Tlaxcala", code: "29", value: 15, yoy: 0.1, qoq: 0.0 },
  { name: "Baja California Sur", code: "03", value: 35, yoy: 0.5, qoq: 0.1 },
  { name: "Colima", code: "06", value: 28, yoy: 0.4, qoq: 0.1 },
  { name: "Quintana Roo", code: "23", value: 45, yoy: 0.7, qoq: 0.2 },
];

// 功能使用 Top10
export const featureTop10: FeatureUsage[] = [
  { name: "收银", value: 500 },
  { name: "开票（SAT）", value: 420 },
  { name: "库存调整", value: 360 },
  { name: "报表导出", value: 310 },
  { name: "商品管理", value: 280 },
  { name: "会员管理", value: 250 },
  { name: "促销活动", value: 220 },
  { name: "财务对账", value: 190 },
  { name: "供应商管理", value: 160 },
  { name: "数据分析", value: 140 },
];

// 行业商户
export const vendorsByCategory: VendorsByCategory[] = [
  { category: "杂货", count: 2200 },
  { category: "餐饮", count: 1800 },
  { category: "服饰", count: 950 },
  { category: "电子数码", count: 720 },
  { category: "美容护理", count: 620 },
  { category: "家居用品", count: 480 },
  { category: "运动户外", count: 360 },
  { category: "汽车配件", count: 280 },
];

// 排行条（百分比映射后的展现值）
export const rankRows: RankRow[] = [
  { name: "Ciudad de México", value: 95 },
  { name: "Jalisco", value: 88 },
  { name: "Nuevo León", value: 80 },
  { name: "México", value: 75 },
  { name: "Puebla", value: 68 },
  { name: "Guanajuato", value: 60 },
  { name: "Chihuahua", value: 55 },
  { name: "Baja California", value: 50 },
  { name: "Sonora", value: 45 },
  { name: "Querétaro", value: 42 },
  { name: "Veracruz de Ignacio de la Llave", value: 38 },
  { name: "Tamaulipas", value: 35 },
  { name: "Michoacán de Ocampo", value: 32 },
  { name: "Oaxaca", value: 28 },
  { name: "Chiapas", value: 25 },
  { name: "Guerrero", value: 22 },
  { name: "Hidalgo", value: 20 },
  { name: "Coahuila de Zaragoza", value: 18 },
  { name: "Sinaloa", value: 15 },
  { name: "San Luis Potosí", value: 12 },
];

// 分组柱状图数据
export const groupBar: GroupSeries = {
  x: ["Ciudad de México", "México", "Jalisco", "Nuevo León", "Puebla", "Guanajuato", "Chihuahua", "Sonora"],
  series: [
    { name: "客户量", data: [120, 100, 90, 130, 160, 140, 120, 110] },
    { name: "订单量", data: [80, 120, 70, 110, 140, 110, 100, 90] },
    { name: "GMV", data: [60, 90, 120, 100, 130, 80, 140, 100] },
  ]
};

// 预警列表
export const alerts: AlertItem[] = [
  {
    title: "库存周转过慢",
    stateName: "Veracruz de Ignacio de la Llave",
    severity: "high",
    reason: "部分 SKU 超过50天未动销",
    action: "建议降价清仓/组合售卖"
  },
  {
    title: "开票失败率升高",
    stateName: "México",
    severity: "medium",
    reason: "SAT 返回超时增多",
    action: "检查开票队列与重试策略"
  },
  {
    title: "退款率异常",
    stateName: "Jalisco",
    severity: "medium",
    reason: "本周退款率达到8.5%",
    action: "核查商品质量与物流"
  },
  {
    title: "资金周转紧张",
    stateName: "Puebla",
    severity: "low",
    reason: "账期延长导致现金流减少",
    action: "优化收款周期"
  },
  {
    title: "支付异常频繁",
    stateName: "Guanajuato",
    severity: "high",
    reason: "银行卡支付失败率超过15%",
    action: "检查支付网关配置"
  },
  {
    title: "商户投诉增多",
    stateName: "Nuevo León",
    severity: "medium",
    reason: "客服投诉量比上月增长25%",
    action: "加强服务质量监控"
  },
  {
    title: "物流配送延迟",
    stateName: "Chihuahua",
    severity: "medium",
    reason: "平均配送时间超过承诺3天",
    action: "优化配送路线规划"
  },
  {
    title: "税务合规风险",
    stateName: "Baja California",
    severity: "high",
    reason: "CFDI开具不规范问题增多",
    action: "加强税务培训和审核"
  },
  {
    title: "系统响应缓慢",
    stateName: "Sonora",
    severity: "low",
    reason: "API平均响应时间超过2秒",
    action: "优化数据库查询性能"
  },
  {
    title: "用户流失率上升",
    stateName: "Querétaro",
    severity: "medium",
    reason: "月活跃用户下降12%",
    action: "推出用户留存活动"
  }
];

// 格式化函数
export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('es-MX').format(num);
};

export const formatCurrency = (num: number): string => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 0,
  }).format(num);
};

export const formatPercent = (num: number): string => {
  return `${num > 0 ? '+' : ''}${num.toFixed(1)}%`;
};
