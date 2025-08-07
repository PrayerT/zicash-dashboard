import React from 'react';
import { AlertItem } from '../types';

interface AlertListProps {
  data: AlertItem[];
  onAlertClick?: (stateName: string) => void;
}

const AlertList: React.FC<AlertListProps> = ({ data, onAlertClick }) => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return {
          bg: 'bg-red-500/20',
          border: 'border-red-500/30',
          text: 'text-red-400',
          dot: 'bg-red-500'
        };
      case 'medium':
        return {
          bg: 'bg-yellow-500/20',
          border: 'border-yellow-500/30',
          text: 'text-yellow-400',
          dot: 'bg-yellow-500'
        };
      case 'low':
        return {
          bg: 'bg-blue-500/20',
          border: 'border-blue-500/30',
          text: 'text-blue-400',
          dot: 'bg-blue-500'
        };
      default:
        return {
          bg: 'bg-gray-500/20',
          border: 'border-gray-500/30',
          text: 'text-gray-400',
          dot: 'bg-gray-500'
        };
    }
  };

  const getSeverityLabel = (severity: string) => {
    switch (severity) {
      case 'high': return '高';
      case 'medium': return '中';
      case 'low': return '低';
      default: return '未知';
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 space-y-2 overflow-y-auto custom-scrollbar">
        {data.map((alert, index) => {
          const colors = getSeverityColor(alert.severity);
          
          return (
            <div
              key={index}
              className={`
                group relative rounded-lg border p-2 transition-all duration-200 cursor-pointer
                ${colors.bg} ${colors.border} hover:${colors.bg.replace('/20', '/30')}
              `}
              onClick={() => onAlertClick?.(alert.stateName)}
            >
              {/* 严重程度指示器 */}
              <div className="flex items-start space-x-2">
                <div className={`w-1.5 h-1.5 rounded-full ${colors.dot} mt-1.5 flex-shrink-0`} />
                
                <div className="flex-1 min-w-0">
                  {/* 标题和州名 */}
                  <div className="flex items-center justify-between mb-1">
                    <h5 className="text-sm font-semibold text-deep-blue-50 truncate">
                      {alert.title}
                    </h5>
                    <span className={`text-xs font-medium px-2 py-1 rounded ${colors.text} bg-current/10`}>
                      {getSeverityLabel(alert.severity)}
                    </span>
                  </div>
                  
                  {/* 州名 */}
                  <div className="text-xs text-deep-blue-200 mb-1">
                    📍 {alert.stateName}
                  </div>
                  
                  {/* 原因 */}
                  <div className="text-xs text-deep-blue-300 mb-1 leading-tight">
                    {alert.reason}
                  </div>
                  
                  {/* 建议动作 */}
                  {alert.action && (
                    <div className="text-xs text-deep-blue-400 bg-deep-blue-800/30 rounded px-1.5 py-0.5">
                      💡 {alert.action}
                    </div>
                  )}
                </div>
              </div>

              {/* 悬浮效果 */}
              <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent to-white/5 opacity-0 transition-opacity duration-200 group-hover:opacity-100 pointer-events-none" />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AlertList;
