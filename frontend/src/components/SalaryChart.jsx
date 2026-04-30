import { Bar } from "react-chartjs-2";

export default function SalaryChart({ data }) {
  return (
    <Bar
      data={{
        labels: Object.keys(data),
        datasets: [
          {
            label: "薪资分布",
            data: Object.values(data),
            backgroundColor: [
              "#60a5fa",
              "#34d399",
              "#fbbf24",
              "#f87171",
            ],
          },
        ],
      }}
    />
  );
}