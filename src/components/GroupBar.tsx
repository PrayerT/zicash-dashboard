import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { GroupSeries } from '../types';
import { formatNumber, formatCurrency } from '../data/mockData';

interface GroupBarProps {
  data: GroupSeries;
  onStateClick?: (stateName: string) => void;
  selectedState?: string;
}

const GroupBar: React.FC<GroupBarProps> = ({ data, onStateClick, selectedState }) => {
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
    if (!chartInstance.current || !data.x.length) return;

    const chart = chartInstance.current;

    // 配置系列颜色
    const seriesColors = ['#3b82f6', '#1e40af', '#60a5fa'];

    const option: echarts.EChartsOption = {
      backgroundColor: 'transparent',
      color: seriesColors,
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
          let tooltip = `
            <div style="padding: 8px;">
              <div style="font-weight: bold; color: #cfe1ff; margin-bottom: 8px;">
                ${params[0].name}
              </div>
          `;
          
          params.forEach((param: any) => {
            const value = param.seriesName === 'GMV' 
              ? formatCurrency(param.value * 1000) // GMV 显示为货币
              : formatNumber(param.value);
              
            tooltip += `
              <div style="color: #9fb4ff; margin-bottom: 4px;">
                <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background-color: ${param.color}; margin-right: 8px;"></span>
                ${param.seriesName}: <span style="color: #3b82f6; font-weight: bold;">${value}</span>
              </div>
            `;
          });
          
          tooltip += '</div>';
          return tooltip;
        }
      },
      legend: {
        data: data.series.map(s => s.name),
        top: '5%',
        textStyle: {
          color: '#9fb4ff',
          fontSize: 12
        },
        itemGap: 20
      },
      grid: {
        left: '3%',
        right: '4%',
        top: '20%',
        bottom: '15%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: data.x,
        axisLabel: {
          color: '#9fb4ff',
          fontSize: 10,
          interval: 0,
          rotate: 30,
          formatter: (value: string) => {
            // 截断过长的州名
            return value.length > 8 ? value.substring(0, 8) + '...' : value;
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
      series: data.series.map((series, index) => ({
        name: series.name,
        type: 'bar',
        data: series.data,
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: seriesColors[index] },
            { offset: 1, color: echarts.color.modifyAlpha(seriesColors[index], 0.7) }
          ]),
          borderRadius: [2, 2, 0, 0]
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowColor: `${seriesColors[index]}30`
          }
        },
        animationDelay: (idx: number) => idx * 50 + index * 100
      })),
      animation: true,
      animationDuration: 800,
      animationEasing: 'quarticOut',
      dataZoom: data.x.length > 8 ? [
        {
          type: 'slider',
          bottom: '5%',
          height: 20,
          start: 0,
          end: 80,
          textStyle: {
            color: '#9fb4ff',
            fontSize: 10
          },
          handleStyle: {
            color: '#3b82f6'
          },
          borderColor: 'rgba(255, 255, 255, 0.1)',
          fillerColor: 'rgba(59, 130, 246, 0.2)'
        }
      ] : undefined
    };

    chart.setOption(option);

    // 处理点击事件
    chart.off('click');
    chart.on('click', (params: any) => {
      if (params.componentType === 'series') {
        onStateClick?.(params.name);
      }
    });

    // 高亮选中的州
    if (selectedState) {
      const stateIndex = data.x.findIndex(x => x === selectedState);
      if (stateIndex >= 0) {
        chart.dispatchAction({
          type: 'highlight',
          seriesIndex: 'all',
          dataIndex: stateIndex
        });
      }
    } else {
      chart.dispatchAction({
        type: 'downplay',
        seriesIndex: 'all'
      });
    }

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
  }, [data, onStateClick, selectedState]);

  return (
    <div 
      ref={chartRef} 
      className="h-full w-full"
      style={{ minHeight: '160px', height: '100%' }}
    />
  );
};

export default GroupBar;
