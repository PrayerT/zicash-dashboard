import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { FeatureUsage } from '../types';

interface PieTop10Props {
  data: FeatureUsage[];
  onFeatureClick?: (featureName: string) => void;
}

const PieTop10: React.FC<PieTop10Props> = ({ data, onFeatureClick }) => {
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

    // 配置颜色
    const colors = [
      '#3b82f6', '#1e40af', '#2563eb', '#1d4ed8', '#1e3a8a',
      '#60a5fa', '#93c5fd', '#dbeafe', '#4f46e5', '#6366f1'
    ];

    const option: echarts.EChartsOption = {
      backgroundColor: 'transparent',
      color: colors,
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(11, 35, 74, 0.95)',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        textStyle: {
          color: '#cfe1ff',
          fontSize: 12
        },
        formatter: (params: any) => {
          return `
            <div style="padding: 8px;">
              <div style="font-weight: bold; color: #cfe1ff; margin-bottom: 6px;">
                ${params.name}
              </div>
              <div style="color: #9fb4ff;">
                使用次数: <span style="color: #3b82f6; font-weight: bold;">${params.value}</span>
              </div>
              <div style="color: #9fb4ff; margin-top: 2px;">
                占比: <span style="color: #3b82f6; font-weight: bold;">${params.percent}%</span>
              </div>
            </div>
          `;
        }
      },
      legend: {
        orient: 'vertical',
        right: '2%',
        top: 'center',
        textStyle: {
          color: '#9fb4ff',
          fontSize: 11
        },
        itemGap: 6,
        itemWidth: 10,
        itemHeight: 10,
        formatter: (name: string) => {
          // 限制图例文本长度
          return name.length > 8 ? name.substring(0, 8) + '...' : name;
        }
      },
      series: [
        {
          name: '功能使用',
          type: 'pie',
          radius: ['35%', '75%'],
          center: ['40%', '50%'],
          avoidLabelOverlap: false,
          padAngle: 2,
          itemStyle: {
            borderRadius: 4,
            borderColor: 'rgba(11, 35, 74, 0.8)',
            borderWidth: 2
          },
          label: {
            show: false,
            position: 'center'
          },
          emphasis: {
            label: {
              show: true,
              fontSize: '14',
              fontWeight: 'bold',
              color: '#cfe1ff',
              formatter: (params: any) => {
                return `${params.name}\n${params.percent}%`;
              }
            },
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(59, 130, 246, 0.3)'
            }
          },
          labelLine: {
            show: false
          },
          data: data.map(item => ({
            value: item.value,
            name: item.name
          })),
          animationType: 'scale',
          animationEasing: 'quarticOut',
          animationDelay: (idx: number) => idx * 50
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
        onFeatureClick?.(params.name);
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
  }, [data, onFeatureClick]);

  return (
    <div 
      ref={chartRef} 
      className="h-full w-full"
      style={{ minHeight: '260px', height: '100%' }}
    />
  );
};

export default PieTop10;
