import { motion } from "framer-motion";
import { Trophy, Medal, Crown } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import TierBadge from "@/components/TierBadge";
import CountdownTimer from "@/components/CountdownTimer";

const rankIcons = [Crown, Medal, Medal];
const rankColors = ["text-yellow-400", "text-slate-300", "text-amber-600"];

const LeaderboardPage = () => {
  const { leaderboard, wallet, points, seasonEnd } = useAppStore();

  return (
    <main className="px-4 pt-6 safe-bottom space-y-5">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-heading font-bold">Leaderboard</h1>
          <p className="text-sm text-muted-foreground">Season ends in</p>
        </div>
        <CountdownTimer
          targetTime={seasonEnd}
          variant="compact"
          className="text-neon-cyan text-sm"
        />
      </header>

      {/* Your Rank */}
      <motion.section
        className="gradient-card rounded-xl p-4 border border-primary/30 glow-primary"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        aria-label="Your ranking"
      >
        <p className="text-xs text-muted-foreground mb-1">Your Position</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-heading font-bold text-gradient">
              #42
            </span>
            <div>
              <p className="font-mono text-sm">{wallet}</p>
              <p className="text-xs text-muted-foreground">
                {points.toLocaleString()} pts
              </p>
            </div>
          </div>
          <Trophy className="w-6 h-6 text-primary" />
        </div>
      </motion.section>

      {/* Top 3 Podium */}
      <section
        className="flex items-end justify-center gap-3 py-2"
        aria-label="Top 3 players"
      >
        {[1, 0, 2].map((idx) => {
          const entry = leaderboard[idx];
          if (!entry) return null;
          const isFirst = idx === 0;
          const RankIcon = rankIcons[idx];
          return (
            <motion.div
              key={entry.rank}
              className={`flex flex-col items-center ${isFirst ? "order-2" : idx === 1 ? "order-1" : "order-3"}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <RankIcon className={`w-6 h-6 mb-1 ${rankColors[idx]}`} />
              <div
                className={`w-14 ${isFirst ? "h-24" : "h-16"} rounded-t-xl gradient-primary flex items-end justify-center pb-2 relative overflow-hidden`}
              >
                <span className="text-lg font-heading font-bold text-primary-foreground">
                  #{entry.rank}
                </span>
                {isFirst && (
                  <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/10" />
                )}
              </div>
              <div className="gradient-card border border-border rounded-b-xl p-2 w-full text-center">
                <p className="text-[10px] font-mono text-muted-foreground truncate">
                  {entry.wallet}
                </p>
                <p className="text-xs font-heading font-bold">
                  {entry.points.toLocaleString()}
                </p>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* Full List */}
      <section className="space-y-2" role="list" aria-label="Full leaderboard">
        {leaderboard.slice(3).map((entry, i) => (
          <motion.div
            key={entry.rank}
            role="listitem"
            className="gradient-card rounded-xl px-4 py-3 border border-border flex items-center justify-between hover:border-primary/20 transition-colors"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.03 }}
          >
            <div className="flex items-center gap-3">
              <span className="text-sm font-heading font-bold text-muted-foreground w-6">
                #{entry.rank}
              </span>
              <div>
                <p className="font-mono text-sm">{entry.wallet}</p>
                <TierBadge tier={entry.tier} size="sm" />
              </div>
            </div>
            <span className="font-heading font-bold text-sm">
              {entry.points.toLocaleString()}
            </span>
          </motion.div>
        ))}
      </section>
    </main>
  );
};

export default LeaderboardPage;
