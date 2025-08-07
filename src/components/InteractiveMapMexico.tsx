import React, { useEffect, useRef, useState } from 'react';
import * as echarts from 'echarts';
import type { StateDatum } from '../types';
import { formatNumber, formatPercent } from '../data/mockData';

interface InteractiveMapMexicoProps {
  data: StateDatum[];
  selectedState?: string;
  onStateClick?: (stateName: string) => void;
  metric?: string;
}

const InteractiveMapMexico: React.FC<InteractiveMapMexicoProps> = ({ 
  data, 
  selectedState, 
  onStateClick,
  metric = '订单量'
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts>();
  const [isLoading, setIsLoading] = useState(true);
  const [mapRegistered, setMapRegistered] = useState(false);
  const [selectedStateInfo, setSelectedStateInfo] = useState<StateDatum | null>(null);
  const [showDetailPanel, setShowDetailPanel] = useState(false);

  // 初始化图表 - 只在第一次加载时调用
  useEffect(() => {
    const container = chartRef.current;
    if (!container || chartInstance.current) return;

    chartInstance.current = echarts.init(container);

    return () => {
      chartInstance.current?.dispose();
      chartInstance.current = undefined;
    };
  }, []);

  // 加载地图数据
  useEffect(() => {
    if (!chartInstance.current || mapRegistered) return;

    const loadMapData = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('/maps/mexico-states.json');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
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

    // 清理之前的事件监听器
    try {
      chart.off('click');
      chart.off('mouseover'); 
      chart.off('mouseout');
    } catch (e) {
      console.warn('Error removing event listeners:', e);
    }

    // 准备热力图数据
    const mapData = data.map(item => ({
      name: item.name,
      value: item.value,
      yoy: item.yoy,
      qoq: item.qoq
    }));

    // 调试：打印地图数据
    console.log('Map data for debugging:', mapData.slice(0, 5));

    // 获取最大值和最小值用于设置visualMap
    const values = data.map(d => d.value);
    const maxValue = Math.max(...values);
    const minValue = Math.min(...values);

    const option: echarts.EChartsOption = {
      backgroundColor: 'transparent',
      animation: true,
      animationDuration: 1000,
      animationEasing: 'cubicOut',
      
      // 标题
      title: {
        text: '墨西哥分州热力地图',
        subtext: `当前指标: ${metric}`,
        left: 'center',
        top: 10,
        textStyle: {
          color: '#cfe1ff',
          fontSize: 18,
          fontWeight: 'bold'
        },
        subtextStyle: {
          color: '#9fb4ff',
          fontSize: 12
        }
      },

      // 工具栏
      toolbox: {
        show: true,
        orient: 'vertical',
        left: 'right',
        top: 'center',
        feature: {
          restore: {
            title: '重置',
            iconStyle: {
              color: '#9fb4ff'
            }
          },
          saveAsImage: {
            title: '保存图片',
            iconStyle: {
              color: '#9fb4ff'
            }
          }
        }
      },

      // 提示框
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(11, 35, 74, 0.95)',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        borderRadius: 8,
        textStyle: {
          color: '#cfe1ff',
          fontSize: 13
        },
        padding: [12, 16],
        formatter: (params: any) => {
          const data = params.data || {};
          const stateName = params.name;
          const value = data.value || 0;
          const yoy = data.yoy;
          const qoq = data.qoq;
          
          let tooltip = `
            <div style="min-width: 200px;">
              <div style="font-weight: bold; color: #cfe1ff; margin-bottom: 8px; font-size: 14px;">
                ${stateName}
              </div>
              <div style="color: #9fb4ff; margin-bottom: 6px;">
                ${metric}: <span style="color: #3b82f6; font-weight: bold; font-size: 16px;">${formatNumber(value)}</span>
              </div>
          `;
          
          if (yoy !== undefined) {
            const yoyColor = yoy >= 0 ? '#10b981' : '#ef4444';
            tooltip += `
              <div style="color: #9fb4ff; margin-bottom: 4px; display: flex; justify-content: space-between;">
                <span>同比:</span>
                <span style="color: ${yoyColor}; font-weight: bold;">${formatPercent(yoy)}</span>
              </div>
            `;
          }
          
          if (qoq !== undefined) {
            const qoqColor = qoq >= 0 ? '#10b981' : '#ef4444';
            tooltip += `
              <div style="color: #9fb4ff; display: flex; justify-content: space-between;">
                <span>环比:</span>
                <span style="color: ${qoqColor}; font-weight: bold;">${formatPercent(qoq)}</span>
              </div>
            `;
          }
          
          tooltip += `
              <div style="margin-top: 8px; color: #7c93ff; font-size: 11px; text-align: center;">
                点击查看详细信息
              </div>
            </div>
          `;
          return tooltip;
        }
      },

      // 视觉映射
      visualMap: {
        type: 'continuous',
        left: 20,
        bottom: 60,
        min: minValue,
        max: maxValue,
        calculable: true,
        realtime: true,
        inRange: {
          color: [
            '#0f172a', // 最小值 - 深蓝
            '#1e293b', 
            '#334155',
            '#475569',
            '#64748b',
            '#94a3b8',
            '#cbd5e1',
            '#e2e8f0',
            '#f1f5f9'  // 最大值 - 浅蓝
          ]
        },
        outOfRange: {
          color: '#1e3a8a'
        },
        textStyle: {
          color: '#9fb4ff',
          fontSize: 11
        },
        backgroundColor: 'rgba(11, 35, 74, 0.8)',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        padding: [8, 12],
        formatter: (value: any) => formatNumber(Number(value) || 0),
        // 增强交互
        controller: {
          inRange: {
            color: ['#3b82f6', '#93c5fd']
          }
        }
      },

      // 地理坐标系
      geo: {
        map: 'mexico',
        roam: true, // 启用缩放和平移
        scaleLimit: {
          min: 0.6,
          max: 5
        },
        zoom: 1.2,
        center: [-102, 23.5],
        aspectScale: 0.8,
        itemStyle: {
          borderColor: 'rgba(147, 197, 253, 0.4)',
          borderWidth: 1,
          areaColor: '#1e3a8a',
          shadowColor: 'rgba(0, 0, 0, 0.3)',
          shadowBlur: 10
        },
        emphasis: {
          itemStyle: {
            areaColor: '#3b82f6',
            borderColor: '#93c5fd',
            borderWidth: 2,
            shadowColor: 'rgba(59, 130, 246, 0.6)',
            shadowBlur: 20
          },
          label: {
            show: true,
            color: '#cfe1ff',
            fontSize: 12,
            fontWeight: 'bold',
            backgroundColor: 'rgba(11, 35, 74, 0.8)',
            borderColor: 'rgba(255, 255, 255, 0.2)',
            borderWidth: 1,
            padding: [4, 8]
          }
        },
        select: {
          itemStyle: {
            areaColor: '#2563eb',
            borderColor: '#93c5fd',
            borderWidth: 3,
            shadowColor: 'rgba(37, 99, 235, 0.8)',
            shadowBlur: 25
          },
          label: {
            show: true,
            color: '#ffffff',
            fontSize: 12,
            fontWeight: 'bold',
            backgroundColor: 'rgba(37, 99, 235, 0.9)',
            borderColor: '#93c5fd',
            borderWidth: 1,
            padding: [4, 8]
          }
        }
      },

      // 系列数据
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
              areaColor: '#2563eb'
            }
          },
          // 增加动画效果
          animationDuration: 1000,
          animationEasing: 'cubicOut'
        }
      ]
    };

    chart.setOption(option, true);

    // 处理点击事件
    chart.on('click', (params: any) => {
      if (params.componentType === 'series' && params.name) {
        const clickedState = data.find(state => state.name === params.name);
        if (clickedState) {
          setSelectedStateInfo(clickedState);
          setShowDetailPanel(true);
          onStateClick?.(params.name);
        }
      }
    });

    // 处理鼠标悬停事件
    chart.on('mouseover', (params: any) => {
      if (params.componentType === 'series' && params.name && !chart.isDisposed()) {
        try {
          chart.dispatchAction({
            type: 'highlight',
            name: params.name
          });
        } catch (e) {
          console.warn('Error highlighting state:', e);
        }
      }
    });

    chart.on('mouseout', (params: any) => {
      if (params.componentType === 'series' && params.name && !chart.isDisposed()) {
        try {
          chart.dispatchAction({
            type: 'downplay',
            name: params.name
          });
        } catch (e) {
          console.warn('Error downplaying state:', e);
        }
      }
    });

    // 处理选中状态
    if (!chart.isDisposed()) {
      try {
        if (selectedState) {
          chart.dispatchAction({
            type: 'mapSelect',
            name: selectedState
          });
        } else {
          // 取消所有选中状态
          chart.dispatchAction({
            type: 'unselect',
            seriesIndex: 0
          });
        }
      } catch (e) {
        console.warn('Error setting selection state:', e);
      }
    }

    // 处理resize - 监听全局事件
    const handleResize = () => {
      try {
        if (chart && !chart.isDisposed()) {
          chart.resize();
        }
      } catch (e) {
        console.warn('Error resizing chart:', e);
      }
    };
    
    // 监听全局 resize 事件（来自 AutoScale）
    window.addEventListener('echarts-resize', handleResize);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('echarts-resize', handleResize);
      window.removeEventListener('resize', handleResize);
    };
  }, [data, selectedState, metric, onStateClick, mapRegistered, isLoading]);

  // 关闭详情面板
  const closeDetailPanel = () => {
    setShowDetailPanel(false);
    setSelectedStateInfo(null);
  };

  return (
    <div className="relative h-full w-full">
      {/* 让这个 div 永远存在，不受 React 控制 ECharts 的挂载卸载 */}
      <div
        ref={chartRef}
        key="echarts-container"
        id="echarts-container"
        className="h-full w-full"
        style={{ minHeight: '400px' }}
      ></div>

      {/* 加载状态遮罩 */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-deep-blue-700/50 backdrop-blur-sm rounded-lg">
          <div className="flex flex-col items-center space-y-2">
            <div className="w-8 h-8 border-2 border-deep-blue-400 border-t-transparent rounded-full animate-spin"></div>
            <div className="text-deep-blue-100 text-sm">加载地图数据中...</div>
          </div>
        </div>
      )}

      {/* 详情面板 */}
      {showDetailPanel && selectedStateInfo && (
        <div className="absolute top-4 right-4 w-80 bg-deep-blue-900/95 backdrop-blur-md border border-white/10 rounded-lg shadow-2xl z-10">
          <div className="p-4">
            {/* 标题栏 */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-deep-blue-50">{selectedStateInfo.name}</h3>
              <button
                onClick={closeDetailPanel}
                className="text-deep-blue-300 hover:text-deep-blue-100 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* 主要指标 */}
            <div className="space-y-3">
              <div className="bg-deep-blue-800/50 rounded-lg p-3">
                <div className="text-sm text-deep-blue-300 mb-1">{metric}</div>
                <div className="text-2xl font-bold text-deep-blue-50">{formatNumber(selectedStateInfo.value)}</div>
              </div>

              {/* 同比环比 */}
              <div className="grid grid-cols-2 gap-3">
                {selectedStateInfo.yoy !== undefined && (
                  <div className="bg-deep-blue-800/30 rounded-lg p-3">
                    <div className="text-sm text-deep-blue-300 mb-1">同比</div>
                    <div className={`text-lg font-bold ${selectedStateInfo.yoy >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {formatPercent(selectedStateInfo.yoy)}
                    </div>
                  </div>
                )}
                
                {selectedStateInfo.qoq !== undefined && (
                  <div className="bg-deep-blue-800/30 rounded-lg p-3">
                    <div className="text-sm text-deep-blue-300 mb-1">环比</div>
                    <div className={`text-lg font-bold ${selectedStateInfo.qoq >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {formatPercent(selectedStateInfo.qoq)}
                    </div>
                  </div>
                )}
              </div>

              {/* 排名信息 */}
              <div className="bg-deep-blue-800/30 rounded-lg p-3">
                <div className="text-sm text-deep-blue-300 mb-1">全国排名</div>
                <div className="text-lg font-bold text-deep-blue-50">
                  #{data.findIndex(state => state.name === selectedStateInfo.name) + 1} / {data.length}
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex space-x-2 pt-2">
                <button 
                  onClick={() => onStateClick?.(selectedStateInfo.name)}
                  className="flex-1 bg-deep-blue-600/60 hover:bg-deep-blue-600/80 text-deep-blue-100 py-2 px-3 rounded-lg text-sm transition-colors"
                >
                  查看详情
                </button>
                <button 
                  onClick={closeDetailPanel}
                  className="flex-1 bg-deep-blue-700/60 hover:bg-deep-blue-700/80 text-deep-blue-200 py-2 px-3 rounded-lg text-sm transition-colors"
                >
                  关闭
                </button>
              </div>
            </div>
          </div>
        </div>
      )}


    </div>
  );
};

export default InteractiveMapMexico;
