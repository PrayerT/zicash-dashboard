import React from 'react';

const LoadingScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-radial-blue flex items-center justify-center z-50">
      <div className="text-center">
        {/* 加载动画 */}
        <div className="relative mb-8">
          <div className="w-16 h-16 border-4 border-deep-blue-400/30 border-t-deep-blue-400 rounded-full animate-spin mx-auto"></div>
          <div className="absolute inset-0 w-12 h-12 border-4 border-transparent border-t-deep-blue-600 rounded-full animate-spin mx-auto mt-2 ml-2"></div>
        </div>
        
        {/* 标题 */}
        <h1 className="text-2xl font-bold text-deep-blue-50 mb-4">
          Zicash - 墨西哥轻量化智能收银 ERP
        </h1>
        
        {/* 加载提示 */}
        <p className="text-deep-blue-200 animate-pulse">
          正在加载数据大屏...
        </p>
        
        {/* 进度条 */}
        <div className="w-64 h-1 bg-deep-blue-800/50 rounded-full mx-auto mt-6 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-deep-blue-400 to-deep-blue-600 rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
