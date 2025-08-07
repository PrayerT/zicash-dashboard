import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { VendorsByCategory } from '../types';
import { formatNumber } from '../data/mockData';

interface BarVendorsProps {
  data: VendorsByCategory[];
  onCategoryClick?: (category: string) => void;
}

const BarVendors: React.FC<BarVendorsProps> = ({ data, onCategoryClick }) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts>();

  // 初始化图表
  useEffect(() => {
    if (!chartRef.current) return;

    const initChart = () => {
      if (chartInstance.current) {
        chartInstance.current.dispose();
      }
      chartInstance.current = echarts.init(chartRef.current);
    };

    initChart();

    return () => {
      if (chartInstance.current) {
        chartInstance.current.dispose();
        chartInstance.current = undefined;
      }
    };
  }, []);

  // 更新图表数据
  useEffect(() => {
    if (!chartInstance.current || !data.length) return;

    const chart = chartInstance.current;

    const option: echarts.EChartsOption = {
      backgroundColor: 'transparent',
      grid: {
        left: '8%',
        right: '3%',
        top: '8%',
        bottom: '20%',
        containLabel: true
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        },
        backgroundColor: 'rgba(11, 35, 74, 0.95)',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        textStyle: {
          color: '#cfe1ff',
          fontSize: 12
        },
        formatter: (params: any) => {
          const data = params[0];
          return `
            <div style="padding: 8px;">
              <div style="font-weight: bold; color: #cfe1ff; margin-bottom: 6px;">
                ${data.name}
              </div>
              <div style="color: #9fb4ff;">
                商户数量: <span style="color: #3b82f6; font-weight: bold;">${formatNumber(data.value)}</span>
              </div>
            </div>
          `;
        }
      },
      xAxis: {
        type: 'category',
        data: data.map(item => item.category),
        axisLabel: {
          color: '#9fb4ff',
          fontSize: 11,
          interval: 0,
          rotate: 45,
          formatter: (value: string) => {
            return value.length > 4 ? value.substring(0, 4) + '...' : value;
          }
        },
        axisLine: {
          lineStyle: {
            color: 'rgba(255, 255, 255, 0.1)'
          }
        },
        axisTick: {
          show: false
        }
      },
      yAxis: {
        type: 'value',
        axisLabel: {
          color: '#9fb4ff',
          fontSize: 10,
          formatter: (value: number) => {
            if (value >= 1000) {
              return `${(value / 1000).toFixed(1)}k`;
            }
            return value.toString();
          }
        },
        axisLine: {
          show: false
        },
        axisTick: {
          show: false
        },
        splitLine: {
          lineStyle: {
            color: 'rgba(255, 255, 255, 0.1)',
            type: 'dashed'
          }
        }
      },
      series: [
        {
          name: '商户数量',
          type: 'bar',
          data: data.map(item => item.count),
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#3b82f6' },
              { offset: 1, color: '#1e3a8a' }
            ]),
            borderRadius: [4, 4, 0, 0]
          },
          emphasis: {
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#60a5fa' },
                { offset: 1, color: '#2563eb' }
              ]),
              shadowBlur: 10,
              shadowColor: 'rgba(59, 130, 246, 0.3)'
            }
          },
          barWidth: '60%',
          animationDelay: (idx: number) => idx * 100
        }
      ],
      animation: true,
      animationDuration: 800,
      animationEasing: 'quarticOut'
    };

    chart.setOption(option);

    // 处理点击事件
    chart.off('click');
    chart.on('click', (params: any) => {
      if (params.componentType === 'series') {
        onCategoryClick?.(params.name);
      }
    });

    // 处理resize
    const handleResize = () => {
      if (chart && !chart.isDisposed()) {
        chart.resize();
      }
    };
    
    // 监听全局 resize 事件（来自 AutoScale）
    window.addEventListener('echarts-resize', handleResize);
    window.addEventListener('resize', handleResize);
    
    const resizeObserver = new ResizeObserver(handleResize);
    if (chartRef.current) {
      resizeObserver.observe(chartRef.current);
    }

    return () => {
      window.removeEventListener('echarts-resize', handleResize);
      window.removeEventListener('resize', handleResize);
      resizeObserver.disconnect();
    };
  }, [data, onCategoryClick]);

  return (
    <div 
      ref={chartRef} 
      className="h-full w-full"
      style={{ minHeight: '260px', height: '100%' }}
    />
  );
};

export default BarVendors;
