import { Bar } from "react-chartjs-2";

export default function SkillChart({ data }) {
  const labels = data.map(i => i[0]);
  const values = data.map(i => i[1]);

  return (
    <div style={{ padding: 10, background: "#fff", borderRadius: 12 }}>
      <div
        style={{
          fontSize: 14,
          fontWeight: "bold",
          marginBottom: 10,
          color: "#333",
        }}
      >
        🔥 Top 10 热门技能
      </div>
      <Bar
        data={{
          labels,
          datasets: [
            {
              label: "技能热度",
              data: values,

              // 🎨 渐变色风格
              backgroundColor: labels.map((_, i) => {
                const colors = [
                  "#60a5fa",
                  "#34d399",
                  "#fbbf24",
                  "#f87171",
                  "#a78bfa",
                  "#fb7185",
                  "#22c55e",
                  "#38bdf8",
                ];
                return colors[i % colors.length];
              }),

              borderRadius: 6,
              barThickness: 18,
            },
          ],
        }}

        options={{
          responsive: true,

          plugins: {
            legend: {
              display: false,
            },

            tooltip: {
              callbacks: {
                label: (ctx) => `出现次数: ${ctx.raw}`,
              },
            },
          },

          scales: {
            x: {
              ticks: {
                color: "#555",
              },
              grid: {
                display: false,
              },
            },

            y: {
              grid: {
                color: "#eee",
              },
            },
          },
        }}
      />
    </div>
  );
}