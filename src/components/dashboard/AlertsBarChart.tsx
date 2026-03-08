import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { UnitAlert } from "@/data/mockData";

interface AlertsBarChartProps {
  data: UnitAlert[];
}

const AlertsBarChart = ({ data }: AlertsBarChartProps) => {
  return (
    <div className="bg-card rounded-xl p-5 shadow-sm">
      <h3 className="text-sm font-semibold mb-4">
        Best Unit Operations with Latest Number of Alerts
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} barCategoryGap="20%">
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
          <XAxis dataKey="unit" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
          <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
          <Tooltip
            contentStyle={{
              borderRadius: 8,
              border: "1px solid hsl(var(--border))",
              fontSize: 12,
            }}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
          />
          <Bar dataKey="inProcess" name="In Process" stackId="a" fill="hsl(var(--chart-in-process))" radius={[0, 0, 0, 0]} />
          <Bar dataKey="unacknowledged" name="Unacknowledged" stackId="a" fill="hsl(var(--chart-unacknowledged))" />
          <Bar dataKey="onWatch" name="On Watch" stackId="a" fill="hsl(var(--chart-on-watch))" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AlertsBarChart;
