export default function MetricCard({ title, value, subtitle, trend }) {
  return (
    <div
      style={{
        padding: 16,
        borderRadius: 16,
        width: 220,
        background: "linear-gradient(135deg, #4f46e5, #3b82f6)",
        color: "#fff",
        boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
        transition: "transform 0.2s",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div style={{ fontSize: 14, opacity: 0.9 }}>{title}</div>

      <div style={{ fontSize: 28, fontWeight: "bold", marginTop: 8 }}>
        {value}
      </div>

      {subtitle && (
        <div style={{ fontSize: 12, opacity: 0.8, marginTop: 6 }}>
          {subtitle}
        </div>
      )}

      {trend && (
        <div style={{ fontSize: 12, marginTop: 8 }}>
          {trend > 0 ? "📈" : "📉"} {trend}%
        </div>
      )}
    </div>
  );
}