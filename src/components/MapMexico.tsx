import React, { useEffect, useRef, useState } from 'react';
import * as echarts from 'echarts';
import { StateDatum } from '../types';
import { formatNumber } from '../data/mockData';

interface MapMexicoProps {
  data: StateDatum[];
  selectedState?: string;
  onStateClick?: (stateName: string) => void;
  metric?: string;
}

const MapMexico: React.FC<MapMexicoProps> = ({ 
  data, 
  selectedState, 
  onStateClick,
  metric = '订单量'
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts>();
  const [isLoading, setIsLoading] = useState(true);
  const [mapRegistered, setMapRegistered] = useState(false);

  // 初始化图表
  useEffect(() => {
    if (!chartRef.current) return;

    const container = chartRef.current;
    
    // 清理现有实例
    if (chartInstance.current) {
      try {
        chartInstance.current.dispose();
      } catch (e) {
        console.warn('Error disposing chart:', e);
      }
      chartInstance.current = undefined;
    }

    // 创建新实例
    try {
      chartInstance.current = echarts.init(container);
    } catch (e) {
      console.error('Error initializing chart:', e);
    }

    return () => {
      if (chartInstance.current) {
        try {
          chartInstance.current.dispose();
        } catch (e) {
          console.warn('Error disposing chart on cleanup:', e);
        }
        chartInstance.current = undefined;
      }
    };
  }, []);

  // 加载地图数据
  useEffect(() => {
    if (!chartInstance.current || mapRegistered) return;

    const loadMapData = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('/maps/mexico-states.json');
        const geoJson = await response.json();
        if (Array.isArray(geoJson.features)) {
          geoJson.features.forEach((f: any) => {
            if (f.properties) {
              if (Array.isArray(f.properties.name)) {
                f.properties.name = f.properties.name[0];
              }
              if (Array.isArray(f.properties.code)) {
                f.properties.code = f.properties.code[0];
              }
            }
          });
        }
        echarts.registerMap('mexico', geoJson);
        setMapRegistered(true);
        setIsLoading(false);
      } catch (error) {
        console.error('Failed to load map data:', error);
        setIsLoading(false);
      }
    };

    loadMapData();
  }, [mapRegistered]);

  // 更新图表配置
  useEffect(() => {
    if (!chartInstance.current || !mapRegistered || isLoading) return;

    const chart = chartInstance.current;

    // 准备热力图数据
    const mapData = data.map(item => ({
      name: item.name,
      value: item.value,
      yoy: item.yoy,
      qoq: item.qoq
    }));

    // 获取最大值用于设置visualMap
    const maxValue = Math.max(...data.map(d => d.value));

        const option: echarts.EChartsOption = {
          backgroundColor: 'transparent',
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
              const data = params.data || {};
              const stateName = params.name;
              const value = data.value || 0;
              const yoy = data.yoy;
              const qoq = data.qoq;
              
              let tooltip = `
                <div style="padding: 8px;">
                  <div style="font-weight: bold; color: #cfe1ff; margin-bottom: 6px;">
                    ${stateName}
                  </div>
                  <div style="color: #9fb4ff;">
                    ${metric}: <span style="color: #3b82f6; font-weight: bold;">${formatNumber(value)}</span>
                  </div>
              `;
              
              if (yoy !== undefined) {
                tooltip += `
                  <div style="color: #9fb4ff; margin-top: 4px;">
                    同比: <span style="color: ${yoy >= 0 ? '#10b981' : '#ef4444'};">${yoy > 0 ? '+' : ''}${yoy.toFixed(1)}%</span>
                  </div>
                `;
              }
              
              if (qoq !== undefined) {
                tooltip += `
                  <div style="color: #9fb4ff; margin-top: 2px;">
                    环比: <span style="color: ${qoq >= 0 ? '#10b981' : '#ef4444'};">${qoq > 0 ? '+' : ''}${qoq.toFixed(1)}%</span>
                  </div>
                `;
              }
              
              tooltip += '</div>';
              return tooltip;
            }
          },
          visualMap: {
            type: 'continuous',
            left: 'left',
            bottom: '10%',
            min: 0,
            max: maxValue,
            calculable: true,
            inRange: {
              color: ['#1e3a8a', '#3b82f6', '#93c5fd']
            },
            textStyle: {
              color: '#9fb4ff',
              fontSize: 11
            },
            backgroundColor: 'rgba(11, 35, 74, 0.8)',
            borderColor: 'rgba(255, 255, 255, 0.1)',
            borderWidth: 1,
            formatter: (value: number) => formatNumber(value)
          },
          geo: {
            map: 'mexico',
            roam: true,
            scaleLimit: {
              min: 0.8,
              max: 3
            },
            zoom: 1.1,
            center: [-102, 23.5],
            itemStyle: {
              borderColor: 'rgba(147, 197, 253, 0.3)',
              borderWidth: 1,
              areaColor: '#1e3a8a'
            },
            emphasis: {
              itemStyle: {
                areaColor: '#3b82f6',
                borderColor: '#93c5fd',
                borderWidth: 2
              },
              label: {
                show: true,
                color: '#cfe1ff',
                fontSize: 11,
                fontWeight: 'bold'
              }
            },
            select: {
              itemStyle: {
                areaColor: '#3b82f6',
                borderColor: '#93c5fd',
                borderWidth: 2
              },
              label: {
                show: true,
                color: '#cfe1ff',
                fontSize: 11,
                fontWeight: 'bold'
              }
            }
          },
          series: [
            {
              name: metric,
              type: 'map',
              map: 'mexico',
              geoIndex: 0,
              data: mapData,
              selectedMode: 'single',
              select: {
                itemStyle: {
                  areaColor: '#3b82f6'
                }
              }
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
        onStateClick?.(params.name);
      }
    });

    // 处理选中状态
    if (selectedState) {
      chart.dispatchAction({
        type: 'mapSelect',
        name: selectedState
      });
    } else {
      chart.dispatchAction({
        type: 'unselect',
        name: ''
      });
    }

    // 处理resize
    const handleResize = () => {
      chart.resize();
    };
    
    const resizeObserver = new ResizeObserver(handleResize);
    if (chartRef.current) {
      resizeObserver.observe(chartRef.current);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, [data, selectedState, metric, onStateClick, mapRegistered, isLoading]);

  return (
    <div 
      ref={chartRef} 
      className="h-full w-full relative"
      style={{ minHeight: '400px' }}
    >
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-deep-blue-700/50">
          <div className="text-deep-blue-100">加载地图数据中...</div>
        </div>
      )}
    </div>
  );
};

export default MapMexico;
