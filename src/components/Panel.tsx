import React from 'react';

interface PanelProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
  actions?: React.ReactNode;
}

const Panel: React.FC<PanelProps> = ({ 
  title, 
  children, 
  className = '', 
  noPadding = false,
  actions
}) => {
  return (
    <div
      className={`
        relative overflow-hidden rounded-xl border border-white/10 bg-deep-blue-700/60
        shadow-lg backdrop-blur-sm transition-all duration-300 hover:border-white/15
        flex flex-col
        ${className}
      `}
    >
      {/* 背景装饰 */}
      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-deep-blue-400/5" />
      
      {title && (
        <div className="border-b border-white/10 px-4 py-2">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-deep-blue-50">{title}</h3>
            {actions && <div className="flex items-center space-x-2">{actions}</div>}
          </div>
        </div>
      )}
      
      <div className={`flex-1 ${noPadding ? '' : 'p-3'} overflow-hidden`}>
        {children}
      </div>
    </div>
  );
};

export default Panel;
