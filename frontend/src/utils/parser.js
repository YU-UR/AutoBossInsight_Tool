// 技能统计
export function getSkillStats(jobs) {
  const map = {};

  jobs.forEach(job => {
    (job.skills || []).forEach(skill => {
      map[skill] = (map[skill] || 0) + 1;
    });
  });

  return Object.entries(map)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);
}

export function getCityStats(jobs) {
  const map = {};

  jobs.forEach(job => {
    const city = job.city || "未知";
    map[city] = (map[city] || 0) + 1;
  });

  return map;
}

export function getSalaryStats(jobs) {
  const ranges = {
    "0-10K": 0,
    "10-20K": 0,
    "20-30K": 0,
    "30K+": 0,
  };

  jobs.forEach(job => {
    const text = job.salary || "";
    const match = text.match(/(\d+)[kK]/g);
    if (!match) return;

    const nums = match.map(s => parseInt(s));
    const avg = nums.reduce((a,b)=>a+b,0)/nums.length;

    if (avg < 10) ranges["0-10K"]++;
    else if (avg < 20) ranges["10-20K"]++;
    else if (avg < 30) ranges["20-30K"]++;
    else ranges["30K+"]++;
  });

  return ranges;
}

export function getAvgSalary(jobs) {
  let total = 0;
  let count = 0;

  jobs.forEach(job => {
    const text = job.salary || "";
    const match = text.match(/(\d+)[kK]/g);
    if (!match) return;

    const nums = match.map(s => parseInt(s));
    const avg = nums.reduce((a, b) => a + b, 0) / nums.length;

    total += avg;
    count++;
  });

  return count ? (total / count).toFixed(1) : 0;
}