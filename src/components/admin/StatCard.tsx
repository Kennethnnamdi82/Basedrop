import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  icon: LucideIcon;
  trend?: "up" | "down";
}

const StatCard = ({
  title,
  value,
  change,
  icon: Icon,
  trend,
}: StatCardProps) => (
  <div className="rounded-xl border border-border bg-card p-5 space-y-3">
    <div className="flex items-center justify-between">
      <span className="text-sm text-muted-foreground">{title}</span>
      <div className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center">
        <Icon className="w-4 h-4 text-primary" />
      </div>
    </div>
    <div>
      <p className="text-2xl font-heading font-bold text-foreground">{value}</p>
      {change && (
        <p
          className={`text-xs mt-1 ${trend === "up" ? "text-green-400" : trend === "down" ? "text-red-400" : "text-muted-foreground"}`}
        >
          {change}
        </p>
      )}
    </div>
  </div>
);

export default StatCard;
