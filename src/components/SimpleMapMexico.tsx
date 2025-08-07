import React, { useEffect, useRef } from 'react';
import { StateDatum } from '../types';

interface SimpleMapMexicoProps {
  data: StateDatum[];
  selectedState?: string;
  onStateClick?: (stateName: string) => void;
  metric?: string;
}

const SimpleMapMexico: React.FC<SimpleMapMexicoProps> = ({ 
  data, 
  selectedState, 
  onStateClick,
  metric = '订单量'
}) => {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 简单的地图占位符，显示数据
    if (!chartRef.current) return;

    const maxValue = Math.max(...data.map(d => d.value));
    const minValue = Math.min(...data.map(d => d.value));

    // 创建简单的热力图表示
    const mapHTML = `
      <div class="h-full flex flex-col justify-center items-center text-deep-blue-100">
        <div class="text-lg font-semibold mb-4">墨西哥分州 ${metric} 热力图</div>
        <div class="grid grid-cols-4 gap-2 text-xs">
          ${data.slice(0, 16).map(state => {
            const intensity = (state.value - minValue) / (maxValue - minValue);
            const bgOpacity = 0.3 + intensity * 0.7;
            return `
              <div 
                class="p-2 rounded cursor-pointer border border-white/10 ${selectedState === state.name ? 'border-deep-blue-400' : ''}" 
                style="background-color: rgba(59, 130, 246, ${bgOpacity})"
                onclick="window.dispatchEvent(new CustomEvent('stateClick', {detail: '${state.name}'}))"
              >
                <div class="font-medium">${state.name.length > 10 ? state.name.substring(0, 10) + '...' : state.name}</div>
                <div class="text-deep-blue-200">${state.value.toLocaleString()}</div>
              </div>
            `;
          }).join('')}
        </div>
        <div class="mt-4 text-sm text-deep-blue-300">
          显示前16个州 • 最大值: ${maxValue.toLocaleString()} • 最小值: ${minValue.toLocaleString()}
        </div>
      </div>
    `;

    chartRef.current.innerHTML = mapHTML;

    // 监听点击事件
    const handleStateClick = (event: CustomEvent) => {
      onStateClick?.(event.detail);
    };

    window.addEventListener('stateClick', handleStateClick as EventListener);

    return () => {
      window.removeEventListener('stateClick', handleStateClick as EventListener);
    };
  }, [data, selectedState, metric, onStateClick]);

  return (
    <div 
      ref={chartRef} 
      className="h-full w-full relative bg-deep-blue-800/20 rounded-lg"
      style={{ minHeight: '400px' }}
    />
  );
};

export default SimpleMapMexico;
