import { Bell, CheckCircle, Clock, Calendar } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  bell: <Bell className="w-6 h-6 text-primary" />,
  "check-circle": <CheckCircle className="w-6 h-6 text-primary" />,
  clock: <Clock className="w-6 h-6 text-primary" />,
};

interface StatsRowProps {
  stats: { icon: string; value: string; label: string }[];
}

const StatsRow = ({ stats }: StatsRowProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Date range card */}
      <div className="bg-card rounded-xl p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="w-5 h-5 text-muted-foreground" />
          <span className="font-semibold text-lg">Last 7 Days</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2.5">
          <div className="bg-primary h-2.5 rounded-full" style={{ width: "55%" }} />
        </div>
      </div>

      {stats.map((stat, i) => (
        <div key={i} className="bg-card rounded-xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center shrink-0">
            {iconMap[stat.icon]}
          </div>
          <div>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsRow;
