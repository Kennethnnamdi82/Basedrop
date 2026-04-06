import { useState } from "react";
import { motion } from "framer-motion";
import {
  Copy,
  CheckCircle,
  Users,
  Wallet,
  ArrowUp,
  LogOut,
  Globe,
} from "lucide-react";
import {
  useAppStore,
  TIER_ORDER,
  TIER_THRESHOLDS,
  TIER_MULTIPLIERS,
  Tier,
} from "@/store/useAppStore";
import TierBadge from "@/components/TierBadge";
import BaseIcon from "@/components/icons/BaseIcon";
import { useToast } from "@/hooks/use-toast";

const ProfilePage = () => {
  const {
    wallet,
    points,
    tier,
    referralCount,
    referralCode,
    upgradeTier,
    baseUser,
    logout,
    baseBalance,
    baseNetwork,
  } = useAppStore();
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const referralLink = `https://basedrop.app/ref/${referralCode}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      title: "📋 Copied!",
      description: "Referral link copied to clipboard.",
    });
  };

  const handleUpgrade = (t: Tier) => {
    upgradeTier(t);
    toast({ title: "🎉 Tier Upgraded!", description: `You are now ${t}!` });
  };

  const handleLogout = () => {
    logout();
    toast({ title: "👋 Logged out", description: "See you soon!" });
  };

  return (
    <main className="px-4 pt-6 safe-bottom space-y-5 pb-24">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-heading font-bold">Profile</h1>
        <motion.button
          onClick={handleLogout}
          className="text-muted-foreground hover:text-destructive transition-colors p-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          whileTap={{ scale: 0.9 }}
          aria-label="Log out"
        >
          <LogOut className="w-5 h-5" />
        </motion.button>
      </header>

      {/* Identity Card */}
      {baseUser && (
        <motion.section
          className="gradient-card rounded-2xl p-5 border border-border"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          aria-label="User identity"
        >
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-12 h-12 rounded-full bg-[#0052FF] flex items-center justify-center"
              aria-hidden="true"
            >
              <BaseIcon size={24} />
            </div>
            <div>
              <p className="font-heading font-semibold">
                {baseUser.displayName}
              </p>
              <p className="text-sm text-muted-foreground font-mono">
                {wallet}
              </p>
            </div>
          </div>
          <TierBadge tier={tier} size="sm" />
        </motion.section>
      )}

      {/* Base Chain Wallet Card */}
      <motion.section
        className="gradient-card rounded-2xl p-5 border border-border"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        aria-label="Base wallet"
      >
        <div className="flex items-center gap-2 mb-4">
          <BaseIcon size={20} />
          <h2 className="font-heading font-semibold">Base Wallet</h2>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between bg-secondary/50 rounded-xl p-3">
            <div className="flex items-center gap-2">
              <Wallet className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-mono text-muted-foreground">
                {wallet}
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-secondary/50 rounded-xl p-3 text-center">
              <p className="text-xl font-heading font-bold text-gradient">
                {baseBalance} ETH
              </p>
              <p className="text-xs text-muted-foreground">Balance</p>
            </div>
            <div className="bg-secondary/50 rounded-xl p-3 text-center">
              <div className="flex items-center justify-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#0052FF]" />
                <p className="text-sm font-heading font-semibold">
                  {baseNetwork}
                </p>
              </div>
              <p className="text-xs text-muted-foreground">Network</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-secondary/50 rounded-xl p-3 text-center">
              <p className="text-2xl font-heading font-bold text-gradient">
                {points.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">Total Points</p>
            </div>
            <div className="bg-secondary/50 rounded-xl p-3 text-center">
              <p className="text-2xl font-heading font-bold text-neon-cyan">
                {TIER_MULTIPLIERS[tier]}x
              </p>
              <p className="text-xs text-muted-foreground">Multiplier</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Referral */}
      <motion.section
        className="gradient-card rounded-2xl p-5 border border-border space-y-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        aria-label="Referral program"
      >
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-neon-purple" />
          <h2 className="font-heading font-semibold">Referral Program</h2>
        </div>
        <p className="text-xs text-muted-foreground">
          Earn 20 pts for each referral who completes a task AND makes a paid
          action.
        </p>
        <div className="flex gap-2">
          <div className="flex-1 bg-secondary/50 border border-border rounded-lg px-3 py-2 text-sm font-mono text-muted-foreground truncate">
            {referralLink}
          </div>
          <motion.button
            onClick={handleCopy}
            className="gradient-primary rounded-lg px-4 py-2 text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            whileTap={{ scale: 0.95 }}
            aria-label={copied ? "Copied" : "Copy referral link"}
          >
            {copied ? (
              <CheckCircle className="w-4 h-4" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </motion.button>
        </div>
        <div className="bg-secondary/50 rounded-xl p-3 flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Total Referrals</span>
          <span className="font-heading font-bold text-lg">
            {referralCount}
          </span>
        </div>
      </motion.section>

      {/* Tier Upgrades */}
      <section className="space-y-3" aria-label="Tier upgrades">
        <div className="flex items-center gap-2">
          <ArrowUp className="w-5 h-5 text-neon-cyan" />
          <h2 className="font-heading font-semibold">Tier Upgrades</h2>
        </div>
        {TIER_ORDER.slice(1).map((t, i) => {
          const isUnlocked = TIER_ORDER.indexOf(tier) >= i + 1;
          const isCurrent = tier === t;
          return (
            <motion.div
              key={t}
              className={`gradient-card rounded-xl p-4 border ${isCurrent ? "border-primary/30 glow-primary" : "border-border"}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="flex items-center justify-between mb-2">
                <TierBadge tier={t} size="sm" />
                <span className="text-xs text-muted-foreground">
                  {TIER_MULTIPLIERS[t]}x multiplier
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  {TIER_THRESHOLDS[t].toLocaleString()} pts or pay USDC
                </span>
                {isUnlocked ? (
                  <span className="text-xs text-green-400 font-medium flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" /> Unlocked
                  </span>
                ) : (
                  <motion.button
                    onClick={() => handleUpgrade(t)}
                    className="text-xs gradient-primary rounded-lg px-3 py-1.5 text-primary-foreground font-medium hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    whileTap={{ scale: 0.95 }}
                  >
                    Upgrade
                  </motion.button>
                )}
              </div>
            </motion.div>
          );
        })}
      </section>
    </main>
  );
};

export default ProfilePage;
