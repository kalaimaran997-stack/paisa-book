import {
  Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";

const COLORS = ["#0f766e", "#c2410c", "#1d4ed8", "#a16207", "#7e22ce", "#be123c", "#475569", "#15803d"];

export default function Charts({ summary }) {
  if (!summary) return null;
  const { by_category, monthly } = summary;

  return (
    <div className="charts">
      <div className="panel">
        <h2>Spending by category</h2>
        {by_category.length === 0 ? (
          <p className="muted">No expenses to chart yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={by_category} dataKey="total" nameKey="category" innerRadius={55} outerRadius={90}>
                {by_category.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => `₹${v.toLocaleString("en-IN")}`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="panel">
        <h2>Income vs expense by month</h2>
        {monthly.length === 0 ? (
          <p className="muted">Add entries to see monthly totals.</p>
        ) : (
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={monthly}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(v) => `₹${v.toLocaleString("en-IN")}`} />
              <Legend />
              <Bar dataKey="income" fill="#0f766e" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expense" fill="#c2410c" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}