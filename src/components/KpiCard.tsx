import React from 'react';
import CountUp from 'react-countup';
import { Kpi } from '../types';
import { formatNumber, formatPercent } from '../data/mockData';

interface KpiCardProps {
  kpi: Kpi;
  onClick?: () => void;
}

const KpiCard: React.FC<KpiCardProps> = ({ kpi, onClick }) => {
  const getDeltaColor = (deltaType?: string) => {
    switch (deltaType) {
      case 'up':
        return 'text-green-400';
      case 'down':
        return 'text-red-400';
      default:
        return 'text-deep-blue-200';
    }
  };

  const getDeltaIcon = (deltaType?: string) => {
    switch (deltaType) {
      case 'up':
        return '↗';
      case 'down':
        return '↘';
      default:
        return '→';
    }
  };

  return (
    <div 
      className={`
        relative overflow-hidden rounded-xl border border-white/10 bg-deep-blue-700/60 
        p-4 shadow-lg backdrop-blur-sm transition-all duration-300 
        hover:border-white/20 hover:bg-deep-blue-700/80 hover:shadow-xl
        ${onClick ? 'cursor-pointer' : ''}
      `}
      onClick={onClick}
    >
      {/* 背景装饰 */}
      <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-deep-blue-400/10" />
      <div className="absolute -bottom-2 -left-2 h-8 w-8 rounded-full bg-deep-blue-400/5" />
      
      <div className="relative">
        {/* 标题 */}
        <div className="mb-2 text-sm font-medium text-deep-blue-200">
          {kpi.label}
        </div>
        
        {/* 数值 */}
        <div className="mb-2 text-2xl font-bold text-deep-blue-50">
          <CountUp
            end={kpi.value}
            duration={2}
            separator=","
            preserveValue
          />
        </div>
        
        {/* 变化指标 */}
        {kpi.delta !== undefined && (
          <div className={`flex items-center text-sm ${getDeltaColor(kpi.deltaType)}`}>
            <span className="mr-1">{getDeltaIcon(kpi.deltaType)}</span>
            <span>{formatPercent(kpi.delta)}</span>
            <span className="ml-2 text-deep-blue-300">较上期</span>
          </div>
        )}
      </div>
      
      {/* 悬浮效果 */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-deep-blue-400/0 to-deep-blue-400/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </div>
  );
};

export default KpiCard;
