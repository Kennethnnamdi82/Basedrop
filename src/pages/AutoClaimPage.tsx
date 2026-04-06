import { motion } from "framer-motion";
import { Zap, Shield, Clock, TrendingUp, CheckCircle } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import CountdownTimer from "@/components/CountdownTimer";
import { useToast } from "@/hooks/use-toast";

const AutoClaimPage = () => {
  const { autoClaimActive, autoClaimExpiry, activateAutoClaim } = useAppStore();
  const { toast } = useToast();

  const handleActivate = () => {
    activateAutoClaim();
    toast({
      title: "⚡ Auto Claim Activated!",
      description: "You will earn points automatically every 6 hours.",
    });
  };

  const benefits = [
    { icon: Clock, text: "Claims every 6 hours automatically" },
    { icon: TrendingUp, text: "Passive point accumulation" },
    { icon: Shield, text: "Never miss a claim window" },
  ];

  return (
    <main className="px-4 pt-6 safe-bottom space-y-5">
      <header>
        <h1 className="text-2xl font-heading font-bold">Auto Claim</h1>
        <p className="text-sm text-muted-foreground">
          Earn points while you sleep
        </p>
      </header>

      {/* Status */}
      <motion.section
        className={`gradient-card rounded-2xl p-5 border ${autoClaimActive ? "border-green-400/30" : "border-border"} relative overflow-hidden`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        aria-label="Auto claim status"
      >
        {autoClaimActive && (
          <div
            className="absolute top-0 right-0 w-40 h-40 rounded-full bg-green-400/5 blur-3xl"
            aria-hidden="true"
          />
        )}
        <div className="flex items-center gap-3 mb-4">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center ${autoClaimActive ? "bg-green-400/20" : "gradient-primary"}`}
          >
            <Zap
              className={`w-6 h-6 ${autoClaimActive ? "text-green-400" : "text-primary-foreground"}`}
            />
          </div>
          <div>
            <h2 className="font-heading font-semibold">Auto Claim Bot</h2>
            <div className="flex items-center gap-1.5">
              <div
                className={`w-2 h-2 rounded-full ${autoClaimActive ? "bg-green-400 animate-pulse" : "bg-muted-foreground"}`}
                aria-hidden="true"
              />
              <span
                className={`text-sm ${autoClaimActive ? "text-green-400" : "text-muted-foreground"}`}
              >
                {autoClaimActive ? "Active" : "Inactive"}
              </span>
            </div>
          </div>
        </div>

        {autoClaimActive && autoClaimExpiry && (
          <div className="bg-secondary/50 rounded-xl p-3">
            <p className="text-xs text-muted-foreground mb-1">
              Subscription expires in
            </p>
            <CountdownTimer
              targetTime={autoClaimExpiry}
              variant="compact"
              className="text-lg text-green-400"
            />
          </div>
        )}
      </motion.section>

      {/* Benefits */}
      <section className="space-y-3" aria-label="Benefits">
        <h3 className="font-heading font-semibold text-sm text-muted-foreground uppercase tracking-wider">
          Benefits
        </h3>
        {benefits.map((b, i) => (
          <motion.div
            key={i}
            className="flex items-center gap-3 gradient-card rounded-xl p-4 border border-border hover:border-primary/20 transition-colors"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <b.icon className="w-5 h-5 text-neon-cyan shrink-0" />
            <span className="text-sm">{b.text}</span>
          </motion.div>
        ))}
      </section>

      {/* Pricing */}
      {!autoClaimActive && (
        <motion.section
          className="gradient-card rounded-2xl p-5 border border-border text-center space-y-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          aria-label="Pricing"
        >
          <div>
            <span className="text-4xl font-heading font-bold text-gradient">
              $5
            </span>
            <span className="text-muted-foreground ml-1">USDC / 30 days</span>
          </div>
          <motion.button
            onClick={handleActivate}
            className="w-full py-3.5 rounded-xl gradient-primary glow-primary font-heading font-semibold text-primary-foreground animate-pulse-glow hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            whileTap={{ scale: 0.97 }}
          >
            ⚡ Activate Auto Claim
          </motion.button>
          <p className="text-xs text-muted-foreground">
            No stacking subscriptions
          </p>
        </motion.section>
      )}

      {autoClaimActive && (
        <div
          className="flex items-center gap-2 text-green-400 bg-green-400/10 rounded-xl px-4 py-3"
          role="status"
        >
          <CheckCircle className="w-5 h-5" />
          <span className="text-sm font-medium">
            Auto claim is running. Manual claims are disabled.
          </span>
        </div>
      )}
    </main>
  );
};

export default AutoClaimPage;
