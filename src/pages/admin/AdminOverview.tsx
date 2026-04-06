import {
  Users,
  Coins,
  ClipboardCheck,
  TrendingUp,
  Activity,
} from "lucide-react";
import StatCard from "@/components/admin/StatCard.jsx";
import { useAppStore } from "@/store/useAppStore";

const recentActivity = [
  {
    id: 1,
    user: "0x7F3a...c9E2",
    action: "Claimed 4 BD points",
    time: "2 min ago",
  },
  {
    id: 2,
    user: "0x1a2B...9f4E",
    action: "Upgraded to Diamond tier",
    time: "8 min ago",
  },
  {
    id: 3,
    user: "0x3c4D...8e2A",
    action: "Completed task: Follow @BaseDrop on X",
    time: "15 min ago",
  },
  {
    id: 4,
    user: "0x5e6F...7d1B",
    action: "Activated Auto-Claim",
    time: "22 min ago",
  },
  {
    id: 5,
    user: "0x9i0J...5b9C",
    action: "Claimed 3 BD points",
    time: "30 min ago",
  },
];

const AdminOverview = () => {
  const { leaderboard } = useAppStore();
  const totalPoints = leaderboard.reduce((s, e) => s + e.points, 0);

  return (
    <div className="p-6 lg:p-8 space-y-8">
      <div>
        <h1 className="text-2xl font-heading font-bold text-foreground">
          Dashboard Overview
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Monitor your platform at a glance.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          icon={Users}
          title="Total Users"
          value="1,247"
          change="+12% this week"
          trend="up"
        />
        <StatCard
          icon={Coins}
          title="Points Distributed"
          value={totalPoints.toLocaleString()}
          change="+8% this week"
          trend="up"
        />
        <StatCard
          icon={ClipboardCheck}
          title="Tasks Completed"
          value="3,891"
          change="+23% this week"
          trend="up"
        />
        <StatCard
          icon={TrendingUp}
          title="Active Auto-Claims"
          value="342"
          change="+5% this week"
          trend="up"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tier distribution */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h2 className="text-sm font-semibold text-foreground">
            Tier Distribution
          </h2>
          {[
            { tier: "Diamond", pct: 5, color: "bg-cyan-400" },
            { tier: "Gold", pct: 12, color: "bg-yellow-400" },
            { tier: "Silver", pct: 22, color: "bg-gray-300" },
            { tier: "Bronze", pct: 28, color: "bg-amber-600" },
            { tier: "Beginner", pct: 33, color: "bg-muted-foreground" },
          ].map(({ tier, pct, color }) => (
            <div key={tier} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{tier}</span>
                <span className="text-foreground font-medium">{pct}%</span>
              </div>
              <div className="h-2 rounded-full bg-secondary overflow-hidden">
                <div
                  className={`h-full rounded-full ${color}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Recent activity */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h2 className="text-sm font-semibold text-foreground flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary" /> Recent Activity
          </h2>
          <div className="space-y-3">
            {recentActivity.map((a) => (
              <div
                key={a.id}
                className="flex items-start justify-between gap-3 text-xs"
              >
                <div>
                  <p className="text-foreground font-medium">{a.user}</p>
                  <p className="text-muted-foreground">{a.action}</p>
                </div>
                <span className="text-muted-foreground whitespace-nowrap">
                  {a.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;
