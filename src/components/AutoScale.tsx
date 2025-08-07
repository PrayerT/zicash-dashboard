import React, { useEffect, useRef, useState } from 'react';

interface AutoScaleProps {
  width?: number;
  height?: number;
  children: React.ReactNode;
}

const AutoScale: React.FC<AutoScaleProps> = ({
  width = 1920,
  height = 1080,
  children
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const updateScale = () => {
      if (!containerRef.current) return;

      const containerWidth = window.innerWidth;
      const containerHeight = window.innerHeight;

      const mobile = containerWidth <= 768;
      setIsMobile(mobile);

      if (mobile) {
        setScale(1);
      } else {
        // 计算缩放比例，确保内容完全可见
        const scaleX = containerWidth / width;
        const scaleY = containerHeight / height;
        const newScale = Math.min(scaleX, scaleY, 1); // 最大不超过1倍
        setScale(newScale);
      }

      // 延迟触发 ECharts resize 事件
      setTimeout(() => {
        window.dispatchEvent(new Event('echarts-resize'));
      }, 100);
    };

    updateScale();

    // 监听窗口大小变化
    window.addEventListener('resize', updateScale);

    return () => {
      window.removeEventListener('resize', updateScale);
    };
  }, [width, height]);

  return (
    <div
      ref={containerRef}
      style={{
        width: isMobile ? '100%' : `${width}px`,
        height: isMobile ? 'auto' : `${height}px`,
        transform: isMobile ? 'none' : `scale(${scale})`,
        transformOrigin: 'top left',
        position: 'relative',
        margin: '0 auto',
        minHeight: '100vh',
        overflow: isMobile ? 'visible' : 'auto'
      }}
    >
      {children}
    </div>
  );
};

export default AutoScale;
