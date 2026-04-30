import { Pie } from "react-chartjs-2";

export default function CityChart({ data }) {
  return (
    <Pie
      data={{
        labels: Object.keys(data),
        datasets: [
          {
            data: Object.values(data),
            backgroundColor: [
              "#60a5fa",
              "#34d399",
              "#fbbf24",
              "#f87171",
              "#a78bfa",
              "#fb7185",
            ],
          },
        ],
      }}
    />
  );
}