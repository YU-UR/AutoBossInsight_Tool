# 🤖 Boss 直聘智能爬虫（CDP版）
# 📘 项目描述（中英文）
## 🇨🇳 中文描述

AutoBossJobSearch_Tool 是一个基于 Chrome DevTools Protocol（CDP）的 Boss 直聘自动化数据采集工具。

该工具可以自动连接 Edge 浏览器，模拟用户浏览行为，抓取职位列表与详情信息，并输出结构化 JSON 数据，用于后续的数据分析与可视化。

核心能力包括：
自动化职位列表抓取（支持滚动加载）
职位详情（JD）补全采集
基于 Edge 浏览器登录态复用
支持断点续抓与增量更新
输出结构化招聘数据（JSON）
适用场景：
招聘市场数据分析
技能与薪资趋势研究
城市岗位分布分析
数据驱动的求职决策辅助
## English Description

AutoBossJobSearch_Tool is an automated job data collection tool built on the Chrome DevTools Protocol (CDP), designed for scraping job listings from Boss Zhipin.

It connects to the Edge browser, simulates real user browsing behavior, and extracts structured job data including listings and detailed job descriptions (JD), exporting them into JSON format for further analysis and visualization.

Key Features:
Automated job listing scraping with infinite scroll support
Job detail (JD) enrichment and fetching
Persistent login via Edge browser profile
Resume-supported incremental crawling
Structured JSON output for downstream analytics
Use Cases:
Job market data analysis
Salary and skill trend tracking
City-level job distribution studies
Data-driven career decision support
> 基于 Chrome DevTools Protocol（CDP）的招聘数据采集与分析工具  
> 当前适配：**Windows + Microsoft Edge 浏览器**

---

## 📌 AI 友好描述

本项目是一个基于 **Edge 浏览器 CDP 协议** 的 Boss 直聘数据采集工具。

通过连接已运行的 Edge 实例，实现：

- 职位列表抓取（自动滚动分页）
- 职位详情补抓（JD 内容）
- JSON 结构化数据输出
- 支持断点续跑与增量更新

适用于：

- 📊 招聘市场分析
- 🧠 岗位技能统计
- 📈 薪资结构研究
- 🔍 城市/行业对比分析

---

## ⚙️ 功能特性

### 🎯 智能分页抓取
- 自动滚动加载职位列表
- 每轮仅触发 1 次 API 请求
- 支持 count / page 双模式控制

### 🔐 登录态复用
- 使用独立 Edge Profile
- 自动复用 Cookie / 登录状态
- 支持断点续抓

### 🚀 自动 CDP 连接
- 自动检测 Edge 是否运行
- 未运行则自动启动
- 自动连接远程调试端口

### 📄 JD 详情补抓
- 支持批量补全职位详情
- 自动重试机制
- 支持失败恢复

### 📊 数据结构统一化
- 标准化 job schema
- 可直接用于前端 Dashboard

---

## 🧰 环境要求

- Node.js ≥ 18
- Microsoft Edge（Chromium 内核）
- Windows 10 / 11

---
# 📊 数据流
Boss API
   ↓
CDP 注入页面
   ↓
Network 监听
   ↓
JSON 解析
   ↓
模型标准化
   ↓
输出 boss_Agent.json

# 🚀 快速开始
## 🧪 推荐使用方式
### 一键采集
node boss.js list --query "AI Agent" --city "深圳" --count 100

### 再补详情
node boss.js detail --input ./output/boss_AI.json

📁 项目结构
.
├── boss.js              # CLI 入口
├── index.js             # 核心逻辑（CDP + 抓取）
├── model.js             # 数据结构定义
├── cities.js            # 城市映射
└── shared/              # CDP / IO / runtime 工具


# 🚀 可扩展方向
📊 React Dashboard 可视化分析
🧠 AI 职位分类模型
📈 薪资预测系统
🌍 城市人才流动分析
🔎 技能热度趋势图
---

## 📌 首次使用说明

Edge 使用独立 Profile：

```js
export const CHROME_PATH =
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

export const CHROME_PROFILE =
  homedir() + '\\boss-edge-profile';


