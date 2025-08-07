# Zicash - 墨西哥轻量化智能收银 ERP 大屏

一个基于 React + Vite + TailwindCSS + ECharts 的现代化数据可视化大屏项目，专为墨西哥收银ERP系统设计。

## ✨ 功能特性

### 🎯 核心功能
- **AutoScale 自适应缩放** - 默认适配 1920×1080，在任意分辨率下等比缩放
- **实时数据展示** - 6个核心KPI指标的实时监控
- **墨西哥地图热力图** - 基于 GeoJSON 的分州数据可视化
- **多维度图表** - 环形饼图、柱状图、排行榜等丰富图表组件
- **智能交互联动** - 点击任意组件可触发全局数据联动

### 🎨 视觉设计
- **深蓝科技风格** - 专业的数据大屏视觉效果
- **微玻璃质感** - 半透明卡片设计，现代感十足
- **流畅动画** - 基于 ECharts 的平滑过渡动画
- **响应式布局** - 完美适配各种屏幕尺寸

## 🚀 快速开始

### 环境要求
- Node.js >= 16.0.0
- npm >= 7.0.0

### 安装依赖
```bash
cd /Users/prayer/nexa/mexico-dashboard
npm install
```

### 启动开发服务器
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 预览生产构建
```bash
npm run preview
```

## 📊 数据面板说明

### 顶部 KPI 指标 (6个)
1. **平台访问量** - UV/Session 数据监控
2. **平台访问人数** - DAU 日活用户
3. **用户数量** - 注册商户总数
4. **客户总量** - B2B/B2C 客户统计
5. **订单量** - 实时订单数据
6. **平台合作商户** - 入驻商户数量

### 中部三栏布局

#### 左栏
- **功能使用 Top 10** - 环形玫瑰饼图展示最受欢迎功能
- **州/指标排行** - 支持多指标切换的排行榜

#### 中栏  
- **墨西哥分州热力地图** - 32个州的数据热力图
- **筛选控制器** - 时间范围和指标选择

#### 右栏
- **平台合作商户分析** - 按行业分类的柱状图
- **预警榜/风控提示** - 实时风险监控列表

### 底部
- **分组对比图表** - 客户量/订单量/GMV 多维度对比

## 🛠️ 技术架构

### 前端技术栈
- **React 18** - 现代化前端框架
- **TypeScript** - 类型安全的开发体验  
- **Vite** - 快速的构建工具
- **TailwindCSS** - 原子化CSS框架
- **ECharts** - 专业的图表库
- **react-countup** - 数字动画效果

### 组件架构
```
src/
├── components/          # 核心组件
│   ├── AutoScale.tsx   # 自适应缩放容器
│   ├── Dashboard.tsx   # 主仪表板
│   ├── KpiCard.tsx     # KPI 卡片
│   ├── MapMexico.tsx   # 墨西哥地图
│   ├── Panel.tsx       # 通用面板
│   ├── PieTop10.tsx    # 环形饼图
│   ├── RankList.tsx    # 排行榜
│   ├── BarVendors.tsx  # 商户柱状图
│   ├── AlertList.tsx   # 预警列表
│   └── GroupBar.tsx    # 分组柱状图
├── data/               # 数据层
│   └── mockData.ts     # 模拟数据
├── types/              # 类型定义
│   └── index.ts        # 全局类型
└── maps/               # 地图数据
    └── mexico-states.json
```

## 🌍 地图数据说明

项目使用完整的墨西哥32个州的 GeoJSON 数据：

### 数据字段
- `properties.name` - 州名（西语官方名称）
- `properties.code` - 州代码
- `geometry` - 地理边界数据

### 主要州份
- Ciudad de México (墨西哥城)
- México (墨西哥州) 
- Jalisco (哈利斯科州)
- Nuevo León (新莱昂州)
- Puebla (普埃布拉州)
- 等32个州...

## 🎛️ 交互功能

### 全局联动
1. **点击地图州** → 所有图表筛选至该州数据
2. **点击排行榜** → 地图高亮对应州
3. **点击柱状图** → 地图定位至相关州
4. **KPI点选** → 切换全局指标维度

### 筛选器
- **时间范围**: 本周/本月/季度/自定义
- **核心指标**: 客户量/订单量/GMV/平均客单价
- **重置功能**: 一键恢复全局视图

### 本地化支持
- **地图州名**: 西语官方名称 (如 "Veracruz de Ignacio de la Llave")
- **UI界面**: 中文界面，专业术语准确
- **货币格式**: MXN (墨西哥比索)
- **时区**: 墨西哥城本地时区

## ⚡ 性能优化

### 加载性能
- **首屏资源** < 2.5MB
- **地图文件** < 1.5MB (已优化的 GeoJSON)
- **组件懒加载** - 按需加载图表组件

### 交互性能  
- **切换响应** < 200ms
- **图表动画** - 平滑的 800ms 动画时长
- **内存优化** - 图表实例正确销毁

## 🔧 自定义配置

### 主题颜色
```css
/* tailwind.config.js */
colors: {
  'deep-blue': {
    50: '#cfe1ff',   // 主文字
    100: '#9fb4ff',  // 说明文字  
    400: '#3b82f6',  // 主色调
    600: '#081b3a',  // 背景深色
    700: '#0b234a',  // 卡片背景
  }
}
```

### 动画配置
```javascript
// ECharts 全局动画
animationDuration: 800
animationEasing: 'quarticOut'
```

## 📱 响应式支持

### 缩放规格
- **基准分辨率**: 1920 × 1080
- **最小支持**: 1366 × 768
- **缩放方式**: 等比例缩放，保持比例不变
- **对齐方式**: 居中对齐

### 适配说明
AutoScale 组件会自动检测容器尺寸，计算最佳缩放比例，确保在任何设备上都能完美展示。

## 🚀 部署指南

### 生产环境构建
```bash
npm run build
```

### 静态文件部署
构建产物在 `dist/` 目录，可直接部署到:
- Nginx/Apache 静态服务器
- CDN (如 AWS CloudFront)
- Vercel/Netlify 等平台

### 环境变量配置
创建 `.env.production` 文件:
```env
VITE_API_BASE_URL=https://your-api-domain.com
VITE_MAP_DATA_URL=/maps/mexico-states.json
```

## 🤝 贡献指南

1. Fork 本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🆘 问题反馈

如遇到问题，请在 [Issues](https://github.com/your-repo/mexico-dashboard/issues) 页面提交问题报告。

---

**Zicash Team** - 专注于墨西哥收银ERP解决方案 🇲🇽