import { RotateCcw, Download, Trophy, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/store/useAppStore";
import TierBadge from "@/components/TierBadge";
import CountdownTimer from "@/components/CountdownTimer";

const AdminLeaderboard = () => {
  const { leaderboard, seasonEnd } = useAppStore();

  return (
    <div className="p-6 lg:p-8 space-y-8">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">
            Leaderboard Controls
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage seasons, rewards, and rankings.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2 text-xs border-border">
            <Download className="w-4 h-4" /> Export CSV
          </Button>
          <Button className="gap-2 text-xs gradient-primary border-0">
            <RotateCcw className="w-4 h-4" /> Reset Season
          </Button>
        </div>
      </div>

      {/* Season info */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-border bg-card p-5 space-y-2">
          <div className="flex items-center gap-2 text-muted-foreground text-xs">
            <Calendar className="w-4 h-4" /> Current Season
          </div>
          <p className="text-xl font-heading font-bold text-foreground">
            Season 1
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5 space-y-2">
          <div className="text-muted-foreground text-xs">Time Remaining</div>
          <div className="text-xl font-heading font-bold text-foreground">
            <CountdownTimer targetTime={seasonEnd} />
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-5 space-y-2">
          <div className="flex items-center gap-2 text-muted-foreground text-xs">
            <Trophy className="w-4 h-4" /> Reward Pool
          </div>
          <p className="text-xl font-heading font-bold text-gradient">
            50,000 BD
          </p>
        </div>
      </div>

      {/* Leaderboard table */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/30">
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                  Rank
                </th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                  Wallet
                </th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                  Points
                </th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                  Tier
                </th>
                <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground">
                  Est. Reward
                </th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((entry) => (
                <tr
                  key={entry.rank}
                  className="border-b border-border/50 hover:bg-secondary/20 transition-colors"
                >
                  <td className="px-4 py-3">
                    <Badge
                      variant={entry.rank <= 3 ? "default" : "secondary"}
                      className={`text-xs ${entry.rank === 1 ? "gradient-gold text-foreground border-0" : entry.rank === 2 ? "bg-gray-400 text-foreground border-0" : entry.rank === 3 ? "bg-amber-700 text-foreground border-0" : ""}`}
                    >
                      #{entry.rank}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                    {entry.wallet}
                  </td>
                  <td className="px-4 py-3 font-semibold text-foreground">
                    {entry.points.toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <TierBadge tier={entry.tier} />
                  </td>
                  <td className="px-4 py-3 text-right text-foreground font-medium">
                    {entry.rank <= 3
                      ? `${(5000 / entry.rank).toLocaleString()} BD`
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminLeaderboard;
