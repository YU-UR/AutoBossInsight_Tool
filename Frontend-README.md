# 📊 Boss Jobs Analytics Dashboard（Frontend）

一个基于 React + Vite 的招聘数据分析 Dashboard，用于可视化 Boss 直聘抓取的职位数据（skills / salary / city / compare analysis）。

---

# 🚀 项目定位

本前端项目用于展示：

- 📌 职位数量统计
- 💰 薪资分布分析
- 🌍 城市分布热度
- 🧠 技能 Top 分析
- 📊 多维度数据对比（Agent vs AI）

数据来源：`boss-scripts` 爬虫输出的 JSON 文件（如 `boss_Agent.json`）

---

# 🧱 技术栈

- React 18+
- Vite
- Chart.js / react-chartjs-2
- 原生 CSS（轻量化 UI）
- JSON 本地数据分析

---

# 📁 前端目录结构设计
# 🧩 核心模块说明

---

## 📡 1. api/jobApi.js（数据层）

### 职责

- 加载 JSON 文件（如 `boss_Agent.json`）
- 提供统一数据入口
- 未来可扩展后端 API 接口

### 核心能力

- `loadJobData(fileName)`

---

## 📊 2. pages/Dashboard.jsx（主页面）

### 职责

- 页面总控
- 数据聚合与状态管理
- 分发数据给各可视化组件

### 包含模块

- KPI Cards（MetricCard）
- SalaryChart（薪资分布）
- CityChart（城市分布）
- SkillChart（技能分析）
- CompareTable（对比分析）

---

## 📌 3. components/MetricCard.jsx（KPI卡片）

### 用途

展示核心指标

### 指标包括

- 岗位数量
- 平均薪资
- 技能种类

### 特点

- 卡片化 UI
- hover 动效
- 支持 subtitle / trend 扩展

---

## 💰 4. SalaryChart.jsx（薪资图）

### 用途

薪资区间分布可视化

### 典型区间

- 0–10K
- 10–20K
- 20–30K
- 30K+

---

## 🌍 5. CityChart.jsx（城市分布）

### 用途

- 城市岗位热度统计
- Top 城市对比

---

## 🧠 6. SkillChart.jsx（技能分析）

### 用途

- 技能 Top10 排名
- 热度分布分析
- 彩色柱状图展示

---

## 📊 7. CompareTable.jsx（对比分析）

### 用途

多数据源对比分析

### 支持

- Agent vs AI
- 不同城市对比
- 不同时间数据对比（未来扩展）

---

## ⚙️ 8. utils/parser.js（数据分析层）

### 核心函数

- `getSkillStats(jobs)` → 技能统计
- `getCityStats(jobs)` → 城市统计
- `getAvgSalary(jobs)` → 平均薪资计算

---

# 📊 数据流结构

```text id="dataflow1"
boss_Agent.json
        ↓
jobApi.js（数据加载）
        ↓
Dashboard.jsx（数据聚合）
        ↓
parser.js（统计分析）
        ↓
components/（可视化展示）


```bash
frontend/
├── src/
│
│   ├── api/
│   │   └── jobApi.js              # 📡 数据加载层（读取 boss_*.json）
│   │
│   ├── components/
│   │   ├── MetricCard.jsx         # 📌 KPI 卡片（岗位数/薪资/技能数）
│   │   ├── SalaryChart.jsx        # 💰 薪资分布柱状图
│   │   ├── CityChart.jsx          # 🌍 城市分布图
│   │   ├── SkillChart.jsx         # 🧠 技能 Top10 图表
│   │   └── CompareTable.jsx       # 📊 多维度对比表
│   │
│   ├── pages/
│   │   └── Dashboard.jsx          # 🧭 主 Dashboard 页面
│   │
│   ├── utils/
│   │   └── parser.js              # ⚙️ 数据解析与统计逻辑
│   │
│   ├── App.jsx                    # 根组件
│   └── main.jsx                   # 入口文件
│
├── index.html
├── package.json
└── vite.config.js

# 📦 启动方式

```bash
cd frontend
npm install
npm run dev

# 🌐 访问地址
http://localhost:5173

# 📦 依赖说明（必须安装）

本项目依赖如下核心包：

# ⚙️ React 基础依赖
react
react-dom
⚡ 构建工具
vite
# 📊 图表可视化
chart.js
react-chartjs-2
# 📥 一键安装命令
npm install react react-dom vite chart.js react-chartjs-2