import { useEffect, useState } from "react";
import { loadJobData } from "../api/jobApi";

import {
  getSkillStats,
  getCityStats,
  getAvgSalary
} from "../utils/parser";

import MetricCard from "../components/MetricCard";
import CompareTable from "../components/CompareTable";

import SalaryChart from "../components/SalaryChart";
import CityChart from "../components/CityChart";
import SkillChart from "../components/SkillChart";

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    loadJobData("boss_Agent.json").then(res => {
      setJobs(res.jobs || []);
    });
  }, []);

  if (!jobs.length) return <div>加载中...</div>;

  const skills = getSkillStats(jobs);
  const cities = getCityStats(jobs);
  const avgSalary = getAvgSalary(jobs);

  return (
    <div style={{ padding: 20 }}>
      <h1>📊 Boss 招聘分析 Dashboard</h1>

      {/* KPI CARDS */}
      <div style={{ display: "flex", gap: 16, marginBottom: 20 }}>
        <MetricCard
          title="岗位数量"
          value={jobs.length}
          subtitle="当前爬取总量"
        />

        <MetricCard
          title="平均薪资"
          value={`${avgSalary}K`}
          subtitle="市场平均水平"
        />

        <MetricCard
          title="技能种类"
          value={skills.length}
          subtitle="岗位技能覆盖"
        />
      </div>

      {/* CHARTS */}
      <h2>💰 薪资分布</h2>
      <SalaryChart data={{
        "0-10K": 10,
        "10-20K": 40,
        "20-30K": 25,
        "30K+": 15
      }} />

      <h2>🌍 城市分布</h2>
      <CityChart data={cities} />

      <h2>🧠 技能Top10</h2>
      <SkillChart data={skills} />

      {/* COMPARE */}
      <h2>📊 岗位分析对比（预留）</h2>

      <CompareTable
        dataA={{
          jobs: jobs.length,
          salary: avgSalary,
          skills: skills.length
        }}
        dataB={{
          jobs: 120,
          salary: 28,
          skills: 18
        }}
      />
    </div>
  );
}