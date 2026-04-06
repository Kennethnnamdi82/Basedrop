import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Pickaxe, Zap, ArrowUp, Timer } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import TierBadge from "@/components/TierBadge";
import CountdownTimer from "@/components/CountdownTimer";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";

const HomePage = () => {
  const {
    wallet,
    points,
    tier,
    autoClaimActive,
    autoClaimExpiry,
    lastClaimTime,
    claimPoints,
    boostClaim,
    getClaimCooldownRemaining,
    getProgress,
    getNextTier,
  } = useAppStore();
  const { toast } = useToast();
  const [animatePoints, setAnimatePoints] = useState(false);
  const [cooldown, setCooldown] = useState(getClaimCooldownRemaining());
  const progress = getProgress();
  const nextTier = getNextTier();

  useEffect(() => {
    const interval = setInterval(
      () => setCooldown(getClaimCooldownRemaining()),
      1000,
    );
    return () => clearInterval(interval);
  }, [getClaimCooldownRemaining]);

  const handleClaim = () => {
    const success = claimPoints();
    if (success) {
      setAnimatePoints(true);
      setTimeout(() => setAnimatePoints(false), 500);
      toast({
        title: "⛏️ Points Claimed!",
        description: "You earned points. Keep mining!",
      });
    } else {
      toast({
        title: "Cooldown Active",
        description: "Wait for the timer to claim again.",
        variant: "destructive",
      });
    }
  };

  const handleBoost = () => {
    boostClaim();
    setAnimatePoints(true);
    setTimeout(() => setAnimatePoints(false), 500);
    toast({
      title: "⚡ Boost Claimed!",
      description: "Instant claim successful!",
    });
  };

  const canClaim = cooldown === 0 && !autoClaimActive;

  return (
    <main className="px-4 pt-6 safe-bottom space-y-5">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-heading font-bold text-gradient">
            BaseDrop
          </h1>
          <p className="text-xs text-muted-foreground font-mono">{wallet}</p>
        </div>
        <TierBadge tier={tier} />
      </header>

      {/* Points Card */}
      <motion.section
        className="gradient-card rounded-2xl p-5 border border-border relative overflow-hidden"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        aria-label="Points summary"
      >
        <div
          className="absolute top-0 right-0 w-32 h-32 rounded-full bg-primary/10 blur-3xl -translate-y-1/2 translate-x-1/2"
          aria-hidden="true"
        />
        <p className="text-sm text-muted-foreground mb-1">Total Points</p>
        <motion.p
          className="text-5xl font-heading font-bold text-gradient tabular-nums"
          animate={animatePoints ? { scale: [1, 1.15, 1] } : {}}
          transition={{ duration: 0.3 }}
          aria-live="polite"
        >
          {points.toLocaleString()}
        </motion.p>

        {nextTier && (
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Progress to {nextTier.tier}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div
              className="h-2 rounded-full bg-secondary overflow-hidden"
              role="progressbar"
              aria-valuenow={Math.round(progress)}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <motion.div
                className="h-full rounded-full gradient-primary"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              {nextTier.pointsRequired - points} pts needed
            </p>
          </div>
        )}
      </motion.section>

      {/* Claim Section */}
      <section
        className="gradient-card rounded-2xl p-5 border border-border space-y-4"
        aria-label="Mining station"
      >
        <div className="flex items-center gap-2">
          <Pickaxe className="w-5 h-5 text-neon-cyan" />
          <h2 className="font-heading font-semibold">Mining Station</h2>
        </div>

        {autoClaimActive ? (
          <div className="bg-secondary/50 rounded-xl p-4 space-y-2">
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full bg-green-400 animate-pulse"
                aria-hidden="true"
              />
              <span className="text-sm font-medium text-green-400">
                Auto Claim Active
              </span>
            </div>
            {autoClaimExpiry && (
              <div className="text-xs text-muted-foreground">
                Expires in:{" "}
                <CountdownTimer
                  targetTime={autoClaimExpiry}
                  variant="compact"
                  className="text-foreground"
                />
              </div>
            )}
          </div>
        ) : (
          <>
            {cooldown > 0 ? (
              <div className="flex flex-col items-center py-3 space-y-3">
                <Timer className="w-8 h-8 text-muted-foreground" />
                <CountdownTimer
                  targetTime={(lastClaimTime || 0) + 6 * 60 * 60 * 1000}
                />
                <p className="text-xs text-muted-foreground">
                  until next claim
                </p>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center">
                Ready to claim your mining rewards!
              </p>
            )}

            <motion.button
              onClick={handleClaim}
              disabled={!canClaim}
              className={`w-full py-3.5 rounded-xl font-heading font-semibold text-primary-foreground transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                canClaim
                  ? "gradient-primary glow-primary animate-pulse-glow hover:opacity-90"
                  : "bg-secondary text-muted-foreground"
              }`}
              whileTap={canClaim ? { scale: 0.97 } : {}}
            >
              {canClaim ? "⛏️ Claim Now" : "Cooldown Active"}
            </motion.button>
          </>
        )}

        {/* Boost */}
        {!autoClaimActive && cooldown > 0 && (
          <motion.button
            onClick={handleBoost}
            className="w-full py-3 rounded-xl border border-neon-cyan/30 text-neon-cyan font-heading font-medium flex items-center justify-center gap-2 hover:bg-neon-cyan/10 active:bg-neon-cyan/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            whileTap={{ scale: 0.97 }}
          >
            <Zap className="w-4 h-4" />
            Instant Claim — $0.50 USDC
          </motion.button>
        )}
      </section>

      {/* Quick Actions */}
      <nav className="grid grid-cols-2 gap-3" aria-label="Quick actions">
        <Link
          to="/tasks"
          className="gradient-card rounded-xl p-4 border border-border flex flex-col gap-2 hover:border-primary/30 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowUp className="w-5 h-5 text-neon-purple" />
          <span className="text-sm font-heading font-medium">Earn More</span>
          <span className="text-xs text-muted-foreground">Complete tasks</span>
        </Link>
        <Link
          to="/auto-claim"
          className="gradient-card rounded-xl p-4 border border-border flex flex-col gap-2 hover:border-primary/30 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Zap className="w-5 h-5 text-neon-cyan" />
          <span className="text-sm font-heading font-medium">Auto Claim</span>
          <span className="text-xs text-muted-foreground">Passive earning</span>
        </Link>
      </nav>
    </main>
  );
};

export default HomePage;
