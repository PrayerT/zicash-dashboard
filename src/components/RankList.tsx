import React from 'react';
import { RankRow } from '../types';

interface RankListProps {
  data: RankRow[];
  title?: string;
  onItemClick?: (stateName: string) => void;
  selectedState?: string;
}

const RankList: React.FC<RankListProps> = ({ 
  data, 
  title = "州/指标排行", 
  onItemClick,
  selectedState 
}) => {
  const getRankIcon = (index: number) => {
    switch (index) {
      case 0:
        return '🥇';
      case 1:
        return '🥈';
      case 2:
        return '🥉';
      default:
        return `${index + 1}`;
    }
  };

  const getRankColor = (index: number) => {
    switch (index) {
      case 0:
        return 'text-yellow-400';
      case 1:
        return 'text-gray-300';
      case 2:
        return 'text-amber-600';
      default:
        return 'text-deep-blue-200';
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 space-y-1.5 overflow-y-auto custom-scrollbar">
        {data.map((item, index) => (
          <div
            key={item.name}
            className={`
              group relative flex items-center justify-between rounded-lg border p-2 
              transition-all duration-200 cursor-pointer
              ${selectedState === item.name 
                ? 'border-deep-blue-400 bg-deep-blue-400/20' 
                : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'
              }
            `}
            onClick={() => onItemClick?.(item.name)}
          >
            {/* 排名 */}
            <div className={`flex items-center space-x-3 flex-1 min-w-0`}>
              <div className={`text-lg font-bold ${getRankColor(index)} w-8 text-center`}>
                {getRankIcon(index)}
              </div>
              
              {/* 州名 */}
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-deep-blue-50 truncate">
                  {item.name}
                </div>
              </div>
            </div>

            {/* 进度条 */}
            <div className="flex items-center space-x-3 flex-1">
              <div className="flex-1 h-2 bg-deep-blue-800/50 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-deep-blue-400 to-deep-blue-600 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${item.value}%` }}
                />
              </div>
              
              {/* 数值 */}
              <div className="text-sm font-semibold text-deep-blue-100 w-12 text-right">
                {item.value}%
              </div>
            </div>

            {/* 悬浮效果 */}
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-deep-blue-400/0 to-deep-blue-400/10 opacity-0 transition-opacity duration-200 group-hover:opacity-100 pointer-events-none" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RankList;
