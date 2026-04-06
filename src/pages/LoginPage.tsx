import { useState } from "react";
import { motion } from "framer-motion";
import { useAppStore } from "@/store/useAppStore";
import { useNavigate } from "react-router-dom";
import BaseIcon from "@/components/icons/BaseIcon";

const LoginPage = () => {
  const { loginWithBase } = useAppStore();
  const navigate = useNavigate();
  const [connecting, setConnecting] = useState(false);

  const handleBaseLogin = async () => {
    setConnecting(true);
    await new Promise((r) => setTimeout(r, 1800));
    loginWithBase({
      wallet: "0x7F3a...c9E2",
      displayName: "BasedDropper",
    });
    setConnecting(false);
    navigate("/");
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 space-y-8">
      <motion.header
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-3"
      >
        <div
          className="w-20 h-20 mx-auto rounded-2xl gradient-primary flex items-center justify-center glow-primary"
          aria-hidden="true"
        >
          <span className="text-3xl font-heading font-bold text-primary-foreground">
            BD
          </span>
        </div>
        <h1 className="text-3xl font-heading font-bold text-gradient">
          BaseDrop
        </h1>
        <p className="text-sm text-muted-foreground max-w-[260px] mx-auto">
          Earn points, upgrade tiers, and compete for token rewards on Base.
        </p>
      </motion.header>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex items-center gap-2 bg-secondary/60 border border-border rounded-full px-4 py-2"
      >
        <BaseIcon size={20} />
        <span className="text-xs font-medium text-muted-foreground">
          Built on Base
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="w-full max-w-sm space-y-3"
      >
        <motion.button
          onClick={handleBaseLogin}
          disabled={connecting}
          className="w-full py-3.5 rounded-xl font-heading font-semibold text-primary-foreground bg-[#0052FF] hover:bg-[#0047E0] active:bg-[#003CC0] transition-colors flex items-center justify-center gap-3 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          whileTap={{ scale: 0.97 }}
          aria-label="Sign in with Base"
        >
          <BaseIcon size={20} className="text-primary-foreground" />
          {connecting ? "Connecting…" : "Sign in with Base"}
        </motion.button>

        <p className="text-[11px] text-muted-foreground text-center">
          By signing in you agree to BaseDrop's Terms of Service.
        </p>
      </motion.div>
    </main>
  );
};

export default LoginPage;
