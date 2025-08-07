import React, { useState } from 'react';
import AutoScale from './AutoScale';
import KpiCard from './KpiCard';
import Panel from './Panel';
import InteractiveMapMexico from './InteractiveMapMexico';
import ErrorBoundary from './ErrorBoundary';
import PieTop10 from './PieTop10';
import RankList from './RankList';
import BarVendors from './BarVendors';
import AlertList from './AlertList';
import GroupBar from './GroupBar';
import { DashboardState, MetricType } from '../types';
import { 
  kpis, 
  mapStates, 
  featureTop10, 
  vendorsByCategory, 
  rankRows, 
  alerts, 
  groupBar 
} from '../data/mockData';

const Dashboard: React.FC = () => {
  const [dashboardState, setDashboardState] = useState<DashboardState>({
    selectedMetric: 'orders',
    timeRange: 'month'
  });

  const handleStateClick = (stateName: string) => {
    setDashboardState(prev => ({
      ...prev,
      selectedState: prev.selectedState === stateName ? undefined : stateName
    }));
  };

  const handleKpiClick = (metric: MetricType) => {
    setDashboardState(prev => ({
      ...prev,
      selectedMetric: metric
    }));
  };

  const handleResetView = () => {
    setDashboardState(prev => ({
      ...prev,
      selectedState: undefined,
      selectedIndustry: undefined
    }));
  };

  const getMetricLabel = (metric: MetricType) => {
    switch (metric) {
      case 'orders': return '订单量';
      case 'customers': return '客户量';
      case 'gmv': return 'GMV';
      case 'avgOrder': return '平均客单价';
      default: return '订单量';
    }
  };

  const FilterBar = () => (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
      {/* 左侧：面包屑导航 */}
      <div className="flex items-center space-x-2 text-sm text-deep-blue-200">
        <span>全国</span>
        {dashboardState.selectedState && (
          <>
            <span>/</span>
            <span className="text-deep-blue-100 font-medium">{dashboardState.selectedState}</span>
          </>
        )}
        {dashboardState.selectedState && (
          <button
            onClick={handleResetView}
            className="ml-2 px-2 py-1 text-xs bg-deep-blue-400/20 text-deep-blue-100 rounded hover:bg-deep-blue-400/30 transition-colors"
          >
            重置
          </button>
        )}
      </div>

      {/* 右侧：时间和指标筛选 */}
      <div className="flex items-center space-x-4">
        {/* 时间范围 */}
        <div className="flex items-center space-x-2">
          <span className="text-sm text-deep-blue-200">时间:</span>
          <select 
            value={dashboardState.timeRange}
            onChange={(e) => setDashboardState(prev => ({ ...prev, timeRange: e.target.value as any }))}
            className="bg-deep-blue-700/60 border border-white/10 rounded px-2 py-1 text-sm text-deep-blue-100 focus:outline-none focus:border-deep-blue-400"
          >
            <option value="week">本周</option>
            <option value="month">本月</option>
            <option value="quarter">本季度</option>
            <option value="custom">自定义</option>
          </select>
        </div>

        {/* 指标选择 */}
        <div className="flex items-center space-x-2">
          <span className="text-sm text-deep-blue-200">指标:</span>
          <select 
            value={dashboardState.selectedMetric}
            onChange={(e) => setDashboardState(prev => ({ ...prev, selectedMetric: e.target.value as MetricType }))}
            className="bg-deep-blue-700/60 border border-white/10 rounded px-2 py-1 text-sm text-deep-blue-100 focus:outline-none focus:border-deep-blue-400"
          >
            <option value="orders">订单量</option>
            <option value="customers">客户量</option>
            <option value="gmv">GMV</option>
            <option value="avgOrder">平均客单价</option>
          </select>
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full min-h-screen overflow-auto md:overflow-hidden bg-radial-blue relative">
      {/* 背景装饰 */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-deep-blue-400 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-deep-blue-600 rounded-full blur-3xl" />
      </div>
      
      <AutoScale width={1600} height={900}>
        <div className="p-3 space-y-2">
          {/* 标题栏 */}
          <div className="text-center mb-6">
            <h1 className="text-4xl font-bold text-deep-blue-50 mb-2">
              Zicash - 墨西哥轻量化智能收银 ERP
            </h1>
            <p className="text-deep-blue-200">实时数据大屏监控平台</p>
          </div>

          {/* 筛选条 */}
          <FilterBar />

          {/* 顶部 KPI 卡片 - 6列 */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 md:h-32">
            {kpis.map((kpi, index) => (
              <KpiCard
                key={index}
                kpi={kpi}
                onClick={() => {
                  const metricMap: { [key: string]: MetricType } = {
                    '平台访问量': 'orders',
                    '平台访问人数': 'customers',
                    '用户数量': 'customers',
                    '客户总量': 'customers',
                    '订单量': 'orders',
                    '平台合作商户': 'orders'
                  };
                  handleKpiClick(metricMap[kpi.label] || 'orders');
                }}
              />
            ))}
          </div>

          {/* 主内容区域 - 统一网格布局 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:h-[670px]">
            {/* 左栏 - 3列 */}
            <div className="col-span-12 md:col-span-3 flex flex-col justify-between h-full">
              {/* 功能使用 Top10 */}
              <Panel title="功能使用 Top 10" className="h-auto md:h-[315px]">
                <PieTop10
                  data={featureTop10}
                  onFeatureClick={(featureName) => {
                    console.log('Feature clicked:', featureName);
                  }}
                />
              </Panel>

              {/* 州排行条 */}
              <Panel title={`${getMetricLabel(dashboardState.selectedMetric)}排行`} className="h-auto md:h-[315px]">
                <RankList
                  data={rankRows}
                  onItemClick={handleStateClick}
                  selectedState={dashboardState.selectedState}
                />
              </Panel>
            </div>

            {/* 中栏 - 6列 */}
            <div className="col-span-12 md:col-span-6 flex flex-col justify-between h-full">
              {/* 地图区域 */}
              <Panel
                title="墨西哥分州热力地图"
                className="h-auto md:h-[450px]"
                actions={
                  <div className="text-sm text-deep-blue-200">
                    当前指标: {getMetricLabel(dashboardState.selectedMetric)}
                  </div>
                }
              >
                <ErrorBoundary>
                  <InteractiveMapMexico
                    data={mapStates}
                    selectedState={dashboardState.selectedState}
                    onStateClick={handleStateClick}
                    metric={getMetricLabel(dashboardState.selectedMetric)}
                  />
                </ErrorBoundary>
              </Panel>

              {/* 底部 - 分组柱状图 */}
              <Panel title="分州对比（客户量/订单量/GMV）" className="h-auto md:h-[200px]">
                <GroupBar
                  data={groupBar}
                  onStateClick={handleStateClick}
                  selectedState={dashboardState.selectedState}
                />
              </Panel>
            </div>

            {/* 右栏 - 3列 */}
            <div className="col-span-12 md:col-span-3 flex flex-col justify-between h-full">
              {/* 平台合作商户 */}
              <Panel title="平台合作商户" className="h-auto md:h-[315px]">
                <BarVendors
                  data={vendorsByCategory}
                  onCategoryClick={(category) => {
                    setDashboardState(prev => ({
                      ...prev,
                      selectedIndustry: category
                    }));
                  }}
                />
              </Panel>

              {/* 预警榜 */}
              <Panel title="预警榜/风控提示" className="h-auto md:h-[315px]">
                <AlertList
                  data={alerts}
                  onAlertClick={handleStateClick}
                />
              </Panel>
            </div>
          </div>
        </div>
      </AutoScale>
    </div>
  );
};

export default Dashboard;
